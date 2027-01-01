# photonhq-api

Rust client for the Photon API, generated from the public OpenAPI contract.
Requires Rust 1.88+. The Cargo package is `photonhq-api`; the library is
`photon_ai_api`.

Every release includes all non-retired API dates. To use a preview date,
enable its dated feature. Preview entry points may break in a minor release.
The release notes mark every preview break and name its API date.
Removing a retired date's entry point is a breaking release: a minor below
1.0, a major from 1.0.

## Installation

```sh
cargo add photonhq-api --features v2026_07_01
```

The client is async and runs on Tokio.

## Quickstart

```rust,no_run
use photon_ai_api::{Credential, SecretString};
use photon_ai_api::v2026_07_01::PhotonClientBuilder;

async fn count_projects() -> Result<(), Box<dyn std::error::Error>> {
    let token = std::env::var("PHOTON_API_TOKEN")?;
    let organization_id = std::env::var("PHOTON_ORGANIZATION_ID")?;
    let client = PhotonClientBuilder::new()
        .credential("accountServiceKey", Credential::Bearer(SecretString::from(token)))
        .build()?;
    let result = client
        .count_projects(organization_id, None)
        .await
        .map_err(|error| format!("Project count failed: {error:?}"))?;
    println!("{}", result.inner().count);
    Ok(())
}
```

`countProjects` accepts an Account Service Key (scheme `accountServiceKey`) or an Organization Service Identity API key / M2M access token (scheme `serviceIdentityBearer`).
Set `PHOTON_API_TOKEN` to one of those credentials and register it under the
matching scheme name, and set `PHOTON_ORGANIZATION_ID` to the ID of an
organization it can access. See the Photon dashboard and documentation to
create credentials and find IDs.

## Authentication

Credentials are registered by OpenAPI security-scheme name with
`PhotonClientBuilder::credential` (or `Client::with_credential`). Before sending,
the client checks the operation's `security` requirement against the registered
credentials and returns `Error::RequestConstruction` without sending anything if
none match. An `Authorization` header set through `static_headers` or `headers`
does not satisfy this check.

| Register under | Description |
| --- | --- |
| `"accountServiceKey"` | Account Service Key, prefixed with `pho_ask_`, sent as `Authorization: Bearer <key>`. Acts on behalf of its owning account, subject to the permissions and credential restrictions of each operation. Account access tokens and OAuth grants also use the Bearer header. In organizations that require SSO, Account Service Keys are not accepted for managing the organization's SSO settings, deleting the organization, or checking whether it can be deleted. |
| `"projectApiKey"` | Project API key, `pho_sk_` prefixed, sent as `Authorization: Bearer <key>`. Bound to one project, so it is accepted only under `/v1/projects/{projectId}` and refused everywhere else. |
| `"serviceIdentityBearer"` | Organization Service Identity API key or M2M access token, sent as `Authorization: Bearer <credential>`. Restricted to its organization and explicitly granted business permissions. It does not authorize human organization governance or Photon credential management. Never send an M2M client secret to a business endpoint. |
| `"oauth2"` | OAuth grant issued by the Photon authorization server. The token is a bearer JWT whose consented scope is intersected with the permissions the route grants; an empty intersection is `403 insufficient_scope`. |

Every credential is sent as `Authorization: Bearer <credential>`; use
`Credential::Bearer(SecretString)`, or `Credential::Provider` for a token that is
fetched on demand. Each operation's `security` entry in the OpenAPI contract
lists the schemes it accepts. A few operations accept requests without
credentials.

The SDK does not run OAuth flows. Obtain OAuth access tokens and manage refresh
in your application's own authentication flow, then supply the current token.

## Using the client

Enable the feature `v2026_07_01` for that API date; no dated client is compiled by
default. The dated client sends exactly one `Photon-Version`, replacing any
client, per-call, or supplied reqwest value case-insensitively. The crate root
provides shared types, not a client. Raw responses and errors expose the echoed
date through `photon_version()`; `Error<E>::api_version_failure()` returns
`Option<&ApiVersionError>` without requiring the operation type. It contains
`code`, `requested`, and `supported_versions`; the `Http(ResponseValue<Bytes>)`
origin carries the status, response headers, and echoed date.

