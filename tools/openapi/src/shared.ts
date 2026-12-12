import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { canonicalize } from "json-canonicalize";
import { datedContractPaths, versionCatalog } from "./contract-paths.js";
import { isObject, openUnion, pascalCase, type JsonObject, type JsonValue } from "./contract-naming.js";

/** The JSON helpers the contract naming rules define, shared with every tool. */
export { isObject, openUnion, pascalCase };
export type { JsonObject, JsonValue };

export const repositoryRoot = resolve(import.meta.dirname, "../../..");

/**
 * SDK packages present in this checkout. Generation only writes packages
 * that exist in the selected tree.
 */
export function sdkPackages(root = repositoryRoot): { typescript: boolean; python: boolean; rust: boolean; go: boolean } {
  return {
    typescript: existsSync(resolve(root, "packages/typescript")),
    python: existsSync(resolve(root, "packages/python")),
    rust: existsSync(resolve(root, "packages/rust")),
    go: existsSync(resolve(root, "packages/go")),
  };
}

export const PUBLIC_CONTRACT_PATH = "openapi/openapi.json";

export function contractPath(root = repositoryRoot): string {
  const config = JSON.parse(readFileSync(resolve(root, "config/sdk.json"), "utf8")) as {
    environment: "staging" | "production";
    schemaPath?: unknown;
  };
  if (config.schemaPath === undefined) {
    return datedContractPaths(versionCatalog(root).documentVersion, config.environment).snapshot;
  }
  assert(
    config.environment === "production" && config.schemaPath === PUBLIC_CONTRACT_PATH,
    `config/sdk.json schemaPath is only allowed for the public projection (${PUBLIC_CONTRACT_PATH})`,
  );
  return config.schemaPath;
}

export async function readJson<T = JsonValue>(path: string): Promise<T> {
  return JSON.parse(await readFile(path, "utf8")) as T;
}

export function stableJson(value: JsonValue): string {
  return `${canonicalize(value)}\n`;
}

export function sha256(value: string | Uint8Array): string {
  return createHash("sha256").update(value).digest("hex");
}

export async function writeAtomic(path: string, contents: string): Promise<void> {
  await mkdir(dirname(path), { recursive: true });
  const temporaryPath = `${path}.tmp`;
  await writeFile(temporaryPath, contents, "utf8");
  await rename(temporaryPath, path);
}

/**
 * `snake_case`. A lower-case letter followed by a capital starts a word; a
 * capital run that contains a digit stays one word (`createM2MToken` ->
 * `create_m2m_token`, not `create_m2_mtoken`). Other capital runs join the
 * next word as before (`updateOAuthClient` -> `update_oauth_client`).
 */
export function snakeCase(value: string): string {
  return value
    .replace(/([a-z])([A-Z])/g, "$1_$2")
    .replace(/([0-9][A-Z]*)([A-Z][a-z])/g, "$1_$2")
    .replace(/[^A-Za-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .toLowerCase();
}

export function assert(condition: unknown, message: string): asserts condition {
  if (!condition) {
    throw new Error(message);
  }
}
