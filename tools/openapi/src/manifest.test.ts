import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { dirname, resolve } from "node:path";
import { isDeepStrictEqual } from "node:util";
import {
  addUnknownPlatformMembers, holdBackOperations, namesFromContract, prepareOptionsFor, prepareSdk, readHeldBack, type PrepareOptions,
} from "./prepare-sdk.js";
import { jsonSdkDocument } from "./media-types.js";
import { documentApiDate, sdkDirectory } from "./sdk-paths.js";
import { prepareMethodSurface } from "./method-surface.js";
import { loadSdkConfig } from "./sdk-config.js";
import { loadSource, sourceMetadataSha256 } from "./source-metadata.js";

import {
  contractPath,
  isObject,
  readJson,
  repositoryRoot,
  sdkPackages,
  sha256,
  stableJson,
  type JsonObject,
  type JsonValue,
} from "./shared.js";

interface ManifestOperation {
  operationId: string;
  path: string;
  httpMethod: string;
  requestBody?: {
    content: Record<string, string>;
  };
  responses: Record<string, Record<string, string>>;
}

interface Manifest {
  sourceSha256: string;
  operationCount: number;
  operations: ManifestOperation[];
}

const HTTP_METHODS = new Set([
  "get",
  "put",
  "post",
  "delete",
  "patch",
  "options",
  "head",
  "trace",
]);

/**
 * The committed SDK input's preparation options (config/sdk.json), as `npm run
 * prepare:sdk` selects them: the internal lane holds back the operations of
 * the held-back record beside the source.
 */
async function repositoryOptions(): Promise<PrepareOptions> {
  const options = prepareOptionsFor(await loadSdkConfig());
  if (options.lane === "internal") options.heldBack = await readHeldBack(resolve(repositoryRoot, dirname(contractPath())));
  return options;
}

/** The source's operation IDs the committed SDKs generate: all but the held-back ones. */
async function sdkOperationIds(source: JsonObject): Promise<string[]> {
  const heldBack = new Set((await repositoryOptions()).heldBack);
  return sourceOperationIds(source).filter((operationId) => !heldBack.has(operationId));
}

/**
 * The fixed feature-coverage fixture prepared in both lanes, with the options
 * build-tree.mjs selects for them (internal: staging, public: production).
 */
async function preparedFixture(): Promise<Array<{
  lane: string; source: JsonObject; sdk: JsonObject; manifest: Manifest; options: PrepareOptions;
}>> {
  const source = await readJson<JsonObject>(resolve(repositoryRoot, "tools/conformance/fixtures/feature-coverage.json"));
  return (["staging", "production"] as const).map((environment) => {
    const options = prepareOptionsFor({ environment });
    const { sdk, manifest } = prepareSdk(source, options);
    return { lane: options.lane ?? "internal", source, sdk, manifest: manifest as unknown as Manifest, options };
  });
}

const REGENERATE = "Regenerate after a contract change: npm run prepare:sdk && npm run generate.";

/** A JSON value shortened for a message; `absent` where there is none. */
function shown(value: JsonValue | undefined): string {
  if (value === undefined) return "absent";
  const text = JSON.stringify(value);
  return text.length > 160 ? `${text.slice(0, 160)}…` : text;
}

/**
 * The JSON pointers (RFC 6901) at which two JSON values differ, each with both
 * values. Objects compare member by member and arrays of equal length item by
 * item; anything else that differs is one difference at its own pointer.
 */
function jsonDifferences(
  actual: JsonValue | undefined, expected: JsonValue | undefined, labels: [string, string], pointer = "",
): string[] {
  if (isObject(actual) && isObject(expected)) {
    return [...new Set([...Object.keys(actual), ...Object.keys(expected)])].sort().flatMap((key) =>
      jsonDifferences(
        Object.hasOwn(actual, key) ? actual[key] : undefined,
        Object.hasOwn(expected, key) ? expected[key] : undefined,
        labels,
        `${pointer}/${key.replaceAll("~", "~0").replaceAll("/", "~1")}`,
      ));
  }
  if (Array.isArray(actual) && Array.isArray(expected) && actual.length === expected.length) {
    return actual.flatMap((item, index) => jsonDifferences(item, expected[index], labels, `${pointer}/${index}`));
  }
  if (isDeepStrictEqual(actual, expected)) return [];
  return [`${pointer || "(the whole document)"}: ${labels[0]} ${shown(actual)}, ${labels[1]} ${shown(expected)}`];
}

