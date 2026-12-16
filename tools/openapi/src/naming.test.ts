import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import test from "node:test";

import {
  checkContractNaming,
  checkRustNaming,
  checkTypeScriptNaming,
  componentNameProblems,
  SCHEMA_DOMAIN_NOUNS,
  countViolations,
  formatViolation,
  nominalKind,
  renderNamingReport,
} from "./naming.js";
import { repositoryRoot, type JsonObject } from "./shared.js";

const fixture = (name: string): JsonObject =>
  JSON.parse(readFileSync(resolve(repositoryRoot, `tools/openapi/fixtures/naming/${name}.json`), "utf8")) as JsonObject;

test("a contract that names every nominal schema passes the contract check", () => {
  const report = checkContractNaming(fixture("named"));
  assert.deepEqual(report.violations, []);
  assert.equal(report.operations, 7);
  assert.equal(report.components, 20);
});

test("an unnamed contract fails with pointers and owning operations", () => {
  const { violations } = checkContractNaming(fixture("unnamed"));
  const summary = violations.map(({ rule, pointer, operations }) => `${rule} ${pointer} ${operations.join(",")}`).sort();
  assert.deepEqual(summary, [
    "component-name /components/schemas/Photon20260701_Widget createWidget,getWidget,listWidgets",
    "component-name /components/schemas/PhotonProblem_NOT_AUTHENTICATED_401 listWidgets",
    "component-name /components/schemas/Shared_0ab1d08dd35d1f91 createWidget,getWidget,listWidgets",
    "component-name /components/schemas/WidgetIdSchema createWidget,getWidget,listWidgets",
    "component-name /components/schemas/__schema0 createWidget",
    "inline-body-root /paths/~1v1~1widgets/get/responses/200/content/application~1json/schema listWidgets",
    "inline-body-root /paths/~1v1~1widgets/post/requestBody/content/application~1json/schema createWidget",
    "inline-body-root /paths/~1v1~1widgets/post/responses/409/content/application~1problem+json/schema createWidget",
    "inline-enum /components/schemas/Photon20260701_Widget/properties/status createWidget,getWidget,listWidgets",
    "inline-enum /paths/~1v1~1widgets/get/parameters/0/schema listWidgets",
    "inline-object /components/schemas/Photon20260701_Widget/properties/owner/anyOf/0 createWidget,getWidget,listWidgets",
    "inline-union-member /paths/~1v1~1widgets/post/responses/409/content/application~1problem+json/schema/oneOf/0 createWidget",
    "inline-union-member /paths/~1v1~1widgets/post/responses/409/content/application~1problem+json/schema/oneOf/1 createWidget",
  ]);
  // An unreachable component is not part of the public surface.
  assert.ok(!violations.some((violation) => violation.name === "input__Unused"));
  const report = renderNamingReport("Contract names", violations);
  assert.match(report, /13 naming violations/);
  assert.match(report, /\| `contract\/inline-body-root` \| 3 \|/);
});

test("each unnamed position suggests the name the location rule gives it", () => {
  const { violations } = checkContractNaming(fixture("unnamed"));
  // Error bodies, members of an unnamed union and names the convention rejects
  // (here: below a component named Photon20260701_Widget) get no suggestion.
  const suggested = violations.filter((violation) => violation.rule !== "component-name").map(({ pointer, suggestion }) => `${pointer} ${suggestion ?? "-"}`).sort();
  assert.deepEqual(suggested, [
    "/components/schemas/Photon20260701_Widget/properties/owner/anyOf/0 -",
    "/components/schemas/Photon20260701_Widget/properties/status -",
    "/paths/~1v1~1widgets/get/parameters/0/schema ListWidgetsOrder",
    "/paths/~1v1~1widgets/get/responses/200/content/application~1json/schema ListWidgetsResponse",
    "/paths/~1v1~1widgets/post/requestBody/content/application~1json/schema CreateWidgetRequest",
    "/paths/~1v1~1widgets/post/responses/409/content/application~1problem+json/schema -",
    "/paths/~1v1~1widgets/post/responses/409/content/application~1problem+json/schema/oneOf/0 -",
    "/paths/~1v1~1widgets/post/responses/409/content/application~1problem+json/schema/oneOf/1 -",
  ]);
});

