import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

export function assertGoModuleMajor(version, goMod) {
  assert.match(version, /^\d+\.\d+\.\d+$/);
  const major = Number(version.split(".")[0]);
  if (major < 2) return;
  const module = /^module[ \t]+"?([^\s"]+)/m.exec(goMod)?.[1];
  assert.ok(module?.endsWith(`/v${major}`),
    `Cannot release ${version}: Go module ${module ?? "(missing)"} must end in /v${major}. Move the module before publishing to any registry.`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const [version, goMod] = process.argv.slice(2);
  await readFile(goMod, "utf8").then((text) => assertGoModuleMajor(version, text));
}
