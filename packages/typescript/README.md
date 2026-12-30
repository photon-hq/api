# @photon-ai/api

TypeScript client for the Photon API, generated from the public OpenAPI contract.
Runs on Node.js 22+ and modern browsers.

Every release includes all non-retired API dates. To use a preview date,
import its dated entry point. Preview entry points may break in a minor release.
The release notes mark every preview break and name its API date.
Removing a retired date's entry point is a breaking release: a minor below
1.0, a major from 1.0.

## Installation

```sh
npm install @photon-ai/api
```

## Quickstart

```ts
import { Photon } from "@photon-ai/api/2026-07-01";

const token = process.env.PHOTON_API_TOKEN;
const organizationId = process.env.PHOTON_ORGANIZATION_ID;
if (!token || !organizationId) {
  throw new Error("Set PHOTON_API_TOKEN and PHOTON_ORGANIZATION_ID");
}

const photon = new Photon({
  headers: { Authorization: `Bearer ${token}` },
});

const result = await photon.organizations.projects.count({
  path: { organizationId },
});
console.log(result.count);
```

`countProjects` accepts an Account Service Key or an Organization Service Identity API key / M2M access token.
Set `PHOTON_API_TOKEN` to one of those credentials and `PHOTON_ORGANIZATION_ID`
to the ID of an organization it can access. See the Photon dashboard and
documentation to create credentials and find IDs.

## Authentication

Every credential is sent as `Authorization: Bearer <credential>`. Pass it through
the `headers` option. The client does not choose or check a credential type; the
API accepts or rejects it.

| Security scheme | Description |
| --- | --- |
| `accountServiceKey` | Account Service Key, prefixed with `pho_ask_`, sent as `Authorization: Bearer <key>`. Acts on behalf of its owning account, subject to the permissions and credential restrictions of each operation. Account access tokens and OAuth grants also use the Bearer header. In organizations that require SSO, Account Service Keys are not accepted for managing the organization's SSO settings, deleting the organization, or checking whether it can be deleted. |
| `projectApiKey` | Project API key, `pho_sk_` prefixed, sent as `Authorization: Bearer <key>`. Bound to one project, so it is accepted only under `/v1/projects/{projectId}` and refused everywhere else. |
| `serviceIdentityBearer` | Organization Service Identity API key or M2M access token, sent as `Authorization: Bearer <credential>`. Restricted to its organization and explicitly granted business permissions. It does not authorize human organization governance or Photon credential management. Never send an M2M client secret to a business endpoint. |
| `oauth2` | OAuth grant issued by the Photon authorization server. The token is a bearer JWT whose consented scope is intersected with the permissions the route grants; an empty intersection is `403 insufficient_scope`. |

Each operation's `security` entry in the OpenAPI contract lists the credential
types it accepts. A few operations accept requests without credentials.

The SDK does not run OAuth flows. Obtain OAuth access tokens and manage refresh
in your application's own authentication flow, then supply the current token.

`headers` accepts a plain object, a `Headers` instance, or a function (sync or
async) returning either. A function is called before every attempt, including
retries, so it can return a freshly refreshed token:

```ts
const photon = new Photon({
  headers: async () => ({ Authorization: `Bearer ${await getAccessToken()}` }),
});
```

In a browser, supply credentials from your application's authentication flow.
Do not embed Account Service Keys, Project API keys or Service Identity
credentials in browser bundles.

## Using the client

Each dated entry point exports `Photon`, `parseWebhook` and `API_VERSION`.
`API_VERSION` is the date in the import path, typed as a string literal. That
date determines the request and response types. The client sends it as
`Photon-Version`, replacing any value in client or call headers regardless of
casing. The package root has no client.

Operations are grouped into namespaces that follow the API paths, for example
`photon.organizations.projects.count`. Each method takes one input object with
`path`, `query`, `body` and `headers` members as the operation declares, and an
optional second argument `{ signal?: AbortSignal, headers?: HeadersInit }` for a
single call.

- `photon.<namespace>.<method>(...)` resolves to the response data.
- `photon.raw.<namespace>.<method>(...)` resolves to
  `{ data, status, headers, requestId, photonVersion }`. `requestId` and
  `photonVersion` are the values returned by the service, when present.

