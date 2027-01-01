import Handlebars from "handlebars";
import { makeTree, operationDocumentation, operationMedia, operationSuccessResponses, type ManifestOperation, type RpcManifest, type TreeNode } from "./facade-manifest.js";
import type { SdkNotice } from "./contract-paths.js";
import { noticeText } from "./sdk-inventory.js";
import { pascalCase } from "./shared.js";

/**
 * The TypeScript facade names each success response's component schema
 * directly. hey-api keeps contract component names exactly (`case: "preserve"`
 * in tools/openapi-generator/openapi-ts.config.ts), so the validator is
 * `z<Component>` for any component name that is an identifier.
 */
function typescriptModelName(component: string): string {
  if (!/^[A-Za-z_$][\w$]*$/.test(component)) {
    throw new Error(
      `TypeScript facade cannot name response component ${component}; extend typescriptModelName`,
    );
  }
  return component;
}

const GENERATED_HEADER =
  "// This file is generated from openapi/rpc-manifest.json. Do not edit.\n";
function schemaField(
  name: string,
  schema: string,
  required: boolean,
): string {
  return `    ${name}: ${schema}${required ? "" : ".optional()"},`;
}

function typescriptPropertyName(name: string): string {
  return /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(name)
    ? name
    : JSON.stringify(name);
}

export function operationSchema(operation: ManifestOperation): string {
  const typeName = pascalCase(operation.operationId);
  // One schema per documented success status, so a response is validated
  // against the body declared for the status it arrived with.
  const statusSchemas = operationSuccessResponses(operation).map((response): [string, string] => [
    response.status,
    response.binary
      ? "z.instanceof(Blob)"
      : response.model
        ? `GeneratedZod.z${typescriptModelName(response.model)}`
        : "z.undefined()",
  ]);
  const variants = [...new Set(statusSchemas.map(([, schema]) => schema))];
  const outputSchema = variants.length === 0
    ? "z.unknown()"
    : variants.length === 1
      ? variants[0]!
      : `/* @__PURE__ */ (() => z.union([${variants.join(", ")}]))()`;
  const outputSchemas = `{\n${statusSchemas.map(([status, schema]) => `    ${JSON.stringify(status)}: ${schema},`).join("\n")}\n}`;
  const fileUpload = operationMedia(operation).fileUpload;
  const fields: string[] = [];
  if (operation.requestBody) {
    fields.push(
      schemaField(
        "body",
        `GeneratedZod.z${typeName}Body`,
        operation.requestBody.required,
      ),
    );
  }
  if (fileUpload) {
    fields.push("    metadata: z.record(z.string(), z.unknown()).optional(),");
  }
  for (const location of ["path", "query"] as const) {
    const parameters = operation.parameters.filter(
      (parameter) => parameter.location === location,
    );
    if (parameters.length > 0) {
      fields.push(
        schemaField(
          location,
          `GeneratedZod.z${typeName}${pascalCase(location)}.strict()`,
          parameters.some((parameter) => parameter.required),
        ),
      );
    }
  }
  const headerParameters = operation.parameters.filter(
    (parameter) => parameter.location === "header",
  );
  if (headerParameters.length > 0) {
    // Reuse the generated contract schema for each header so the facade
    // enforces exactly its declared constraints and required-ness.
    const properties = headerParameters
      .map(
        (parameter) =>
          `        ${typescriptPropertyName(parameter.name)}: GeneratedZod.z${typeName}Headers.shape[${JSON.stringify(parameter.wireName)}],`,
      )
      .join("\n");
    const required = headerParameters.some((parameter) => parameter.required);
    fields.push(
      `    headers: z.strictObject({\n${properties}\n    })${required ? "" : ".optional()"},`,
    );
  }
  // The input type comes from the generated request types (exact: an unknown
  // key or a wrong shape fails type-checking); the Zod schemas are loose for
  // responses. The input schema is not applied at runtime (gate B checks it).
  const data = `WireTypes.${typeName}Data`;
  const members: string[] = [];
  if (operation.requestBody) {
    members.push(operation.requestBody.required
      ? `    body: ${data}["body"];`
      : `    body?: NonNullable<${data}["body"]>;`);
  }
  if (fileUpload) {
    members.push("    /** JSON the API stores with the file. An empty object sends none. */\n    metadata?: { [key: string]: unknown };");
  }
  for (const location of ["path", "query"] as const) {
    const parameters = operation.parameters.filter((parameter) => parameter.location === location);
    if (parameters.length > 0) {
      members.push(parameters.some((parameter) => parameter.required)
        ? `    ${location}: NonNullable<${data}["${location}"]>;`
        : `    ${location}?: NonNullable<${data}["${location}"]>;`);
    }
  }
  if (headerParameters.length > 0) {
    const headers = headerParameters
      .map((parameter) =>
        `        ${typescriptPropertyName(parameter.name)}${parameter.required ? "" : "?"}: NonNullable<${data}["headers"]>[${JSON.stringify(parameter.wireName)}];`)
      .join("\n");
    const required = headerParameters.some((parameter) => parameter.required);
    members.push(`    headers${required ? "" : "?"}: {\n${headers}\n    };`);
  }
  const inputType = members.length ? `{\n${members.join("\n")}\n}` : "Record<string, never>";
  return `export const ${typeName}InputSchema = /* @__PURE__ */ (() => z.strictObject({\n${fields.join("\n")}\n}))();\nexport type ${typeName}Input = ${inputType};\n\nexport const ${typeName}OutputSchema = ${outputSchema === "z.unknown()" ? "/* @__PURE__ */ z.unknown()" : outputSchema};\nexport type ${typeName}Output = z.output<typeof ${typeName}OutputSchema>;\nexport const ${typeName}OutputSchemas: OutputSchemas<${typeName}Output> = /* @__PURE__ */ (() => (${outputSchemas}))();`;
}

