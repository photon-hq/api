import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { join, resolve } from "node:path";
import test from "node:test";
import { Webhook } from "standardwebhooks";
import {
  checkDelivery, collectExamples, createMock, DOCS_CONTRACT, extractBlocks, redirectBuilders, SKIP_MARKER, strictClients,
} from "./check-docs-examples.mjs";
import { webhookDeliveries } from "./docs-webhook-fixture.mjs";

/**
 * The contract the mock is tested on: the operations the guide's examples call
 * (GUIDE_OPERATIONS in check-docs-examples.mjs), with the credentials,
 * parameters, bodies and problems the tests below exercise. The check itself
 * answers from the public contract; these tests use this fixture instead, so a
 * production change to those operations cannot fail them.
 */
function fixture() {
  const schema = (name) => ({ $ref: `#/components/schemas/${name}` });
  const content = (media, name) => ({ content: { [media]: { schema: schema(name) } } });
  const returns = (name) => ({ description: name, ...content("application/json", name) });
  const fails = (name) => ({ description: name, ...content("application/problem+json", name) });
  const object = (properties, required = Object.keys(properties)) => ({ additionalProperties: false, properties, required, type: "object" });
  const problem = (code, status) => ({
    properties: { code: { const: code, type: "string" }, status: { const: status, type: "number" }, title: { type: "string" }, type: { type: "string" } },
    required: ["code", "status", "title", "type"], type: "object",
  });
  const text = { type: "string" };
  const timestamp = { format: "date-time", type: "string" };
  const id = (prefix) => ({ pattern: `^${prefix}_[0-7][0-9a-hjkmnp-tv-z]{25}$`, type: "string" });
  const path = (name, value = text) => ({ in: "path", name, required: true, schema: value });
  const idempotencyKey = { in: "header", name: "Idempotency-Key", required: false, schema: { maxLength: 255, minLength: 1, type: "string" } };
  const accountServiceKey = { accountServiceKey: [] };
  const projectApiKey = { projectApiKey: [] };
  const serviceIdentityBearer = { serviceIdentityBearer: [] };
  const unauthenticated = { 401: fails("NotAuthenticatedProblem") };
  const bearerScheme = { scheme: "bearer", type: "http" };
  return {
    openapi: "3.1.0",
    info: { title: "Guide operations", version: "2026-07-01" },
    paths: {
      "/v1/account": {
        get: { operationId: "getAccount", security: [accountServiceKey, { oauth2: ["account:read"] }], responses: { 200: returns("Account"), ...unauthenticated } },
      },
      "/v1/organizations/{organizationId}/projects": {
        get: {
          operationId: "listProjects", security: [accountServiceKey, serviceIdentityBearer],
          parameters: [
            path("organizationId"),
            { in: "query", name: "pageSize", schema: { maximum: 100, minimum: 1, type: "integer" } },
            { in: "query", name: "pageToken", schema: { minLength: 1, type: "string" } },
          ],
          responses: { 200: returns("ProjectPage"), 400: fails("ListProjectsBadRequestProblem"), ...unauthenticated },
        },
        post: {
          operationId: "createProject", security: [accountServiceKey, serviceIdentityBearer], parameters: [idempotencyKey, path("organizationId")],
          requestBody: { required: true, ...content("application/json", "CreateProjectRequest") },
          responses: { 201: returns("Project"), ...unauthenticated },
        },
      },
      "/v1/organizations/{organizationId}/projects/count": {
        get: {
          operationId: "countProjects", security: [accountServiceKey, serviceIdentityBearer], parameters: [path("organizationId")],
          responses: { 200: returns("ProjectCount"), ...unauthenticated },
        },
      },
      "/v1/projects/{projectId}": {
        get: {
          operationId: "getProject", security: [accountServiceKey, projectApiKey, serviceIdentityBearer], parameters: [path("projectId")],
          responses: { 200: returns("Project"), 404: fails("ProjectNotFoundProblem"), ...unauthenticated },
        },
      },
      "/v1/projects/{projectId}/webhooks/destinations": {
        post: {
          operationId: "createWebhookDestination", security: [accountServiceKey, projectApiKey, serviceIdentityBearer],
          parameters: [idempotencyKey, path("projectId", id("pho_prj"))],
          requestBody: { required: true, ...content("application/json", "CreateWebhookDestinationRequest") },
          responses: { 201: returns("CreateWebhookDestinationResponse"), ...unauthenticated },
        },
      },
      "/v1/projects/{projectId}/messages/{messageId}": {
        get: {
          operationId: "getMessage", security: [accountServiceKey, projectApiKey, serviceIdentityBearer],
          parameters: [path("projectId", id("pho_prj")), path("messageId", id("pho_msg"))],
          responses: { 200: returns("Message"), ...unauthenticated },
        },
      },
      "/v1/projects/{projectId}/spaces/{spaceId}/read": {
        post: {
          operationId: "markSpaceRead", security: [accountServiceKey, projectApiKey, serviceIdentityBearer, { oauth2: ["project:write"] }],
          parameters: [idempotencyKey, path("projectId", id("pho_prj")), path("spaceId", id("pho_spc"))],
          responses: { 204: { description: "Already read" }, 422: fails("MarkSpaceReadUnprocessableEntityProblem"), ...unauthenticated },
        },
      },
    },
    components: {
      schemas: {
        Account: object({ accountId: text, email: text }),
        CreateProjectRequest: object({
          name: { maxLength: 256, minLength: 1, type: "string" },
          slug: { maxLength: 63, minLength: 3, pattern: "^[a-z0-9]+(?:-[a-z0-9]+)*$", type: "string" },
        }, ["name"]),
        CreateWebhookDestinationRequest: object({
          apiVersion: { format: "date", type: "string" }, enabledEvents: { items: text, minItems: 1, type: "array" }, name: text, url: { format: "uri", type: "string" },
        }),
        CreateWebhookDestinationResponse: object({
          id: id("pho_whd"), name: text, signingSecret: text, url: { format: "uri", type: "string" },
        }),
        InvalidArgumentProblem: problem("INVALID_ARGUMENT", 400),
        InvalidPageTokenProblem: problem("INVALID_PAGE_TOKEN", 400),
        ListProjectsBadRequestProblem: { oneOf: [schema("InvalidArgumentProblem"), schema("InvalidPageTokenProblem")] },
        MarkSpaceReadUnprocessableEntityProblem: { oneOf: [schema("ValidationFailedProblem"), schema("OperationUnavailableProblem")] },
        Message: object({ id: id("pho_msg"), projectId: id("pho_prj") }),
        NotAuthenticatedProblem: problem("NOT_AUTHENTICATED", 401),
        OperationUnavailableProblem: problem("OPERATION_UNAVAILABLE", 422),
        Project: object({ createdAt: timestamp, name: text, organizationId: text, projectId: text, slug: text, updatedAt: timestamp }),
        ProjectCount: object({ count: { minimum: 0, type: "integer" } }),
        ProjectNotFoundProblem: problem("PROJECT_NOT_FOUND", 404),
        ProjectPage: object({ nextPageToken: { minLength: 1, type: "string" }, projects: { items: schema("Project"), type: "array" } }, ["projects"]),
        ValidationFailedProblem: problem("VALIDATION_FAILED", 422),
      },
      securitySchemes: {
        accountServiceKey: bearerScheme,
        oauth2: {
          flows: {
            authorizationCode: {
              authorizationUrl: "https://auth.example.test/authorize", scopes: { "account:read": "Read the account.", "project:write": "Change the project." },
              tokenUrl: "https://auth.example.test/token",
            },
          },
          type: "oauth2",
        },
        projectApiKey: bearerScheme,
        serviceIdentityBearer: bearerScheme,
      },
    },
  };
}

