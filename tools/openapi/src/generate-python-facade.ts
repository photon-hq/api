import type { ManifestOperation, OperationMedia } from "./facade-manifest.js";
import { selectRequestMedia } from "./media-types.js";
import { assert, isObject, pascalCase, snakeCase, type JsonValue } from "./shared.js";
import { modelNameFromReference, type ManifestSuccessResponse } from "./success-responses.js";

interface PythonOperation {
  operation: ManifestOperation;
  documentation: string;
  media: OperationMedia;
  responses: ManifestSuccessResponse[];
}

interface ResourceTree {
  children: Iterable<[string, ResourceTree]>;
  operations: readonly ManifestOperation[];
}

/**
 * datamodel-code-generator class name for a component: capitalize each
 * underscore-separated word, keeping the rest of the word unchanged (for
 * example `PhotonProblem_NOT_AUTHENTICATED_401` becomes
 * `PhotonProblemNOTAUTHENTICATED401`; `__schema0` becomes `FieldSchema0`, as the
 * generator prefixes names that do not start with a letter). Operation-hoisted names are already in
 * this form and are returned unchanged.
 */
export function pythonModelName(component: string): string {
  // Like the generator, a name that does not start with a letter gets a
  // `field` word first (`__schema0` becomes `FieldSchema0`).
  return (/^[A-Za-z]/.test(component) ? component : `field_${component}`)
    .split(/[^A-Za-z0-9]+/)
    .filter(Boolean)
    .map((word) => `${word[0]!.toUpperCase()}${word.slice(1)}`)
    .join("");
}

function pythonModel(response: ManifestSuccessResponse): string | undefined {
  return response.model === undefined ? undefined : pythonModelName(response.model);
}

const PYTHON_GENERATED_HEADER =
  "# Generated from the dated RPC manifest. Do not edit.\n";

function pythonDocumentation(text: string): string {
  if (!text) return "";
  // A quoted string is a Python docstring. Escape source delimiters while
  // preserving authored Markdown, whitespace and backslashes exactly.
  return `        ${JSON.stringify(text)}\n`;
}

function pythonLiteral(value: JsonValue): string {
  if (value === true) return "True";
  if (value === false) return "False";
  if (value === null) return "None";
  return JSON.stringify(value);
}

/**
 * A parameter's Python type: types only, as the generated models
 * (tools/python-codegen/sdk_types.py). Validation-only keywords are left to
 * the service, and an enum with several values is open (`Literal[...] | str`).
 */
function pythonType(schema: JsonValue | undefined): string {
  if (!isObject(schema)) {
    return "Any";
  }
  const literal = (values: JsonValue[]): string => `Literal[${values.map(pythonLiteral).join(", ")}]`;
  if (schema.const !== undefined) {
    return literal([schema.const]);
  }
  if (Array.isArray(schema.enum) && schema.enum.length > 0) {
    const known = schema.enum.filter((value) => value !== null);
    const nullable = known.length < schema.enum.length ? " | None" : "";
    if (known.length > 1 && known.every((value) => typeof value === "string")) return `${literal(known)} | str${nullable}`;
    if (known.length > 1 && known.every((value) => typeof value === "number")) {
      return `${literal(known)} | ${known.every((value) => Number.isInteger(value)) ? "int" : "float"}${nullable}`;
    }
    return literal(schema.enum);
  }
  if (Array.isArray(schema.anyOf)) {
    const variants = schema.anyOf.map((value) => pythonType(value));
    return [...new Set(variants)].join(" | ");
  }
  if (Array.isArray(schema.oneOf)) {
    const variants = schema.oneOf.map((value) => pythonType(value));
    return [...new Set(variants)].join(" | ");
  }
  if (schema.type === "null") {
    return "None";
  }
  if (schema.type === "string") {
    return "str";
  }
  if (schema.type === "integer") {
    return "int";
  }
  if (schema.type === "number") {
    return "float";
  }
  if (schema.type === "boolean") {
    return "bool";
  }
  if (schema.type === "array") {
    return `list[${pythonType(schema.items)}]`;
  }
  if (schema.type === "object") {
    return "dict[str, Any]";
  }
  return "Any";
}

const PYTHON_RESERVED_WORDS = new Set([
  "False",
  "None",
  "True",
  "and",
  "as",
  "assert",
  "async",
  "await",
  "break",
  "class",
  "continue",
  "def",
  "del",
  "elif",
  "else",
  "except",
  "finally",
  "for",
  "from",
  "global",
  "if",
  "import",
  "in",
  "is",
  "lambda",
  "nonlocal",
  "not",
  "or",
  "pass",
  "raise",
  "return",
  "try",
  "while",
  "with",
  "yield",
]);