function typescriptDocumentation(
  operation: ManifestOperation,
  pad: string,
): string {
  const text = operationDocumentation(operation);
  if (!text) return "";
  // Contract prose must not terminate the generated source comment.
  const lines = text.replaceAll("*/", "*\\/").split(/\r\n|[\n\r\u2028\u2029]/u);
  const body = lines.map((line) => `${pad} * ${line}`.trimEnd()).join("\n");
  return `${pad}/**\n${body}\n${pad} */\n`;
}

function renderNode(node: TreeNode, mode: "data" | "raw", indent = 0): string {
  const pad = " ".repeat(indent);
  const entries: string[] = [];
  for (const [name, child] of [...node.children].sort(([a], [b]) =>
    a.localeCompare(b),
  )) {
    entries.push(
      `${pad}${name}: {\n${renderNode(child, mode, indent + 4)}\n${pad}},`,
    );
  }
  for (const operation of node.operations.sort((a, b) =>
    a.rpcMethod.localeCompare(b.rpcMethod),
  )) {
    const typeName = pascalCase(operation.operationId);
    const required =
      operation.requestBody?.required === true ||
      operation.parameters.some((parameter) => parameter.required);
    const input = required
      ? `input: Schemas.${typeName}Input`
      : `input: Schemas.${typeName}Input = {}`;
    entries.push(
      typescriptDocumentation(operation, pad) +
      `${pad}${operation.rpcMethod}: (${input}, options?: RequestOptions) => invokers.${mode}<Schemas.${typeName}Input, Schemas.${typeName}Output>(\n` +
        `${pad}    "${operation.operationId}",\n` +
        `${pad}    Sdk.${operation.operationId},\n` +
        `${pad}    Schemas.${typeName}OutputSchemas,\n` +
        `${pad}    input,\n` +
        `${pad}    options,\n` +
        `${pad}),`,
    );
  }
  return entries.join("\n");
}

const schemaTemplate = Handlebars.compile(`{{header}}
import * as z from "zod";
import * as GeneratedZod from "./generated/zod.gen.js";
import type * as WireTypes from "./generated/types.gen.js";

/** Response schema for each documented success status (\`2XX\` for a range). */
type OutputSchemas<Output> = Readonly<Record<string, z.ZodType<Output>>>;

{{{schemas}}}
`);

