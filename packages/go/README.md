# Go client

Import the package for your API date to use its client and typed operations.

Every release includes all non-retired API dates. To use a preview date,
import its dated package. Preview entry points may break in a minor release.
The release notes mark every preview break and name its API date.
Removing a retired date's entry point is a breaking release: a minor below
1.0, a major from 1.0.
The module root, `photonapi`, provides shared options, types, errors, and
webhook verification. The examples here use API date `2026-07-01`.
Requires Go 1.25 or later.

## Installation

```sh
go get github.com/photon-hq/api/packages/go
```

## Quickstart

```go
package main

import (
    "context"
    "errors"
    "log"
    "os"

    photonapi "github.com/photon-hq/api/packages/go"
    sdk "github.com/photon-hq/api/packages/go/v20260701"
)

func main() {
    client := sdk.NewClient(photonapi.WithAPIKey(os.Getenv("PHOTON_API_TOKEN")))

    orgs, err := client.Organizations.ListOrganizations(context.Background(), nil)
    var apiErr *photonapi.APIError
    if errors.As(err, &apiErr) {
        log.Fatalln(apiErr.Code(), apiErr.RequestID)
    }
    if err != nil {
        log.Fatalln(err)
    }
    log.Println(orgs)
}
```

Set `PHOTON_API_TOKEN` to an Account Service Key, which
`listOrganizations` accepts. See the Photon dashboard and documentation to
create credentials.

## Authentication

- `WithAPIKey` sends a static credential (project API key, account service
  key, or a service identity API key) as `Authorization: Bearer`.
- `WithTokenSource` supplies a token that refreshes, such as an OAuth or M2M
  access token; the source runs before requests that need it.

The SDK does not run OAuth flows. Obtain OAuth access tokens and manage
refresh in your application's own authentication flow, then supply the
current token.

## Making requests

The dated package sets exactly one `Photon-Version` header on every request,
including retries and calls made with `WithHTTPClient`. It wins
case-insensitively over any version header supplied through client settings,
header providers, or request options.

- **Services** mirror the API namespaces: `client.Organizations`,
  `client.Projects.Platforms`, and so on. A method takes a `context.Context`,
  a `*<Operation>Params` struct (path, query and header parameters and
  `Body`) when the operation has any, and optional `RequestOption`s.
- **Response metadata**: pass `photonapi.WithResponseInfo(&info)` to receive
  the status, headers, request ID and the server's `Photon-Version` as
  `PhotonVersion`, which is empty when the server omits it. Downloads return a
  `*BinaryResponse` whose `Body` the caller closes.
- **Uploads**: a file upload such as `client.Projects.UploadAttachment`
  takes `Body: &photonapi.UploadFile{Data: data, ContentType: "text/plain", Filename: "hello.txt"}`
  (`Filename` is optional). The client sends a `multipart/related` body, a
  JSON part that describes the file and then the file, sets Content-Type and
  Content-Length, and sends the same bytes again on a retry. `Metadata`, a
  `map[string]any` beside `Body`, is JSON the API stores with the file; the
  JSON part carries it, and nil or empty sends none.
- **Forward compatibility**: enums are plain string types (unknown values
  pass through), unknown response members are ignored, and unions are
  `Union` values that keep the raw JSON; branch on `Kind()` and decode with
  `As<Member>()`. Timestamps are `Timestamp` (UTC, millisecond precision).
  A member the response leaves out reads as its zero value (`nil` for a
  pointer), even when the contract requires it.

## Errors

Use `errors.As` to read `*photonapi.APIError` for a non-2xx response (with the HTTP
status, the problem body as `Problem`, the request ID, the server's
`PhotonVersion` if sent, and a capped raw body),
`*TransportError` for connection failures, and `*ResponseDecodeError` when the
body of a JSON response cannot be parsed or a member has a JSON type its model
cannot hold. Use `errors.Is` with `photonapi.ErrInvalidAPIVersion` or
`photonapi.ErrRetiredAPIVersion` to distinguish version problems. Use
`errors.As` with `*photonapi.APIVersionError` for `Code`, `Requested`, and
`SupportedVersions`. The HTTP origin carries the response, and the version
error unwraps to its `*photonapi.APIError`.