function pythonIdentifier(value: string, fallback: string): string {
  // PEP 8: resources, methods and fields are snake_case attributes.
  let identifier = snakeCase(value);
  if (!identifier) {
    identifier = fallback;
  }
  if (/^[0-9]/.test(identifier)) {
    identifier = `${fallback}_${identifier}`;
  }
  if (PYTHON_RESERVED_WORDS.has(identifier)) {
    identifier += "_";
  }
  return identifier;
}

function allocatePythonIdentifier(
  value: string,
  used: Set<string>,
  fallback: string,
): string {
  let identifier = pythonIdentifier(value, fallback);
  while (used.has(identifier)) {
    identifier += "_";
  }
  used.add(identifier);
  return identifier;
}

function pythonField(
  identifier: string,
  wireName: string,
  type: string,
  required: boolean,
  indent = "    ",
): string {
  // No contract parameter is nullable: omission uses MISSING so None is rejected.
  const options = required ? [] : ["default=MISSING"];
  options.push(`alias=${JSON.stringify(wireName)}`);
  return `${indent}${identifier}: ${type}${required ? "" : " | MISSING"} = Field(${options.join(", ")})`;
}

const PYTHON_ANNOTATION_KEYWORDS = new Set(["description", "title", "example", "examples", "deprecated"]);

/**
 * A parameter whose schema is a component reference (a named enum, for
 * example) is typed as that generated model.
 */
function pythonParameterModel(schema: JsonValue | undefined): string | undefined {
  if (!isObject(schema) || schema.$ref === undefined) return undefined;
  const component = modelNameFromReference(schema.$ref);
  const extra = Object.keys(schema).filter((keyword) => keyword !== "$ref" && !PYTHON_ANNOTATION_KEYWORDS.has(keyword));
  if (component === undefined || extra.length > 0) {
    throw new Error(`Unsupported parameter schema reference for the Python facade: ${JSON.stringify(schema)}`);
  }
  return `models.${pythonModelName(component)}`;
}

function pythonGroupClass(
  operation: ManifestOperation,
  location: string,
): string | undefined {
  const parameters = operation.parameters.filter(
    (parameter) => parameter.location === location,
  );
  if (parameters.length === 0) {
    return undefined;
  }
  const className = `${pascalCase(operation.operationId)}${pascalCase(location)}`;
  const identifiers = new Set(["model_config"]);
  const fields = parameters
    .map((parameter) => {
      const model = pythonParameterModel(parameter.schema);
      return pythonField(
        allocatePythonIdentifier(parameter.name, identifiers, "field"),
        parameter.wireName,
        model ?? pythonType(parameter.schema),
        parameter.required,
      );
    })
    .join("\n");
  return `class ${className}(BaseModel):\n    model_config = ConfigDict(extra="forbid", populate_by_name=True)\n\n${fields}\n`;
}

function pythonSuccessType(responses: ManifestSuccessResponse[]): string {
  const variants = responses.map((response) =>
    response.binary ? "bytes" : response.model ? `models.${pythonModel(response)}` : "None",
  );
  return [...new Set(variants)].join(" | ") || "None";
}

function pythonSuccessAdapters(responses: ManifestSuccessResponse[]): string {
  const entries = responses.map(
    (response) =>
      `        ${JSON.stringify(response.status)}: ${response.binary ? "bytes" : response.model ? `TypeAdapter(models.${pythonModel(response)})` : "None"},`,
  );
  return `    success_responses={\n${entries.join("\n")}\n    },\n`;
}