/** Fail with the differences (at most 20 listed) unless there are none. */
function assertNoDifferences(differences: string[], what: string): void {
  const listed = differences.slice(0, 20).map((difference) => `- ${difference}`);
  if (differences.length > 20) listed.push(`- … and ${differences.length - 20} more`);
  const count = differences.length === 1 ? "1 JSON pointer differs" : `${differences.length} JSON pointers differ`;
  assert.ok(differences.length === 0, `${what}: ${count}. ${REGENERATE}\n${listed.join("\n")}`);
}

/**
 * Assert that two JSON values are equal; on a mismatch the message lists the
 * JSON pointers that differ instead of a dump of both documents.
 */
function assertSameJson(
  actual: JsonValue | undefined, expected: JsonValue | undefined, what: string, labels: [string, string], pointer = "",
): void {
  assertNoDifferences(jsonDifferences(actual, expected, labels, pointer), what);
  assert.deepEqual(actual, expected, what);
}

/** The operation IDs only in `actual` and only in `expected`, for a message. */
function operationIdDifference(actual: string[], expected: string[], labels: [string, string]): string {
  const only = (label: string, from: string[], other: string[]) => {
    const ids = from.filter((id) => !other.includes(id));
    return `only in ${label}: ${ids.length ? ids.join(", ") : "none"}`;
  };
  return `${only(labels[0], actual, expected)}; ${only(labels[1], expected, actual)}`;
}

const COMPONENT_PREFIX = "#/components/schemas/";

/** The component a schema is exactly a reference to, if any. */
function componentName(schema: JsonValue | undefined): string | undefined {
  if (!isObject(schema) || Object.keys(schema).length !== 1 || typeof schema.$ref !== "string") {
    return undefined;
  }
  return schema.$ref.startsWith(COMPONENT_PREFIX) ? schema.$ref.slice(COMPONENT_PREFIX.length) : undefined;
}

/** A schema, or the component it is exactly a reference to. */
function resolveComponent(document: JsonObject, schema: JsonValue | undefined): JsonValue | undefined {
  const name = componentName(schema);
  if (name === undefined) return schema;
  assert(isObject(document.components) && isObject(document.components.schemas));
  return document.components.schemas[name];
}

/**
 * The SDK component that holds an operation media schema: the contract
 * component the source references, or (internal lane) the operation-specific
 * name that hoisting gives an inline schema.
 */
function sdkMediaComponent(schema: JsonValue | undefined, hoistedName: string): string {
  return componentName(schema) ?? hoistedName;
}

const NOMINAL_KEYWORDS = ["enum", "const", "oneOf", "anyOf", "allOf", "properties", "items", "$ref"];

function isScalarSchema(schema: JsonObject): boolean {
  return ["string", "number", "integer", "boolean"].includes(schema.type as string) &&
    NOMINAL_KEYWORDS.every((keyword) => !Object.hasOwn(schema, keyword));
}

function sourceOperationIds(source: JsonObject): string[] {
  assert(isObject(source.paths));
  const operationIds: string[] = [];
  for (const pathItem of Object.values(source.paths)) {
    if (!isObject(pathItem)) {
      continue;
    }
    for (const [method, operation] of Object.entries(pathItem)) {
      if (!HTTP_METHODS.has(method)) {
        continue;
      }
      assert(isObject(operation));
      assert.equal(typeof operation.operationId, "string");
      operationIds.push(operation.operationId as string);
    }
  }
  return operationIds.sort();
}

function countKey(value: JsonValue, key: string): number {
  if (Array.isArray(value)) {
    return value.reduce<number>(
      (total, child) => total + countKey(child, key),
      0,
    );
  }
  if (!isObject(value)) {
    return 0;
  }
  return (
    (Object.hasOwn(value, key) ? 1 : 0) +
    Object.values(value).reduce<number>(
      (total, child) => total + countKey(child, key),
      0,
    )
  );
}