Request input is typed by the contract and sent as given; the API validates it.
Successful responses are decoded using the representation the contract declares
for their status (regardless of the response `Content-Type`) and checked for
shape: types and required members, not patterns, lengths or bounds. Members the
SDK does not know are kept, and enums are open (the known values plus any other
string), so the client keeps working when the API adds fields or values.
Response types list only the members the contract declares, so reading a member
that a newer API version renamed or removed fails to compile. To read a member
that is not in a type yet, check for it with `in`, for example
`if ("newField" in account) console.log(account.newField)`, where it is
`unknown`. Maps, such as `metadata`, keep any key in their type. The exported
Zod schemas follow the same types: an object literal typed with `z.input` of
one that declares members rejects a member the contract does not declare,
although `.parse()` keeps it.
When a successful JSON body does not match its schema, for example because a
required member is missing, the client still returns it: members that match are
decoded as usual, a member the response leaves out is `undefined`, and a member
of another type keeps the value the API sent, so your code can meet a value its
type does not allow. Pass `strictResponseValidation: true` to `new Photon()` to
throw `ResponseValidationError` instead. A JSON response whose body cannot be
parsed throws it in either mode.
Request and response types, and the Zod schemas, are exported from the package,
as are the contract's types: each component schema by name and, per operation,
`<Operation>Errors` (error bodies by status) and `<Operation>Responses`.

An operation that declares an `Idempotency-Key` header takes it as
`headers: { idempotencyKey }` in its input.

A file upload, such as `photon.projects.uploadAttachment`, takes the file as
`body`: a `File`, or a `Blob` for a file without a name, whose `type` is the
file's media type. The client sends the `multipart/related` body the API takes
(JSON that describes the file, then the file) and sets Content-Type and
Content-Length. The boundary comes from the file's bytes, so a retry with the
same idempotency key sends the same request. An optional `metadata` object
beside `body`, such as `{ orderId: "A-1234" }`, is JSON the API stores with
the file. The client sends it in the JSON part and derives the boundary from
that part too, so a retry with the same metadata also sends the same request.
An empty object sends none.

## Errors

All errors extend `PhotonError`, which carries `operationId`, `requestId`,
`idempotencyKey`, and the echoed `photonVersion` when known.

`InvalidApiVersionError` and `ApiVersionRetiredError` share the root
`ApiVersionError`, which is separate from `ApiError`. They expose `code`,
`requested`, and `supportedVersions`. On HTTP failures, `error.origin.kind`
is `"http"` and `error.origin.error` is the full `ApiError`. The version
error exposes the same request ID and echoed `photonVersion`, when present.