## Retries and timeouts

Requests that fail with 408, 429, 502, 503 or 504, or with a transport error,
are retried for reads, `PUT` and `DELETE` requests, and writes that carry an
`Idempotency-Key`; the client generates a UUIDv4 key when the params field is
empty and reuses it across retries. A request with a key is also retried, with
the same key, after a `409` whose problem `code` is
`IDEMPOTENCY_REQUEST_IN_PROGRESS`; no other `409` is. When such a call fails,
the `IdempotencyKey` field of `*APIError` and `*TransportError` holds the key
it sent. `Retry-After` is honoured up to `WithMaxRetryAfter` (60 seconds by
default). `WithMaxRetries` and `WithRetryDelay` adjust the policy, and
`WithHTTPClient` supplies your own `*http.Client` with its own timeout.

## Base URL

The client uses `https://api.photon.codes` (exported as `DefaultBaseURL` by each
dated package). For tests and alternative environments, pass `WithBaseURL`:

```go
client := sdk.NewClient(
    photonapi.WithBaseURL("http://localhost:8080"),
    photonapi.WithAPIKey(token),
)
```

## User-Agent

Every request carries this `User-Agent` header, in the product syntax of
RFC 9110. The second line is an example:

```text
photon-api-go/<version> (<os>; <arch>) go/<version>
photon-api-go/0.7.1 (linux; amd64) go/1.26.2
```

| Part | Value |
| --- | --- |
| `photon-api-go/<version>` | The version of this module (`photonapi.SDKVersion`) |
| `(<os>; <arch>)` | `runtime.GOOS` and `runtime.GOARCH`, such as `linux; amd64` |
| `go/<version>` | `runtime.Version()` without its `go` prefix |

Put your application's product tokens in front with `WithUserAgent`:

```go
client := sdk.NewClient(photonapi.WithUserAgent("myapp/1.2.3"))
// User-Agent: myapp/1.2.3 photon-api-go/0.7.1 (linux; amd64) go/1.26.2
```

An empty value adds nothing. A `User-Agent` set with `WithHeader`,
`WithHeaderProvider` or `WithRequestHeader` replaces the whole value.
Earlier releases sent the `WithUserAgent` value alone; to keep sending only
your own value, set it with `WithHeader("User-Agent", ...)`. Nothing else is
sent: no host name, user, path or environment value.

## Dated events

```go
event, err := dated.ParseWebhook(body, r.Header, webhookSecret)

client := dated.NewClient(photonapi.WithAPIKey(projectKey))
startSeq := loadCursor()
for item, err := range client.SubscribeEvents(ctx, photonapi.SubscribeOptions{
    ProjectID: projectID,
    StartSeq:  startSeq,
}) {
    if err != nil {
        return err
    }
    switch item := item.(type) {
    case photonapi.EventStreamStarted[eventmodels.Event]:
        if startSeq != 0 {
            continue
        }
        if err := saveCursor(item.StartSeq); err != nil {
            return err
        }
    case photonapi.EventDelivery[eventmodels.Event]:
        if err := handleEvent(item.Event); err != nil {
            return err
        }
        if err := saveCursor(item.Seq); err != nil {
            return err
        }
    case photonapi.EventUndecodable[eventmodels.Event]:
        return item.Err // Stop rather than checkpoint past an unhandled delivery.
    }
}
```