test("a suggestion is a name the convention accepts, for a single media schema", () => {
  const object = (properties: JsonObject): JsonObject => ({ type: "object", properties });
  const document: JsonObject = {
    openapi: "3.1.0",
    info: { title: "Suggestions", version: "1" },
    paths: {
      "/v1/orders/{id}": {
        get: {
          operationId: "getOrder",
          responses: {
            "200": {
              description: "OK",
              content: {
                "application/json": { schema: object({ id: { type: "string" } }) },
                "application/xml": { schema: object({ id: { type: "string" }, xml: { type: "boolean" } }) },
              },
            },
          },
        },
        put: {
          operationId: "putOrder",
          requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Order" } } } },
          responses: { "204": { description: "Updated" } },
        },
      },
    },
    components: { schemas: { Order: object({ schema: object({ version: { type: "string" } }), address: object({ city: { type: "string" } }) }) } },
  };
  const suggestions = Object.fromEntries(checkContractNaming(document).violations.map(({ pointer, suggestion }) => [pointer, suggestion]));
  assert.deepEqual(suggestions, {
    "/components/schemas/Order/properties/address": "OrderAddress",
    // OrderSchema breaks the convention (Schema suffix).
    "/components/schemas/Order/properties/schema": undefined,
    "/paths/~1v1~1orders~1{id}/get/responses/200/content/application~1json/schema": undefined,
    "/paths/~1v1~1orders~1{id}/get/responses/200/content/application~1xml/schema": undefined,
  });
});

test("suggested names follow properties, array items, map values, union tags and parameters", () => {
  const object = (properties: JsonObject): JsonObject => ({ type: "object", properties });
  const json = (schema: JsonObject): JsonObject => ({ content: { "application/json": { schema } } });
  const document: JsonObject = {
    openapi: "3.1.0",
    info: { title: "Suggestions", version: "1" },
    paths: {
      "/v1/orders": {
        post: {
          operationId: "createOrder",
          parameters: [
            { $ref: "#/components/parameters/Region" },
            { name: "x-trace-mode", in: "header", schema: { type: "string", enum: ["on", "off"] } },
          ],
          requestBody: json(object({
            lines: { type: "array", items: object({ sku: { type: "string" } }) },
            labels: { type: "object", additionalProperties: object({ color: { type: "string" } }) },
            payment: {
              oneOf: [
                object({ type: { const: "card" }, last4: { type: "string" } }),
                object({ type: { const: "bank_transfer" }, iban: { type: "string" } }),
              ],
            },
          })),
          // Two success bodies: neither is the operation's only response.
          responses: {
            "200": { description: "Updated", ...json(object({ id: { type: "string" } })) },
            "201": { description: "Created", ...json(object({ id: { type: "string" } })) },
          },
        },
      },
    },
    components: { parameters: { Region: { name: "region", in: "query", schema: { type: "string", enum: ["us", "eu"] } } } },
  };
  const { violations } = checkContractNaming(document);
  const body = "/paths/~1v1~1orders/post/requestBody/content/application~1json/schema";
  const responses = "/paths/~1v1~1orders/post/responses";
  assert.deepEqual(violations.map(({ rule, pointer, suggestion }) => `${rule} ${pointer} ${suggestion ?? "-"}`).sort(), [
    "inline-body-root /paths/~1v1~1orders/post/requestBody/content/application~1json/schema CreateOrderRequest",
    `inline-body-root ${responses}/200/content/application~1json/schema -`,
    `inline-body-root ${responses}/201/content/application~1json/schema -`,
    "inline-enum /components/parameters/Region/schema Region",
    "inline-enum /paths/~1v1~1orders/post/parameters/1/schema CreateOrderXTraceMode",
    `inline-object ${body}/properties/labels/additionalProperties CreateOrderRequestLabelsValue`,
    `inline-object ${body}/properties/lines/items CreateOrderRequestLinesItem`,
    `inline-union ${body}/properties/payment CreateOrderRequestPayment`,
    `inline-union-member ${body}/properties/payment/oneOf/0 CreateOrderRequestPaymentCard`,
    `inline-union-member ${body}/properties/payment/oneOf/1 CreateOrderRequestPaymentBankTransfer`,
  ].sort());
  const item = violations.find(({ suggestion }) => suggestion === "CreateOrderRequestLinesItem");
  assert.equal(
    formatViolation(item!),
    `[contract/inline-object] ${body}/properties/lines/items: inline object (array item) must be a $ref to a named component; suggested name CreateOrderRequestLinesItem (operations: createOrder)`,
  );
});

