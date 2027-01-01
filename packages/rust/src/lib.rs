#![forbid(unsafe_code)]

extern crate self as photon_sdk_core;

mod client;
mod config_generated;
mod event_envelope;
mod event_errors;
#[cfg(feature = "events")]
mod event_subscription;
mod upload;
mod version_error;
mod webhooks;

include!("support.generated.rs");
include!("modules.generated.rs");

pub use client::{DEFAULT_MAXIMUM_RETRY_AFTER, RequestOptions};
pub use config_generated::DEFAULT_BASE_URL;
pub use event_envelope::{EventEnvelope, read_event_envelope};
pub use event_errors::{EventDecodeError, EventStreamError, WebhookError};
#[cfg(feature = "events")]
pub use event_subscription::{EventDelivery, EventStreamItem};
pub use support::{
    AuthError, Credential, Error, ExecuteFuture, ExposeSecret, HttpBackend, LinkPaginator,
    Middleware, MiddlewareBackend, Next, ReqwestBackend, ResponseValue, RetryBackend, RetryOutcome,
    RetryPolicy, SecretString, SentIdempotencyKey, TokenFuture, TokenProvider, TransportError,
    exponential_backoff, next_link,
};
pub use upload::UploadFile;
pub use version_error::{ApiVersionError, ApiVersionErrorCode, ApiVersionErrorOrigin};
pub use webhooks::{InvalidWebhookSecret, WebhookSecret, WebhookVerificationError, verify_webhook};

#[doc(hidden)]
pub mod __sdk {
    pub use crate::client::{
        SdkDefaultClient, build_default_client,
        builder::{AssembleClient, PhotonClientBuilder},
        mark_idempotent_operation,
    };
    #[cfg(feature = "event-models")]
    pub use crate::event_envelope::{checked_event_json, decode_event};
    #[cfg(feature = "events")]
    pub use crate::event_subscription::{SubscribeOptions, subscribe as subscribe_events};
    #[cfg(all(feature = "blocking", not(target_arch = "wasm32")))]
    pub use crate::support::BlockingRuntime;
    pub use crate::support::{
        AuthError, AuthKind, AuthScheme, ClientCore, Credential, Date, DateTime, Error,
        ExecuteFuture, ExposeSecret, HeaderError, HeaderShape, HttpBackend, LinkPaginator,
        Middleware, MiddlewareBackend, Next, PercentEncoding, ReqwestBackend, ResponseValue,
        RetryBackend, RetryOutcome, RetryPolicy, SecretString, SentIdempotencyKey, StatusSpec,
        TokenFuture, TokenProvider, TransportError, attach_auth, build_url_on, check_known_members,
        classify_error, decode_success, decode_success_bytes, deserialize_normalized,
        exponential_backoff, integral, is_strict, next_link, parse_header, read_error_body,
        read_success_body, require_header, retained_members, send, sent_idempotency_key,
        serialize_form, serialize_millis, serialize_simple, strictly, unexpected_status,
    };
}

pub const SDK_VERSION: &str = env!("CARGO_PKG_VERSION");