test("contract data: all generators share the JSON projection without losing operations", async () => {
  const config = await loadSdkConfig();
  const [{ source, metadata }, sdk, manifest] = await Promise.all([
    loadSource(config),
    readJson<JsonObject>(resolve(repositoryRoot, "openapi/sdk.json")),
    readJson<Manifest>(resolve(repositoryRoot, "openapi/rpc-manifest.json")),
  ]);
  const original = structuredClone(source);
  const prepared = prepareSdk(source, await repositoryOptions());
  if (metadata) prepared.manifest.sourceMetadataSha256 = sourceMetadataSha256(metadata);
  assert.deepEqual(source, original, "SDK preparation must not mutate the source contract");
  const labels: [string, string] = ["committed", "prepared"];
  const committedManifest = manifest as unknown as JsonValue;
  const preparedManifest = prepared.manifest as unknown as JsonValue;
  assertNoDifferences([
    ...jsonDifferences(sdk, prepared.sdk as JsonValue, labels).map((difference) => `openapi/sdk.json ${difference}`),
    ...jsonDifferences(committedManifest, preparedManifest, labels).map((difference) => `openapi/rpc-manifest.json ${difference}`),
  ], `openapi/sdk.json and openapi/rpc-manifest.json are not what SDK preparation builds from ${contractPath()}`);
  assert.deepEqual(sdk, prepared.sdk);
  assert.deepEqual(committedManifest, preparedManifest);
  assert.equal(manifest.sourceSha256, sha256(stableJson(source)), `openapi/rpc-manifest.json records another source than ${contractPath()}. ${REGENERATE}`);
  const expected = await sdkOperationIds(source);
  assert.deepEqual(sourceOperationIds(sdk), expected,
    `openapi/sdk.json and ${contractPath()} name different operations (${operationIdDifference(sourceOperationIds(sdk), expected, ["openapi/sdk.json", "the contract"])}). ${REGENERATE}`);
});

test("contract data: manifest preserves source routes, response statuses and every declared media type", async () => {
  const [contract, manifest] = await Promise.all([
    readJson<JsonObject>(resolve(repositoryRoot, contractPath())),
    readJson<Manifest>(resolve(repositoryRoot, "openapi/rpc-manifest.json")),
  ]);
  // The manifest describes the methods, which leave out what method-surface.ts
  // removes from the SDK input.
  const source = structuredClone(contract);
  prepareMethodSurface(source);
  assert(isObject(source.paths));
  for (const operation of manifest.operations) {
    const route = `${operation.operationId} (${operation.httpMethod} ${operation.path} in openapi/rpc-manifest.json)`;
    const item: JsonValue | undefined = source.paths[operation.path];
    assert(isObject(item), `${route}: ${contractPath()} has no path ${operation.path}. ${REGENERATE}`);
    const original: JsonValue | undefined = item[operation.httpMethod.toLowerCase()];
    assert(isObject(original), `${route}: ${contractPath()} has no ${operation.httpMethod} operation on that path. ${REGENERATE}`);
    assert.equal(operation.operationId, original.operationId, `${route}: ${contractPath()} names it ${String(original.operationId)}. ${REGENERATE}`);
    const body: JsonObject = isObject(original.requestBody) ? original.requestBody : {};
    assert.deepEqual(Object.keys(operation.requestBody?.content ?? {}).sort(),
      Object.keys(isObject(body.content) ? body.content : {}).sort(), `${route}: request media types differ from ${contractPath()}. ${REGENERATE}`);
    assert(isObject(original.responses), `${route}: ${contractPath()} declares no responses`);
    assert.deepEqual(Object.keys(operation.responses).sort(), Object.keys(original.responses).sort(),
      `${route}: response statuses differ from ${contractPath()}. ${REGENERATE}`);
    for (const [status, content] of Object.entries(operation.responses)) {
      const response: JsonValue | undefined = original.responses[status];
      assert(isObject(response), `${route}: ${contractPath()} has no ${status} response object`);
      assert.deepEqual(Object.keys(content).sort(),
        Object.keys(isObject(response.content) ? response.content : {}).sort(), `${route} ${status}: response media types differ from ${contractPath()}. ${REGENERATE}`);
    }
  }
});