test("the contract rules import nothing, so they can be packaged on their own", () => {
  const source = readFileSync(resolve(repositoryRoot, "tools/openapi/src/contract-naming.ts"), "utf8");
  assert.doesNotMatch(source, /^\s*import\b|\bfrom\s*["']|\brequire\(|\bimport\(/m);
});

for (const key of ["x-photon-union", "x-photon-extension"] as const) test(`an open-union fallback component (${key}) is part of the public surface`, () => {
  const member = key === "x-photon-union" ? "unknown" : "fallback";
  const ref = (name: string) => ({ $ref: `#/components/schemas/${name}` });
  const status = (value: string) => ({
    type: "object",
    additionalProperties: false,
    properties: { platform: { type: "string" }, status: { const: value } },
    required: ["platform", "status"],
  });
  const document: JsonObject = {
    openapi: "3.1.0",
    info: { title: "Fallback", version: "1" },
    paths: {
      "/v1/messages": {
        get: {
          operationId: "listMessages",
          responses: { "200": { description: "OK", content: { "application/json": { schema: ref("Message") } } } },
        },
      },
    },
    components: {
      schemas: {
        Message: {
          anyOf: [ref("SmsMessage")],
          [key]: { discriminator: "platform", [member]: "#/$defs/UnknownMessage" },
        },
        SmsMessage: { ...status("sent"), properties: { platform: { const: "sms" }, content: ref("Content") } },
        // Reached only through the fallback: its inline members need names.
        UnknownMessage: { oneOf: [status("received"), status("failed")] },
        Content: { anyOf: [ref("TextContent")], [key]: { [member]: "#/$defs/UnknownContent" } },
        TextContent: { type: "object", properties: { text: { type: "string" } } },
        // Resolved like tools/release/public-contract.mjs: a "_"-separated suffix.
        Photon20260701_UnknownContent: { type: "object", properties: { type: { type: "string" } } },
        Unreached: { oneOf: [status("a"), status("b")] },
      },
    },
  };
  const { violations } = checkContractNaming(document);
  assert.deepEqual(
    violations.map(({ rule, pointer, operations }) => `${rule} ${pointer} ${operations.join(",")}`).sort(),
    [
      "component-name /components/schemas/Photon20260701_UnknownContent listMessages",
      "inline-union-member /components/schemas/UnknownMessage/oneOf/0 listMessages",
      "inline-union-member /components/schemas/UnknownMessage/oneOf/1 listMessages",
    ],
  );

  const schemas = (document.components as JsonObject).schemas as JsonObject;
  delete schemas.Photon20260701_UnknownContent;
  const unresolved = checkContractNaming(document).violations.filter(({ rule }) => rule === "unresolved-reference");
  assert.deepEqual(unresolved.map(({ name }) => name), ["UnknownContent"]);
});

test("x-photon-union is read before x-photon-extension, and may name the component itself", () => {
  const ref = (name: string) => ({ $ref: `#/components/schemas/${name}` });
  const document: JsonObject = {
    openapi: "3.1.0",
    info: { title: "Fallback", version: "1" },
    paths: {
      "/v1/messages": {
        get: {
          operationId: "listMessages",
          responses: { "200": { description: "OK", content: { "application/json": { schema: ref("Message") } } } },
        },
      },
    },
    components: {
      schemas: {
        Message: {
          anyOf: [ref("SmsMessage")],
          "x-photon-union": { discriminator: "platform", unknown: "#/components/schemas/unknown_message" },
          "x-photon-extension": { discriminator: "platform", fallback: "#/$defs/NoSuchMessage" },
        },
        SmsMessage: { type: "object", properties: { platform: { const: "sms" } } },
        unknown_message: { type: "object", properties: { platform: { type: "string" } } },
      },
    },
  };
  const { violations } = checkContractNaming(document);
  assert.deepEqual(violations.map(({ rule, pointer }) => `${rule} ${pointer}`), [
    "component-name /components/schemas/unknown_message",
  ]);
});

test("component names follow the convention", () => {
  for (const name of ["Widget", "ProjectId", "TenDlcBrand", "OAuthClient", "CreateProjectConflictProblem", "E164PhoneNumber"]) {
    assert.deepEqual(componentNameProblems(name), [], name);
  }
  // Documented exception: the schema document is the domain concept.
  assert.deepEqual([...SCHEMA_DOMAIN_NOUNS], ["WebhookEventSchema"]);
  assert.deepEqual(componentNameProblems("WebhookEventSchema"), []);
  // The exception is exact: similar names and every other rule still apply.
  assert.ok(componentNameProblems("WebhookEventIdSchema").some((message) => /`Schema`\/`IdSchema` suffix/.test(message)));
  assert.ok(componentNameProblems("WebhookSchema").some((message) => /`Schema`\/`IdSchema` suffix/.test(message)));
  const expectations: [string, RegExp][] = [
    ["input__Widget", /direction prefix/],
    ["output__Photon20260701_Message", /dated prefix/],
    ["Photon20260701_Shared_46aa108ba50d9cf9", /hash name `Shared_<hash>`/],
    ["Schema_68b0acb5___schema0", /hash name `Schema_<hash>`/],
    ["__schema0", /zod default id/],
    ["Authorization_Problem_INSUFFICIENT_SCOPE_403", /status-coded problem/],
    ["PhotonProblem_FORBIDDEN_403", /status-coded problem/],
    ["ProjectIdSchema", /`Schema`\/`IdSchema` suffix/],
    ["MessageAccepted0", /trailing number/],
    ["WidgetDeadbeef12", /hash-like/],
    ["widget", /not PascalCase/],
  ];
  for (const [name, problem] of expectations) {
    assert.ok(componentNameProblems(name).some((message) => problem.test(message)), `${name}: ${componentNameProblems(name).join("; ")}`);
  }
});

test("scalars, scalar arrays, maps and nullable references need no name", () => {
  for (const schema of [
    { type: "string", format: "date-time" },
    { type: ["string", "null"] },
    { const: "widget.created" },
    { type: "array", items: { type: "string" } },
    { type: "object", additionalProperties: { type: "string" } },
    { type: "object" },
    { anyOf: [{ $ref: "#/components/schemas/Widget" }, { type: "null" }] },
    { allOf: [{ $ref: "#/components/schemas/Widget" }], description: "The widget." },
    { $ref: "#/components/schemas/Widget", description: "The widget." },
    true,
  ]) {
    assert.equal(nominalKind(schema as JsonObject), undefined, JSON.stringify(schema));
  }
  assert.equal(nominalKind({ type: "object", properties: { a: { type: "string" } } }), "object");
  assert.equal(nominalKind({ type: "object", additionalProperties: false }), "object");
  assert.equal(nominalKind({ type: "string", enum: ["a"] }), "enum");
  assert.equal(nominalKind({ oneOf: [{ type: "string" }, { type: "integer" }] }), "union");
  assert.equal(nominalKind({ allOf: [{ $ref: "#/components/schemas/A" }, { $ref: "#/components/schemas/B" }] }), "intersection");
});

test("TypeScript names must be components, their read-only splits or operation-derived", () => {
  const named = fixture("named");
  const types = [
    "export type ClientOptions = {};",
    "export type Widget = {};",
    "export type WidgetWritable = {};",
    "export type ValidationIssueLocation = 'body';",
    "export type ListWidgetsData = {};",
    "export type ListWidgetsErrors = {};",
    "export type ListWidgetsError = {};",
    "export type ListWidgetsResponses = {};",
    "export type ListWidgetsResult = {};",
    // A contract component named like the operation keeps its name.
    "export type CountWidgetsResponse = {};",
    "export type CountWidgetsResult = {};",
    "export const SortOrder = { ASC: 'asc' } as const;",
  ].join("\n");
  const zod = [
    "export const zWidget = z.object({});",
    "export type WidgetZodInput = z.input<typeof zWidget>;",
    "export type WidgetWritableZodOutput = z.output<typeof zWidget>;",
    "export const zListWidgetsQuery = z.object({});",
    "export const zCreateWidgetBody = z.object({});",
    "export const zGetWidgetPath = z.object({});",
    "export const zListWidgetsResult = z.object({});",
    "export type listWidgetsResultZodOutput = z.output<typeof zListWidgetsResult>;",
  ].join("\n");
  assert.deepEqual(checkTypeScriptNaming(named, [
    { file: "packages/typescript/src/generated/types.gen.ts", text: types },
    { file: "packages/typescript/src/generated/zod.gen.ts", text: zod },
  ]), []);
  const positional = [
    "export type ListWidgetsResponse200ApplicationJson = {};",
    "export type CreateWidgetRequestApplicationJson = {};",
    "export type CountWidgetsResponse2 = {};",
    // Hey API's default name for the success-body union: configured away.
    "export type GetWidgetResponse = {};",
    "export type ListWidgetsDataWritable = {};",
    "export type Photon20260701WidgetOwner = {};",
  ].join("\n");
  const found = checkTypeScriptNaming(named, [{ file: "packages/typescript/src/generated/types.gen.ts", text: positional }]);
  // Component names keep their exact spelling, including runs of capitals.
  const acronyms = structuredClone(named);
  const schemas = (acronyms.components as JsonObject).schemas as JsonObject;
  schemas.AuthorizedOAuthApplication = { type: "object", properties: {} };
  schemas.WebhookM2MConfiguration = { type: "object", properties: {} };
  const exact = [
    "export type AuthorizedOAuthApplication = {};",
    "export type WebhookM2MConfigurationWritable = {};",
  ].join("\n");
  const exactZod = [
    "export const zAuthorizedOAuthApplication = z.object({});",
    "export type AuthorizedOAuthApplicationZodInput = z.input<typeof zAuthorizedOAuthApplication>;",
    "export const zWebhookM2MConfiguration = z.object({});",
    "export type WebhookM2MConfigurationZodOutput = z.output<typeof zWebhookM2MConfiguration>;",
  ].join("\n");
  assert.deepEqual(checkTypeScriptNaming(acronyms, [
    { file: "packages/typescript/src/generated/types.gen.ts", text: exact },
    { file: "packages/typescript/src/generated/zod.gen.ts", text: exactZod },
  ]), []);
  const recased = checkTypeScriptNaming(acronyms, [
    { file: "packages/typescript/src/generated/types.gen.ts", text: "export type AuthorizedOauthApplication = {};\nexport type WebhookM2mConfigurationWritable = {};\nexport type widget = {};" },
    { file: "packages/typescript/src/generated/zod.gen.ts", text: "export const zWebhookM2mConfiguration = z.object({});\nexport type webhookM2MConfigurationZodInput = z.input<typeof zWebhookM2MConfiguration>;" },
  ]);
  assert.deepEqual(recased.map(({ rule, name }) => [rule, name]), [
    ["component-case", "AuthorizedOauthApplication"],
    ["component-case", "WebhookM2mConfigurationWritable"],
    ["component-case", "widget"],
    ["component-case", "zWebhookM2mConfiguration"],
    ["component-case", "webhookM2MConfigurationZodInput"],
  ]);
  assert.match(recased[0]!.message, /changes the spelling of contract component AuthorizedOAuthApplication/);
  assert.deepEqual(found.map(({ rule, name, operations }) => [rule, name, operations]), [
    ["hoisted-root", "ListWidgetsResponse200ApplicationJson", ["listWidgets"]],
    ["hoisted-root", "CreateWidgetRequestApplicationJson", ["createWidget"]],
    ["unnamed-type", "CountWidgetsResponse2", []],
    ["unnamed-type", "GetWidgetResponse", []],
    ["writable-without-component", "ListWidgetsDataWritable", ["listWidgets"]],
    ["unnamed-type", "Photon20260701WidgetOwner", []],
  ]);
});

test("a top-level Rust item named after its operation passes beside a component spelled with the operation's acronym", () => {
  const contract: JsonObject = {
    openapi: "3.1.0",
    paths: { "/clients": { post: { operationId: "createM2MClient" } } },
    components: { schemas: { CreateM2MClientResponse: { type: "object" } } },
  };
  const source = [
    "pub mod types {",
    "    pub struct CreateM2MClientResponse {}",
    "}",
    "pub struct CreateM2mClientParams {}",
    "pub enum CreateM2mClientResponse {}",
    "pub enum CreateM2mClientError {}",
  ].join("\n");
  assert.deepEqual(checkRustNaming(contract, source), []);
  const recased = source.replace("    pub struct CreateM2MClientResponse {}", "    pub struct CreateM2mClientResponse {}");
  assert.deepEqual(checkRustNaming(contract, recased).map(({ rule, name }) => [rule, name]), [
    ["component-case", "CreateM2mClientResponse"],
  ]);
});

test("Rust names must be components or operation-derived; positional items fail", () => {
  const named = fixture("named");
  const clean = [
    "mod support {",
    "    pub struct Internal {}",
    "}",
    "pub mod types {",
    "    pub struct Widget {",
    "        pub id: String,",
    "    }",
    "    pub enum WidgetEvent {",
    "        WidgetCreatedEvent(Box<WidgetCreatedEvent>),",
    "    }",
    "    pub use self::Widget as WidgetOwner;",
    "}",
    "pub struct ListWidgetsParams {}",
    "pub struct ListWidgetsStatus200Headers {}",
    "pub use self::ListWidgetsStatus200Headers as GetWidgetStatus200Headers;",
    // A `default` response's headers.
    "pub use self::ListWidgetsStatus200Headers as GetWidgetDefaultHeaders;",
    // The path parameters of a method that takes two or more, by name.
    "pub struct GetWidgetPath {}",
    "pub enum GetWidgetError {}",
    "pub type CountWidgetsError = ();",
    "pub struct Client {}",
  ].join("\n");
  assert.deepEqual(checkRustNaming(named, clean), []);
  // Component names are spelled exactly: a case change fails.
  const recased = clean.replace("pub struct Widget {", "pub struct WIDGET {");
  assert.deepEqual(checkRustNaming(named, recased).map(({ rule, name }) => [rule, name]), [["component-case", "WIDGET"]]);
  const positional = [
    "pub mod types {",
    "    pub type Widgetname = String;",
    "    pub type WidgetPageitems = Vec<Widget>;",
    "    pub type WidgetIdC5b75d45 = String;",
    "    pub enum WidgetEventVariant1kind {",
    "    }",
    "    pub enum SortOrderOrUnknown {",
    "        Variant0(String),",
    "    }",
    "    pub struct Widgetlabels {",
    "    }",
    "}",
    "pub mod servers {",
    "    pub struct Server0 {}",
    "}",
    "pub struct ListWidgetsResponse200ApplicationJsonOwner {}",
  ].join("\n");
  const found = checkRustNaming(named, positional);
  assert.deepEqual(found.map(({ rule, name }) => [rule, name]), [
    ["scalar-alias", "Widgetname"],
    ["position-alias", "WidgetPageitems"],
    ["hash-suffix", "WidgetIdC5b75d45"],
    ["variant-index", "WidgetEventVariant1kind"],
    ["unnamed-type", "SortOrderOrUnknown"],
    ["variant-index", "SortOrderOrUnknown::Variant0"],
    ["unnamed-type", "Widgetlabels"],
    ["server-index", "servers::Server0"],
    ["unnamed-type", "ListWidgetsResponse200ApplicationJsonOwner"],
  ]);
  assert.deepEqual(countViolations(found), {
    "rust/hash-suffix": 1,
    "rust/position-alias": 1,
    "rust/scalar-alias": 1,
    "rust/server-index": 1,
    "rust/unnamed-type": 3,
    "rust/variant-index": 2,
  });
});
