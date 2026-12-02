// Writes src/version.generated.ts from package.json before each build, so the
// built client reports the version it is published as: the staging publish
// sets it with `npm version`, and release-please in the public lane.
import { readFileSync, writeFileSync } from "node:fs";

const { version } = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
writeFileSync(
  new URL("../src/version.generated.ts", import.meta.url),
  `// Generated from package.json by the build. Do not edit.\nexport const VERSION = ${JSON.stringify(version)};\n`,
);
