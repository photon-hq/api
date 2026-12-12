import assert from "node:assert/strict";
import { access, mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import test from "node:test";
import { pruneDist, verifyPackFiles } from "./pack-files.mjs";

test("pruning keeps the independent runtime and declaration graphs for every entry point", async (t) => {
  const root = await mkdtemp(join(tmpdir(), "photon-npm-closure-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  const files = {
    "package.json": JSON.stringify({
      name: "closure-fixture",
      type: "module",
      exports: {
        ".": { types: "./dist/index.d.ts", import: "./dist/index.js" },
        "./2026-07-01": { types: "./dist/first/index.d.ts", import: "./dist/first/index.js" },
        "./2026-10-28": { types: "./dist/second/index.d.ts", import: "./dist/second/index.js" },
      },
    }),
    "README.md": "Fixture",
    LICENSE: "Fixture",
    "dist/index.js": "export const SDK_VERSION = '1';",
    "dist/index.d.ts": "export declare const SDK_VERSION: string;",
    "dist/first/index.js": "export { value } from '../value.js';",
    "dist/first/index.d.ts": "export type { Shape } from '../shape.js';",
    "dist/second/index.js": "export const deferred = () => import('../deferred.js');",
    "dist/second/index.d.ts": "export declare const deferred: () => Promise<unknown>;",
    "dist/deferred.js": "export const marker = true;",
    "dist/value.js": "export const value = 1;",
    "dist/shape.d.ts": "export interface Shape { name: string }",
    "dist/shape.js": "export {};",
    "dist/value.d.ts": "export declare const value: number;",
    "dist/value.js.map": "{}",
  };
  for (const [path, text] of Object.entries(files)) {
    const file = join(root, path);
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, text);
  }

  const removed = ["dist/shape.js", "dist/value.d.ts", "dist/value.js.map"];
  const expected = Object.keys(files).filter((path) => !removed.includes(path)).sort();
  assert.deepEqual(await pruneDist(root), expected);
  for (const path of removed) await assert.rejects(access(join(root, path)), { code: "ENOENT" });
  assert.deepEqual(await pruneDist(root), expected);
});

test("pack verification rejects both extra and missing paths", () => {
  const expected = ["dist/index.js", "package.json"];
  const report = (paths) => [{ files: paths.map((path) => ({ path })) }];
  verifyPackFiles(expected, report(expected));
  assert.throws(() => verifyPackFiles(expected, report([...expected, "src/index.ts"])), /Packed files differ/);
  assert.throws(() => verifyPackFiles(expected, report(["package.json"])), /Packed files differ/);
});
