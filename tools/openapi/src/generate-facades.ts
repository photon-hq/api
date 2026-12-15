import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { parseArgs } from "node:util";
import { makeTree, operationDocumentation, operationMedia, operationSuccessResponses, type RpcManifest } from "./facade-manifest.js";
import { typescriptEventExports, type EventBindings } from "./generate-event-bindings.js";
import { renderPythonFacade } from "./generate-python-facade.js";
import { SEND_CONTENT_OPERATIONS, type MessagingOperation } from "./messaging-operations.js";
import { readSdkNotice } from "./sdk-inventory.js";
import { sdkDirectory } from "./sdk-paths.js";
import { assert, isObject, readJson, repositoryRoot, sdkPackages, writeAtomic, type JsonObject, type JsonValue } from "./shared.js";
import { renderTypeScript, renderTypeScriptEntry, renderTypeScriptSchemas } from "./typescript-facade.js";

export type { ManifestOperation, ManifestParameter, RpcManifest } from "./facade-manifest.js";
export { operationMedia } from "./facade-manifest.js";
export { pythonModelName } from "./generate-python-facade.js";
export { operationSchema, renderTypeScript } from "./typescript-facade.js";

export function renderPython(manifest: RpcManifest): string {
  const operations = [...manifest.operations].sort((a, b) => a.operationId.localeCompare(b.operationId));
  return renderPythonFacade(makeTree(operations), operations.map((operation) => ({
    operation, documentation: operationDocumentation(operation), media: operationMedia(operation),
    responses: operationSuccessResponses(operation),
  })));
}

/**
 * What a `sendMessage` with each content type does, keyed by its `type`: the
 * request's `content` union and the `parts` union of grouped content, named from
 * `table`. Generation fails when a member's type is missing from `table` or when
 * a union lists content under both `anyOf` and `oneOf`, so no content type
 * reaches the SDK unnamed. A type only `table` names is left out, so one table
 * serves contracts that accept different types.
 */
export function sendMessageOperations(
  manifest: RpcManifest,
  schemas: Readonly<Record<string, JsonValue>>,
  table: Readonly<Record<string, MessagingOperation>> = SEND_CONTENT_OPERATIONS,
): Record<string, MessagingOperation> {
  const resolveSchema = (value: JsonValue | undefined): JsonObject => {
    const ref = typeof value === "string" ? value : isObject(value) ? value.$ref : undefined;
    const schema = typeof ref === "string" ? schemas[ref.replace("#/components/schemas/", "")] : value;
    assert(isObject(schema), `sendMessage: cannot resolve ${JSON.stringify(value)}`);
    return schema;
  };
  const request = manifest.operations.find(
    (operation) => operation.operationId === "sendMessage",
  )?.requestBody?.content["application/json"];
  if (request === undefined) return {};
  const operations: Record<string, MessagingOperation> = {};
  const readUnions = new Set<JsonObject>();
  const readUnion = (value: JsonValue | undefined): void => {
    const union = resolveSchema(value);
    if (readUnions.has(union)) return;
    readUnions.add(union);
    assert(
      !(Array.isArray(union.anyOf) && Array.isArray(union.oneOf)),
      "sendMessage: a content union lists members under both anyOf and oneOf",
    );
    const members = union.anyOf ?? union.oneOf;
    assert(Array.isArray(members), "sendMessage: content is not a union");
    for (const member of members) {
      const schema = resolveSchema(member);
      const type = isObject(schema.properties) && isObject(schema.properties.type)
        ? schema.properties.type.const
        : undefined;
      assert(typeof type === "string", `sendMessage: content ${JSON.stringify(member)} has no type`);
      const operation = Object.hasOwn(table, type) ? table[type] : undefined;
      assert(
        operation !== undefined,
        `sendMessage: content ${type} has no messaging operation; add it to SEND_CONTENT_OPERATIONS`,
      );
      operations[type] = operation;
      if (operation === "from_parts") {
        const parts = isObject(schema.properties) ? schema.properties.parts : undefined;
        readUnion(isObject(parts) ? parts.items : undefined);
      }
    }
  };
  const properties = resolveSchema(request as JsonValue).properties;
  readUnion(isObject(properties) ? properties.content : undefined);
  return operations;
}

/**
 * Façades to write: every language package present, or with `--only` just one
 * of them, so one package regenerates without rewriting another's files.
 */
export function facadeLanguages(
  present: { typescript: boolean; python: boolean },
  only?: string,
): { typescript: boolean; python: boolean } {
  if (only === undefined) return { typescript: present.typescript, python: present.python };
  assert(only === "typescript" || only === "python", `--only must be typescript or python, not ${only}`);
  assert(present[only], `packages/${only} is not present`);
  return { typescript: only === "typescript", python: only === "python" };
}

async function main(): Promise<void> {
  const { values } = parseArgs({ options: { only: { type: "string" } } });
  const inputRoot = process.env.PHOTON_SDK_INPUT_DIR ?? resolve(repositoryRoot, "openapi");
  const manifest = await readJson<RpcManifest>(resolve(inputRoot, "rpc-manifest.json"));
  const operations = [...manifest.operations].sort((a, b) =>
    a.operationId.localeCompare(b.operationId),
  );
  const present = facadeLanguages(sdkPackages(), values.only);
  const version = process.env.PHOTON_SDK_DATE;
  assert(version && /^\d{4}-\d{2}-\d{2}$/.test(version), "Facade generation requires PHOTON_SDK_DATE");
  if (present.typescript) {
    const outputRoot = resolve(repositoryRoot, "packages/typescript/src", version);
    const notice = process.env.PHOTON_SDK_NOTICE;
    const eventSpec = process.env.PHOTON_SDK_EVENT_SPEC;
    const eventBindings = eventSpec
      ? (await readJson<{ "x-photon-event-bindings": EventBindings }>(eventSpec))["x-photon-event-bindings"]
      : undefined;
    await writeAtomic(resolve(outputRoot, "index.ts"),
      renderTypeScriptEntry(
        version, notice ? readSdkNotice(JSON.parse(notice), version) : undefined, eventBindings !== undefined,
      ) +
      (eventBindings ? typescriptEventExports(eventBindings) : ""));
    await writeAtomic(
      resolve(outputRoot, "schemas.ts"),
      renderTypeScriptSchemas(operations),
    );
    const sdk = await readJson<JsonObject>(resolve(inputRoot, "sdk.json"));
    const sdkSchemas = isObject(sdk.components) && isObject(sdk.components.schemas)
      ? sdk.components.schemas
      : {};
    await writeAtomic(
      resolve(outputRoot, "rpc.generated.ts"),
      renderTypeScript(manifest, sendMessageOperations(manifest, sdkSchemas)),
    );
    console.log(
      `Generated TypeScript RPC façade for ${operations.length} operations`,
    );
  }
  if (present.python) {
    await writeAtomic(
      resolve(repositoryRoot, sdkDirectory("python", version), "rpc_generated.py"),
      renderPython(manifest),
    );
    console.log(
      `Generated Python RPC façade for ${operations.length} operations`,
    );
  }
}

if (
  process.argv[1] !== undefined &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  await main();
}
