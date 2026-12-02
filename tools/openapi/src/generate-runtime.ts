import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { parseArgs } from "node:util";
import {
  loadSdkConfig,
  type SdkConfig,
} from "./sdk-config.js";
import { repositoryRoot, sdkPackages, sha256, stableJson, writeAtomic } from "./shared.js";
import { loadSource } from "./source-metadata.js";

export function runtimeFiles(config: SdkConfig, sourceSha256: string): Record<string, string> {
  const url = JSON.stringify(config.defaultBaseUrl);
  const version = JSON.stringify(config.apiVersion ?? "");
  const hash = JSON.stringify(sourceSha256);
  return {
    "packages/typescript/src/config.generated.ts": `// Generated from config/sdk.json and the source contract. Do not edit.\nexport const DEFAULT_BASE_URL = ${url};\nexport const DEFAULT_API_VERSION = ${version};\nexport const SOURCE_SHA256 = ${hash};\n`,
    "packages/python/src/photon_api/config_generated.py": `# Generated from config/sdk.json and the source contract. Do not edit.\nDEFAULT_BASE_URL = ${url}\nDEFAULT_API_VERSION = ${version}\nSOURCE_SHA256 = ${hash}\n`,
    "packages/rust/src/config_generated.rs": `// Generated from config/sdk.json and the source contract. Do not edit.\npub const DEFAULT_BASE_URL: &str = ${url};\npub const DEFAULT_API_VERSION: &str = ${version};\npub const SOURCE_SHA256: &str = ${hash};\n`,
    "packages/go/version_generated.go": `// Generated from config/sdk.json and the source contract. Do not edit.\npackage photonapi\n\nconst DefaultAPIVersion = ${version}\nconst SourceSHA256 = ${hash}\n`,
  };
}

export async function generateRuntime(expectedEnvironment?: string): Promise<void> {
  const config = await loadSdkConfig(expectedEnvironment);
  const { source } = await loadSource(config);
  const present = sdkPackages();
  for (const [path, contents] of Object.entries(runtimeFiles(config, sha256(stableJson(source))))) {
    const language = path.split("/")[1] as keyof typeof present;
    if (!present[language]) continue;
    await writeAtomic(resolve(repositoryRoot, path), contents);
  }
}

if (
  process.argv[1] !== undefined &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  const { values } = parseArgs({ options: { environment: { type: "string" } } });
  await generateRuntime(values.environment);
}
