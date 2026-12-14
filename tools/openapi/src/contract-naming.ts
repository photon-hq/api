/**
 * The contract naming rules: which schemas in an OpenAPI document need a
 * name, the name convention, and the name each unnamed schema should get.
 *
 * Every nominal schema (object, enum, union, union member, intersection) that
 * an operation reaches must be a `$ref` to a named component, and every such
 * component name must follow the convention. Plain scalars (strings, numbers,
 * booleans, null, `const`, scalar arrays and free-form maps) need no name.
 *
 * This module is the single definition of those rules. The public-lane naming
 * gate (naming.ts, check-naming.ts) runs it on the contract. It imports
 * nothing, so that it can also be packaged on its own and run in a service's
 * CI on the document the service serves, with the same rule ids.
 */

export type JsonObject = { [key: string]: JsonValue };
export type JsonValue =
  | null
  | boolean
  | number
  | string
  | JsonValue[]
  | JsonObject;

export function isObject(value: unknown): value is JsonObject {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

/**
 * A schema's open-union extension: the union's discriminating property, the
 * schema for unknown values and the values reserved for later. ADS-0011 names
 * it `x-photon-union` (`{ discriminator, unknown, reserved }`). Contracts that
 * have not moved to it, today all of them, write `x-photon-extension`, whose
 * `fallback` member is the schema for unknown values. Keep reading that until
 * no document these tools read carries it: the synced staging and production
 * snapshots, the public contract and the photon-hq/api export. A schema with
 * both is read from `x-photon-union`.
 *
 * The discriminating property is OpenAPI's `discriminator.propertyName` when
 * the schema declares one (ADS-0011 rule 4 requires it beside the extension,
 * which only MAY repeat it), else the extension's `discriminator`.
 */
export interface OpenUnion {
  discriminator: JsonValue | undefined;
  unknown: JsonValue | undefined;
  reserved: JsonValue | undefined;
}

export function openUnion(schema: JsonObject): OpenUnion | undefined {
  const current = schema["x-photon-union"];
  const legacy = schema["x-photon-extension"];
  const extension = isObject(current)
    ? { discriminator: current.discriminator, unknown: current.unknown, reserved: current.reserved }
    : isObject(legacy)
      ? { discriminator: legacy.discriminator, unknown: legacy.fallback, reserved: legacy.reserved }
      : undefined;
  if (!extension) return undefined;
  const declared = isObject(schema.discriminator) ? schema.discriminator.propertyName : undefined;
  return typeof declared === "string" ? { ...extension, discriminator: declared } : extension;
}

export function pascalCase(value: string): string {
  const words = value
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .split(/[^A-Za-z0-9]+/)
    .filter(Boolean);
  return words
    .map((word) => `${word[0]?.toUpperCase() ?? ""}${word.slice(1)}`)
    .join("");
}

export type NamingCheck = "contract" | "typescript" | "python" | "rust";

export interface NamingViolation {
  check: NamingCheck;
  /** A stable rule identifier, for example `inline-object` or `hoisted-root`. */
  rule: string;
  /** JSON pointer into the checked document, when known. */
  pointer?: string;
  /** Component or generated type name, when the violation is about a name. */
  name?: string;
  /**
   * The name the location rule gives an unnamed schema: its parent's name plus
   * the property, `Item` for an array item, `Value` for a map value and the tag
   * value for a member of a tagged union. Only a suggestion: a person confirms
   * it, or picks the concept's existing name, in the schema's source.
   */
  suggestion?: string;
  /** Generated file, for SDK checks. */
  file?: string;
  /** Operations that reach the violating position (sorted). */
  operations: string[];
  message: string;
}

const HTTP_METHODS = ["get", "put", "post", "delete", "options", "head", "patch", "trace"] as const;
const SCHEMA_PREFIX = "#/components/schemas/";
const ANNOTATIONS = new Set([
  "title", "description", "example", "examples", "default", "deprecated", "readOnly", "writeOnly", "$comment", "$schema",
]);

const escapeSegment = (segment: string): string => segment.replaceAll("~", "~0").replaceAll("/", "~1");
const unescapeSegment = (segment: string): string => segment.replaceAll("~1", "/").replaceAll("~0", "~");
/** Case- and separator-insensitive key: generators recase component names differently. */
export const nameKey = (name: string): string => name.toLowerCase().replaceAll(/[^a-z0-9]/g, "");

function componentName(reference: unknown): string | undefined {
  if (typeof reference !== "string" || !reference.startsWith(SCHEMA_PREFIX)) return undefined;
  const rest = reference.slice(SCHEMA_PREFIX.length);
  if (rest.includes("/")) return undefined;
  return unescapeSegment(decodeURIComponent(rest));
}

function resolve(document: JsonObject, reference: string): { value: JsonValue; pointer: string } | undefined {
  if (!reference.startsWith("#/")) return undefined;
  let value: JsonValue | undefined = document;
  for (const segment of reference.slice(2).split("/").map((part) => unescapeSegment(decodeURIComponent(part)))) {
    value = isObject(value) ? value[segment] : Array.isArray(value) ? value[Number(segment)] : undefined;
    if (value === undefined) return undefined;
  }
  return { value, pointer: reference.slice(1) };
}

/** Follow `$ref` on an OpenAPI object (parameter, request body, response, header). */
function deref(document: JsonObject, value: JsonValue | undefined, pointer: string): { value: JsonValue; pointer: string } | undefined {
  const seen = new Set<string>();
  let current: { value: JsonValue; pointer: string } | undefined = value === undefined ? undefined : { value, pointer };
  while (current && isObject(current.value) && typeof current.value.$ref === "string") {
    if (seen.has(current.value.$ref)) return undefined;
    seen.add(current.value.$ref);
    current = resolve(document, current.value.$ref);
  }
  return current;
}

export interface PublicOperation {
  operationId: string;
  method: string;
  path: string;
}

export function publicOperations(document: JsonObject): PublicOperation[] {
  const operations: PublicOperation[] = [];
  for (const [path, item] of Object.entries(isObject(document.paths) ? document.paths : {})) {
    if (!isObject(item)) continue;
    for (const method of HTTP_METHODS) {
      const operation = item[method];
      if (isObject(operation) && typeof operation.operationId === "string") {
        operations.push({ operationId: operation.operationId, method, path });
      }
    }
  }
  return operations;
}

interface SchemaRoot {
  pointer: string;
  schema: JsonValue;
  position: "request body" | "response body" | "parameter" | "header";
  operations: Set<string>;
  /** The name each operation that reaches the root gives it (undefined: none). */
  names: Set<string | undefined>;
}

/**
 * The name of an operation root: `<Operation>Request` for a request body,
 * `<Operation>Response` for an operation's only success body and
 * `<Operation><Name>` for a parameter or header. A root shared through
 * `components` is named after its component. Error bodies and operations
 * with several success bodies get no name here.
 */
function rootName(pointer: string, operationId: string, suffix: string | undefined): string | undefined {
  const shared = /^\/components\/(?:parameters|headers|requestBodies|responses)\/([^/]+)(?:\/headers\/([^/]+))?/.exec(pointer);
  if (shared) return pascalCase(unescapeSegment(shared[1]!)) + (shared[2] === undefined ? "" : pascalCase(unescapeSegment(shared[2])));
  return suffix === undefined ? undefined : `${pascalCase(operationId)}${suffix}`;
}

/** Every schema position an operation declares directly, keyed by pointer. */
function operationRoots(document: JsonObject): Map<string, SchemaRoot> {
  const roots = new Map<string, SchemaRoot>();
  const add = (pointer: string, schema: JsonValue | undefined, position: SchemaRoot["position"], operationId: string, suffix: string | undefined): void => {
    if (schema === undefined) return;
    const root = roots.get(pointer) ?? { pointer, schema, position, operations: new Set<string>(), names: new Set<string | undefined>() };
    root.operations.add(operationId);
    root.names.add(rootName(pointer, operationId, suffix));
    roots.set(pointer, root);
  };
  const content = (holder: JsonValue, pointer: string, position: SchemaRoot["position"], operationId: string, suffix: string | undefined): void => {
    if (!isObject(holder) || !isObject(holder.content)) return;
    const media = Object.entries(holder.content).filter((entry): entry is [string, JsonObject] => isObject(entry[1]));
    // One name cannot cover several media schemas: suggest it only for a single one.
    const named = media.filter(([, value]) => value.schema !== undefined).length === 1 ? suffix : undefined;
    for (const [type, value] of media) add(`${pointer}/content/${escapeSegment(type)}/schema`, value.schema, position, operationId, named);
  };
  const parameterSchemas = (value: JsonValue | undefined, pointer: string, operationId: string, header?: string): void => {
    const resolved = deref(document, value, pointer);
    if (!resolved || !isObject(resolved.value)) return;
    const position = header !== undefined || resolved.value.in === "header" ? "header" : "parameter";
    const name = header ?? (typeof resolved.value.name === "string" ? resolved.value.name : undefined);
    const suffix = name === undefined ? undefined : pascalCase(name);
    add(`${resolved.pointer}/schema`, resolved.value.schema, position, operationId, suffix);
    content(resolved.value, resolved.pointer, position, operationId, suffix);
  };
  for (const { operationId, method, path } of publicOperations(document)) {
    const itemPointer = `/paths/${escapeSegment(path)}`;
    const item = (document.paths as JsonObject)[path] as JsonObject;
    const operation = item[method] as JsonObject;
    const operationPointer = `${itemPointer}/${method}`;
    for (const [holder, pointer] of [[item, itemPointer], [operation, operationPointer]] as const) {
      if (Array.isArray(holder.parameters)) {
        holder.parameters.forEach((parameter, index) => parameterSchemas(parameter, `${pointer}/parameters/${index}`, operationId));
      }
    }
    const body = deref(document, operation.requestBody, `${operationPointer}/requestBody`);
    if (body) content(body.value, body.pointer, "request body", operationId, "Request");
    const responses = Object.entries(isObject(operation.responses) ? operation.responses : {}).map(([status, value]) => ({
      status,
      response: deref(document, value, `${operationPointer}/responses/${escapeSegment(status)}`),
    }));
    const successBodies = responses.filter(({ status, response }) => /^2/.test(status) && isObject(response?.value) && isObject(response.value.content));
    for (const { status, response } of responses) {
      if (!response || !isObject(response.value)) continue;
      const onlySuccess = successBodies.length === 1 && /^2/.test(status);
      content(response.value, response.pointer, "response body", operationId, onlySuccess ? "Response" : undefined);
      for (const [header, headerValue] of Object.entries(isObject(response.value.headers) ? response.value.headers : {})) {
        parameterSchemas(headerValue, `${response.pointer}/headers/${escapeSegment(header)}`, operationId, header);
      }
    }
  }
  return roots;
}

/**
 * The component an open-union fallback names. `#/components/schemas/<Name>`
 * names that component. Photon's contracts point at the zod definition instead
 * (`"x-photon-union": {"unknown": "#/$defs/UnknownMessage"}`); the public
 * contract keeps the component carrying that name. Resolve it as
 * tools/release/public-contract.mjs does: the name itself or a `_`-separated
 * suffix, preferring the candidate that shares the longest prefix with the
 * component declaring the fallback. An unresolvable fallback returns the bare
 * name, which the check then reports as an unresolved reference.
 */
function fallbackComponent(schemas: JsonObject, fallback: string, namespace: string): string {
  const component = componentName(fallback);
  if (component !== undefined) return component;
  const local = /^#\/\$defs\/([A-Za-z0-9_]+)$/.exec(fallback);
  if (!local) return fallback;
  const name = local[1]!;
  const common = (candidate: string): number => {
    let index = 0;
    while (index < candidate.length && candidate[index] === namespace[index]) index += 1;
    return index;
  };
  const matches = Object.keys(schemas)
    .filter((candidate) => candidate === name || candidate.endsWith(`_${name}`))
    .map((candidate) => ({ candidate, score: common(candidate) }))
    .sort((a, b) => b.score - a.score);
  if (!matches.length || (matches.length > 1 && matches[0]!.score === matches[1]!.score)) return name;
  return matches[0]!.candidate;
}

/**
 * Component schema names referenced anywhere in `value`: `$ref`s,
 * discriminator mappings and open-union fallbacks (SDKs generate the fallback
 * variant's type, so it is part of the public surface). `namespace` is the
 * component that `value` defines, if any.
 */
function referencedComponents(value: JsonValue, schemas: JsonObject, namespace = "", found: string[] = []): string[] {
  if (Array.isArray(value)) {
    for (const child of value) referencedComponents(child, schemas, namespace, found);
  } else if (isObject(value)) {
    const name = componentName(value.$ref);
    if (name !== undefined) found.push(name);
    if (isObject(value.discriminator) && isObject(value.discriminator.mapping)) {
      for (const target of Object.values(value.discriminator.mapping)) {
        const mapped = componentName(target);
        if (mapped !== undefined) found.push(mapped);
      }
    }
    const fallback = openUnion(value)?.unknown;
    if (typeof fallback === "string") found.push(fallbackComponent(schemas, fallback, namespace));
    for (const child of Object.values(value)) referencedComponents(child, schemas, namespace, found);
  }
  return found;
}

const isReference = (schema: JsonValue): boolean => isObject(schema) && typeof schema.$ref === "string";
const annotationOnly = (schema: JsonValue): boolean =>
  isObject(schema) && Object.keys(schema).every((key) => ANNOTATIONS.has(key));
const isNullSchema = (schema: JsonValue): boolean =>
  isObject(schema) && (schema.type === "null" || (Array.isArray(schema.enum) && schema.enum.length === 1 && schema.enum[0] === null));
const nonEmptyObject = (value: JsonValue | undefined): boolean => isObject(value) && Object.keys(value).length > 0;

function unionMembers(schema: JsonObject): JsonValue[] | undefined {
  const members = [schema.oneOf, schema.anyOf].filter(Array.isArray).flat() as JsonValue[];
  return members.length ? members : undefined;
}

/**
 * The kind of named type a generator would create for this schema, or
 * undefined for scalars, scalar arrays, free-form maps, references and
 * nullable wrappers around a single schema.
 */
export function nominalKind(schema: JsonValue): "object" | "enum" | "union" | "intersection" | undefined {
  if (!isObject(schema) || isReference(schema)) return undefined;
  if (Array.isArray(schema.enum) && schema.enum.some((value) => value !== null)) return "enum";
  const members = unionMembers(schema);
  if (members && members.filter((member) => !isNullSchema(member)).length >= 2) return "union";
  if (Array.isArray(schema.allOf)) {
    const parts = schema.allOf.filter((member) => !annotationOnly(member));
    if (parts.length >= 2 || parts.some((member) => !isReference(member))) return "intersection";
  }
  if (nonEmptyObject(schema.properties) || nonEmptyObject(schema.patternProperties)) return "object";
  const types = Array.isArray(schema.type) ? schema.type : [schema.type];
  // A closed object without properties still becomes a class in Python and a struct in Rust.
  if (types.includes("object") && schema.additionalProperties === false) return "object";
  return undefined;
}

/** The one string a schema allows (`const`, or a one-value `enum`). */
function singleString(schema: JsonValue | undefined): string | undefined {
  if (!isObject(schema)) return undefined;
  if (typeof schema.const === "string") return schema.const;
  return Array.isArray(schema.enum) && schema.enum.length === 1 && typeof schema.enum[0] === "string" ? schema.enum[0] : undefined;
}

/**
 * The tag value of each member of a tagged union: the value of the
 * `discriminator` property, or else of a property that every inline object
 * member fixes to a different string. Undefined for a member without one.
 */
function unionTags(union: JsonObject, members: JsonValue[]): (string | undefined)[] {
  const inline = members.filter((member): member is JsonObject => isObject(member) && isObject(member.properties));
  const declared = isObject(union.discriminator) && typeof union.discriminator.propertyName === "string" ? [union.discriminator.propertyName] : [];
  const candidates = declared.length ? declared : Object.keys(inline[0]?.properties ?? {});
  const tag = candidates.find((property) => {
    const values = inline.map((member) => singleString((member.properties as JsonObject)[property]));
    return values.length > 0 && values.every((value) => value !== undefined) && new Set(values).size === values.length;
  });
  return members.map((member) => (tag !== undefined && isObject(member) && isObject(member.properties) ? singleString(member.properties[tag]) : undefined));
}

const SUBSCHEMA_KEYWORDS = [
  "additionalProperties", "unevaluatedProperties", "propertyNames", "items", "unevaluatedItems", "contains", "not", "if", "then", "else",
] as const;

interface Position {
  named: boolean;
  where: string;
  /** The position's name, or the name the location rule gives it (undefined: none). */
  name: string | undefined;
}

function inlineRule(kind: string, where: string): string {
  if (where === "union member") return "inline-union-member";
  if (where === "request body" || where === "response body") return "inline-body-root";
  return `inline-${kind}`;
}

const childName = (parent: string | undefined, suffix: string | undefined): string | undefined =>
  parent === undefined || !suffix ? undefined : `${parent}${suffix}`;

function checkSchema(
  schema: JsonValue,
  pointer: string,
  operations: string[],
  position: Position,
  report: (violation: NamingViolation) => void,
): void {
  if (!isObject(schema) || isReference(schema)) return;
  const kind = nominalKind(schema);
  if (kind && !position.named) {
    report({
      check: "contract",
      rule: inlineRule(kind, position.where),
      pointer,
      // Never suggest a name the component-name rule would reject.
      ...(position.name === undefined || componentNameProblems(position.name).length ? {} : { suggestion: position.name }),
      operations,
      message: `inline ${kind} (${position.where}) must be a $ref to a named component`,
    });
  }
  const nested = (child: JsonValue | undefined, childPointer: string, where: string, name: string | undefined): void => {
    if (child !== undefined) checkSchema(child, childPointer, operations, { named: false, where, name }, report);
  };
  for (const keyword of ["properties", "patternProperties", "dependentSchemas"] as const) {
    const children = schema[keyword];
    if (!isObject(children)) continue;
    for (const [key, child] of Object.entries(children)) {
      const property = keyword === "properties";
      nested(child, `${pointer}/${keyword}/${escapeSegment(key)}`, property ? "property" : "map value", childName(position.name, property ? pascalCase(key) : "Value"));
    }
  }
  for (const keyword of SUBSCHEMA_KEYWORDS) {
    if (!isObject(schema[keyword])) continue;
    const item = keyword === "items" || keyword === "unevaluatedItems" || keyword === "contains";
    const value = keyword === "additionalProperties" || keyword === "unevaluatedProperties";
    nested(schema[keyword], `${pointer}/${keyword}`, item ? "array item" : value ? "map value" : "subschema", childName(position.name, item ? "Item" : value ? "Value" : undefined));
  }
  if (Array.isArray(schema.prefixItems)) schema.prefixItems.forEach((child, index) => nested(child, `${pointer}/prefixItems/${index}`, "array item", undefined));
  // allOf members compose into this schema: they carry its name.
  if (Array.isArray(schema.allOf)) {
    schema.allOf.forEach((member, index) => checkSchema(member, `${pointer}/allOf/${index}`, operations, { named: true, where: position.where, name: position.name }, report));
  }
  for (const keyword of ["oneOf", "anyOf"] as const) {
    const members = schema[keyword];
    if (!Array.isArray(members)) continue;
    const union = kind === "union";
    const tags = union ? unionTags(schema, members) : [];
    members.forEach((member, index) => {
      const tag = tags[index];
      checkSchema(
        member,
        `${pointer}/${keyword}/${index}`,
        operations,
        // A nullable wrapper (one non-null member) carries the parent's name.
        union ? { named: false, where: "union member", name: childName(position.name, tag === undefined ? undefined : pascalCase(tag)) } : position,
        report,
      );
    });
  }
}

/**
 * Components whose "Schema" suffix names the domain concept rather than
 * restating that the component is a schema, so the `Schema` suffix rule does
 * not apply. Each entry is an explicit, reviewed exception; every other rule
 * still applies to it.
 *
 * - `WebhookEventSchema`: the JSON Schema document the webhooks service
 *   publishes for one webhook event type (`getWebhookEventSchema`).
 */
export const SCHEMA_DOMAIN_NOUNS: ReadonlySet<string> = new Set(["WebhookEventSchema"]);

const COMPONENT_NAME_RULES: [RegExp | ((name: string) => boolean), string][] = [
  [/^(input|output)__/, "direction prefix `input__`/`output__` (use one name, or `<Name>Input` for a differing request shape)"],
  [/Photon\d{8}_/, "dated prefix `Photon<YYYYMMDD>_`"],
  [/(^|_)Shared_[0-9a-f]+/, "hash name `Shared_<hash>`"],
  [/(^|_)Schema_[0-9a-f]+/, "hash name `Schema_<hash>`"],
  [/__schema\d+/, "zod default id `__schemaN`"],
  [/_Problem_|Problem_[A-Z0-9_]+_\d{3}$/, "status-coded problem name (use `<CodePascal>Problem`)"],
  [(name) => /Schema$/.test(name) && !SCHEMA_DOMAIN_NOUNS.has(name), "`Schema`/`IdSchema` suffix"],
  [(name) => [...name.matchAll(/[0-9a-f]{8,}/g)].some(([run]) => /\d/.test(run) && /[a-f]/.test(run)), "hash-like hexadecimal run"],
  [/[A-Za-z]\d+$/, "trailing number (positional counter)"],
  [(name) => !/^[A-Z][A-Za-z0-9]*$/.test(name), "not PascalCase (ASCII letters and digits, starting upper-case)"],
];

/** Convention problems with a component name (empty when the name conforms). */
export function componentNameProblems(name: string): string[] {
  return COMPONENT_NAME_RULES.filter(([rule]) => (typeof rule === "function" ? rule(name) : rule.test(name))).map(([, message]) => message);
}

export interface ContractNamingReport {
  operations: number;
  components: number;
  violations: NamingViolation[];
}

/** The contract naming check over every operation in `document`. */
export function checkContractNaming(document: JsonObject): ContractNamingReport {
  const schemas = isObject(document.components) && isObject(document.components.schemas) ? document.components.schemas : {};
  const roots = operationRoots(document);
  const owners = new Map<string, Set<string>>();
  for (const root of roots.values()) {
    const queue = referencedComponents(root.schema, schemas);
    for (let name = queue.shift(); name !== undefined; name = queue.shift()) {
      const operations = owners.get(name) ?? new Set<string>();
      const before = operations.size;
      for (const operation of root.operations) operations.add(operation);
      owners.set(name, operations);
      const schema = schemas[name];
      if (operations.size !== before && schema !== undefined) queue.push(...referencedComponents(schema, schemas, name));
    }
  }
  const violations: NamingViolation[] = [];
  const report = (violation: NamingViolation): void => { violations.push(violation); };
  for (const root of [...roots.values()].sort((a, b) => a.pointer.localeCompare(b.pointer))) {
    // A root that operations would name differently gets no suggestion.
    const name = root.names.size === 1 ? [...root.names][0] : undefined;
    checkSchema(root.schema, root.pointer, [...root.operations].sort(), { named: false, where: root.position, name }, report);
  }
  for (const [name, operationSet] of [...owners].sort(([a], [b]) => a.localeCompare(b))) {
    const operations = [...operationSet].sort();
    const pointer = `/components/schemas/${escapeSegment(name)}`;
    if (schemas[name] === undefined) {
      report({ check: "contract", rule: "unresolved-reference", pointer, name, operations, message: `reference to missing component ${name}` });
      continue;
    }
    const problems = componentNameProblems(name);
    if (problems.length) {
      report({ check: "contract", rule: "component-name", pointer, name, operations, message: `component name ${name}: ${problems.join("; ")}` });
    }
    checkSchema(schemas[name], pointer, operations, { named: true, where: "component", name }, report);
  }
  return { operations: publicOperations(document).length, components: owners.size, violations };
}

function operationList(operations: string[]): string {
  if (!operations.length) return "";
  const shown = operations.slice(0, 3).join(", ");
  return ` (operations: ${shown}${operations.length > 3 ? `, +${operations.length - 3} more` : ""})`;
}

/** One line per violation: rule, location, message, suggested name and operations. */
export function formatViolation(violation: NamingViolation): string {
  const where = violation.pointer ?? violation.file ?? "";
  const named = violation.name && violation.pointer ? ` (${violation.name})` : "";
  const suggestion = violation.suggestion === undefined ? "" : `; suggested name ${violation.suggestion}`;
  return `[${violation.check}/${violation.rule}] ${where}${named}: ${violation.message}${suggestion}${operationList(violation.operations)}`;
}