const { environment: ENVIRONMENT, answer, checkResponse } = createMock(fixture());

const page = `---
title: "Example"
---

<CodeGroup>
\`\`\`typescript TypeScript
console.log("ts");
\`\`\`

\`\`\`python Python
print("py")
\`\`\`
</CodeGroup>

\`\`\`sh
npm install
\`\`\`

${SKIP_MARKER}
\`\`\`ts
fragment(
\`\`\`

  \`\`\`rust Rust
  fn main() {}
  \`\`\`
`;

const bearer = (token) => ({ authorization: `Bearer ${token}` });
const accountKey = bearer(ENVIRONMENT.PHOTON_API_KEY);
const projectKey = bearer(ENVIRONMENT.PHOTON_PROJECT_API_KEY);
const serviceIdentityKey = bearer(ENVIRONMENT.PHOTON_SERVICE_IDENTITY_KEY);
const accessToken = bearer(ENVIRONMENT.PHOTON_ACCESS_TOKEN);
const projects = `/v1/organizations/${ENVIRONMENT.PHOTON_ORGANIZATION_ID}/projects`;
const json = { "content-type": "application/json" };
const createProject = (headers, body) => answer({ method: "POST", url: projects, headers: { ...json, ...headers }, body });

/** createProject without an Idempotency-Key, against the fixture with that header's `required` set as given. */
const createProjectWithoutKey = (required) => {
  const contract = fixture();
  const operation = contract.paths["/v1/organizations/{organizationId}/projects"].post;
  operation.parameters.find((parameter) => parameter.name === "Idempotency-Key").required = required;
  const mock = createMock(contract);
  return mock.answer({
    method: "POST", url: `/v1/organizations/${mock.environment.PHOTON_ORGANIZATION_ID}/projects`,
    headers: { ...json, ...bearer(mock.environment.PHOTON_API_KEY) }, body: '{"name":"Support","slug":"support"}',
  });
};

