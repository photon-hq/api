"""Exercise two dated packages built into one Go module from separate inputs."""

import hashlib
import json
import os
import shutil
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

import generate


class DatedBuildTest(unittest.TestCase):
    @unittest.skipUnless(shutil.which("go"), "needs the Go toolchain")
    def test_two_dates_preserve_their_own_types_and_share_api_errors(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            package = root / "packages/go"
            shutil.copytree(generate.PACKAGE_DIR, package, ignore=shutil.ignore_patterns("*_test.go", "v????????"))
            codegen = root / "tools/go-codegen"
            shutil.copytree(Path(__file__).parent, codegen, ignore=shutil.ignore_patterns("__pycache__"))
            (root / "config").mkdir()
            shutil.copyfile(generate.CONFIG, root / "config/sdk.json")

            environments = []
            for api_date, field, field_type in (("2026-01-15", "id", "string"), ("2026-08-15", "count", "integer")):
                inputs = root / "openapi" / api_date
                inputs.mkdir(parents=True)
                schema = {"type": "object", "properties": {field: {"type": field_type}}, "required": [field]}
                spec = json.dumps({"components": {"schemas": {"ProbeReply": schema}}})
                (inputs / "sdk.json").write_text(spec)
                (inputs / "rpc-manifest.json").write_text(json.dumps({
                    "sourceSha256": hashlib.sha256(spec.encode()).hexdigest(),
                    "operations": [{
                        "operationId": "getProbe", "rpcMethod": "get", "namespace": ["probes"],
                        "httpMethod": "GET", "path": "/probe", "safe": True, "parameters": [],
                        "responses": {"200": {"application/json": "#/components/schemas/ProbeReply"}},
                    }],
                }))
                env = {**os.environ, "PHOTON_SDK_DATE": api_date, "PHOTON_SDK_INPUT_DIR": str(inputs)}
                proc = subprocess.run([sys.executable, codegen / "generate.py"], env=env, capture_output=True, text=True)
                self.assertEqual(proc.returncode, 0, proc.stdout + proc.stderr)
                environments.append(env)

            for env in environments:
                proc = subprocess.run([sys.executable, codegen / "generate.py", "--check"], env=env, capture_output=True, text=True)
                self.assertEqual(proc.returncode, 0, proc.stdout + proc.stderr)

            module = (package / "go.mod").read_text().split()[1]
            fixture = (codegen / "testdata/dated_client_test.go").read_text()
            (package / "dated_client_test.go").write_text(fixture.replace("example.com/photon/go", module))
            proc = subprocess.run(["go", "test", "./..."], cwd=package, capture_output=True, text=True)
            self.assertEqual(proc.returncode, 0, proc.stdout + proc.stderr)
