#![forbid(unsafe_code)]

mod client;
mod config_generated;
mod upload;
mod webhooks;
#[allow(unused_parens)]
mod generated {
    include!("generated.rs");

    #[allow(clippy::result_large_err)]
    async fn send_idempotent(
        core: &support::ClientCore,
        request: reqwest::Request,
    ) -> Result<reqwest::Response, support::Error<std::convert::Infallible>> {
        support::send(core, crate::client::mark_idempotent_operation(request)).await
    }

    impl Client {
        /// A client that sends `options` with each of its calls, sharing this
        /// client's connection pool, retries and credentials. Use it for one
        /// call, as in `client.with_request_options(options).get_project(id)`.
        #[must_use]
        pub fn with_request_options(&self, options: crate::RequestOptions) -> Self {
            let mut core = self.core.clone();
            core.set_backend(options.layer(core.backend().clone()));
            Self { core }
        }

        pub(crate) fn set_backend(&mut self, backend: std::sync::Arc<dyn HttpBackend>) {
            self.core.set_backend(backend);
        }
    }
}

pub use client::{
    DEFAULT_API_VERSION, DEFAULT_BASE_URL, DEFAULT_MAXIMUM_RETRY_AFTER, PhotonClientBuilder,
    RequestOptions, SOURCE_SHA256,
};
pub use generated::*;
pub use upload::UploadFile;
pub use webhooks::{InvalidWebhookSecret, WebhookSecret, WebhookVerificationError, verify_webhook};