/** createProject without a slug, against the fixture with `slug` in its request body's `required` as given. */
const createProjectWithoutSlug = (required) => {
  const contract = fixture();
  const operation = contract.paths["/v1/organizations/{organizationId}/projects"].post;
  const schema = operation.requestBody.content["application/json"].schema;
  const body = schema.$ref ? contract.components.schemas[schema.$ref.split("/").at(-1)] : schema;
  body.required = [...(body.required ?? []).filter((name) => name !== "slug"), ...(required ? ["slug"] : [])];
  const mock = createMock(contract);
  return mock.answer({
    method: "POST", url: `/v1/organizations/${mock.environment.PHOTON_ORGANIZATION_ID}/projects`,
    headers: { ...json, ...bearer(mock.environment.PHOTON_API_KEY), "idempotency-key": "k" }, body: '{"name":"Support"}',
  });
};

test("every block of the language is checked, except other languages and skipped fragments", () => {
  assert.deepEqual(extractBlocks(page, "typescript"), [{ line: 6, code: 'console.log("ts");\n' }]);
  assert.deepEqual(extractBlocks(page, "python"), [{ line: 10, code: 'print("py")\n' }]);
  assert.deepEqual(extractBlocks(page, "rust"), [{ line: 24, code: "fn main() {}\n" }]);
  assert.throws(() => extractBlocks("```ts\nopen\n", "typescript"), /Unclosed code block/);
});

test("the mock answers from the public contract, also in the internal repository, whose own contract is staging's", () => {
  const root = resolve(import.meta.dirname, "../..");
  const path = existsSync(join(root, "public")) ? "public/openapi/openapi.json" : "openapi/openapi.json";
  assert.equal(DOCS_CONTRACT, join(root, path), `The mock does not answer from ${path}`);
});

test("the mock serves the guide's operations to the credentials their security requirements accept", () => {
  const anonymous = answer({ method: "GET", url: projects, headers: {} });
  assert.equal(anonymous.body.code, "NOT_AUTHENTICATED");
  // The example that sent it fails: no guide request goes without a credential its operation accepts.
  assert.equal(anonymous.rejected, "listProjects without a credential it accepts");
  assert.equal(answer({ method: "GET", url: `/v1/projects/${ENVIRONMENT.PHOTON_PROJECT_ID}`, headers: projectKey }).status, 200);
  assert.equal(answer({ method: "GET", url: projects, headers: projectKey }).unexpected, "listProjects with the projectApiKey credential");
  assert.equal(answer({ method: "GET", url: projects, headers: serviceIdentityKey }).status, 200);
  assert.equal(answer({ method: "GET", url: "/v1/account", headers: serviceIdentityKey }).unexpected, "getAccount with the serviceIdentityBearer credential");
  assert.equal(answer({ method: "GET", url: "/v1/account", headers: accessToken }).status, 200);
  assert.equal(answer({ method: "GET", url: projects, headers: accessToken }).unexpected, "listProjects with the oauth2 credential");
  assert.equal(answer({ method: "DELETE", url: projects, headers: accountKey }).unexpected, `DELETE ${projects}`);
});