Import `github.com/photon-hq/api/packages/go/v20260701` as `dated` and
`github.com/photon-hq/api/packages/go/v20260701/eventmodels` as `eventmodels`. Pass the original body for
[Standard Webhooks](https://www.standardwebhooks.com/) signature verification.
Use `errors.As` to distinguish `*photonapi.WebhookVerificationError` from
`*photonapi.EventDecodeError`; the latter has `Kind == photonapi.EventDecodeVersionMismatch`
for a different date. When accepting two destination dates,
call root `VerifyWebhook` and route its envelope by `APIVersion()` to the
matching `ParseWebhookEnvelope`. The SDK does not convert the event.

If you run your own authenticated Photon connection, pass the event's JSON
bytes to `ReadEventEnvelope`, then use the dated parser. The reader doesn't
verify signatures. For webhooks, use `VerifyWebhook` instead.

```go
envelope, err := photonapi.ReadEventEnvelope(payload)
if err != nil {
    return err
}
event, err := dated.ParseWebhookEnvelope(envelope)
if err != nil {
    return err
}
```

The return interface and concrete event types are in
`github.com/photon-hq/api/packages/go/v20260701/eventmodels`. Known `data` is decoded into
generated Go models or returns `*photonapi.EventDecodeError`. `encoding/json`
ignores unknown fields; omitted nested fields can decode to zero values.
String patterns and formats not represented in generated types are not
checked. `eventmodels.UnknownEvent` retains the original JSON for an
unfamiliar type.

`SubscribeEvents` uses the client's credentials, API origin and import date.
`StartSeq: 0` selects the current tail; a positive cursor resumes after it
within retained history. Save the first item's acknowledged `StartSeq` as your
initial cursor before handling any deliveries. Keep an existing positive
cursor when resuming. Advance it after processing a delivery or deliberately
skipping an undecodable one. Reconnect with the same dated package and the
last saved cursor, never `0` once it is positive. Delivery can be duplicated;
process events idempotently. See [Cursors and replay](https://photon.codes/docs/beta/api-reference/websocket/cursors).

The subscription pauses reads when its bounded delivery queue fills and does
not reconnect automatically. Break the range or cancel the context to close it.
Explicitly non-fatal command and reply notices do not interrupt read-only
subscriptions. Use `errors.As` with `*photonapi.EventStreamError` for terminal
stream failures. Rejections report `Code`, `Reason` (empty if absent),
`Retryable`, and optional `RetryAfterMS` (nil if absent). Invalid and retired
version rejections remain `*photonapi.APIVersionError`.

## API reference

The full method and type reference is on
[pkg.go.dev](https://pkg.go.dev/github.com/photon-hq/api/packages/go/v20260701). The
[dated OpenAPI contract](https://github.com/photon-hq/api/blob/main/openapi/versions/2026-07-01/openapi.json)
for these examples is in [photon-hq/api](https://github.com/photon-hq/api),
with a Postman collection generated from it. The same repository contains the
[TypeScript](https://github.com/photon-hq/api/tree/main/packages/typescript),
[Python](https://github.com/photon-hq/api/tree/main/packages/python) and
[Rust](https://github.com/photon-hq/api/tree/main/packages/rust) clients.

## Versioning

The TypeScript, Python, Rust and Go clients share one version and are
released together; the Go module is versioned by the `packages/go/vX.Y.Z`
tag. Each dated package's `APIVersion` and `SourceSHA256` identify its source
contract, independently of the module's release version. Releases follow
semantic versioning, starting at 0.1.0. Before 1.0,
breaking changes increase the minor version. Changes are listed in
[CHANGELOG.md](https://github.com/photon-hq/api/blob/main/CHANGELOG.md).

## Building from source

Generation requires Node.js 26, Python 3.11+ and Go. From the repository
root:

```sh
npm ci
npm run regenerate:go
npm run test:go
```

The files in each `vYYYYMMDD/` directory are generated by `tools/go-codegen`.
The module root and `internal/transport` are shared by all dates. CI
regenerates the dated clients from the committed contracts and fails if
the output differs from the committed files.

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