| Class | Thrown when | Fields |
| --- | --- | --- |
| `ApiError` | The API returns a non-success status other than a version rejection. The message is the problem `detail` when present. | `status` (a number), `headers`, `body` (parsed JSON, or text), `rawBody`, `operationId`, `requestId`, `idempotencyKey`, `attempts` |
| `ResponseValidationError` | A successful response has an undocumented status or cannot be decoded, or, with `strictResponseValidation: true`, does not match its schema. | `status`, `issues`, `operationId`, `requestId`, `idempotencyKey`, `cause` |
| `TransportError` | The request could not complete: network failure, timeout, cancellation, or a response body that could not be read. | `cause` (the underlying error, or the `signal`'s abort reason), `operationId`, `requestId`, `idempotencyKey`, `attempts` |

`attempts` is the number of attempts the client sent for the call, counting the
first. It is set on an `ApiError`, and on a `TransportError` for a network
failure or timeout.

```ts
import { ApiError, ApiVersionError } from "@photon-ai/api";

try {
  await photon.organizations.projects.count({ path: { organizationId } });
} catch (error) {
  if (error instanceof ApiVersionError) {
    console.error(error.code, error.requested, error.supportedVersions);
  } else if (error instanceof ApiError && error.status >= 500) {
    console.error(error.status, error.requestId, error.body);
  }
  throw error;
}
```

## Retries and timeouts

| Option | Default | Behavior |
| --- | --- | --- |
| `timeoutMs` | `30000` | Limit for each attempt, not for the whole call. |
| `retry.maxAttempts` | `3` | Total attempts, including the first. Values are clamped to 1 to 3. |
| `retry.statuses` | `[408, 429, 502, 503, 504]` | Response statuses that are retried. |
| `retry.baseDelayMs` | `250` | Backoff base. |
| `retry.maximumDelayMs` | `2000` | Backoff ceiling. |
| `retry.maximumRetryAfterMs` | `60000` | Longest `Retry-After` the client waits for. |
| `retry.onRetry` | None | Called once before each automatic retry. |

- Only `GET`, `HEAD`, `OPTIONS`, `TRACE`, `PUT` and `DELETE` requests, and
  requests that carry an `Idempotency-Key` header, are retried. When an
  operation declares `Idempotency-Key` and the caller omits it (where optional) or passes `""`, the client
  generates a UUIDv4 once per call and reuses it across retries. Other mutations
  are sent once.
- A request that carries an `Idempotency-Key` is also retried, with the same
  key, after a `409` whose problem `code` is `IDEMPOTENCY_REQUEST_IN_PROGRESS`.
  No other `409` is retried. When such a call fails, `error.idempotencyKey` on `ApiError` and `TransportError`
  holds the key it sent.
- Retryable requests are retried after a retryable status or a network error or
  timeout, including one while the response body is read.
- Without `Retry-After`, the delay is random between 0 and
  `min(maximumDelayMs, baseDelayMs * 2^(attempt - 1))`.
- `Retry-After` (seconds or an HTTP date) is used as the delay. If it exceeds
  `maximumRetryAfterMs`, the client stops retrying and handles that response
  (an `ApiError` for an error status).
- When attempts run out, the last response is handled normally, or the last
  network error is thrown as `TransportError`.
- Aborting the call's `signal` stops the current attempt and any wait.
- Disable retries with `retry: false`.

```ts
const photon = new Photon({
  headers: { Authorization: `Bearer ${token}` },
  timeoutMs: 10_000,
  retry: { maxAttempts: 2, statuses: [429, 503] },
});
```

`retry.onRetry` is called before the client waits for each retry, with a
`RetryContext`: `attempt` (the attempt about to be sent, 2 for the first retry),
`maxAttempts`, `delayMs` (the wait before it), and why the previous attempt is
retried: `status` and `response` for a retried status (its body already
discarded), or `error` for a network failure or timeout. The callback only
observes: the client does not await it, it cannot change, delay or cancel the
retry, and what it throws or rejects with is ignored. A call cancelled through
its `signal` during the wait does not send the attempt it reported.

```ts
const photon = new Photon({
  headers: { Authorization: `Bearer ${token}` },
  retry: {
    onRetry: ({ attempt, maxAttempts, delayMs, status, error }) => {
      const reason = status === undefined ? String(error) : `HTTP ${status}`;
      console.warn(`Retrying (${attempt} of ${maxAttempts}) in ${delayMs} ms after ${reason}`);
    },
  },
});
```

## Base URL

The client uses `https://api.photon.codes`. For tests and alternative environments,
set `baseUrl`. The `fetch` option replaces the fetch implementation, for example
with a test double.

```ts
const photon = new Photon({ baseUrl: "http://localhost:8080", fetch: myFetch });
```

## Telemetry

When the application registers an OpenTelemetry `TracerProvider`, the client
reports each `sendMessage` call as a producer span with the standard
`messaging.*` and `gen_ai.conversation.id` attributes. The span is named after
its operation, also in `messaging.operation.name`, which says what the content
does: `send` for a message, or `react`, `vote`, `mark_read`, `delete`,
`typing` or `share_profile`. A group is `send` when any part is a message, and
otherwise the operation all its parts share. Content the SDK cannot name is
`_OTHER`.
Without a provider nothing is recorded. Pass `telemetry: false` to turn it off.

## User-Agent

Outside a browser, every request carries this `User-Agent` header, in the
product syntax of RFC 9110. The second line is an example:

```text
photon-api-ts/<version> (<os>; <arch>) <runtime>/<version>
photon-api-ts/0.7.1 (darwin; arm64) node/24.11.0
```

| Part | Value |
| --- | --- |
| `photon-api-ts/<version>` | The version of `@photon-ai/api` |
| `(<os>; <arch>)` | `process.platform` and `process.arch`, such as `darwin; arm64` |
| `<runtime>/<version>` | `bun`, `deno` or `node`, from `process.versions` |

A runtime without `process.versions`, such as Cloudflare Workers without
`nodejs_compat`, sends `photon-api-ts/<version>` alone. In a browser the
client sends no `User-Agent`, and the browser keeps its own: Chromium ignores
one a script sets, and in Firefox it would add a CORS preflight.

Put your application's product tokens in front with `userAgent`:

```ts
const photon = new Photon({ userAgent: "myapp/1.2.3" });
// User-Agent: myapp/1.2.3 photon-api-ts/0.7.1 (darwin; arm64) node/24.11.0
```

An empty value adds nothing. A `User-Agent` in `headers` (or in a call's
headers) replaces the whole value, and so does one a custom `fetch` sets.
In Deno, the event WebSocket is the exception: Deno always sends its own
`User-Agent: Deno/<version>` there, so the client leaves the header out, even
when you set `userAgent` or a `User-Agent` header.
Nothing else is sent: no host name, user, path or environment value.

## Dated events

Use the same dated import for HTTP, webhook events, and WebSocket events.
`parseWebhook` verifies the [Standard Webhooks](https://www.standardwebhooks.com/)
signature with the destination's `whsec_...` secret. Pass the original body bytes.

```ts
import { parseWebhook, Photon } from "@photon-ai/api/2026-07-01";

const body = new Uint8Array(await request.arrayBuffer());
const event = parseWebhook(body, request.headers, { secret: webhookSecret });
if (event.unknown) handleUnknown(event.raw);

const photon = new Photon({
  headers: { Authorization: `Bearer ${projectKey}` },
});
const startSeq = loadCursor() ?? 0;
for await (const item of photon.events.subscribe({ projectId, startSeq })) {
  if (item.kind === "started") {
    if (startSeq === 0) await saveCursor(item.startSeq);
    continue;
  }
  if (item.kind === "delivery") {
    await handleEvent(item.event);
  } else if (!shouldSkip(item.error)) {
    break;
  }
  await saveCursor(item.seq);
}
```

Bad signatures raise `WebhookVerificationError`; the wrong API date raises
`EventDecodeError` with `kind === "versionMismatch"`, even for an unknown event. For an upgrade, call root
`verifyWebhook` once and pass its envelope to the matching date's
`parseWebhookEnvelope`. No conversion is performed.

If you run your own authenticated Photon connection, pass the event object,
JSON string, or UTF-8 bytes to `readEventEnvelope`, then use the dated parser.
The reader doesn't verify signatures. For webhooks, use `verifyWebhook` instead.

```ts
import { readEventEnvelope } from "@photon-ai/api";
import { parseWebhookEnvelope } from "@photon-ai/api/2026-07-01";

const envelope = readEventEnvelope(payload);
const event = parseWebhookEnvelope(envelope);
```

Known `data` is decoded by the generated Zod model or raises `EventDecodeError`.
Import `KnownEvent` or a named variant such as `SmsMessageReceivedEvent` from
the dated entry point to use the decoded types in your own signatures.
Additional fields don't prevent decoding. Constraints not represented in that
model (for example, producer-only refinements) are not rechecked. Unknown event
types retain the original JSON in `raw`.

`events.subscribe` uses the Node.js 22+ built-in WebSocket to speak the Socket.IO
event protocol with the client's credentials, API origin, and import date.
The first `EventStreamItem` is `started`. Save its acknowledged `startSeq` as
the initial processed cursor before handling any deliveries. On resume, keep
your existing positive cursor. Save the `seq` after processing a `delivery`
or deliberately skipping an `undecodable` item.
`undecodable` carries the decode error and does not stop the stream. Reconnect
with the last saved cursor; never reconnect with `0` after saving a positive
cursor. See [Cursors and replay](https://photon.codes/docs/beta/api-reference/websocket/cursors).
There is no automatic reconnect. Breaking the loop or aborting `signal` closes
the connection.
`queueLimit` defaults to 128; an overflowing queue raises `EventStreamError`
with `kind === "queueFull"`. Explicitly non-fatal command and reply notices do not
interrupt read-only subscriptions. A `rejected` stream error includes
`retryAfterMs` and `reason` when the server sends them. Invalid and retired
version rejections use the root API-version errors.

## API reference

The OpenAPI contract this client is generated from is
[`openapi/openapi.json`](https://github.com/photon-hq/api/blob/main/openapi/openapi.json)
in [photon-hq/api](https://github.com/photon-hq/api), with a Postman
collection generated from it. The same repository contains the
[TypeScript](https://github.com/photon-hq/api/tree/main/packages/typescript),
[Python](https://github.com/photon-hq/api/tree/main/packages/python),
[Rust](https://github.com/photon-hq/api/tree/main/packages/rust) and
[Go](https://github.com/photon-hq/api/tree/main/packages/go) clients.

## Versioning

The TypeScript, Python, Rust and Go clients share one version and are
released together. Releases follow semantic versioning, starting at 0.1.0. Before 1.0,
breaking changes increase the minor version. Changes are listed in
[CHANGELOG.md](https://github.com/photon-hq/api/blob/main/CHANGELOG.md).

## Building from source

Generation requires Node.js 26 and no API credentials. From the repository
root:

```sh
npm ci
npm ci --prefix tools/openapi-generator
npm run regenerate:typescript
npm run test:typescript
```

CI regenerates the client from the committed contract and fails if the output
differs from the committed files.

## Support and security

Report bugs and requests through
[GitHub issues](https://github.com/photon-hq/api/issues). Do not include
credentials or private data. Report vulnerabilities privately as described in
[SECURITY.md](https://github.com/photon-hq/api/blob/main/SECURITY.md).

This repository is generated, so external pull requests are not accepted. See
[CONTRIBUTING.md](https://github.com/photon-hq/api/blob/main/CONTRIBUTING.md).

## License

Apache-2.0. See [LICENSE](https://github.com/photon-hq/api/blob/main/LICENSE) and
[NOTICE](https://github.com/photon-hq/api/blob/main/NOTICE).