const rpcTemplate = Handlebars.compile(`{{header}}
import type { OperationMedia, RequestOptions, RpcInvoker } from "../client.js";
import * as Sdk from "./generated/sdk.gen.js";
import * as Schemas from "./schemas.js";

export const operationMediaTypes: OperationMedia = {{{mediaTypes}}};

export const sendMessageOperations: Readonly<Record<string, string>> = {{{sendOperations}}};

export function createRpcNamespaces(invokers: RpcInvoker) {
  const data = {
{{{dataTree}}}
  };
  const raw = {
{{{rawTree}}}
  };
  return { data, raw };
}

export type PhotonNamespaces = ReturnType<typeof createRpcNamespaces>["data"];
export type PhotonRawNamespaces = ReturnType<typeof createRpcNamespaces>["raw"];
`);

export function renderTypeScriptSchemas(operations: ManifestOperation[]): string {
  return schemaTemplate({ header: GENERATED_HEADER.trimEnd(), schemas: operations.map(operationSchema).join("\n\n") });
}

export function renderTypeScriptEntry(version: string, notice?: SdkNotice, events = false): string {
  const documentation = notice?.kind === "retirement" ? `/** @deprecated ${noticeText(version, notice)} */\n` :
    notice?.kind === "preview" ? `/**\n * ${noticeText(version, notice)}\n * @beta\n */\n` : "";
  return `${GENERATED_HEADER}
import { RpcInvoker, type PhotonOptions } from "../client.js";
import { DEFAULT_BASE_URL } from "../config.generated.js";
import { createPhotonFetch } from "../transport.js";
${events ? 'import { subscribe, type EventSubscriptions } from "../event-subscription.js";\nimport { parseWebhookEnvelope, type Event } from "./events.generated.js";' : ""}
import { createClient } from "./generated/client/index.js";
import { createRpcNamespaces, operationMediaTypes, sendMessageOperations, type PhotonNamespaces, type PhotonRawNamespaces } from "./rpc.generated.js";

export type { PhotonOptions, RawResponse, RequestOptions } from "../client.js";
export type { PhotonNamespaces, PhotonRawNamespaces } from "./rpc.generated.js";
export type * from "./generated/types.gen.js";
export * from "./schemas.js";

${events ? 'import { API_VERSION } from "./config.generated.js";' : `const API_VERSION = ${JSON.stringify(version)};`}
export { API_VERSION };

${documentation}export interface Photon extends Readonly<PhotonNamespaces> {}

${documentation}export class Photon {
  readonly raw: PhotonRawNamespaces;
${events ? "  readonly events: EventSubscriptions<Event>;\n" : ""}

  constructor(options: PhotonOptions = {}) {
    const baseUrl = options.baseUrl ?? DEFAULT_BASE_URL;
    const client = createClient({
      baseUrl,
      fetch: createPhotonFetch(API_VERSION, options),
      responseStyle: "fields",
      throwOnError: false,
    });
    const namespaces = createRpcNamespaces(new RpcInvoker(client, operationMediaTypes, sendMessageOperations, { ...options, apiVersion: API_VERSION }));
    Object.assign(this, namespaces.data);
    this.raw = namespaces.raw;
${events ? `    this.events = { subscribe: (subscription) => subscribe(
      { baseUrl, headers: options.headers, userAgent: options.userAgent, version: API_VERSION }, subscription, parseWebhookEnvelope,
    ) };
` : ""}  }
}
`;
}

export function renderTypeScript(manifest: RpcManifest, sendOperations: Readonly<Record<string, string>> = {}): string {
  const operations = [...manifest.operations].sort((a, b) =>
    a.operationId.localeCompare(b.operationId),
  );
  const tree = makeTree(operations);
  return rpcTemplate({
    header: GENERATED_HEADER.trimEnd(),
    dataTree: renderNode(tree, "data", 4),
    rawTree: renderNode(tree, "raw", 4),
    mediaTypes: JSON.stringify(
      Object.fromEntries(
        operations.map((operation) => [
          operation.operationId,
          operationMedia(operation),
        ]),
      ),
      null,
      2,
    ),
    sendOperations: JSON.stringify(sendOperations, null, 2),
  });
}