- Operations are methods on `Client` with snake-case names, for example
  `count_projects`. Path parameters are arguments; optional query parameters use
  a `...Params` builder (for example `CountProjectsParams`). A setter is named
  after its parameter, except that a name matching a standard trait method gets
  a trailing underscore, so `ListVoiceProfilesParams::default().default_(...)`
  sets the `default` parameter.
- Models live in `photon_ai_api::v2026_07_01::types`.
- A file upload, such as `upload_attachment`, takes `&UploadFile`, built with
  `UploadFile::new(data, content_type)` and an optional `.filename(name)`. The
  method sends the `multipart/related` body the API takes (JSON that describes
  the file, then the file) and sets Content-Type and Content-Length; the
  boundary comes from the file's bytes, so a retry with the same
  `Idempotency-Key` sends the same request. `.metadata(entries)` adds JSON
  the API stores with the file, as `(key, serde_json::Value)` pairs or a
  `serde_json::Map`; the JSON part carries it, and the boundary then covers
  that part too. An empty map sends none.
- A successful call returns `ResponseValue<T>`: `inner()` / `into_inner()` give
  the body, `status()` and `headers()` the response metadata. Operations with
  several success statuses return status-tagged variants.
- `static_headers(HeaderMap)` or `headers(async closure)` add headers to every
  request; the closure runs before every attempt. Headers set by the operation
  take precedence.
- For one call, `client.with_request_options(RequestOptions::new().header(name, value))`
  returns a client with the same connections, retry settings and credentials
  whose requests also carry those headers. Except for `Photon-Version`, each
  replaces the client's value for the same name, including a supplied reqwest
  client's default headers; headers set by the operation still take precedence
  for those names. `BlockingClient` has no request options.

Serde checks required fields, primitive types, unions and constants, and a
response that fails these checks returns `Error::Decode`. A nullable field the
response leaves out reads as `None`. The client has no option to accept other
mismatches, because its models cannot hold a missing value of a non-nullable
type. Constraints
such as string patterns, numeric ranges and collection sizes are validated by
the server. The device-token method sends JSON; its equivalent form-encoded
representation is not exposed.

### Nullable fields

Optional nullable request fields use `Option<Option<T>>`: `None` omits the field,
`Some(None)` sends JSON `null`, and `Some(Some(value))` sends a value. For example,
set voice-profile inbound `credentials` to `Some(None)` to clear saved credentials;
use `None` to leave them unchanged. JSON deserialization preserves these three
states as well.

### Shared model identities

Request structs and enums, including their nested models, keep distinct Rust type
identities, even when two operations accept the same fields. Equivalent models
outside those input graphs, and equivalent response-header models, share
definitions to reduce compiler work. Every generated name and constructor remains
available. Field names, serde rules, wire values and header parsing are
preserved. Shared names have one Rust type identity: `Debug` and `type_name` may
show the canonical name, and separate trait implementations for two shared names
would overlap. Do not use model names as wire identifiers.

### Blocking client

The optional `blocking` feature adds `BlockingClient`, a synchronous wrapper that
drives the async client on its own current-thread Tokio runtime. Build and call
it outside any async runtime (for example on a `std::thread`).

```rust,no_run
use photon_ai_api::{Credential, SecretString, DEFAULT_BASE_URL};
use photon_ai_api::v2026_07_01::BlockingClient;

let client = BlockingClient::new(DEFAULT_BASE_URL)?
    .with_credential("accountServiceKey", Credential::Bearer(SecretString::from(token)));
```

`BlockingClient` is built directly, not through `PhotonClientBuilder`, so the
builder's timeout and retry behavior below does not apply to it. Use
`BlockingClient::with_client` to supply a `reqwest::Client` with your own
timeouts.

## Errors

Operations return `Result<ResponseValue<T>, Error<E>>`, where `E` is the
operation's typed error type. When an operation documents a single error status
with a body, `E` is that body type. Otherwise `E` is a per-operation enum (for
example `CountProjectsError`) with one variant per documented error status, and
a unit variant such as `Status400` for a status documented without a body.
`Error` is non-exhaustive.