test("the mock validates each request against its operation", () => {
  assert.equal(answer({ method: "GET", url: `${projects}?pageSize=100`, headers: accountKey }).status, 200);
  assert.equal(answer({ method: "GET", url: `${projects}?pageSize=0`, headers: accountKey }).unexpected, "listProjects request: query pageSize must be >= 1");
  assert.equal(answer({ method: "GET", url: `${projects}?limit=10`, headers: accountKey }).unexpected, "listProjects request: query limit is not a parameter");
  assert.equal(answer({ method: "GET", url: `${projects}?pageSize=100&pageSize=0`, headers: accountKey }).unexpected, "listProjects request: query pageSize is repeated");
  assert.equal(createProjectWithoutKey(false).status, 201);
  assert.equal(createProjectWithoutKey(true).unexpected, "createProject request: header Idempotency-Key is required");
  const body = '{"name":"Support","slug":"support"}';
  const keyed = { ...accountKey, "idempotency-key": "k" };
  assert.equal(createProjectWithoutSlug(true).unexpected, "createProject request: body/slug must have required property 'slug'");
  const derived = createProjectWithoutSlug(false);
  assert.equal(derived.status, 201);
  assert.equal(derived.body.name, "Support");
  assert.equal(typeof derived.body.slug, "string");
  assert.equal(createProject(keyed, "{").unexpected, "createProject request: the body is not JSON");
  assert.equal(createProject({ ...keyed, "content-type": "text/plain" }, body).unexpected,
    "createProject request: header Content-Type text/plain is not one of application/json");
  assert.equal(createProject({ ...keyed, "content-type": "application/json; charset=utf-8" }, body).status, 201);
  assert.equal(createProject(keyed, body).status, 201);
});

test("the guide's values are applied on top of the bodies the contract describes", () => {
  const first = answer({ method: "GET", url: `${projects}?pageSize=100`, headers: accountKey });
  assert.equal(first.body.nextPageToken, "page_2");
  const last = answer({ method: "GET", url: `${projects}?pageToken=${first.body.nextPageToken}`, headers: accountKey });
  assert.equal(last.status, 200);
  assert.equal(last.body.nextPageToken, undefined);
  assert.equal(answer({ method: "GET", url: `${projects}?pageToken=page_3`, headers: accountKey }).body.code, "INVALID_ARGUMENT");
  const created = createProject({ ...accountKey, "idempotency-key": "k" }, '{"name":"Support","slug":"support"}');
  assert.deepEqual([created.body.name, created.body.slug], ["Support", "support"]);
  assert.equal(answer({ method: "GET", url: `/v1/projects/${ENVIRONMENT.PHOTON_PROJECT_ID}`, headers: accountKey }).body.projectId, ENVIRONMENT.PHOTON_PROJECT_ID);
  assert.equal(answer({ method: "GET", url: "/v1/projects/pho_prj_00000000000000000000000000", headers: accountKey }).body.code, "PROJECT_NOT_FOUND");
});

