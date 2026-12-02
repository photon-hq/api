export { Photon, type PhotonOptions } from "./client.js";
export { DEFAULT_API_VERSION, SOURCE_SHA256 } from "./config.generated.js";
export {
  ApiError,
  PhotonError,
  ResponseValidationError,
  TransportError,
  type ResponseValidationErrorOptions,
} from "./errors.js";
export type {
  HeaderProvider,
  HeaderValues,
  RetryContext,
  RetryOptions,
} from "./transport.js";
export {
  verifyWebhook,
  WebhookVerificationError,
  type VerifyWebhookOptions,
  type WebhookHeaders,
} from "./webhooks.js";
export type {
  PhotonNamespaces,
  PhotonRawNamespaces,
  RawResponse,
  RequestOptions,
} from "./rpc.generated.js";
export * from "./schemas.js";

// Contract types, type-only as Hey API's own entry exposes them: component
// schemas plus each operation's `<Op>Data`, `<Op>Errors`/`<Op>Error` and
// `<Op>Responses`/`<Op>Response`.
export type * from "./generated/types.gen.js";
