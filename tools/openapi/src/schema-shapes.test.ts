import assert from "node:assert/strict";
import test from "node:test";
import { schemaBranches } from "./schema-shapes.js";
import { isObject, type JsonObject, type JsonValue } from "./shared.js";

const ref = (name: string): JsonObject => ({ $ref: `#/components/schemas/${name}` });

test("composed schemas keep compatible platforms and each status's required fields", () => {
  const content = (type: string): JsonObject => ({ properties: { type: { const: type } }, required: ["type"] });
  const message = (platform: string, status: string, body: string): JsonObject => ({
    properties: {
      platform: { const: platform }, status: { const: status }, content: ref(body),
      acceptance: status === "accepted" ? { type: "object" } : { not: {} },
      failure: status === "failed" ? { type: "object" } : false,
    },
    required: ["platform", "status", "content", ...(status === "accepted" ? ["acceptance"] : []), ...(status === "failed" ? ["failure"] : [])],
  });
  const dispatched = (type: string): JsonObject => ({
    allOf: [ref("Message"), { properties: { status: { const: "dispatched" }, content: ref(type) }, required: ["status", "content"] }],
  });
  const document: JsonObject = { components: { schemas: {
    TypingContent: content("space.typing.update"),
    ShareContent: content("space.profile.share"),
    DispatchContent: { anyOf: [ref("TypingContent"), ref("ShareContent")] },
    DispatchedImessage: message("imessage", "dispatched", "DispatchContent"),
    AcceptedImessage: message("imessage", "accepted", "DispatchContent"),
    FailedImessage: message("imessage", "failed", "DispatchContent"),
    DispatchedWhatsapp: message("whatsapp", "dispatched", "DispatchContent"),
    DispatchedTelegram: message("telegram", "dispatched", "TypingContent"),
    Imessage: { oneOf: ["DispatchedImessage", "AcceptedImessage", "FailedImessage"].map(ref) },
    Message: { anyOf: ["Imessage", "DispatchedWhatsapp", "DispatchedTelegram"].map(ref) },
    Lookup: { allOf: [ref("Message"), { properties: { platform: { enum: ["imessage", "telegram"] } } }] },
    DispatchedReference: { ...ref("Message"), properties: { status: { const: "dispatched" } } },
    Share: dispatched("ShareContent"),
    Typing: dispatched("TypingContent"),
    SingleShare: { allOf: [ref("Share"), { properties: { platform: { const: "imessage" } } }] },
  } } };

  for (const [schemaName, expected] of [
    ["Lookup", ["imessage/dispatched", "imessage/accepted/acceptance", "imessage/failed/failure", "telegram/dispatched"]],
    ["DispatchedReference", ["imessage/dispatched", "whatsapp/dispatched", "telegram/dispatched"]],
    ["Share", ["imessage/dispatched", "whatsapp/dispatched"]],
    ["Typing", ["imessage/dispatched", "whatsapp/dispatched", "telegram/dispatched"]],
    ["SingleShare", ["imessage/dispatched"]],
  ] as const) {
    const branches = schemaBranches(document, ref(schemaName), { operationId: "getMessage", schemaName });
    const actual = branches.map(({ fields }) => ["platform", "status", "acceptance", "failure"].flatMap((name) => {
      const field = fields.find((field) => field.name === name);
      if (!field) return [];
      if (!field.required) return [`optional ${name}`];
      return [isObject(field.schema) && "const" in field.schema ? field.schema.const : name];
    }).join("/"));
    assert.deepEqual(actual, expected, schemaName);
  }
});

test("a composed false field is omitted if optional and rules out its branch if required", () => {
  const schema = { properties: { name: { type: "string" }, failure: { allOf: [false] } } };
  const context = { operationId: "lookup", schemaName: "Response" };
  const [branch] = schemaBranches({}, schema, context);
  assert.deepEqual(branch?.fields.map(({ name }) => name), ["name"]);
  assert.deepEqual(schemaBranches({}, { ...schema, required: ["failure"] }, context), []);
});

test("required field intersections reject incompatible types and keep numeric subtypes", () => {
  const context = { operationId: "lookup", schemaName: "Response" };
  const field = (type: string | string[]) => ({ properties: { id: { type } }, required: ["id"] });
  assert.deepEqual(schemaBranches({}, { allOf: [field("string"), field("integer")] }, context), []);
  const [numeric] = schemaBranches({}, { allOf: [field("integer"), field("number")] }, context);
  assert.equal(isObject(numeric?.fields[0]?.schema) && numeric.fields[0].schema.type, "integer");
  const [nullable] = schemaBranches({}, { allOf: [field(["null", "string"]), field(["integer", "null"])] }, context);
  assert.equal(isObject(nullable?.fields[0]?.schema) && nullable.fields[0].schema.type, "null");
});

test("field intersections apply literal constraints inside compositions", () => {
  const context = { operationId: "lookup", schemaName: "Response" };
  const [branch] = schemaBranches({}, {
    allOf: [
      { properties: { status: { enum: ["queued", "sent"] } }, required: ["status"] },
      { properties: { status: { allOf: [{ const: "sent" }] } }, required: ["status"] },
    ],
  }, context);
  assert.deepEqual(branch?.fields[0]?.schema, { enum: ["sent"] });
});

