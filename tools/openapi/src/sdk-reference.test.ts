import assert from "node:assert/strict";
import test from "node:test";
import { goMethods, pythonMethods, rustMethods } from "./code-samples.js";
import type { ManifestOperation } from "./generate-facades.js";
import {
  methodPage,
  resourcePage,
  resources,
  resourceTitle,
  sdkReferencePages,
  typeLabel,
  typescriptSignatures,
  withSdkNav,
} from "./sdk-reference.js";
import type { JsonObject } from "./shared.js";

const samples = (call: string) => [
  { lang: "typescript", label: "TypeScript", source: `await photon.${call}();` },
  { lang: "python", label: "Python", source: `photon.${call}()` },
  { lang: "rust", label: "Rust", source: `client.${call}().await?;` },
  { lang: "go", label: "Go", source: `client.${call}(ctx)` },
];

const document: JsonObject = {
  openapi: "3.1.0",
  paths: {
    "/v1/projects/{projectId}": {
      get: {
        operationId: "getProject",
        summary: "Get project",
        description: "Returns the project. Use {projectId} from <listProjects>.",
        parameters: [{ name: "projectId", in: "path", required: true, schema: { type: "string" } }],
        responses: { "200": { description: "The project.", content: { "application/json": { schema: { $ref: "#/components/schemas/Project" } } } } },
        "x-codeSamples": samples("projects.get"),
      },
    },
    "/v1/projects/{projectId}/platforms/imessage/assignments": {
      get: {
        operationId: "listImessageAssignments",
        summary: "List iMessage assignments",
        responses: { "200": { description: "Assignments.", content: { "application/json": { schema: { type: "array", items: { type: "string" } } } } } },
        "x-codeSamples": samples("projects.platforms.imessage.assignments.list"),
      },
    },
  },
  components: {
    schemas: {
      Project: {
        type: "object",
        description: "A project.",
        required: ["id", "kind"],
        properties: {
          id: { type: "string" },
          kind: { enum: ["sms", "imessage"] },
          createdAt: { type: "string", format: "date-time", pattern: "^.*Z$" },
          note: { anyOf: [{ type: "string" }, { type: "null" }] },
        },
      },
    },
  },
};

const getProject: ManifestOperation = {
  operationId: "getProject", rpcMethod: "get", namespace: ["projects"], httpMethod: "GET",
  path: "/v1/projects/{projectId}", safe: true, idempotencyKeyRequired: false,
  parameters: [{ name: "projectId", wireName: "projectId", location: "path", required: true, schema: { type: "string" } }],
  responses: { "200": { "application/json": "#/components/schemas/Project" } },
};
const listAssignments: ManifestOperation = {
  operationId: "listImessageAssignments", rpcMethod: "list", namespace: ["projects", "platforms", "imessage", "assignments"],
  httpMethod: "GET", path: "/v1/projects/{projectId}/platforms/imessage/assignments", safe: true, idempotencyKeyRequired: false,
  parameters: [], responses: { "200": { "application/json": "#/components/schemas/Assignments" } },
};
const manifest = { operations: [listAssignments, getProject] } as unknown as Parameters<typeof resources>[1];

const typescriptClient = `export const createClient = () => ({
    projects: {
        get: (input: Schemas.GetProjectInput, options?: RequestOptions) => invokers.data<Schemas.GetProjectInput, Schemas.GetProjectOutput>(
            "getProject",
        platforms: {
            imessage: {
                assignments: {
                    list: (input: Schemas.ListImessageAssignmentsInput = {}, options?: RequestOptions) => invokers.data<Schemas.ListImessageAssignmentsInput, Schemas.ListImessageAssignmentsOutput>(
                        "listImessageAssignments",
`;

const pythonClient = `class SyncProjectsResource:
    def __init__(self, transport: SyncTransport) -> None:
        self._raw_resource = SyncRawProjectsResource(transport)
        self.platforms = SyncProjectsPlatformsResource(transport)

    def get(
        self, input: GetProjectInput
    ) -> models.Project:
        return None

class SyncProjectsPlatformsResource:
    def __init__(self, transport: SyncTransport) -> None:
        self.imessage = SyncProjectsPlatformsImessageResource(transport)

class SyncProjectsPlatformsImessageResource:
    def __init__(self, transport: SyncTransport) -> None:
        self.assignments = SyncAssignmentsResource(transport)

class SyncAssignmentsResource:
    def __init__(self, transport: SyncTransport) -> None:
        self._raw_resource = None

    def list(self, input: ListImessageAssignmentsInput | None = None) -> list[str]:
        return None

class SyncRoot:
    def __init__(self, transport: SyncTransport) -> None:
        self.projects = SyncProjectsResource(transport)
`;

