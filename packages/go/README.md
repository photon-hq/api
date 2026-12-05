# Go client

This build sends `Photon-Version: 2026-07-01`. `DefaultAPIVersion` and
`SourceSHA256` identify its date and source contract. Use `WithHeader` or
`WithRequestHeader` to override the pin. The override wins case-insensitively;
the service validates the date.

Go client for the Photon API, generated from the public OpenAPI contract.
Requires Go 1.25+ and has no dependencies outside the standard library.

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
)

func main() {
    client := photonapi.NewClient(photonapi.WithAPIKey(os.Getenv("PHOTON_API_TOKEN")))

    orgs, err := client.Organizations.ListOrganizations(context.Background())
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

Set `PHOTON_API_TOKEN` to an Account Service Key (`pho_ask_...`) or another
supported credential. See the Photon dashboard and documentation to create
credentials.

## Authentication

- `WithAPIKey` sends a static credential (project API key, account service
  key, or a service identity API key) as `Authorization: Bearer`.
- `WithTokenSource` supplies a token that refreshes, such as an OAuth or M2M
  access token; the source runs before requests that need it.

The SDK does not run OAuth flows. Obtain OAuth access tokens and manage
refresh in your application's own authentication flow, then supply the
current token.

## Using the client

- **Services** mirror the API namespaces: `client.Organizations`,
  `client.Projects.Platforms`, and so on. A method takes a `context.Context`,
  a `*<Operation>Params` struct (path, query and header parameters and
  `Body`) when the operation has any, and optional `RequestOption`s.
- **Response metadata**: pass `photonapi.WithResponseInfo(&info)` to receive
  the status, headers and request ID. Downloads return a `*BinaryResponse`
  whose `Body` the caller closes.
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

Methods return `*APIError` for a documented error status (with the HTTP
status, the problem body as `Problem`, the request ID and a capped raw body),
`*TransportError` for connection failures, and `*ResponseDecodeError` when the
body of a JSON response cannot be parsed or a member has a JSON type its model
cannot hold.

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

The client uses `https://api.photon.codes` (exported as `DefaultBaseURL`). For
tests and alternative environments, pass `WithBaseURL`:

```go
client := photonapi.NewClient(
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
| `photon-api-go/<version>` | The version of this module |
| `(<os>; <arch>)` | `runtime.GOOS` and `runtime.GOARCH`, such as `linux; amd64` |
| `go/<version>` | `runtime.Version()` without its `go` prefix |

Put your application's product tokens in front with `WithUserAgent`:

```go
client := photonapi.NewClient(photonapi.WithUserAgent("myapp/1.2.3"))
// User-Agent: myapp/1.2.3 photon-api-go/0.7.1 (linux; amd64) go/1.26.2
```

An empty value adds nothing. A `User-Agent` set with `WithHeader`,
`WithHeaderProvider` or `WithRequestHeader` replaces the whole value.
Earlier releases sent the `WithUserAgent` value alone; to keep sending only
your own value, set it with `WithHeader("User-Agent", ...)`. Nothing else is
sent: no host name, user, path or environment value.

## Webhooks

`VerifyWebhook` checks a webhook delivery's
[Standard Webhooks](https://www.standardwebhooks.com/) signature with the
destination's signing secret (`whsec_...`). Pass the body exactly as it arrived
and the request's `Header`. It returns `nil` when the delivery verified, and the
body is the event, or a `*WebhookVerificationError` when it does not verify:
answer that with `400` and ignore the body.

```go
body, err := io.ReadAll(r.Body)
if err != nil {
    http.Error(w, "unreadable body", http.StatusBadRequest)
    return
}
err = photonapi.VerifyWebhook(body, r.Header, webhookSecret)
var invalid *photonapi.WebhookVerificationError
if errors.As(err, &invalid) {
    http.Error(w, "invalid signature", http.StatusBadRequest)
    return
}
if err != nil {
    // ErrInvalidWebhookSecret: a misconfigured secret, not a bad delivery.
    http.Error(w, "webhook secret misconfigured", http.StatusInternalServerError)
    return
}
```

## API reference

The full method and type reference is on
[pkg.go.dev](https://pkg.go.dev/github.com/photon-hq/api/packages/go). The OpenAPI contract this
client is generated from is
[`openapi/openapi.json`](https://github.com/photon-hq/api/blob/main/openapi/openapi.json)
in [photon-hq/api](https://github.com/photon-hq/api), with a Postman
collection generated from it. The same repository contains the
[TypeScript](https://github.com/photon-hq/api/tree/main/packages/typescript),
[Python](https://github.com/photon-hq/api/tree/main/packages/python) and
[Rust](https://github.com/photon-hq/api/tree/main/packages/rust) clients.

## Versioning

The TypeScript, Python, Rust and Go clients share one version and are
released together; the Go module is versioned by the `packages/go/vX.Y.Z`
tag. Releases follow semantic versioning, starting at 0.1.0. Before 1.0,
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

`*_generated.go` files are generated by `tools/go-codegen`; `client.go`,
`errors.go` and `types.go` are hand-written. CI regenerates the client from
the committed contract and fails if the output differs from the committed
files.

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
