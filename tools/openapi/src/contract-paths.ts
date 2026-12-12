import { createRequire } from "node:module";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

type Lane = "staging" | "production";

export type SdkNotice = { kind: "preview" } | { kind: "retirement"; retiresOn: string };

export interface CatalogSelection {
  versions: readonly string[];
  documentVersion: string;
  latest: string | null;
  notices: Record<string, SdkNotice>;
}

export function versionCatalog(root: string): CatalogSelection {
  const require = createRequire(resolve(root, "tools/version-catalog/package.json"));
  const { selectCatalog } = require("./catalog.mts") as { selectCatalog(): CatalogSelection };
  return selectCatalog();
}

export const versionsDirectory = "openapi/versions";

export const sdkVersionsPath = "openapi/sdk-versions.json";

export function datedContractPaths(version: string, lane: Lane | "public") {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(version)) throw new Error(`Invalid contract date: ${version}`);
  const directory = `${versionsDirectory}/${version}`;
  return {
    directory,
    snapshot: `${directory}/${lane === "public" ? "openapi" : lane}.json`,
    metadata: `${directory}/${lane === "public" ? "production" : lane}-metadata.json`,
    events: `${directory}/${lane === "public" ? "events" : `${lane}-events`}.json`,
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const [lane, file] = process.argv.slice(2);
  if ((lane !== "staging" && lane !== "production") || (file !== "snapshot" && file !== "metadata")) {
    throw new Error("Usage: contract-paths <staging|production> <snapshot|metadata>");
  }
  console.log(datedContractPaths(versionCatalog(process.cwd()).documentVersion, lane)[file]);
}