function pythonInputClasses({ operation, media }: PythonOperation): string {
  const typeName = pascalCase(operation.operationId);
  const groups = ["path", "query", "header"]
    .map((location) => pythonGroupClass(operation, location))
    .filter((value): value is string => Boolean(value));
  const fields: string[] = [];
  if (operation.requestBody) {
    const bodyReference = selectRequestMedia(
      operation.requestBody.content,
      `${operation.operationId} request`,
    )?.value;
    const bodyComponent = modelNameFromReference(bodyReference);
    const bodyModel = bodyComponent === undefined ? undefined : pythonModelName(bodyComponent);
    // An unnamed raw-bytes body (`type: string, format: binary`) is bytes, as a named one is.
    const rawBytes = isObject(bodyReference) && bodyReference.format === "binary"
      && (bodyReference.type === undefined || bodyReference.type === "string");
    const bodyType = media.fileUpload
      ? "UploadFile"
      : `models.${bodyModel ?? (rawBytes ? "RootModel[bytes]" : "RootModel[Any]")}`;
    fields.push(`    body: ${bodyType}${operation.requestBody.required ? "" : " | None = None"}`);
    if (media.fileUpload) {
      fields.push("    metadata: dict[str, Any] | None = None");
    }
  }
  for (const location of ["path", "query", "header"] as const) {
    const parameters = operation.parameters.filter(
      (parameter) => parameter.location === location,
    );
    if (parameters.length === 0) {
      continue;
    }
    const publicName = location === "header" ? "headers" : location;
    const groupType = `${typeName}${pascalCase(location)}`;
    const required = parameters.some((parameter) => parameter.required);
    fields.push(
      `    ${publicName}: ${groupType}${required ? "" : " | None = None"}`,
    );
  }
  return `${groups.join("\n")}\nclass ${typeName}Input(BaseModel):\n    model_config = ConfigDict(extra="forbid", populate_by_name=True)\n${fields.length ? `\n${fields.join("\n")}` : ""}\n`;
}

function pythonOperationConstant({ operation, media, responses }: PythonOperation): string {
  return (
    `_OP_${snakeCase(operation.operationId).toUpperCase()} = OperationSpec(\n` +
    `    operation_id=${JSON.stringify(operation.operationId)},\n` +
    `    method=${JSON.stringify(operation.httpMethod)},\n` +
    `    path=${JSON.stringify(operation.path)},\n` +
    `    safe=${operation.safe ? "True" : "False"},\n` +
    `    idempotency_key_required=${operation.idempotencyKeyRequired ? "True" : "False"},\n` +
    (media.idempotent ? "    idempotent=True,\n" : "") +
    (media.request
      ? `    request_media_type=${JSON.stringify(media.request)},\n`
      : "") +
    (media.rawRequest ? "    raw_request=True,\n" : "") +
    (media.fileUpload ? "    file_upload=True,\n" : "") +
    (media.accept.length
      ? `    accept_media_types=(${media.accept.map((value) => `${JSON.stringify(value)},`).join(" ")}),\n`
      : "") +
    pythonSuccessAdapters(responses) +
    `)`
  );
}

function pythonMethod(
  { operation, documentation, media, responses }: PythonOperation,
  asynchronous: boolean,
  methodName: string,
  raw: boolean,
): string {
  const typeName = pascalCase(operation.operationId);
  const required =
    operation.requestBody?.required === true ||
    operation.parameters.some((parameter) => parameter.required);
  const input = `input: ${typeName}Input | ${typeName}InputTypedDict${required ? "" : " | None = None"}`;
  const outputType = pythonSuccessType(responses);
  const awaitPrefix = asynchronous ? "await " : "";
  const asyncPrefix = asynchronous ? "async " : "";
  if (!raw) {
    // The client's method returns the decoded result; its raw counterpart
    // (photon.raw) holds the request and returns the whole response.
    return `    ${asyncPrefix}def ${methodName}(self, ${input}, *, options: RequestOptions | None = None) -> ${outputType}:\n` +
      pythonDocumentation(documentation) +
      `        return (${awaitPrefix}self._raw_resource.${methodName}(input, options=options)).data\n`;
  }
  const { rawRequest, fileUpload } = media;
  return `    ${asyncPrefix}def ${methodName}(self, ${input}, *, options: RequestOptions | None = None) -> RawResponse[${outputType}]:\n` +
    pythonDocumentation(documentation) +
    `        input = operation_input(${typeName}Input, input${required ? "" : ", optional=True"})\n` +
    `        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True${rawRequest || fileUpload ? ', exclude={"body"}' : ""})\n` +
    (rawRequest ? `        payload["body"] = input.body.root if input.body is not None else None\n` : "") +
    (fileUpload ? `        payload["body"] = input.body\n` : "") +
    `        return ${awaitPrefix}self._transport.request(\n` +
    `            _OP_${snakeCase(operation.operationId).toUpperCase()}, payload, options\n` +
    `        )\n`;
}

function allNodes(
  root: ResourceTree,
  path: string[] = [],
  result: Array<{ node: ResourceTree; path: string[] }> = [],
): Array<{ node: ResourceTree; path: string[] }> {
  for (const [name, child] of root.children) {
    allNodes(child, [...path, name], result);
  }
  if (path.length > 0) {
    result.push({ node: root, path });
  }
  return result;
}