test("the bodies follow a change to the contract with no change to the check", () => {
  const getProject = (contract) => {
    const mock = createMock(contract);
    return mock.answer({ method: "GET", url: `/v1/projects/${mock.environment.PHOTON_PROJECT_ID}`, headers: bearer(mock.environment.PHOTON_PROJECT_API_KEY) }).body;
  };
  const added = fixture();
  added.components.schemas.Project.properties.region = { enum: ["us"], type: "string" };
  added.components.schemas.Project.required.push("region");
  assert.equal(getProject(added).region, "us");
  const removed = fixture();
  delete removed.components.schemas.Project.properties.updatedAt;
  removed.components.schemas.Project.required = removed.components.schemas.Project.required.filter((member) => member !== "updatedAt");
  assert.equal(Object.hasOwn(getProject(removed), "updatedAt"), false);
  // A body the guide applies nothing to keeps its JSON type.
  const listed = fixture();
  listed.paths["/v1/account"].get.responses["200"].content["application/json"].schema = { type: "array", items: { $ref: "#/components/schemas/Account" }, minItems: 1 };
  const mock = createMock(listed);
  const account = mock.answer({ method: "GET", url: "/v1/account", headers: bearer(mock.environment.PHOTON_ACCESS_TOKEN) });
  assert.equal(account.status, 200);
  assert.ok(Array.isArray(account.body));
});

test("a body that does not match the contract fails with the operation, status and JSON pointer", () => {
  const { body } = answer({ method: "GET", url: `/v1/projects/${ENVIRONMENT.PHOTON_PROJECT_ID}`, headers: projectKey });
  assert.throws(() => checkResponse("getProject", 200, { ...body, undeclared: true }),
    { message: "getProject 200: the mock's body does not match the contract: /undeclared must NOT have additional properties" });
  const { slug: _slug, ...withoutSlug } = body;
  assert.throws(() => checkResponse("getProject", 200, withoutSlug),
    { message: "getProject 200: the mock's body does not match the contract: /slug must have required property 'slug'" });
  // A value the guide applies but the contract no longer declares fails the request.
  const contract = fixture();
  delete contract.components.schemas.Project.properties.slug;
  contract.components.schemas.Project.required = contract.components.schemas.Project.required.filter((member) => member !== "slug");
  const mock = createMock(contract);
  assert.throws(() => mock.answer({
    method: "POST", url: `/v1/organizations/${mock.environment.PHOTON_ORGANIZATION_ID}/projects`,
    headers: { ...json, ...bearer(mock.environment.PHOTON_API_KEY), "idempotency-key": "k" }, body: '{"name":"Support","slug":"support"}',
  }), { message: "createProject 201: the mock's body does not match the contract: /slug must NOT have additional properties" });
});

test("receiver examples get valid, tampered, and signed wrong-date deliveries, and the mock serves their message", () => {
  const date = fixture().info.version;
  const [valid, tampered, wrongDate] = webhookDeliveries(date);
  const verifier = new Webhook(ENVIRONMENT.PHOTON_WEBHOOK_SECRET);
  const event = verifier.verify(valid.body, valid.headers);
  assert.equal(event.type, "message.received");
  assert.equal(event.apiVersion, date);
  assert.equal(event.source, "imessage.photon");
  assert.deepEqual([valid.expectedStatus, tampered.expectedStatus, wrongDate.expectedStatus], [204, 400, 503]);
  assert.throws(() => verifier.verify(tampered.body, tampered.headers), /signature/);
  assert.notEqual(verifier.verify(wrongDate.body, wrongDate.headers).apiVersion, date);
  const message = `/v1/projects/${event.data.projectId}/messages/${event.data.object.id}`;
  assert.equal(answer({ method: "GET", url: message, headers: projectKey }).body.id, event.data.object.id);
  const read = answer({ method: "POST", url: `/v1/projects/${event.data.projectId}/spaces/${event.data.object.space.id}/read`, headers: { ...projectKey, "idempotency-key": "k" } });
  assert.equal(read.status, 422);
  assert.equal(read.body.code, "OPERATION_UNAVAILABLE");
  const other = `/v1/projects/${event.data.projectId}/messages/pho_msg_00000000000000000000000009`;
  assert.equal(answer({ method: "GET", url: other, headers: projectKey }).unexpected,
    `getMessage: message pho_msg_00000000000000000000000009 in project ${event.data.projectId}`);
  const destinations = `/v1/projects/${ENVIRONMENT.PHOTON_PROJECT_ID}/webhooks/destinations`;
  const body = JSON.stringify({ name: "Inbox", url: "https://example.com/hook", apiVersion: "2026-07-01", enabledEvents: ["message.received"] });
  const created = answer({ method: "POST", url: destinations, headers: { ...json, ...projectKey, "idempotency-key": "k" }, body });
  assert.equal(created.status, 201);
  assert.match(created.body.id, /^pho_whd_/);
  assert.equal(typeof created.body.signingSecret, "string");
  assert.ok(!("destination" in created.body));
  assert.ok(!("destinationId" in created.body));
});

