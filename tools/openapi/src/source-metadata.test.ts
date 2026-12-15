import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { cp, mkdir, mkdtemp, readFile, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import test from "node:test";
import { datedContractPaths } from "./contract-paths.js";
import { laneFiles } from "./sdk-config.js";
import { loadSource, metadataFromResponse, sourceMetadataSha256, validateSourceMetadata } from "./source-metadata.js";
import { contractPath, repositoryRoot, sha256, stableJson, type JsonObject } from "./shared.js";

const date = "2026-07-01";
const url = "https://schema.example.test/openapi.json?version=" + date;
const source: JsonObject = { openapi: "3.1.0", info: { title: "Fixture", version: date }, servers: [{ url: "https://api.example.test" }],
  paths: { "/stats": { get: { operationId: "getWidgetStats", summary: "Read stats", security: [], responses: {
    "200": { description: "Stats", content: { "application/json": { schema: { $ref: "#/components/schemas/WidgetStats" } } } },
  } } } }, components: { schemas: { WidgetStats: { type: "object", properties: { count: { type: "integer" } } } } } };

test("raw provenance binds the verified response date, exact URL and canonical bytes", () => {
  const metadata = metadataFromResponse(source, url, new Headers({ "Photon-Version": date }), date);
  assert.equal(validateSourceMetadata(source, metadata, url, date), metadata);
  for (const patch of [{ apiVersion: undefined }, { apiVersion: "2026-10-28" }, { sourceUrl: "https://other.example.test/openapi.json?version=" + date }, { sha256: "0".repeat(64) }]) {
    assert.throws(() => validateSourceMetadata(source, { ...metadata, ...patch }, url, date));
  }
  assert.throws(() => validateSourceMetadata({ ...source, paths: {} }, metadata, url, date), /canonical raw snapshot/);
  assert.throws(() => metadataFromResponse(source, url, new Headers(), date), /response Photon-Version/);
});

test("internal generation resolves both lanes by date and fails on missing provenance", async (t) => {
  const root = await mkdtemp(join(tmpdir(), "photon-dated-provenance-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  const adapter = join(root, "tools/version-catalog/catalog.mts");
  await mkdir(dirname(adapter), { recursive: true });
  await writeFile(adapter, `export const selectCatalog = () => ({ versions: [${JSON.stringify(date)}], documentVersion: ${JSON.stringify(date)} });\n`);
  await mkdir(join(root, "config"));
  const metadata = metadataFromResponse(source, url, new Headers({ "Photon-Version": date }), date);
  for (const environment of ["staging", "production"] as const) {
    const config = { environment, defaultBaseUrl: "https://api.example.test", authEndpoints: {} };
    const paths = datedContractPaths(date, environment);
    await writeFile(join(root, "config/sdk.json"), JSON.stringify(config));
    await writeFile(join(root, laneFiles[environment].fetchConfig), JSON.stringify({ openapiSourceUrl: "https://schema.example.test/openapi.json" }));
    await mkdir(join(root, paths.directory), { recursive: true });
    await writeFile(join(root, paths.snapshot), JSON.stringify(source));
    assert.equal(contractPath(root), paths.snapshot);
    await assert.rejects(loadSource(config, { root }), { code: "ENOENT", path: join(root, paths.metadata) });
    await writeFile(join(root, paths.metadata), JSON.stringify(metadata));
    assert.deepEqual(await loadSource(config, { root }), { source, metadata });
  }
});

test("public offline regeneration requires an existing filtered-source and metadata binding", async () => {
  const root = await mkdtemp(join(tmpdir(), "photon-public-provenance-"));
  try {
    await cp(join(repositoryRoot, "tools/openapi/dist"), join(root, "tools/openapi/dist"), { recursive: true });
    await symlink(join(repositoryRoot, "node_modules"), join(root, "node_modules"), "dir");
    await mkdir(join(root, "config"));
    await mkdir(join(root, "openapi"));
    const write = (path: string, value: unknown) => writeFile(join(root, path), JSON.stringify(value));
    await write("package.json", { type: "module" });
    await write("config/sdk.json", { environment: "production", schemaPath: "openapi/openapi.json", defaultBaseUrl: "https://api.example.test", authEndpoints: {} });
    await write("openapi/openapi.json", source);
    const raw = { ...source, paths: { ...source.paths as JsonObject, "/excluded": {} } };
    const metadata = metadataFromResponse(raw, url, new Headers({ "Photon-Version": date }), date);
    const manifest = { sourceSha256: sha256(stableJson(source)), sourceMetadataSha256: sourceMetadataSha256(metadata) };
    assert.notEqual(manifest.sourceSha256, metadata.sha256);
    await write("openapi/production-metadata.json", metadata);
    const run = () => execFileSync(process.execPath, ["tools/openapi/dist/prepare-sdk.js"], { cwd: root, encoding: "utf8", stdio: "pipe" });
    assert.throws(run, /ENOENT/);
    await assert.rejects(readFile(join(root, "openapi/rpc-manifest.json")), { code: "ENOENT" });
    await write("openapi/rpc-manifest.json", { sourceSha256: manifest.sourceSha256 });
    assert.throws(run, /binding is missing or differs/);
    await write("openapi/rpc-manifest.json", manifest);
    for (const patch of [{ sourceUrl: "https://other.example.test/openapi.json?version=" + date }, { sha256: "0".repeat(64) }, { apiVersion: "2026-10-28" }]) {
      await write("openapi/production-metadata.json", { ...metadata, ...patch });
      assert.throws(run, /metadata|API date/);
      assert.deepEqual(JSON.parse(await readFile(join(root, "openapi/rpc-manifest.json"), "utf8")), manifest);
    }
    await write("openapi/production-metadata.json", metadata);
    await write("openapi/openapi.json", { ...source, info: { title: "Tampered", version: date } });
    assert.throws(run, /filtered contract/);
    await write("openapi/openapi.json", source);
    run();
    const prepared = JSON.parse(await readFile(join(root, "openapi/rpc-manifest.json"), "utf8"));
    assert.equal(prepared.sourceMetadataSha256, manifest.sourceMetadataSha256);
    assert.equal(prepared.sourceSha256, manifest.sourceSha256);
    assert.deepEqual(JSON.parse(await readFile(join(root, "openapi/production-metadata.json"), "utf8")), metadata);
  } finally { await rm(root, { recursive: true, force: true }); }
});