| Variant | When |
| --- | --- |
| `RequestConstruction` | Invalid base URL, serialization failure, or no registered credential satisfies the operation's security requirement. Nothing is sent. |
| `Transport` | DNS, connection or TLS failure. |
| `Timeout` | The request timeout elapsed. |
| `Protocol` | Malformed HTTP or decompression failure. |
| `Redirect` | The redirect policy was exhausted. |
| `Api(ResponseValue<E>)` | A documented error status, decoded into `E`, with status and headers. |
| `ApiVersion` | The API reported an invalid or retired API date. Use `api_version_failure()` to inspect it independently of `E`. |
| `UnexpectedStatus { status, headers, body, idempotency_key }` | An undocumented status; the raw body is kept. |
| `Decode { status, headers, path, body, truncated, idempotency_key }` | A response body did not match its model. Error bodies are kept up to 64 KiB. |
| `InterruptedBody` | The connection dropped while a streamed body was read. |

`Error::is_transient()` reports whether a failure is a transport error, timeout,
interrupted body, 429 or 5xx. `Error::idempotency_key()` returns the
`Idempotency-Key` header the request sent, or `None` when none was sent or the
request failed before sending.

## Retries and timeouts

These apply to clients built with `PhotonClientBuilder`.

| Builder method | Default | Behavior |
| --- | --- | --- |
| `timeout(Duration)` | 30 seconds | Applied to each attempt, and as the connect timeout of the default HTTP client. |
| `max_attempts(usize)` | `3` | Total attempts, including the first. Values are clamped to 1 to 3; `1` disables retries. |
| `maximum_retry_after(Duration)` | 60 seconds | Longest `Retry-After` the client waits for. |

- Only `GET`, `HEAD`, `OPTIONS`, `TRACE`, `PUT` and `DELETE` requests, and
  requests that carry an `Idempotency-Key` header, are retried. When an
  operation declares `Idempotency-Key` and the caller omits it (where optional) or passes `""`, the client
  generates a UUIDv4 once per call and reuses it across retries. Other mutations
  are sent once. A request whose body cannot be cloned is sent once.
- A request that carries an `Idempotency-Key` is also retried, with the same
  key, after a `409` whose problem `code` is `IDEMPOTENCY_REQUEST_IN_PROGRESS`.
  No other `409` is retried. When such a call fails, `Error::idempotency_key()`
  returns the key it sent.
- Apart from that `409`, retries happen only after status 408, 429, 502, 503 or
  504. Transport failures
  and timeouts are not retried. The status list is not configurable.
- Without `Retry-After`, the delay is random between 0 and
  `min(2 s, 250 ms * 2^(attempt - 1))`. The backoff is not configurable.
- `Retry-After` (whole seconds or an HTTP date) is used as the delay. If it
  exceeds `maximum_retry_after`, the client stops retrying and returns that
  response, which is then reported as an error for an error status.
- `reqwest_client(reqwest::Client)` supplies your own HTTP client; the per-attempt
  timeout and retry behavior still apply. This and `Client::with_client` keep the
  supplied client's TLS, proxy settings, and other default headers.

## Base URL

The client uses `https://api.photon.codes` (also exported as `DEFAULT_BASE_URL`). For
tests and alternative environments, call `base_url`:

```rust,no_run
let client = PhotonClientBuilder::new()
    .base_url("http://localhost:8080")
    .credential("accountServiceKey", Credential::Bearer(SecretString::from(token)))
    .build()?;
```

## User-Agent

Every request from a client that `PhotonClientBuilder` or `Client::new` builds
carries this `User-Agent` header, in the product syntax of RFC 9110. The second
line is an example:

```text
photon-api-rust/<version> (<os>; <arch>) rust/<rustc version>
photon-api-rust/0.7.1 (linux; x86_64) rust/1.88.0
```

| Part | Value |
| --- | --- |
| `photon-api-rust/<version>` | The version of `photonhq-api` |
| `(<os>; <arch>)` | `std::env::consts::OS` and `std::env::consts::ARCH`, such as `linux; x86_64` |
| `rust/<rustc version>` | The compiler that built the crate, which its build script reads from `rustc --version`; left out when that fails |

Put your application's product tokens in front with `user_agent`:

```rust,no_run
let client = PhotonClientBuilder::new().user_agent("myapp/1.2.3").build()?;
// User-Agent: myapp/1.2.3 photon-api-rust/0.7.1 (linux; x86_64) rust/1.88.0
```

