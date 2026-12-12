import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { datedContractPaths, versionCatalog } from "./contract-paths.js";
import { publicSdkInventory } from "./sdk-inventory.js";
import { laneFiles, loadSdkConfig, validateSchemaTarget, type SdkConfig } from "./sdk-config.js";
import { assert, isObject, PUBLIC_CONTRACT_PATH, readJson, repositoryRoot, sha256, stableJson, type JsonObject } from "./shared.js";

export interface SourceMetadata {
  sourceUrl: string;
  sha256: string;
  apiVersion?: string;
  etag?: string;
  lastModified?: string;
  fetchedAt: string;
}

export function datedSourceUrl(sourceUrl: string, apiVersion?: string): string {
  const url = new URL(sourceUrl);
  assert(url.protocol === "https:" && !url.username && !url.password && !url.hash && !url.search,
    "OpenAPI acquisition URL must use HTTPS without credentials, query or fragment");
  if (apiVersion !== undefined) url.searchParams.set("version", apiVersion);
  return url.toString();
}

export function validateResponseVersion(headers: Headers, apiVersion?: string): void {
  if (apiVersion === undefined) return;
  const actual = headers.get("Photon-Version");
  assert(actual === apiVersion,
    `Expected OpenAPI response Photon-Version ${apiVersion}, received ${JSON.stringify(actual)}; no latest fallback is allowed`);
}

export function metadataFromResponse(source: JsonObject, sourceUrl: string, headers: Headers, apiVersion?: string): SourceMetadata {
  validateResponseVersion(headers, apiVersion);
  const metadata: SourceMetadata = { sourceUrl, sha256: sha256(stableJson(source)), fetchedAt: new Date().toISOString() };
  if (apiVersion !== undefined) metadata.apiVersion = headers.get("Photon-Version")!;
  const etag = headers.get("etag");
  const lastModified = headers.get("last-modified");
  if (etag) metadata.etag = etag;
  if (lastModified) metadata.lastModified = lastModified;
  return metadata;
}

function validateMetadata(value: unknown, apiVersion?: string): SourceMetadata {
  assert(isObject(value), "Verified source metadata is required");
  assert(Object.keys(value).every((key) => ["sourceUrl", "sha256", "apiVersion", "etag", "lastModified", "fetchedAt"].includes(key)), "Unknown source metadata field");
  for (const key of ["etag", "lastModified"]) assert(value[key] === undefined || typeof value[key] === "string", `Invalid source metadata ${key}`);
  assert(typeof value.sourceUrl === "string" && typeof value.sha256 === "string" && /^[a-f0-9]{64}$/.test(value.sha256),
    "Source metadata requires an exact source URL and canonical SHA-256");
  assert(typeof value.fetchedAt === "string" && Number.isFinite(Date.parse(value.fetchedAt)), "Source metadata requires fetchedAt");
  assert(value.apiVersion === apiVersion,
    `Source metadata API date differs: expected ${apiVersion}, received ${String(value.apiVersion)}`);
  if (apiVersion !== undefined) {
    const base = new URL(value.sourceUrl);
    base.search = "";
    assert(value.sourceUrl === datedSourceUrl(base.toString(), apiVersion), "Source metadata must record the exact dated source URL");
  }
  return value as unknown as SourceMetadata;
}

export function sourceMetadataSha256(metadata: SourceMetadata): string {
  return sha256(stableJson(metadata as unknown as JsonObject));
}

export function validateSourceMetadata(source: JsonObject, value: unknown, sourceUrl: string, apiVersion?: string): SourceMetadata {
  if (apiVersion !== undefined) assert(isObject(source.info) && source.info.version === apiVersion,
    `Expected OpenAPI info.version ${apiVersion}`);
  const metadata = validateMetadata(value, apiVersion);
  assert(metadata.sourceUrl === sourceUrl, "Source metadata URL differs from the configured acquisition URL");
  assert(metadata.sha256 === sha256(stableJson(source)), "Source metadata hash differs from the canonical raw snapshot");
  return metadata;
}

export function validatePublicSourceMetadata(source: JsonObject, value: unknown, manifest: JsonObject, apiVersion: string): SourceMetadata {
  assert(isObject(source.info) && source.info.version === apiVersion, `Expected public OpenAPI info.version ${apiVersion}`);
  const metadata = validateMetadata(value, apiVersion);
  assert(manifest.sourceSha256 === sha256(stableJson(source)), "RPC manifest differs from the filtered contract");
  assert(manifest.sourceMetadataSha256 === sourceMetadataSha256(metadata), "RPC manifest source metadata binding is missing or differs");
  return metadata;
}

export async function loadSource(
  config: SdkConfig,
  { date, root = repositoryRoot }: { date?: string; root?: string } = {},
): Promise<{ source: JsonObject; metadata: SourceMetadata }> {
  if (config.schemaPath === PUBLIC_CONTRACT_PATH) {
    const paths = date === undefined ? {
      snapshot: PUBLIC_CONTRACT_PATH, metadata: "openapi/production-metadata.json", directory: "openapi",
    } : datedContractPaths(date, "public");
    const [source, metadata, manifest] = await Promise.all([
      readJson<JsonObject>(resolve(root, paths.snapshot)),
      readJson(resolve(root, paths.metadata)),
      readJson<JsonObject>(resolve(root, paths.directory, "rpc-manifest.json")),
    ]);
    validateSchemaTarget(source, config);
    assert(isObject(source.info) && typeof source.info.version === "string", "Public contract requires info.version");
    return { source, metadata: validatePublicSourceMetadata(source, metadata, manifest, date ?? source.info.version) };
  }
  const version = date ?? versionCatalog(root).documentVersion;
  const paths = datedContractPaths(version, config.environment);
  const [source, metadata, { openapiSourceUrl }] = await Promise.all([
    readJson<JsonObject>(resolve(root, paths.snapshot)),
    readJson(resolve(root, paths.metadata)),
    readJson<{ openapiSourceUrl: string }>(resolve(root, laneFiles[config.environment].fetchConfig)),
  ]);
  validateSchemaTarget(source, config);
  return { source, metadata: validateSourceMetadata(source, metadata, datedSourceUrl(openapiSourceUrl, version), version) };
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const config = await loadSdkConfig();
  await loadSource(config);
  if (config.schemaPath === PUBLIC_CONTRACT_PATH) {
    for (const date of publicSdkInventory(repositoryRoot).versions) await loadSource(config, { date });
  }
  console.log("Verified the source contract and its configured provenance boundary");
}
