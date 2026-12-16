# photonhq-api

Synchronous and asynchronous Python client for the Photon API, generated from the
public OpenAPI contract. Requires Python 3.11+ and imports as `photon_api`.
One wheel installs the supported API dates as separate modules. The examples
use `photon_api.v2026_07_01`; its `API_VERSION` and `SOURCE_SHA256`
identify the API date and source contract. `photon_api.SDK_VERSION` is
the installed package version, independent of the API date.

Every release includes all non-retired API dates. To use a preview date,
import its dated module. Preview entry points may break in a minor release.
The release notes mark every preview break and name its API date.
Removing a retired date's entry point is a breaking release: a minor below
1.0, a major from 1.0.

## Installation

```sh
pip install photonhq-api
```

## Quickstart

```python
import os

from photon_api.v2026_07_01 import Photon

token = os.environ["PHOTON_API_TOKEN"]
organization_id = os.environ["PHOTON_ORGANIZATION_ID"]

with Photon(headers={"Authorization": f"Bearer {token}"}) as photon:
    result = photon.organizations.projects.count({"path": {"organizationId": organization_id}})
    print(result.count)
```

`countProjects` accepts an Account Service Key or an Organization Service Identity API key / M2M access token.
Set `PHOTON_API_TOKEN` to one of those credentials and `PHOTON_ORGANIZATION_ID`
to the ID of an organization it can access. See the Photon dashboard and
documentation to create credentials and find IDs.

Sync and async methods accept a dict or the operation's input model. The SDK
validates mappings before sending a request. A missing or mistyped field
raises `pydantic.ValidationError` with the field's location.

If you store the dict in a variable, use `CountProjectsInputTypedDict` to
check the keys and values statically. You can also validate it ahead of time
and pass the resulting `CountProjectsInput` instead:

```python
from photon_api.v2026_07_01.rpc_generated import CountProjectsInput, CountProjectsInputTypedDict

request: CountProjectsInputTypedDict = {"path": {"organizationId": organization_id}}
typed_request = CountProjectsInput.model_validate(request)
```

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

`headers` accepts a mapping or a callable returning one. The callable runs before
every attempt, including retries, so it can return a freshly refreshed token.
For `AsyncPhoton` the callable may be async; for `Photon` it must be synchronous.

## Making requests

```python
import asyncio
import os

from photon_api.v2026_07_01 import AsyncPhoton


async def main() -> None:
    token = os.environ["PHOTON_API_TOKEN"]
    organization_id = os.environ["PHOTON_ORGANIZATION_ID"]
    async with AsyncPhoton(headers={"Authorization": f"Bearer {token}"}) as photon:
        result = await photon.organizations.projects.count(
            {"path": {"organizationId": organization_id}}
        )
        print(result.count)


asyncio.run(main())
```

- `Photon` is synchronous; `AsyncPhoton` has the same methods as coroutines.
- Operations are grouped into namespaces that follow the API paths, for example
  `photon.organizations.projects.count`. Namespaces and methods are snake_case,
  as in `photon.projects.agent_profile.get`. Pass a dict or the corresponding
  input model from `photon_api.v2026_07_01.rpc_generated` with `path`, `query`,
  `body` and `headers` as the operation declares.
- A file upload, such as `photon.projects.upload_attachment`, takes an
  `UploadFile(data=..., content_type=..., filename=...)` from `photon_api`
  as its `body` (`filename` is optional). The client sends the
  `multipart/related` body the API takes (JSON that describes the file, then the
  file) and sets Content-Type and Content-Length; the boundary comes from the
  file's bytes, so a retry with the same idempotency key sends the same request.
  An optional `metadata` dict beside `body` in the input is JSON the API
  stores with the file: the client sends it in the JSON part and derives the
  boundary from that part too. An empty dict sends none.
- Every method also takes a keyword-only `options`, a `RequestOptions`
  dictionary, for one call: its `headers` replace the client's value for the
  same header names, and a header member of the input still takes precedence.
  The dated module's `Photon-Version` always wins: it replaces any value from
  `headers`, `options`, the input or an injected HTTPX client, regardless of
  case, on every attempt.
- The normal facade returns the response model. `photon.raw` has the same methods
  and returns a `RawResponse` with `data`, `status`, `headers`, `request_id`
  and `photon_version`. The last two come from the `x-request-id` and
  `Photon-Version` response headers when present, or are `None`.
- Close the client to release connections: use `with` / `async with`, or call
  `close()` / `await close()`. A client you pass in with `client=` is not closed
  for you.