const rustClient = `impl Client {
    pub async fn get_project(
        &self,
        project_id: String,
    ) -> Result<
        support::ResponseValue<types::Project>,
        support::Error<GetProjectError>,
    > {}
    pub async fn list_imessage_assignments(&self) -> Result<support::ResponseValue<Vec<String>>, support::Error<ListImessageAssignmentsError>> {}
}`;

const goClient = `// ProjectsService groups the projects operations.
type ProjectsService struct{ c *transport.Client }

// ProjectsPlatformsService groups the projects.platforms operations.
type ProjectsPlatformsService struct{ c *transport.Client }

// ProjectsPlatformsImessageService groups the projects.platforms.imessage operations.
type ProjectsPlatformsImessageService struct{ c *transport.Client }

// ProjectsPlatformsImessageAssignmentsService groups the projects.platforms.imessage.assignments operations.
type ProjectsPlatformsImessageAssignmentsService struct{ c *transport.Client }

type Client struct {
	c        *core
	Projects *ProjectsService
}

func NewClient(opts ...photonapi.Option) *Client {
	client := &Client{c: c}
	client.Projects = newProjectsService(c)
	return client
}

func newProjectsService(c *transport.Client) *ProjectsService {
	s := &ProjectsService{c: c}
	s.Platforms = newProjectsPlatformsService(c)
	return s
}

func newProjectsPlatformsService(c *transport.Client) *ProjectsPlatformsService {
	s := &ProjectsPlatformsService{c: c}
	s.Imessage = newProjectsPlatformsImessageService(c)
	return s
}

func newProjectsPlatformsImessageService(c *transport.Client) *ProjectsPlatformsImessageService {
	s := &ProjectsPlatformsImessageService{c: c}
	s.Assignments = newProjectsPlatformsImessageAssignmentsService(c)
	return s
}

func newProjectsPlatformsImessageAssignmentsService(c *transport.Client) *ProjectsPlatformsImessageAssignmentsService {
	return &ProjectsPlatformsImessageAssignmentsService{c: c}
}

type GetProjectParams struct {
	// ProjectID is the path parameter projectId.
	ProjectID string
}

func (s *ProjectsService) Get(ctx context.Context, params *GetProjectParams, opts ...photonapi.RequestOption) (*Project, error) {
	return nil, nil
}

func (s *ProjectsPlatformsImessageAssignmentsService) List(ctx context.Context, opts ...photonapi.RequestOption) (*ListImessageAssignmentsResponse, error) {
	return nil, nil
}
`;

const sources = { typescriptClient, pythonClient, rustClient, goClient };

test("a wrapped Python mapping input keeps its type but not the trailing parameter comma", () => {
  const parameter = "input: GetProjectInput | GetProjectInputTypedDict";
  const wrapped = pythonClient.replace("self, input: GetProjectInput", `self,\n        ${parameter},`);
  assert.equal(pythonMethods(wrapped).get("GetProject")?.parameter, parameter);
});

test("signatures come from the generated clients", () => {
  assert.equal(
    typescriptSignatures(typescriptClient, manifest).get("listImessageAssignments"),
    "photon.projects.platforms.imessage.assignments.list(input?: ListImessageAssignmentsInput, options?: RequestOptions): Promise<ListImessageAssignmentsOutput>",
  );
  assert.deepEqual(pythonMethods(pythonClient).get("GetProject"), {
    path: "photon.projects.get", parameter: "input: GetProjectInput", returns: "models.Project",
  });
  assert.equal(pythonMethods(pythonClient).get("ListImessageAssignments")?.parameter, "input: ListImessageAssignmentsInput | None = None");
  assert.equal(rustMethods(rustClient).get("get_project")?.returns, "Result<ResponseValue<types::Project>, Error<GetProjectError>>");
  assert.equal(goMethods(goClient).get("projects.platforms.imessage.assignments.List")?.path, "client.Projects.Platforms.Imessage.Assignments.List");
});

