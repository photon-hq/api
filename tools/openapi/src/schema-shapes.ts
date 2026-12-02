import { isDeepStrictEqual } from "node:util";
import { isObject, type JsonObject, type JsonValue } from "./shared.js";

const MAX_COMPOSITION_DEPTH = 6;

interface Context {
  document: JsonObject;
  location: string;
}

export function componentName(schema: JsonValue | undefined): string | undefined {
  return isObject(schema) && typeof schema.$ref === "string" ? schema.$ref.split("/").at(-1) : undefined;
}

function checkDepth(depth: number, location: string): void {
  if (depth > MAX_COMPOSITION_DEPTH) {
    throw new Error(`Schema composition depth limit (${MAX_COMPOSITION_DEPTH}) exceeded for ${location}`);
  }
}

function resolveReference(document: JsonObject, raw: JsonValue | undefined, location = "schema reference") {
  const schemas = isObject(document.components) && isObject(document.components.schemas) ? document.components.schemas : {};
  const siblings: JsonObject[] = [];
  let target = raw;
  let depth = 0;
  while (isObject(target)) {
    const name = componentName(target);
    if (name === undefined) break;
    checkDepth(depth++, location);
    const { $ref, ...rest } = target;
    if (Object.keys(rest).length) siblings.unshift(rest);
    target = Object.hasOwn(schemas, name) ? schemas[name] : undefined;
  }
  return { target, siblings };
}

export function schemaObject(document: JsonObject, schema: JsonValue | undefined): JsonObject {
  const { target } = resolveReference(document, schema, componentName(schema));
  return isObject(target) ? target : {};
}

interface ObjectShape {
  label?: string;
  fallback?: string;
  composedUnion: boolean;
  properties: Map<string, JsonValue[]>;
  required: Set<string>;
}

function composition(schema: JsonObject) {
  for (const kind of ["allOf", "oneOf", "anyOf"] as const) {
    const members = schema[kind];
    if (!Array.isArray(members)) continue;
    const rest = { ...schema };
    delete rest[kind];
    return { kind, members, rest };
  }
}

const literals = (schema: JsonObject): JsonValue[] | undefined =>
  "const" in schema ? [schema.const!] : Array.isArray(schema.enum) ? schema.enum : undefined;

function typeIntersection(schemas: JsonObject[]): string[] | undefined {
  let allowed: Set<string> | undefined;
  for (const { type } of schemas) {
    const declared = typeof type === "string" ? [type] :
      Array.isArray(type) ? type.filter((value): value is string => typeof value === "string") : undefined;
    if (!declared) continue;
    const types = new Set(declared.flatMap((value) => value === "number" ? ["number", "integer"] : [value]));
    allowed = allowed ? new Set([...allowed].filter((value) => types.has(value))) : types;
  }
  return allowed && [...allowed];
}

function valueType(value: JsonValue): string {
  if (value === null) return "null";
  if (Array.isArray(value)) return "array";
  return typeof value === "number" && Number.isInteger(value) ? "integer" : typeof value;
}

function literalIntersection(schemas: JsonObject[], types = typeIntersection(schemas)): JsonValue[] | undefined {
  let allowed: JsonValue[] | undefined;
  for (const schema of schemas) {
    const choices = literals(schema);
    if (choices) allowed = allowed ? allowed.filter((value) => choices.some((choice) => isDeepStrictEqual(value, choice))) : choices;
  }
  if (!allowed) return undefined;
  const excluded = schemas.flatMap(({ not }) => isObject(not) && Object.keys(not).length === 1 ? literals(not) ?? [] : []);
  return allowed.filter((value) => (!types || types.includes(valueType(value))) && !excluded.some((other) => isDeepStrictEqual(value, other)));
}

function expandAllOf(document: JsonObject, schema: JsonValue): JsonObject[] {
  const { target, siblings } = resolveReference(document, schema);
  return [target, ...siblings].flatMap((value) => {
    if (!isObject(value)) return [];
    const combined = composition(value);
    if (!combined || combined.kind !== "allOf") return [value];
    return [
      ...(Object.keys(combined.rest).length ? [combined.rest] : []),
      ...combined.members.flatMap((member) => expandAllOf(document, member)),
    ];
  });
}

const requiredFields = (schema: JsonObject): string[] =>
  Array.isArray(schema.required) ? schema.required.filter((name): name is string => typeof name === "string") : [];

const forbidsValue = (schema: JsonValue | undefined): boolean =>
  schema === false || (isObject(schema) && (schema.not === true || (isObject(schema.not) && !Object.keys(schema.not).length)));