/** Python class name of a resource; the raw variant returns RawResponse[T]. */
function pythonResourceName(path: string[], asynchronous: boolean, raw: boolean): string {
  return `${asynchronous ? "Async" : "Sync"}${raw ? "Raw" : ""}${path.map(pascalCase).join("")}Resource`;
}

function pythonResourceClass(
  node: ResourceTree,
  path: string[],
  asynchronous: boolean,
  raw: boolean,
  operationSpecs: ReadonlyMap<ManifestOperation, PythonOperation>,
): string {
  const transportType = asynchronous ? "AsyncTransport" : "SyncTransport";
  const lines = [
    `class ${pythonResourceName(path, asynchronous, raw)}:`,
    `    def __init__(self, transport: ${transportType}) -> None:`,
    raw
      ? "        self._transport = transport"
      : `        self._raw_resource = ${pythonResourceName(path, asynchronous, true)}(transport)`,
  ];
  // Both variants reserve the same names, so members are named identically.
  const memberNames = new Set(["__init__", "_raw_resource", "_transport"]);
  for (const [name] of [...node.children].sort(([a], [b]) =>
    a.localeCompare(b),
  )) {
    const memberName = allocatePythonIdentifier(name, memberNames, "resource");
    lines.push(`        self.${memberName} = ${pythonResourceName([...path, name], asynchronous, raw)}(transport)`);
  }
  for (const operation of [...node.operations].sort((a, b) =>
    a.rpcMethod.localeCompare(b.rpcMethod),
  )) {
    const methodName = allocatePythonIdentifier(
      operation.rpcMethod,
      memberNames,
      "operation",
    );
    lines.push(
      "",
      pythonMethod(operationSpecs.get(operation)!, asynchronous, methodName, raw).trimEnd(),
    );
  }
  return `${lines.join("\n")}\n`;
}

function pythonRoot(root: ResourceTree, asynchronous: boolean, raw: boolean): string {
  const prefix = asynchronous ? "Async" : "Sync";
  const transportType = asynchronous ? "AsyncTransport" : "SyncTransport";
  const lines = [
    `class ${prefix}${raw ? "Raw" : ""}Root:`,
    `    def __init__(self, transport: ${transportType}) -> None:`,
  ];
  const memberNames = new Set(["__init__"]);
  for (const [name] of [...root.children].sort(([a], [b]) =>
    a.localeCompare(b),
  )) {
    const memberName = allocatePythonIdentifier(name, memberNames, "resource");
    lines.push(
      `        self.${memberName} = ${pythonResourceName([name], asynchronous, raw)}(transport)`,
    );
  }
  return `${lines.join("\n")}\n`;
}

export function renderPythonFacade(tree: ResourceTree, operations: PythonOperation[]): string {
  const nodes = allNodes(tree);
  const operationSpecs = new Map(operations.map((spec) => [spec.operation, spec]));
  const inputTypes = operations.map(({ operation }) => `${pascalCase(operation.operationId)}InputTypedDict`);
  const imports = `from __future__ import annotations

from typing import Any, Literal

from pydantic import ConfigDict, Field, TypeAdapter
from pydantic.experimental.missing_sentinel import MISSING
from photon_api import RawResponse, RequestOptions${operations.some(({ media }) => media.fileUpload) ? ", UploadFile" : ""}
from photon_api._model_base import BaseModel, operation_input
from photon_api.transport import AsyncTransport, OperationSpec, SyncTransport

from .generated import models
${inputTypes.length ? `from .generated.inputs import (\n${inputTypes.map((name) => `    ${name} as ${name},`).join("\n")}\n)` : ""}
`;
  const inputClasses = operations.map(pythonInputClasses).join("\n");
  const constants = operations.map(pythonOperationConstant).join("\n\n");
  const classes = (asynchronous: boolean) => [true, false]
    .flatMap((raw) => nodes.map(({ node, path }) => pythonResourceClass(node, path, asynchronous, raw, operationSpecs)))
    .join("\n");
  const syncClasses = classes(false);
  const asyncClasses = classes(true);
  return (
    PYTHON_GENERATED_HEADER +
    imports +
    "\n" +
    inputClasses +
    "\n" +
    constants +
    "\n\n" +
    syncClasses +
    "\n" +
    asyncClasses +
    "\n" +
    pythonRoot(tree, false, true) +
    "\n" +
    pythonRoot(tree, false, false) +
    "\n" +
    pythonRoot(tree, true, true) +
    "\n" +
    pythonRoot(tree, true, false)
  );
}