test("resources follow the SDK namespaces, with product names capitalised", () => {
  const tree = resources(document, manifest, sources);
  assert.deepEqual(tree.map((resource) => resource.title), ["Projects"]);
  const [projects] = tree;
  assert.deepEqual(projects!.methods.map((method) => method.slug), ["get"]);
  const assignments = projects!.children[0]!.children[0]!.children[0]!;
  assert.deepEqual([projects!.children[0]!.title, projects!.children[0]!.children[0]!.title, assignments.title], ["Platforms", "iMessage", "Assignments"]);
  assert.equal(assignments.slug, "projects/platforms/imessage/assignments");
  assert.equal(resourceTitle("agentProfile"), "Agent profile");
  assert.throws(() => resources(document, manifest, { ...sources, rustClient: "" }), /Rust client has no method for/);
});

test("a method page shows each SDK's signature, the call beside it, and the contract's fields", () => {
  const [projects] = resources(document, manifest, sources);
  const page = methodPage(document, projects!.methods[0]!);
  assert.match(page, /^---\ntitle: "Get project"\nicon: arrow-down-left\n/);
  assert.match(page, /`GET \/v1\/projects\/\{projectId\}`/);
  // Prose is escaped for MDX.
  assert.match(page, /Use &#123;projectId&#125; from &lt;listProjects>\./);
  assert.match(page, /```python Python\nphoton\.projects\.get\(input: GetProjectInput\) -> models\.Project\n```/);
  assert.match(page, /```go Go\nclient\.Projects\.Get\(ctx context\.Context, params \*GetProjectParams, opts \.\.\.RequestOption\) \(\*Project, error\)\n```/);
  assert.match(page, /<RequestExample>\n```typescript TypeScript\nawait photon\.projects\.get\(\);/);
  assert.match(page, /<ParamField path="projectId" type=\{"string"\} required>/);
  assert.match(page, /\*\*`200`\*\* The project\. Project/);
  // Types are JavaScript strings, so an enum's quotes cannot end the attribute.
  assert.match(page, /<ResponseField name="kind" type=\{"\\"sms\\" \| \\"imessage\\""\} required>/);
  assert.match(page, /<ResponseField name="createdAt" type=\{"string \(date-time\)"\}>/);
  assert.doesNotMatch(page, /\^\.\*Z\$/);
});

test("a resource page lists its methods per language and the models they return", () => {
  const [projects] = resources(document, manifest, sources);
  const page = resourcePage(document, projects!);
  assert.match(page, /<Tab title="Rust">\n\*\*\[Get project\]\(\/api-client\/sdk\/projects\/get\)\*\*/);
  assert.match(page, /client\.get_project\(project_id: String\)\.await -> Result<ResponseValue<types::Project>, Error<GetProjectError>>/);
  assert.match(page, /## Resources\n\n- \[Platforms\]\(\/api-client\/sdk\/projects\/platforms\)/);
  assert.match(page, /## Models\n\n### Project\n\nA project\./);
  assert.equal(typeLabel(document, { $ref: "#/components/schemas/Project" }), "Project");
});

test("type labels distinguish empty schemas from explicit objects", () => {
  assert.equal(typeLabel(document, {}), "any");
  assert.equal(typeLabel(document, { type: "object" }), "object");
  assert.equal(typeLabel(document, { type: "array", items: { type: "array", items: {} } }), "array of array of any");
});

test("resource indexes link identical response tables but keep constrained models separate", () => {
  const [projects] = resources(document, manifest, sources);
  const method = projects!.methods[0]!;
  const status = (value: string): JsonObject => ({ properties: { status: { const: value } }, required: ["status"] });
  const shape = {
    allOf: [
      { oneOf: [status("queued"), status("sent")] },
      { properties: { id: { type: "string" } }, required: ["id"] },
    ],
  };
  const response = (name: string): JsonObject => ({
    content: { "application/json": { schema: { $ref: `#/components/schemas/${name}` } } },
  });
  const fixture: JsonObject = {
    components: { schemas: {
      QueueResponse: shape,
      QueueAlias: { ...shape, description: "An alternate name." },
      SentResponse: { allOf: [shape, status("sent")] },
      PlainResponse: { properties: { id: { type: "string" } }, required: ["id"] },
      PlainAlias: { properties: { id: { type: "string" } }, required: ["id"] },
    } },
    paths: { [method.operation.path]: { get: {
      operationId: method.operation.operationId,
      responses: {
        "200": response("QueueResponse"), "201": response("QueueAlias"), "202": response("SentResponse"),
        "203": response("PlainResponse"), "204": response("PlainAlias"),
      },
    } } },
  };
  const page = resourcePage(fixture, { ...projects!, methods: [method] });
  const [, canonical, alias, constrained, plain, plainAlias] = page.split(/^### (?:QueueResponse|QueueAlias|SentResponse|PlainResponse|PlainAlias)\n/m);
  assert.match(canonical!, /<AccordionGroup>/);
  assert.match(alias!, /An alternate name\.\n\nSame fields as \[QueueResponse\]\(#queueresponse\)\./);
  assert.doesNotMatch(alias!, /<ResponseField|<Accordion/);
  assert.match(constrained!, /<ResponseField name="status" type=\{"\\"sent\\""} required>/);
  assert.doesNotMatch(constrained!, /Same fields as|queued/);
  assert.match(plain!, /<ResponseField name="id"[^>]* required>/);
  assert.match(plainAlias!, /<ResponseField name="id"[^>]* required>/);
});

test("pages cover every method and nav.json keeps the guide while replacing the SDK reference", () => {
  const tree = resources(document, manifest, sources);
  assert.deepEqual([...sdkReferencePages(document, tree).keys()].sort(), [
    "projects/get.mdx",
    "projects/index.mdx",
    "projects/platforms/imessage/assignments/index.mdx",
    "projects/platforms/imessage/assignments/list.mdx",
    "projects/platforms/imessage/index.mdx",
    "projects/platforms/index.mdx",
  ]);
  const guide = { source: "api-client", groups: [{ group: "Get started", pages: ["api-client/index"] }] };
  const nav = withSdkNav(guide, tree);
  assert.deepEqual(nav.groups.map((group) => group.group), ["Get started", "SDK reference"]);
  assert.deepEqual(withSdkNav(nav, tree), nav, "regenerating replaces the SDK reference group");
  assert.deepEqual(nav.groups[1], {
    group: "SDK reference",
    pages: [{
      group: "Projects", root: "api-client/sdk/projects/index",
      pages: ["api-client/sdk/projects/get", {
        group: "Platforms", root: "api-client/sdk/projects/platforms/index",
        pages: [{
          group: "iMessage", root: "api-client/sdk/projects/platforms/imessage/index",
          pages: [{ group: "Assignments", root: "api-client/sdk/projects/platforms/imessage/assignments/index", pages: ["api-client/sdk/projects/platforms/imessage/assignments/list"] }],
        }],
      }],
    }],
  });
});

for (const [key, extension] of [
  ["x-photon-union", { discriminator: "platform", unknown: "#/$defs/Unknown", reserved: ["sms", "telegram"] }],
  ["x-photon-extension", { discriminator: "platform", fallback: "#/$defs/Unknown", reserved: ["sms", "telegram"] }],
] satisfies [string, JsonObject][]) test(`SDK response reference includes platform fallbacks (${key}) without widening reserved variants`, () => {
  const [projects] = resources(document, manifest, sources);
  const method = projects!.methods[0]!;
  const ref = (name: string) => ({ $ref: `#/components/schemas/${name}` });
  const variant = (platform: JsonObject, status: string) => ({
    type: "object",
    properties: { platform, status: { const: status } },
    required: ["platform", "status"],
  });
  const fixture: JsonObject = {
    components: { schemas: {
      Sms: variant({ const: "sms" }, "dispatched"),
      DispatchedUnknown: variant({ type: "string" }, "dispatched"),
      AcceptedUnknown: variant({ type: "string" }, "accepted"),
      Unknown: { oneOf: [ref("DispatchedUnknown"), ref("AcceptedUnknown")] },
      Message: {
        anyOf: [ref("Sms")],
        [key]: structuredClone(extension),
      },
      Dispatched: { properties: { status: { const: "dispatched" } } },
      Known: { properties: { platform: { enum: ["sms", "telegram"] } } },
    } },
    paths: { [method.operation.path]: { get: {
      operationId: method.operation.operationId,
      responses: {
        "202": { content: { "application/json": { schema: { allOf: [ref("Message"), ref("Dispatched")] } } } },
        "203": { content: { "application/json": { schema: { allOf: [ref("Message"), ref("Dispatched"), ref("Known")] } } } },
      },
    } } },
  };
  const page = sdkReferencePages(fixture, [{ ...projects!, methods: [method], children: [] }]).get(`${projects!.slug}/${method.slug}.mdx`)!;
  const [, open, restricted] = page.split(/\*\*`20[23]`\*\*/);
  assert.match(open!, /<Accordion title="DispatchedUnknown">(?:(?!<\/Accordion>)[\s\S])*<ResponseField name="platform" type=\{"string"\} required>/);
  assert.match(open!, /The SDK uses this branch for a platform value it does not recognize\. Listed platform values use their own branch\./);
  assert.doesNotMatch(open!, /AcceptedUnknown/);
  assert.match(restricted!, /<ResponseField name="platform" type=\{"\\"sms\\""} required>/);
  assert.doesNotMatch(restricted!, /The SDK uses this branch for a platform value it does not recognize/);
  assert.doesNotMatch(restricted!, /DispatchedUnknown|type=\{"string"\}/);
});

test("pages render union bodies, every success status, non-JSON bodies and null examples", () => {
  const grant = (type: string, field: string) => ({
    type: "object", required: ["grant_type", field],
    properties: { grant_type: { const: type }, [field]: { type: "string" } },
  });
  const document: JsonObject = {
    paths: {
      "/v1/tokens": {
        post: {
          operationId: "createToken", summary: "Create token",
          requestBody: { content: { "application/json": { schema: { oneOf: [grant("device_code", "device_code"), grant("refresh_token", "refresh_token")] } } } },
          responses: {
            "200": { description: "Replayed.", headers: { "X-Request-ID": { schema: { type: "string" } } }, content: { "application/json": { schema: { $ref: "#/components/schemas/Token" } } } },
            "202": {
              description: "Pending.",
              headers: { Location: { schema: { type: "string" } }, "Retry-After": { schema: { type: "string" } }, "X-Request-ID": { schema: { type: "string" } } },
              content: { "application/json": { schema: { $ref: "#/components/schemas/Token" }, examples: { pending: { value: { id: "tok_1", revokedAt: null, outbound: null } } } } },
            },
          },
          "x-codeSamples": samples("tokens.create"),
        },
      },
      "/v1/files/{id}": {
        get: {
          operationId: "downloadFile", summary: "Download file",
          responses: { "200": { description: "The file.", headers: { "X-Request-ID": { schema: { type: "string" } } }, content: { "image/png": { schema: { type: "string", format: "binary" } } } } },
          "x-codeSamples": samples("files.download"),
        },
      },
    },
    components: {
      schemas: {
        Token: {
          allOf: [
            { type: "object", required: ["id"], properties: { id: { type: "string" } } },
            { type: "object", properties: { revokedAt: { anyOf: [{ type: "string", format: "date-time" }, { type: "null" }] }, outbound: { type: "null" } } },
          ],
        },
      },
    },
  };
  const create: ManifestOperation = {
    operationId: "createToken", rpcMethod: "create", namespace: ["tokens"], httpMethod: "POST", path: "/v1/tokens",
    safe: false, idempotencyKeyRequired: false, parameters: [], responses: {},
  };
  const download: ManifestOperation = {
    operationId: "downloadFile", rpcMethod: "download", namespace: ["files"], httpMethod: "GET", path: "/v1/files/{id}",
    safe: true, idempotencyKeyRequired: false, parameters: [], responses: {},
  };
  const tree = resources(document, { operations: [create, download] } as unknown as Parameters<typeof resources>[1], {
    typescriptClient: `tokens: {
        create: (input: Schemas.CreateTokenInput, options?: RequestOptions) => invokers.data<Schemas.CreateTokenInput, Schemas.CreateTokenOutput>(
            "createToken",
    files: {
        download: (input: Schemas.DownloadFileInput, options?: RequestOptions) => invokers.data<Schemas.DownloadFileInput, Schemas.DownloadFileOutput>(
            "downloadFile",`,
    pythonClient: `class SyncTokensResource:
    def create(self, input: CreateTokenInput) -> models.Token:
        return None

class SyncFilesResource:
    def download(self, input: DownloadFileInput) -> bytes:
        return None

class SyncRoot:
    def __init__(self, transport: SyncTransport) -> None:
        self.files = SyncFilesResource(transport)
        self.tokens = SyncTokensResource(transport)
`,
    rustClient: `pub async fn create_token(&self, body: &types::CreateTokenRequest) -> Result<support::ResponseValue<types::Token>, support::Error<CreateTokenError>> {}
pub async fn download_file(&self, id: String) -> Result<support::ResponseValue<support::ByteStream>, support::Error<DownloadFileError>> {}`,
    goClient: `// TokensService groups the tokens operations.
// FilesService groups the files operations.
type Client struct {
	Tokens *TokensService
	Files  *FilesService
}

func NewClient(opts ...photonapi.Option) *Client {
	client := &Client{c: c}
	client.Tokens = newTokensService(c)
	client.Files = newFilesService(c)
	return client
}

func newTokensService(c *transport.Client) *TokensService {
	return &TokensService{c: c}
}

func newFilesService(c *transport.Client) *FilesService {
	return &FilesService{c: c}
}

type CreateTokenParams struct {
	// Body is the request body.
	Body CreateTokenRequest
}

type DownloadFileParams struct {
	// ID is the path parameter id.
	ID string
}

func (s *TokensService) Create(ctx context.Context, params *CreateTokenParams, opts ...photonapi.RequestOption) (*Token, error) {
	return nil, nil
}

func (s *FilesService) Download(ctx context.Context, params *DownloadFileParams, opts ...photonapi.RequestOption) ([]byte, error) {
	return nil, nil
}
`,
  });
  const token = methodPage(document, tree.find((resource) => resource.title === "Tokens")!.methods[0]!);
  // A union body lists each variant's fields.
  assert.match(token, /\*\*One of: grant_type: "device_code"\*\*\n\n<ParamField body="grant_type"[^>]*required>[\s\S]*<ParamField body="device_code"/);
  assert.match(token, /\*\*One of: grant_type: "refresh_token"\*\*[\s\S]*<ParamField body="refresh_token"/);
  // Every success status, the headers it adds to those every response carries, and allOf fields merged.
  assert.match(token, /\*\*`200`\*\* Replayed\. Token[\s\S]*\*\*`202`\*\* Pending\. Token\n\nHeaders: `Location`, `Retry-After`\. The raw response carries these headers/);
  assert.match(token, /<ResponseField name="id" type=\{"string"\} required>/);
  assert.match(token, /```json 200\n[\s\S]*```json 202\n/);
  // A status's own example in the contract wins over one built from the schema.
  assert.match(token, /```json 202\n\{\n  "id": "tok_1",/);
  // Nullable and null-typed values are null in examples.
  assert.match(token, /"revokedAt": null,\n\s+"outbound": null/);
  const file = methodPage(document, tree.find((resource) => resource.title === "Files")!.methods[0]!);
  assert.match(file, /\*\*`200`\*\* The file\. The `image\/png` body as bytes\./);
  assert.doesNotMatch(file, /<ResponseExample>/);
});

test("only composed response unions use accordions; direct unions and single branches keep their layout", () => {
  const [projects] = resources(document, manifest, sources);
  const method = projects!.methods[0]!;
  const branch = (kind: string, required: string[]): JsonObject => ({
    properties: { id: { type: "string" }, kind: { const: kind }, detail: { type: "string" } },
    required: ["id", "kind", ...required],
  });
  const current = branch("current", ["detail"]);
  const union = { oneOf: [current, branch("previous", [])] };
  const fixture: JsonObject = {
    paths: {
      [method.operation.path]: {
        get: {
          operationId: method.operation.operationId,
          responses: {
            "200": { content: { "application/json": { schema: { allOf: [union, { properties: { id: { type: "string" } } }] } } } },
            "201": { content: { "application/json": { schema: union } } },
            "202": { content: { "application/json": { schema: current } } },
          },
        },
      },
    },
  };
  const [, multiple, direct, single] = methodPage(fixture, method).split(/\*\*`20[012]`\*\*/);
  const [shared, variants] = multiple!.split("<AccordionGroup>");
  assert.match(shared!, /\*\*Fields shared by all variants\*\*[\s\S]*<ResponseField name="id"[^>]* required>/);
  assert.doesNotMatch(shared!, /name="detail"/);
  assert.doesNotMatch(variants!, /name="id"/);
  const detailRows = (kind: string) => {
    const body = variants!.split(`<Accordion title="kind: &quot;${kind}&quot;">`)[1]?.split("</Accordion>")[0];
    assert.ok(body, `Missing ${kind} accordion`);
    return [...body.matchAll(/^<ResponseField name="detail" type=\{"string"\}( required)?>/gm)].map((row) => Boolean(row[1]));
  };
  assert.deepEqual(detailRows("current"), [true]);
  assert.deepEqual(detailRows("previous"), [false]);
  assert.match(direct!, /\*\*One of: kind: "current"\*\*/);
  assert.match(direct!, /\*\*One of: kind: "previous"\*\*/);
  assert.doesNotMatch(direct!, /<Accordion/);
  assert.match(single!, /<ResponseField name="id"[^>]* required>/);
  assert.doesNotMatch(single!, /<Accordion/);
});