An empty value adds nothing, and one that is not a valid header value fails
`build` with `Error::RequestConstruction`. A `User-Agent` in `static_headers`
or `headers`, or one set with `with_request_options`, replaces the whole value.
The SDK's value replaces one set as a default header on a `reqwest::Client` you
pass with `reqwest_client`, because reqwest lets request headers override a
client's defaults: set yours with `user_agent` or `static_headers` instead.
Requests through a `reqwest::Client` you pass to `Client::with_client` carry
its own headers and no SDK `User-Agent`; requests through a backend you pass to
`Client::with_backend` carry what that backend sends. The event WebSocket
handshake does not go through either: it carries the `User-Agent` above for a
client that `PhotonClientBuilder` or `Client::new` builds, and none for one
from `with_client` or `with_backend`, even when its `reqwest::Client` has a
default `User-Agent`. A `User-Agent` set with `with_request_options` is sent
there too.
Nothing else is sent: no host name, user, path or environment value.

## Dated events

For HTTP calls, the date feature is enough and does not compile the event
models. Add `event-models` to use the dated `Event` and `event_models` types
or parse webhook deliveries:

```sh
cargo add photonhq-api --features v2026_07_01,event-models
```

```rust,no_run
let secret = WebhookSecret::new(&webhook_secret)?;
let event = v2026_07_01::parse_webhook(&body, &headers, &secret)?;
```

Pass the original bytes for [Standard Webhooks](https://www.standardwebhooks.com/)
verification. `parse_webhook` returns `WebhookError::Verification` for a bad
signature and `WebhookError::Decode(EventDecodeError::VersionMismatch { .. })`
for a different date. `parse_webhook_envelope` returns `EventDecodeError` directly.
Root `verify_webhook` works without a date or event feature. During destination
upgrades, it returns an envelope for routing to the right `parse_webhook_envelope`;
it does not convert it.

If you run your own authenticated Photon connection, pass the event as a
`serde_json::Value` to `read_event_envelope`, then use the dated parser.
The reader doesn't verify signatures. For webhooks, use `verify_webhook` instead.

```rust
use photon_ai_api::{read_event_envelope, v2026_07_01::parse_webhook_envelope};

let envelope = read_event_envelope(payload)?;
let event = parse_webhook_envelope(&envelope)?;
```

Known event data is decoded by generated Serde models or produces `EventDecodeError`.
Additional fields don't prevent decoding. Schema refinements not represented in
those models (such as regexes on plain strings) are not rechecked.
`Event::Unknown { id, r#type, api_version, raw }` retains unfamiliar event types without decoding their data.

For subscriptions, enable `events` alongside `v2026_07_01`.
`events` includes `event-models`. The stream opens on first poll inside Tokio,
using the client's credentials, API origin and pinned date. The default `rustls`
feature selects TLS for both HTTP and WebSocket.

```rust,no_run
use futures_util::{StreamExt, pin_mut};
use photon_ai_api::{EventStreamError, EventStreamItem};
use photon_ai_api::v2026_07_01::{Client, SubscribeOptions};

async fn read_events(client: &Client, project_id: String, start_seq: u64) -> Result<(), EventStreamError> {
    let stream = client.subscribe_events(SubscribeOptions { project_id, start_seq });
    pin_mut!(stream);
    while let Some(item) = stream.next().await {
        match item? {
            EventStreamItem::Started { start_seq } => println!("Accepted cursor: {start_seq}"),
            EventStreamItem::Delivery(delivery) => println!("Delivered: {}", delivery.seq),
            EventStreamItem::Undecodable { seq, error } => eprintln!("Cannot decode {seq}: {error}"),
            _ => {}
        }
    }
    Ok(())
}
```

Use `start_seq: 0` (also the default for `SubscribeOptions::new`) to start live.
The first successful item is `Started`. Save its acknowledged `start_seq` as
your initial cursor, before any delivery. Keep an existing positive cursor
when resuming. Advance it after processing a `Delivery` or deliberately
skipping an `Undecodable` item. Reconnect with your last saved cursor; never
use `0` after a positive cursor. See [Cursors and replay](https://photon.codes/docs/beta/api-reference/websocket/cursors).

The stream pauses reads when its bounded queue fills and does not reconnect.
Dropping it closes the socket. Explicitly non-fatal command and reply notices do
not interrupt read-only subscriptions. A terminal `Err(EventStreamError)` ends
the stream: `ApiVersion` exposes the root `ApiVersionError` for invalid or
retired versions, and `Rejected` includes the server's reason and retry delay
when supplied.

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
npm run regenerate:rust
cargo test --locked -p photonhq-api --all-features
```

`npm run regenerate:rust` runs the pinned Spargen generator through Cargo for
each published date. The source repository compares the full generated tree
before export.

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
