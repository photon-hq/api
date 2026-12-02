import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { laneFiles, loadSdkConfig, schemaPath, validateSchemaTarget, type SdkConfig } from "./sdk-config.js";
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
  const metadata = validateMetadata(value, apiVersion);
  assert(metadata.sourceUrl === sourceUrl, "Source metadata URL differs from the configured acquisition URL");
  assert(metadata.sha256 === sha256(stableJson(source)), "Source metadata hash differs from the canonical raw snapshot");
  return metadata;
}

export function validatePublicSourceMetadata(source: JsonObject, value: unknown, manifest: JsonObject, apiVersion: string): SourceMetadata {
  const metadata = validateMetadata(value, apiVersion);
  assert(manifest.sourceSha256 === sha256(stableJson(source)), "RPC manifest differs from the filtered contract");
  assert(manifest.sourceMetadataSha256 === sourceMetadataSha256(metadata), "RPC manifest source metadata binding is missing or differs");
  return metadata;
}

export async function loadSource(config: SdkConfig): Promise<{ source: JsonObject; metadata?: SourceMetadata }> {
  const source = await readJson<JsonObject>(schemaPath(config));
  validateSchemaTarget(source, config);
  if (config.apiVersion === undefined) return { source };
  const files = laneFiles[config.environment];
  const metadata = await readJson<unknown>(resolve(repositoryRoot, files.metadata));
  if (config.schemaPath === PUBLIC_CONTRACT_PATH) {
    const manifest = await readJson<JsonObject>(resolve(repositoryRoot, "openapi/rpc-manifest.json"));
    return { source, metadata: validatePublicSourceMetadata(source, metadata, manifest, config.apiVersion) };
  }
  const acquisition = await readJson<{ openapiSourceUrl: string }>(resolve(repositoryRoot, files.fetchConfig));
  return { source, metadata: validateSourceMetadata(source, metadata, datedSourceUrl(acquisition.openapiSourceUrl, config.apiVersion), config.apiVersion) };
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  await loadSource(await loadSdkConfig());
  console.log("Verified the source contract and its configured provenance boundary");
}