test("required field intersections render the effective scalar when references are selected", () => {
  const document: JsonObject = { components: { schemas: {
    IntegerId: { type: "integer" },
    NumberId: { type: "number" },
  } } };
  const context = { operationId: "lookup", schemaName: "Response" };
  const refField = (name: string) => ({ properties: { id: ref(name) }, required: ["id"] });
  const [branch] = schemaBranches(document, {
    allOf: [refField("IntegerId"), refField("NumberId")],
  }, context);
  assert.deepEqual(branch?.fields[0]?.schema, { type: "integer" });
});

test("required field intersections use own constraints for constructor", () => {
  const context = { operationId: "lookup", schemaName: "Response" };
  const schema: JsonObject = { allOf: [
    { properties: { id: { type: "string" } }, required: ["id"] },
    { properties: { constructor: { type: "integer" } }, required: ["constructor"] },
  ] };
  const [branch] = schemaBranches({}, schema, context);
  assert.deepEqual(branch?.fields.map(({ name, required }) => [name, required]), [["id", true], ["constructor", true]]);
  const [withoutDefinition] = schemaBranches({}, { type: "object", required: ["constructor"] }, context);
  assert.deepEqual(withoutDefinition?.fields, []);
});

test("inline variant labels distinguish sibling constants and fall back to option numbers", () => {
  const context = { operationId: "lookup", schemaName: "Response" };
  const variant = (status: string) => ({ properties: { platform: { const: "imessage" }, status: { const: status } } });
  const labels = (schema: JsonObject) => schemaBranches({}, schema, context).map(({ label }) => label);
  assert.deepEqual(labels({ oneOf: [variant("accepted"), variant("failed")] }), ['status: "accepted"', 'status: "failed"']);
  assert.deepEqual(labels({ anyOf: [variant("accepted"), variant("accepted")] }), ["Option 1", "Option 2"]);
});

test("an object alternative with no fields permits the base shape", () => {
  const context = { operationId: "lookup", schemaName: "Response" };
  const base = { type: "object", properties: { id: { type: "string" } }, required: ["id"] };
  const intersect = (alternative: JsonValue) => schemaBranches({}, {
    allOf: [base, { anyOf: [{ properties: { id: false } }, alternative] }],
  }, context);
  for (const alternative of [{ type: "object" }, {}, true]) {
    assert.deepEqual(intersect(alternative)[0]?.fields, [{ name: "id", schema: { type: "string" }, required: true }]);
  }
  assert.deepEqual(intersect({ type: "string" }), []);
  assert.deepEqual(intersect(false), []);
});

test("constraint-only schema members retain the field type and description", () => {
  const context = { operationId: "lookup", schemaName: "Response" };
  const document: JsonObject = { components: { schemas: { NonEmpty: { minLength: 1 } } } };
  const declared = { properties: { id: { type: "string", description: "The resource ID." } }, required: ["id"] };
  for (const constraint of [{ minLength: 1 }, ref("NonEmpty"), { allOf: [ref("NonEmpty")] }]) {
    const [branch] = schemaBranches(document, { allOf: [declared, { properties: { id: constraint } }] }, context);
    const field = branch?.fields[0]?.schema;
    assert.ok(isObject(field));
    assert.equal(field.type, "string");
    assert.equal(field.description, "The resource ID.");
  }
});

test("a reference with siblings still fits at the composition depth limit", () => {
  const leaf = { properties: { name: { type: "string" } }, required: ["name"] };
  const document: JsonObject = { components: { schemas: { Widget: leaf } } };
  const schema = Array.from({ length: 6 }).reduce<JsonValue>(
    (nested) => ({ allOf: [nested] }),
    { ...ref("Widget"), description: "The requested widget." },
  );
  const [branch] = schemaBranches(document, schema, { operationId: "lookup", schemaName: "Response" });
  assert.deepEqual(branch?.fields, [{ name: "name", schema: { type: "string" }, required: true }]);
});

test("too-deep schema composition reports the operation and component instead of guessing", () => {
  const deep = Array.from({ length: 8 }).reduce<JsonValue>((schema) => ({ allOf: [schema] }), { const: "current" });
  const constrained = (field: JsonValue): JsonObject => ({ properties: { kind: field }, required: ["kind"] });
  const document: JsonObject = { components: { schemas: {
    DeepBranch: { allOf: [deep, constrained({ const: "current" })] },
    DeepField: { allOf: [constrained(deep), constrained({ const: "current" })] },
  } } };
  for (const schemaName of ["DeepBranch", "DeepField"]) {
    assert.throws(
      () => schemaBranches(document, ref(schemaName), { operationId: "lookup", schemaName: "200 response body" }),
      { message: new RegExp(`depth limit .* exceeded for lookup \\(schema ${schemaName}\\)`) },
    );
  }
});