function couldIntersect(context: Context, constraints: JsonValue[], depth = 0): boolean {
  checkDepth(depth, context.location);
  const resolved = constraints.flatMap((schema) => {
    const { target, siblings } = resolveReference(context.document, schema, context.location);
    return [target, ...siblings];
  });
  if (resolved.some(forbidsValue)) return false;
  const schemas = resolved.filter(isObject);
  for (const [index, schema] of schemas.entries()) {
    const combined = composition(schema);
    if (!combined) continue;
    const shared = [...schemas.slice(0, index), ...schemas.slice(index + 1)];
    if (Object.keys(combined.rest).length) shared.push(combined.rest);
    return combined.kind === "allOf"
      ? couldIntersect(context, [...shared, ...combined.members], depth + 1)
      : combined.members.some((member) => couldIntersect(context, [...shared, member], depth + 1));
  }
  const types = typeIntersection(schemas);
  if (types?.length === 0 || literalIntersection(schemas, types)?.length === 0) return false;
  if (schemas.length < 2) return true;
  for (const name of new Set(schemas.flatMap(requiredFields))) {
    const members = schemas.flatMap((schema) => isObject(schema.properties) && Object.hasOwn(schema.properties, name) ? [schema.properties[name]!] : []);
    if (!couldIntersect(context, members, depth + 1)) return false;
  }
  return true;
}

function hasImpossibleRequiredField(context: Context, { properties, required }: ObjectShape): boolean {
  return [...required].some((name) => !couldIntersect(context, properties.get(name) ?? []));
}

function intersectShapes(context: Context, left: ObjectShape[] | undefined, right: ObjectShape[] | undefined): ObjectShape[] | undefined {
  if (!left || !right) return left ?? right;
  return left.flatMap((first) => right.flatMap((second) => {
    const properties = new Map(first.properties);
    for (const [name, constraints] of second.properties) properties.set(name, [...(properties.get(name) ?? []), ...constraints]);
    const required = new Set([...first.required, ...second.required]);
    const label = [first.label, second.label].filter(Boolean).join(" & ");
    const shape = {
      properties,
      required,
      composedUnion: first.composedUnion || second.composedUnion,
      ...(label ? { label } : {}),
      ...(first.fallback || second.fallback ? { fallback: first.fallback ?? second.fallback } : {}),
    };
    return hasImpossibleRequiredField(context, shape) ? [] : [shape];
  }));
}

interface Alternative {
  shape: ObjectShape;
  label: string | undefined;
  option: number;
}

function labelAlternatives(document: JsonObject, alternatives: Alternative[]): ObjectShape[] {
  const constants = alternatives.map(({ shape }) => new Map([...shape.properties].flatMap(([name, constraints]) => {
    const schemas = constraints.map((schema) => schemaObject(document, schema));
    const values = literalIntersection(schemas);
    return values?.length === 1 && schemas.some((schema) => "const" in schema) ? [[name, JSON.stringify(values[0])] as const] : [];
  })));
  const labels = alternatives.map(({ label, option }, index) => {
    if (label && alternatives.every((other, otherIndex) => otherIndex === index || other.label !== label)) return label;
    const distinct = [...constants[index]!].find(([name, value]) =>
      constants.every((other, otherIndex) => otherIndex === index || other.get(name) !== value));
    return distinct ? `${distinct[0]}: ${distinct[1]}` : label ?? `Option ${option}`;
  });
  return alternatives.map(({ shape }, index) => {
    const label = labels[index]!;
    const unique = labels.every((other, otherIndex) => otherIndex === index || other !== label);
    return { ...shape, label: unique ? label : `${label} (option ${index + 1})` };
  });
}

function excludeReservedPlatforms(schema: JsonObject, member: JsonValue, shape: ObjectShape): ObjectShape {
  const extension = schema["x-photon-extension"];
  if (!isObject(extension) || extension.discriminator !== "platform" || typeof extension.fallback !== "string" ||
    !Array.isArray(extension.reserved) || componentName(member) !== extension.fallback.split("/").at(-1)) return shape;
  const platform = shape.properties.get("platform");
  if (!platform) return shape;
  const properties = new Map(shape.properties).set("platform", [...platform, { not: { enum: extension.reserved } }]);
  return { ...shape, properties, fallback: extension.discriminator };
}