test("the receiver examples' delivery is checked against the HTTP and event contracts' ImessageMessageReceivedEvent", () => {
  const contract = (schemas) => ({ openapi: "3.1.0", info: { title: "Events", version: "1" }, paths: {}, components: { schemas } });
  const schema = { properties: { type: { const: "message.received" } }, required: ["type", "data"], type: "object" };
  checkDelivery(contract({ ImessageMessageReceivedEvent: schema }));
  checkDelivery({ apiVersion: "2026-07-01", $defs: { ImessageMessageReceivedEvent: schema } });
  assert.throws(() => checkDelivery(contract({ ImessageMessageReceivedEvent: { properties: { type: { const: "message.sent" } }, type: "object" } })),
    /does not match ImessageMessageReceivedEvent: \/type must be equal to constant/);
  assert.throws(() => checkDelivery(contract({})), /has no ImessageMessageReceivedEvent schema/);
});

test("only PhotonClientBuilder chains are redirected to the mock", () => {
  const code = "let a = PhotonClientBuilder::new()\n    .build()?;\nlet b = Other::new().build();\nlet c = PhotonClientBuilder::new().max_attempts(1).build()?;\n";
  const result = redirectBuilders(code, "example");
  assert.equal(result.match(/\.base_url\(/g).length, 2);
  assert.match(result, /Other::new\(\)\.build\(\)/);
  assert.throws(() => redirectBuilders("let x = 1;", "example"), /no PhotonClientBuilder/);
  assert.throws(() => redirectBuilders("PhotonClientBuilder::new(); PhotonClientBuilder::new().build()", "example"), /has no \.build\(\)/);
});

test("every TypeScript client an example creates validates responses strictly", () => {
  const code = "const a = new Photon({\n  headers,\n});\nconst b = new Photon();\nconst c = new Photon( {} );\n";
  assert.equal(strictClients(code, "example"),
    "const a = new Photon({ strictResponseValidation: true,\n  headers,\n});\nconst b = new Photon({ strictResponseValidation: true });\nconst c = new Photon({ strictResponseValidation: true,} );\n");
  assert.throws(() => strictClients("const a = new Photon(options);", "example"), /object literal or nothing/);
  assert.throws(() => strictClients("const a = new Photon({ ...{ strictResponseValidation: false } });", "example"), /only through the check/);
});

test("the generated SDK reference is left to the code-sample check", async () => {
  const { mkdtempSync, mkdirSync, writeFileSync, rmSync } = await import("node:fs");
  const { join } = await import("node:path");
  const { tmpdir } = await import("node:os");
  const docs = mkdtempSync(join(tmpdir(), "docs-"));
  try {
    const block = "```typescript\nconsole.log(1);\n```\n";
    writeFileSync(join(docs, "guide.mdx.vel"), block);
    mkdirSync(join(docs, "sdk", "account"), { recursive: true });
    writeFileSync(join(docs, "sdk", "account", "get.mdx.vel"), "```typescript TypeScript\nphoton.account.get(input?: GetAccountInput): Promise<GetAccountOutput>\n```\n");
    mkdirSync(join(docs, "guides", "sdk"), { recursive: true });
    writeFileSync(join(docs, "guides", "sdk", "page.mdx.vel"), block);
    assert.deepEqual(collectExamples(docs, "typescript").map((example) => example.location),
      ["docs/guide.mdx.vel:1", "docs/guides/sdk/page.mdx.vel:1"]);
  } finally {
    rmSync(docs, { recursive: true, force: true });
  }
});
