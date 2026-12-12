# Photon API

The dated OpenAPI contracts of the Photon API, one package per SDK language,
and a Postman collection for the documentation date. Choose a dated SDK
entry point to select its types and the date it sends.

| Language | Package | Install | Documentation |
| --- | --- | --- | --- |
| TypeScript / JavaScript | [`@photon-ai/api`](https://www.npmjs.com/package/@photon-ai/api) | `npm install @photon-ai/api` | [packages/typescript](packages/typescript/README.md) |
| Python | [`photonhq-api`](https://pypi.org/project/photonhq-api/) | `pip install photonhq-api` | [packages/python](packages/python/README.md) |
| Rust | [`photonhq-api`](https://crates.io/crates/photonhq-api) | `cargo add photonhq-api --features v2026_07_01` | [packages/rust](packages/rust/README.md) |
| Go | [`github.com/photon-hq/api/packages/go`](https://pkg.go.dev/github.com/photon-hq/api/packages/go) | `go get github.com/photon-hq/api/packages/go/v20260701` | [packages/go](packages/go/README.md) |

| File | Contents |
| --- | --- |
| [`openapi/openapi.json`](openapi/openapi.json) | OpenAPI 3.1 contract, restricted to public operations. Server: `https://api.photon.codes`. |
| [`postman/collection.json`](postman/collection.json) | Postman collection generated from the contract. |
| [`docs/`](docs) | The API Client guide published on the Photon documentation site. |

## Try it in Postman

[![Run in Postman](https://run.pstmn.io/button.svg)](https://app.getpostman.com/run-collection/58645896-f0273a59-bd8f-4c08-8f76-62b74a7cbdd1?action=collection%2Ffork&source=rip_markdown&collection-url=entityId%3D58645896-f0273a59-bd8f-4c08-8f76-62b74a7cbdd1%26entityType%3Dcollection%26workspaceId%3D4c8fb23d-a1e6-4292-9475-6696a2618aa8)

The button forks the hosted collection into your own Postman workspace. Every
release updates it in [Photon's public Postman workspace](https://www.postman.com/photonhq/photon-api). You can instead
download [`postman/collection.json`](postman/collection.json) and import it.

1. Set the empty `apiToken` variable to a supported API key or token. Keep it
   private.
2. Fill in the required path, query and body values, review the request, and
   send it. Mutating requests change resources in your account.

See [postman/README.md](postman/README.md) for details.

## Credentials

Every credential is sent as `Authorization: Bearer <credential>`. Each
operation's `security` entry lists the schemes it accepts; a few operations
accept requests without credentials.

| Security scheme | Description |
| --- | --- |
| `accountServiceKey` | Account Service Key, prefixed with `pho_ask_`, sent as `Authorization: Bearer <key>`. Acts on behalf of its owning account, subject to the permissions and credential restrictions of each operation. Account access tokens and OAuth grants also use the Bearer header. In organizations that require SSO, Account Service Keys are not accepted for managing the organization's SSO settings, deleting the organization, or checking whether it can be deleted. |
| `projectApiKey` | Project API key, `pho_sk_` prefixed, sent as `Authorization: Bearer <key>`. Bound to one project, so it is accepted only under `/v1/projects/{projectId}` and refused everywhere else. |
| `serviceIdentityBearer` | Organization Service Identity API key or M2M access token, sent as `Authorization: Bearer <credential>`. Restricted to its organization and explicitly granted business permissions. It does not authorize human organization governance or Photon credential management. Never send an M2M client secret to a business endpoint. |
| `oauth2` | OAuth grant issued by the Photon authorization server. The token is a bearer JWT whose consented scope is intersected with the permissions the route grants; an empty intersection is `403 insufficient_scope`. |

The clients do not run OAuth flows. Obtain OAuth access tokens and manage
refresh through your application's own authentication flow. See the Photon
dashboard and documentation to create credentials.

## Versioning

Every SDK release includes all non-retired API dates: preview, latest, and
maintain. Preview dates ship in ordinary releases; their entry points may have
breaking changes in a minor release. The release notes mark every preview
break and name its API date. Removing a retired date's entry point is a
breaking release: a minor below 1.0, a major from 1.0.

The three packages share one version and are released together: every release
publishes `@photon-ai/api`, `photonhq-api` and `photonhq-api` at the same
version, even when one of them has no changes. Releases follow semantic
versioning, starting at 0.1.0; before 1.0, features and breaking changes bump
the minor version. Each release is tagged `v<version>` and its changes are listed in
[CHANGELOG.md](CHANGELOG.md). A release's GitHub page carries the exact files
published to npm, PyPI and crates.io, with their SHA-256s and GitHub build
attestations (`gh attestation verify FILE --repo photon-hq/api`).

## Building from source

Generation needs no API credentials. It requires Node.js 26; the Python client
also needs Python 3.11+, and the Rust client Rust 1.88+.

```sh
npm ci
npm ci --prefix tools/openapi-generator
npm ci --prefix tools/postman --ignore-scripts
python -m pip install -r tools/python-codegen/requirements-dev.txt
npm run generate
python -m pip install -e packages/python
npm test
```

`npm run regenerate:typescript`, `regenerate:python`, `regenerate:rust`, and
`regenerate:go` rebuild one package across its published dates. Each date's
input is in `openapi/versions/`. Reproduction of the exported SDKs is checked
at the source before export; this repository verifies provenance and tests the
published tree.

## Support and security

Report bugs and requests through
[GitHub issues](https://github.com/photon-hq/api/issues). Do not include
credentials or private data. Report vulnerabilities privately as described in
[SECURITY.md](SECURITY.md). This repository is generated, so external pull
requests are not accepted; see [CONTRIBUTING.md](CONTRIBUTING.md).

## License

Apache-2.0. See [LICENSE](LICENSE) and [NOTICE](NOTICE).