test("contract data: manifest and the TypeScript and Python facades expose every OpenAPI operation", async () => {
  const [manifest, source] = await Promise.all([
    readJson<Manifest>(resolve(repositoryRoot, "openapi/rpc-manifest.json")),
    readJson<JsonObject>(resolve(repositoryRoot, contractPath())),
  ]);
  const expectedOperationIds = await sdkOperationIds(source);
  const manifestOperationIds = manifest.operations
    .map(({ operationId }) => operationId)
    .sort();
  const difference = `${operationIdDifference(manifestOperationIds, expectedOperationIds, ["openapi/rpc-manifest.json", contractPath()])}. ${REGENERATE}`;
  assert.equal(manifest.operationCount, expectedOperationIds.length, `openapi/rpc-manifest.json counts ${manifest.operationCount} operations, ${contractPath()} has ${expectedOperationIds.length} the SDKs generate (${difference})`);
  assert.deepEqual(manifestOperationIds, expectedOperationIds, `openapi/rpc-manifest.json and ${contractPath()} name different operations (${difference})`);
  assert.equal(new Set(manifestOperationIds).size, expectedOperationIds.length, "openapi/rpc-manifest.json lists an operation twice");

  // Each public language repository carries only its own package.
  const present = sdkPackages();
  if (present.python) {
    const python = await readFile(
      resolve(repositoryRoot, sdkDirectory("python", documentApiDate(source)), "rpc_generated.py"),
      "utf8",
    );
    for (const { operationId } of manifest.operations) {
      assert.match(python, new RegExp(`operation_id="${operationId}"`), `${operationId} is missing from the Python facade (rpc_generated.py). ${REGENERATE}`);
    }
  }
  if (!present.typescript) return;
  const [typescript, schemas] = await Promise.all([
    readFile(
    resolve(repositoryRoot, sdkDirectory("typescript", documentApiDate(source)), "rpc.generated.ts"),
      "utf8",
    ),
    readFile(resolve(repositoryRoot, sdkDirectory("typescript", documentApiDate(source)), "schemas.ts"), "utf8"),
  ]);
  for (const { operationId } of manifest.operations) {
    assert.match(typescript, new RegExp(`Sdk\\.${operationId}\\b`), `${operationId} is missing from the TypeScript facade (rpc.generated.ts). ${REGENERATE}`);
  }
  assert.equal(
    (schemas.match(/InputSchema =/g) ?? []).length,
    expectedOperationIds.length,
    `The TypeScript schemas (schemas.ts) define another number of input schemas than ${contractPath()} has operations. ${REGENERATE}`,
  );
  assert.equal(
    (schemas.match(/OutputSchema =/g) ?? []).length,
    expectedOperationIds.length,
    `The TypeScript schemas (schemas.ts) define another number of output schemas than ${contractPath()} has operations. ${REGENERATE}`,
  );
});

test("request and response components preserve their source constraints", async () => {
  for (const { lane, source, sdk } of await preparedFixture()) {
    const projected = jsonSdkDocument(source);
    assert(isObject(projected.paths));
    const item = projected.paths["/v1/fixture/widgets"];
    assert(isObject(item) && isObject(item.post));
    const operation = item.post;
    assert.equal(operation.operationId, "createWidget");
    assert(isObject(sdk.components) && isObject(sdk.components.schemas));
    assert(isObject(operation.requestBody) && isObject(operation.requestBody.content));
    const request = operation.requestBody.content["application/json"];
    assert(isObject(request));
    assert.equal(componentName(request.schema), "WidgetInput");
    assert.deepEqual(
      sdk.components.schemas[sdkMediaComponent(request.schema, "CreateWidgetRequestApplicationJson")],
      resolveComponent(projected, request.schema),
      lane,
    );
    assert(isObject(operation.responses) && isObject(operation.responses["201"]));
    const response = operation.responses["201"];
    assert(isObject(response.content) && isObject(response.content["application/json"]));
    const responseSchema = response.content["application/json"].schema;
    assert.equal(componentName(responseSchema), "Widget");
    assert.deepEqual(
      sdk.components.schemas[sdkMediaComponent(responseSchema, "CreateWidgetResponse201ApplicationJson")],
      resolveComponent(projected, responseSchema),
      lane,
    );
    for (const keyword of ["oneOf", "anyOf", "additionalProperties", "format"]) {
      assert.ok(countKey(sdk, keyword) > 0, `${lane}: ${keyword}`);
    }
  }
});

