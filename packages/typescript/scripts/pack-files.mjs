import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync, readdirSync, unlinkSync, writeFileSync } from "node:fs";
import { relative, resolve, sep } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { build } from "esbuild";

const packageRoot = fileURLToPath(new URL("../", import.meta.url));
const tsc = fileURLToPath(new URL("lib/tsc.js", import.meta.resolve("typescript/package.json")));
const metadata = ["LICENSE", "README.md", "package.json"];
const readJson = (path) => JSON.parse(readFileSync(path, "utf8"));
const relativeFile = (root, path) => relative(root, resolve(root, path)).split(sep).join("/");

function entryPoints(root, manifest) {
  assert(manifest.exports?.["."], "The package must export its root");
  return Object.entries(manifest.exports).map(([key, entry]) => {
    assert(entry && Object.keys(entry).length === 2, `Expected types and import conditions for ${key}`);
    for (const [target, extension] of [[entry.import, ".js"], [entry.types, ".d.ts"]]) {
      assert(typeof target === "string" && target.startsWith("./dist/") &&
        relativeFile(root, target).startsWith("dist/") && target.endsWith(extension),
      `Expected a ${extension} target in dist for ${key}`);
    }
    return { import: entry.import, types: entry.types, specifier: key === "." ? manifest.name : `${manifest.name}/${key.slice(2)}` };
  });
}

export async function pruneDist(root, inventoryPath) {
  const entries = entryPoints(root, readJson(resolve(root, "package.json")));
  const runtime = await build({
    absWorkingDir: root,
    entryPoints: entries.map((entry) => entry.import),
    bundle: true,
    platform: "node",
    format: "esm",
    packages: "external",
    treeShaking: false,
    write: false,
    metafile: true,
    outdir: ".runtime-graph",
  });
  const declarations = execFileSync(process.execPath, [
    tsc, "--ignoreConfig", "--target", "ES2022", "--module", "NodeNext", "--listFilesOnly",
    ...entries.map((entry) => entry.types),
  ], { cwd: root, encoding: "utf8", maxBuffer: 16 * 1024 * 1024 }).trim().split(/\r?\n/);
  const keep = new Set(metadata);
  for (const input of Object.keys(runtime.metafile.inputs)) {
    const path = relativeFile(root, input);
    assert(path.startsWith("dist/") || metadata.includes(path), `Runtime import outside the package files: ${path}`);
    keep.add(path);
  }
  for (const file of declarations) {
    const path = relativeFile(root, file);
    if (path.startsWith("dist/")) keep.add(path);
    else assert(path.startsWith("../") || path.startsWith("node_modules/"), `Declaration outside dist: ${path}`);
  }
  for (const { import: runtimePath, types } of entries) {
    assert(keep.has(relativeFile(root, runtimePath)) && keep.has(relativeFile(root, types)),
      `Could not trace both export targets: ${runtimePath}, ${types}`);
  }
  const expected = [...keep].sort();
  if (inventoryPath) writeFileSync(inventoryPath, JSON.stringify(expected));
  for (const file of readdirSync(resolve(root, "dist"), { recursive: true, withFileTypes: true })) {
    if (file.isDirectory()) continue;
    const path = resolve(file.parentPath, file.name);
    if (!keep.has(relativeFile(root, path))) unlinkSync(path);
  }
  return expected;
}

export function verifyPackFiles(expected, report) {
  assert.equal(report.length, 1, "Expected one npm pack report");
  assert.deepEqual(report[0].files.map(({ path }) => path).sort(), [...expected].sort(),
    "Packed files differ from the runtime and declaration closure plus package metadata");
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const [action, inventory, packReport, smoke] = process.argv.slice(2);
  if (action === undefined) {
    await pruneDist(packageRoot, process.env.PHOTON_NPM_PACK_FILES);
  } else {
    assert(action === "--check" && inventory && packReport && smoke,
      "Usage: pack-files.mjs --check INVENTORY_JSON PACK_JSON SMOKE_MTS");
    verifyPackFiles(readJson(inventory), readJson(packReport));
    const manifest = readJson(resolve(packageRoot, "package.json"));
    const imports = entryPoints(packageRoot, manifest).map(({ specifier }, index) => {
      const alias = `sdk${index}`;
      const member = specifier === manifest.name ? "SDK_VERSION" : "Photon";
      const kind = specifier === manifest.name ? "string" : "function";
      return `import * as ${alias} from ${JSON.stringify(specifier)};\nif (typeof ${alias}.${member} !== ${JSON.stringify(kind)}) throw new Error(${JSON.stringify(`Missing ${member} from ${specifier}`)});`;
    });
    writeFileSync(smoke, `${imports.join("\n")}\n`);
  }
}