function objectShapes(context: Context, raw: JsonValue | undefined, depth = 0): ObjectShape[] | undefined {
  checkDepth(depth, context.location);
  const { target, siblings } = resolveReference(context.document, raw, context.location);
  if (siblings.length && target !== undefined) {
    return siblings.reduce<ObjectShape[] | undefined>(
      (shapes, sibling) => intersectShapes(context, shapes, objectShapes(context, sibling, depth)), objectShapes(context, target, depth));
  }
  const schema = target === true ? {} : target;
  if (forbidsValue(schema)) return [];
  if (!isObject(schema)) return undefined;
  const types = typeIntersection([schema]);
  const values = literalIntersection([schema], types);
  if ((types && !types.includes("object")) || (values && !values.some(isObject))) return [];
  const combined = composition(schema);
  if (combined) {
    const base = objectShapes(context, combined.rest, depth + 1);
    if (combined.kind === "allOf") {
      const shapes = combined.members.reduce<ObjectShape[] | undefined>(
        (shapes, member) => intersectShapes(context, shapes, objectShapes(context, member, depth + 1)), base);
      return shapes?.map((shape) => shape.label ? { ...shape, composedUnion: true } : shape);
    }
    const alternatives = combined.members.flatMap((member, index) => (objectShapes(context, member, depth + 1) ?? []).map((shape) => ({
      shape: excludeReservedPlatforms(schema, member, shape),
      label: shape.label ?? componentName(member),
      option: index + 1,
    })));
    return intersectShapes(context, base, labelAlternatives(context.document, alternatives));
  }
  const properties = new Map(Object.entries(isObject(schema.properties) ? schema.properties : {}).map(([name, property]) => [name, [property]]));
  const shape = { properties, required: new Set(requiredFields(schema)), composedUnion: false };
  return hasImpossibleRequiredField(context, shape) ? [] : [shape];
}

function fieldSchema(document: JsonObject, constraints: JsonValue[]): JsonValue {
  if (constraints.length === 1) return constraints[0]!;
  const resolved = constraints.map((schema) => schemaObject(document, schema));
  const types = typeIntersection(resolved);
  const values = literalIntersection(constraints.flatMap((schema) => expandAllOf(document, schema)), types);
  const selected = values
    ? constraints.findLast((_, index) => literals(resolved[index]!)?.length === values.length) ?? { enum: values }
    : constraints.findLast((schema, index) => {
      const target = resolved[index]!;
      return ["type", "anyOf", "oneOf"].some((key) => Object.hasOwn(target, key)) ||
        (componentName(schema) !== undefined && ["properties", "allOf", "items"].some((key) => Object.hasOwn(target, key)));
    }) ?? constraints.at(-1)!;
  if (!isObject(selected)) return selected;
  const description = selected.description ?? schemaObject(document, selected).description ??
    constraints.map((schema, index) => isObject(schema) ? schema.description ?? resolved[index]!.description : undefined)
      .findLast((value) => typeof value === "string");
  const displayTypes = types?.filter((type) => type !== "integer" || !types.includes("number"));
  const selectedTarget = schemaObject(document, selected);
  const selectedTypes = typeIntersection([selectedTarget]);
  const selectedIsScalarReference = componentName(selected) !== undefined &&
    !Object.hasOwn(selectedTarget, "enum") &&
    selectedTypes?.every((type) => ["boolean", "integer", "null", "number", "string"].includes(type));
  const displaySchema = selectedIsScalarReference && displayTypes?.length
    ? { ...selectedTarget, type: displayTypes.length === 1 ? displayTypes[0]! : displayTypes }
    : selected;
  return {
    ...displaySchema,
    ...(description === undefined ? {} : { description }),
    ...(values || displaySchema.type === undefined || !displayTypes?.length ? {} :
      { type: displayTypes.length === 1 ? displayTypes[0]! : displayTypes }),
  };
}

interface SchemaField {
  name: string;
  schema: JsonValue;
  required: boolean;
}

interface SchemaBranch {
  label?: string;
  fallback?: string;
  composedUnion: boolean;
  fields: SchemaField[];
}

export function schemaBranches(
  document: JsonObject,
  schema: JsonValue | undefined,
  { operationId, schemaName }: { operationId: string; schemaName: string },
): SchemaBranch[] {
  const context = { document, location: `${operationId} (schema ${componentName(schema) ?? schemaName})` };
  return (objectShapes(context, schema) ?? []).map(({ label, fallback, composedUnion, properties, required }) => ({
    ...(label === undefined ? {} : { label }),
    ...(fallback === undefined ? {} : { fallback }),
    composedUnion,
    fields: [...properties].flatMap(([name, constraints]) =>
      couldIntersect(context, constraints) ? [{ name, schema: fieldSchema(document, constraints), required: required.has(name) }] : []),
  }));
}