test("contract data: every hoisted operation schema preserves the selected source contract", async () => {
  const [source, sdk, options] = await Promise.all([
    readJson<JsonObject>(resolve(repositoryRoot, contractPath())),
    readJson<JsonObject>(resolve(repositoryRoot, "openapi/sdk.json")),
    repositoryOptions(),
  ]);
  // The method surface and the unknown-platform fallback are SDK policy
  // (method-surface.ts, prepare-sdk.ts), not hoisting: expect them as
  // preparation applies them.
  const withFallbacks = structuredClone(source);
  holdBackOperations(withFallbacks, options.heldBack ?? []);
  prepareMethodSurface(withFallbacks);
  addUnknownPlatformMembers(withFallbacks, namesFromContract(options));
  const projected = jsonSdkDocument(withFallbacks);
  assert(isObject(projected.components) && isObject(projected.components.schemas));
  assert(isObject(sdk.components) && isObject(sdk.components.schemas));
  const originalSchemas = projected.components.schemas;
  const schemas = sdk.components.schemas;
  const hoisted = new Set(Object.keys(schemas).filter((name) => !Object.hasOwn(originalSchemas, name)));
  function inlineHoisted(value: JsonValue, expected?: JsonValue): JsonValue {
    if (Array.isArray(value)) return value.map((child, index) =>
      inlineHoisted(child, Array.isArray(expected) ? expected[index] : undefined));
    if (!isObject(value)) return value;
    if (Object.keys(value).length === 1 && typeof value.$ref === "string") {
      const name = value.$ref.replace(/^#\/components\/schemas\//, "");
      if (hoisted.has(name)) {
        const schema = structuredClone(schemas[name]!);
        // Hoisting makes this a schema root. The existing format adapter maps
        // this known validation vocabulary to the equivalent OAS 3.1 dialect.
        if (isObject(schema) && isObject(expected) &&
            schema.$schema === "https://spec.openapis.org/oas/3.1/dialect/base" &&
            expected.$schema === "https://json-schema.org/draft/2020-12/schema") {
          schema.$schema = expected.$schema;
        }
        return inlineHoisted(schema, expected);
      }
    }
    return Object.fromEntries(Object.entries(value).map(([key, child]) =>
      [key, inlineHoisted(child, isObject(expected) ? expected[key] : undefined)]));
  }
  const labels: [string, string] = ["openapi/sdk.json", "the contract"];
  const what = `openapi/sdk.json, with its hoisted schemas inlined, differs from ${contractPath()}`;
  assertSameJson(inlineHoisted(sdk.paths!, projected.paths), projected.paths, what, labels, "/paths");
  for (const [name, schema] of Object.entries(originalSchemas)) {
    assertSameJson(inlineHoisted(schemas[name]!, schema), schema, `${what} in ${name}`, labels,
      `/components/schemas/${name.replaceAll("~", "~0").replaceAll("/", "~1")}`);
  }
});

test("token-exchange contract retains upstream JSON and form unions plus OAuth errors", async () => {
  for (const { lane, source, sdk } of await preparedFixture()) {
    assert(isObject(source.paths));
    const path = source.paths["/v1/fixture/oauth/token"];
    assert(isObject(path));
    assert(isObject(path.post));
    assert.equal(path.post.operationId, "exchangeToken");
    assert(isObject(path.post.requestBody));
    assert(isObject(path.post.requestBody.content));
    assert.deepEqual(Object.keys(path.post.requestBody.content).sort(), [
      "application/json",
      "application/x-www-form-urlencoded",
    ]);
    assert(isObject(sdk.components) && isObject(sdk.components.schemas));
    for (const [mediaType, suffix] of [
      ["application/json", "ApplicationJson"],
      ["application/x-www-form-urlencoded", "ApplicationForm"],
    ] as const) {
      const media: JsonValue | undefined = path.post.requestBody.content[mediaType];
      assert(isObject(media));
      const schema = resolveComponent(source, media.schema);
      assert(isObject(schema));
      assert.equal(Array.isArray(schema.oneOf), true, mediaType);
      const name = sdkMediaComponent(media.schema, `ExchangeTokenRequest${suffix}`);
      const component: JsonValue | undefined = sdk.components.schemas[name];
      assert(isObject(component));
      assert.equal(Array.isArray(component.oneOf), true, `${lane}: ${name}`);
    }

    // The OAuth error stays a plain JSON response in the SDK input.
    assert(isObject(sdk.paths) && isObject(sdk.paths["/v1/fixture/oauth/token"]));
    const prepared = sdk.paths["/v1/fixture/oauth/token"].post;
    assert(isObject(prepared) && isObject(prepared.responses));
    const oauth = prepared.responses["400"];
    assert(isObject(oauth));
    assert(isObject(oauth.content));
    assert.ok(oauth.content["application/json"], lane);
  }
});

/**
 * Check that every manifest media schema is a stable component reference;
 * returns how many reference a contract component and whether any response
 * is a problem document.
 */
function checkStableReferences(manifest: Manifest, source: JsonObject, sdk: JsonObject, options: PrepareOptions):
    { contractReferences: number; problemResponses: boolean } {
  assert(isObject(source.components) && isObject(source.components.schemas));
  assert(isObject(sdk.components) && isObject(sdk.components.schemas));
  const sourceSchemas = source.components.schemas;
  const sdkSchemas = sdk.components.schemas;
  const check = (reference: string) => {
    const name = reference.replace(/^#\/components\/schemas\//, "");
    assert.notEqual(name, reference, reference);
    assert.ok(Object.hasOwn(sdkSchemas, name), `${reference} must resolve`);
    // Either a contract component, referenced by its own name, or an
    // operation-specific name for an inline media schema.
    if (!Object.hasOwn(sourceSchemas, name)) {
      assert.match(name, /^[A-Za-z0-9]+$/);
    }
  };
  let contractReferences = 0;
  for (const operation of manifest.operations) {
    const references = [
      ...Object.values(operation.requestBody?.content ?? {}),
      ...Object.values(operation.responses).flatMap((content) => Object.values(content)),
    ];
    for (const reference of references) {
      if (namesFromContract(options) && typeof reference !== "string") {
        // The public lane hoists nothing: an inline scalar media schema (a
        // binary upload, for example) has no type name to reference.
        assert(isObject(reference) && isScalarSchema(reference), `${operation.operationId} ${stableJson(reference)}`);
        continue;
      }
      assert.equal(typeof reference, "string", `${operation.operationId}: a media schema in the manifest is not a component reference`);
      check(reference as string);
      if (Object.hasOwn(sourceSchemas, (reference as string).slice("#/components/schemas/".length))) {
        contractReferences += 1;
      }
    }
  }
  const problemResponses = manifest.operations.some((operation) =>
    Object.values(operation.responses).some((content) =>
      Object.hasOwn(content, "application/problem+json"),
    ),
  );
  return { contractReferences, problemResponses };
}

test("contract data: successful and problem response schemas use stable component references", async () => {
  const [manifest, source, sdk, options] = await Promise.all([
    readJson<Manifest>(resolve(repositoryRoot, "openapi/rpc-manifest.json")),
    readJson<JsonObject>(resolve(repositoryRoot, contractPath())),
    readJson<JsonObject>(resolve(repositoryRoot, "openapi/sdk.json")),
    repositoryOptions(),
  ]);
  checkStableReferences(manifest, source, sdk, options);
});

test("contract component references and problem responses keep stable references in both lanes", async () => {
  for (const { lane, source, sdk, manifest, options } of await preparedFixture()) {
    const { contractReferences, problemResponses } = checkStableReferences(manifest, source, sdk, options);
    assert.ok(contractReferences > 0, `${lane}: media that reference a contract component keep that reference`);
    assert.ok(problemResponses, `${lane}: problem responses keep their media type`);
  }
});