Request inputs and responses are Pydantic models typed by the contract.
Building an input model checks types and required fields and raises
`pydantic.ValidationError` if they do not match; limits such as patterns,
lengths and ranges are checked by the API. Successful responses are parsed into
the model declared for their status. When a successful JSON object does not
match that model, for example because a required field is missing, the client
still returns the model, built without validation (Pydantic's `model_construct`):
fields that match are parsed as usual, a field the response leaves out is
`MISSING`, and a field of another type keeps the value the API sent. A body of
another shape, such as `null` or a list where the model is an object, is
returned as sent. Either way your code can meet a value its type does not
allow. Pass
`strict_response_validation=True` to `Photon` or `AsyncPhoton` to raise
`ResponseValidationError` instead. A JSON response whose body cannot be parsed
raises it in either mode. Fields the SDK does not know are kept, and
enums are open (`Literal["a", "b"] | str`), so the client keeps working when the
API adds fields or values. Dates and date-times are strings, as sent.

### Model fields

Omit optional fields that you do not want to send. Pass `None` only when the
schema permits null. Optional fields without defaults use Pydantic's `MISSING`
sentinel; check `model_fields_set` to see which fields were supplied. Request
serialization excludes omitted fields while preserving explicit nulls where
allowed. Extra fields are retained and sent.

The pinned Pydantic release marks `MISSING` experimental. Models containing it
cannot be pickled, and static type checker support is limited. JSON serialization
is supported; use `model_dump(mode="json", by_alias=True, exclude_unset=True)`.

## Errors

Import error classes from `photon_api`; they are the same for every
dated client. All errors extend `PhotonError`, which carries `operation_id`,
`request_id` and `idempotency_key` when known. `photon_version` is the echoed
`Photon-Version` response header, or `None` when not echoed, regardless of the
date sent. `InvalidApiVersionError` and `ApiVersionRetiredError` are
`ApiVersionError` subclasses, not `ApiError`. They expose `code`, `requested`,
and `supported_versions`. When `error.origin.kind == "http"`,
`error.origin.error` is the full `ApiError` and is also the exception's cause.
The version error exposes the same request ID and echoed `photon_version`.

| Class | Raised when | Attributes |
| --- | --- | --- |
| `ApiError` | The API returns a non-success status other than a version rejection. The message is the problem `detail` when present. | `status` (an integer), `headers`, `body` (parsed JSON, or `None`), `raw_body`, `operation_id`, `request_id`, `idempotency_key` |
| `ResponseValidationError` | A successful response has an undocumented status, is not empty when it should be, or cannot be parsed as the JSON the operation returns, or, with `strict_response_validation=True`, does not match its model. | `status`, `raw_body`, `operation_id`, `request_id`, `idempotency_key` |
| `TransportError` | The request failed at the HTTP layer (connection error, timeout) on the last attempt. | `operation_id`, `idempotency_key`; the `httpx` error is in `__cause__` |

```python
from photon_api import ApiError, ApiVersionError

try:
    photon.organizations.projects.count(request)
except ApiVersionError as error:
    print(error.code, error.requested, error.supported_versions)
    raise
except ApiError as error:
    print(error.status, error.request_id, error.body)
    raise
```

## Retries and timeouts

| Argument | Default | Behavior |
| --- | --- | --- |
| `timeout` | `30.0` | Seconds, applied to each attempt. |
| `max_attempts` | `3` | Total attempts, including the first. Values are clamped to 1 to 3; `1` disables retries. |
| `max_retry_after` | `60.0` | Longest `Retry-After`, in seconds, the client waits for. |

- Only `GET`, `HEAD`, `OPTIONS`, `TRACE`, `PUT` and `DELETE` requests, and
  requests that carry an `Idempotency-Key` header, are retried. When an
  operation declares `Idempotency-Key` and the caller omits it (where optional) or passes `""`, the client
  generates a UUIDv4 once per call and reuses it across retries. Other mutations
  are sent once.
- A request that carries an `Idempotency-Key` is also retried, with the same
  key, after a `409` whose problem `code` is `IDEMPOTENCY_REQUEST_IN_PROGRESS`.
  No other `409` is retried. When such a call fails, `error.idempotency_key` on `ApiError` and `TransportError`
  holds the key it sent.
- Retryable requests are retried after status 408, 429, 502, 503 or 504, or after
  an `httpx` error (for example a connection error or timeout). The status list
  and backoff are not configurable.
- Without `Retry-After`, the delay is random between 0 and
  `min(2.0, 0.25 * 2^(attempt - 1))` seconds.
- `Retry-After` (seconds or an HTTP date) is used as the delay. If it exceeds
  `max_retry_after`, the client stops retrying and handles that response (an
  `ApiError` for an error status).
- When attempts run out, the last response is handled normally, or
  `TransportError` is raised.

You can pass your own `httpx.Client` (for `Photon`) or `httpx.AsyncClient` (for
`AsyncPhoton`) as `client=`; the base URL, `timeout` and retry behavior above
still apply.

## Base URL

The client uses `https://api.photon.codes`. For tests and alternative environments,
set `base_url`:

```python
photon = Photon(
    base_url="http://localhost:8080",
    headers={"Authorization": f"Bearer {token}"},
)
```

## User-Agent

Every request from `Photon` and `AsyncPhoton` carries this `User-Agent`
header, in the product syntax of RFC 9110, in place of HTTPX's default. The
second line is an example:

```text
photon-api-python/<version> (<platform>; <machine>) python/<version>
photon-api-python/0.7.1 (linux; x86_64) python/3.12.4
```

| Part | Value |
| --- | --- |
| `photon-api-python/<version>` | The installed version of `photonhq-api` (none from an uninstalled source tree) |
| `(<platform>; <machine>)` | `sys.platform` and `platform.machine()` in lower case, such as `linux; x86_64` |
| `python/<version>` | `platform.python_version()` |

Put your application's product tokens in front with `user_agent`:

```python
photon = Photon(user_agent="myapp/1.2.3")
# User-Agent: myapp/1.2.3 photon-api-python/0.7.1 (linux; x86_64) python/3.12.4
```

An empty value adds nothing. A `User-Agent` in `headers` or in a call's
`options` replaces the whole value, and so does one on an HTTPX client you
pass as `client`, other than HTTPX's default. Nothing else is sent: no host name, user, path or
environment value.

## Dated events

```python
from photon_api.v2026_07_01 import UnknownEvent, parse_webhook

event = parse_webhook(body, headers, secret=webhook_secret)
if isinstance(event, UnknownEvent):
    handle_unknown(event.raw)
```

Pass the original request bytes for [Standard Webhooks](https://www.standardwebhooks.com/)
verification. Bad signatures raise `WebhookVerificationError`; the wrong API date
raises `EventDecodeError` with `kind == "versionMismatch"` and the expected and
actual dates in `failure`. During an upgrade, use root `verify_webhook`
and route its envelope by `api_version` to the dated `parse_webhook_envelope`.
The SDK does not convert events between dates.

If you run your own authenticated Photon connection, pass the event mapping,
JSON string, or UTF-8 bytes to `read_event_envelope`, then use the dated parser.
The reader doesn't verify signatures. For webhooks, use `verify_webhook` instead.

```python
from photon_api import read_event_envelope
from photon_api.v2026_07_01 import parse_webhook_envelope

envelope = read_event_envelope(payload)
event = parse_webhook_envelope(envelope)
```

Known `data` is decoded by generated Pydantic models or raises `EventDecodeError`.
Additional fields don't prevent decoding. The SDK does not run a second schema
validator or enforce producer refinements absent from the Pydantic model.
Unknown event types pass through with their original JSON in `raw`.

Install `photonhq-api[events]` to use `AsyncPhoton.events.subscribe`. It uses
the client's credentials, API origin and import date. It yields
`EventStreamItem[Event]`: one `Started` with the server's acknowledged `start_seq`,
then `Delivery` or `Undecodable` items. A delivery with a valid `seq` but an
invalid payload, envelope or API date yields `Undecodable(seq, error)` with an
`EventDecodeError`; it does not end the stream.

Use `start_seq=0` to start at the current tail, or a saved positive cursor to
resume after it. Save `Started.start_seq` as your initial cursor before
processing any delivery. Keep an existing positive cursor when resuming.
Advance it after processing a delivery or deliberately skipping an undecodable
one. To retry an undecodable delivery instead, stop without advancing past it.

```python
from contextlib import aclosing

from photon_api import Delivery, Started, Undecodable
from photon_api.v2026_07_01 import AsyncPhoton, SubscribeOptions

options = SubscribeOptions(project_id=project_id, start_seq=load_cursor())
async with AsyncPhoton(headers={"Authorization": f"Bearer {project_key}"}) as photon:
    async with aclosing(photon.events.subscribe(options)) as events:
        async for item in events:
            match item:
                case Started(start_seq):
                    if options.start_seq == 0:
                        save_cursor(start_seq)
                case Delivery(event, seq):
                    await handle_event(event)
                    save_cursor(seq)
                case Undecodable(seq, error):
                    await record_skipped_delivery(seq, error)
                    save_cursor(seq)
```

The SDK does not reconnect automatically. Resubscribe with the same dated
client and saved cursor; never go back to `0` once it is positive. Duplicates
are possible; reconnecting with `0` selects a new tail and can miss intervening
events. See [Cursors and replay](https://photon.codes/docs/beta/api-reference/websocket/cursors).
Use `aclosing` to release the socket on early exit.

An overflowing `queue_limit` (default 128) raises `EventStreamError` with
`kind == "queueFull"`. Explicitly non-fatal command and reply notices do not
interrupt read-only subscriptions. Terminal server rejections expose
`failure.code`, `failure.retryable`, and optional `failure.reason` and
`failure.retry_after_ms` when `failure.kind == "rejected"`. Use `retryable`
and any supplied delay when deciding whether to resubscribe. Unknown or
retired API dates still raise `InvalidApiVersionError` or `ApiVersionRetiredError`.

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

Generation requires Node.js 26 and no API credentials; Node.js is not needed to
use the package. From the repository root:

```sh
python -m pip install -r tools/python-codegen/requirements-dev.txt
npm ci
npm run regenerate:python
python -m pip install -e packages/python
npm run test:python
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
