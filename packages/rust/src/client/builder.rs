use std::{convert::Infallible, marker::PhantomData};

use super::*;
use crate::{Credential, Error, config_generated::DEFAULT_BASE_URL};

pub trait AssembleClient: Sized {
    #[allow(clippy::result_large_err)]
    fn assemble(
        backend: Arc<dyn HttpBackend>,
        base_url: &str,
        credentials: Vec<(String, Credential)>,
    ) -> Result<Self, Error<Infallible>>;
}

pub struct PhotonClientBuilder<C> {
    client_type: PhantomData<fn() -> C>,
    base_url: String,
    headers: HeaderProvider,
    user_agent: Option<String>,
    credentials: Vec<(String, Credential)>,
    timeout: Duration,
    max_attempts: usize,
    base_delay: Duration,
    maximum_delay: Duration,
    maximum_retry_after: Duration,
    client: Option<reqwest::Client>,
}

impl<C> Clone for PhotonClientBuilder<C> {
    fn clone(&self) -> Self {
        Self {
            client_type: PhantomData,
            base_url: self.base_url.clone(),
            headers: self.headers.clone(),
            user_agent: self.user_agent.clone(),
            credentials: self.credentials.clone(),
            timeout: self.timeout,
            max_attempts: self.max_attempts,
            base_delay: self.base_delay,
            maximum_delay: self.maximum_delay,
            maximum_retry_after: self.maximum_retry_after,
            client: self.client.clone(),
        }
    }
}

impl<C> fmt::Debug for PhotonClientBuilder<C> {
    fn fmt(&self, formatter: &mut fmt::Formatter<'_>) -> fmt::Result {
        formatter
            .debug_struct("PhotonClientBuilder")
            .field("base_url", &self.base_url)
            .field("user_agent", &self.user_agent)
            .field("credential_count", &self.credentials.len())
            .field("timeout", &self.timeout)
            .field("max_attempts", &self.max_attempts)
            .field("base_delay", &self.base_delay)
            .field("maximum_delay", &self.maximum_delay)
            .field("maximum_retry_after", &self.maximum_retry_after)
            .field("has_custom_client", &self.client.is_some())
            .finish_non_exhaustive()
    }
}

impl<C: AssembleClient> Default for PhotonClientBuilder<C> {
    fn default() -> Self {
        Self::new()
    }
}

impl<C: AssembleClient> PhotonClientBuilder<C> {
    pub fn new() -> Self {
        Self {
            client_type: PhantomData,
            base_url: DEFAULT_BASE_URL.to_owned(),
            headers: HeaderProvider::None,
            user_agent: None,
            credentials: Vec::new(),
            timeout: Duration::from_secs(30),
            max_attempts: 3,
            base_delay: Duration::from_millis(250),
            maximum_delay: Duration::from_secs(2),
            maximum_retry_after: DEFAULT_MAXIMUM_RETRY_AFTER,
            client: None,
        }
    }

    pub fn base_url(mut self, base_url: impl Into<String>) -> Self {
        self.base_url = base_url.into().trim_end_matches('/').to_owned();
        self
    }

    pub fn static_headers(mut self, headers: HeaderMap) -> Self {
        self.headers = HeaderProvider::Static(headers);
        self
    }

    pub fn headers<F, Fut>(mut self, provider: F) -> Self
    where
        F: Fn() -> Fut + Send + Sync + 'static,
        Fut: Future<Output = HeaderMap> + Send + 'static,
    {
        self.headers = HeaderProvider::Dynamic(Arc::new(move || Box::pin(provider())));
        self
    }

    /// Put your application's product tokens, such as `myapp/1.2.3`, in front of
    /// the client's own in the `User-Agent` header. An empty or blank value adds
    /// nothing. A `User-Agent` in [`Self::static_headers`] or [`Self::headers`],
    /// or one set for a call with [`RequestOptions`], replaces the whole value.
    pub fn user_agent(mut self, product: impl Into<String>) -> Self {
        self.user_agent = Some(product.into());
        self
    }

    /// Register a credential under an OpenAPI security-scheme name.
    ///
    /// The scheme name must match a key in `components.securitySchemes`. The
    /// generated client validates operation security requirements before the
    /// transport backend runs, so credentials must be registered here rather
    /// than supplied only through [`Self::static_headers`] or [`Self::headers`].
    pub fn credential(mut self, scheme: impl Into<String>, credential: Credential) -> Self {
        self.credentials.push((scheme.into(), credential));
        self
    }

    pub fn timeout(mut self, timeout: Duration) -> Self {
        self.timeout = timeout;
        self
    }

    pub fn max_attempts(mut self, max_attempts: usize) -> Self {
        self.max_attempts = max_attempts.clamp(1, 3);
        self
    }

    /// Longest server-requested `Retry-After` delay to wait for before a retry
    /// (default 60 seconds). A longer delay is not shortened: the client stops
    /// retrying and returns that response.
    pub fn maximum_retry_after(mut self, maximum_retry_after: Duration) -> Self {
        self.maximum_retry_after = maximum_retry_after;
        self
    }

    pub fn reqwest_client(mut self, client: reqwest::Client) -> Self {
        self.client = Some(client);
        self
    }

    // Keep Spargen's native error type in the public builder contract.
    #[allow(clippy::result_large_err)]
    pub fn build(self) -> Result<C, Error<Infallible>> {
        let user_agent = HeaderValue::from_str(&user_agent_header(self.user_agent.as_deref()))
            .map_err(Error::<Infallible>::request_construction)?;
        let client = match self.client {
            Some(client) => client,
            None => build_default_client(
                reqwest::Client::builder()
                    .connect_timeout(self.timeout)
                    .timeout(self.timeout),
            )
            .map_err(Error::<Infallible>::request_construction)?,
        };
        let backend = PhotonBackend {
            client,
            headers: self.headers,
            user_agent,
            timeout: self.timeout,
            max_attempts: self.max_attempts,
            base_delay: self.base_delay,
            maximum_delay: self.maximum_delay,
            maximum_retry_after: self.maximum_retry_after,
        };
        let backend: Arc<dyn HttpBackend> = Arc::new(backend);
        C::assemble(backend, &self.base_url, self.credentials)
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::{SecretString, support::ClientCore};

    impl AssembleClient for ClientCore {
        fn assemble(
            backend: Arc<dyn HttpBackend>,
            base_url: &str,
            credentials: Vec<(String, Credential)>,
        ) -> Result<Self, Error<Infallible>> {
            let mut core = ClientCore::with_backend(backend, base_url, "2026-07-01")?;
            for (scheme, credential) in credentials {
                core.set_credential(&scheme, credential);
            }
            Ok(core)
        }
    }

    fn builder() -> PhotonClientBuilder<ClientCore> {
        PhotonClientBuilder::new()
    }

    #[test]
    fn maximum_retry_after_is_configurable() {
        assert_eq!(builder().maximum_retry_after, DEFAULT_MAXIMUM_RETRY_AFTER);
        assert_eq!(
            builder()
                .maximum_retry_after(Duration::from_secs(5))
                .maximum_retry_after,
            Duration::from_secs(5)
        );
    }

    #[test]
    fn a_product_token_that_is_not_a_header_value_fails_the_build() {
        let result = builder().user_agent("myapp/1.2.3\r\nx-injected: 1").build();
        assert!(matches!(result, Err(Error::RequestConstruction(_))));
    }

    #[test]
    fn registers_credentials_for_arbitrary_security_schemes() {
        let client = builder()
            .credential(
                "futureSecurityScheme",
                Credential::ApiKey(SecretString::from("test-secret".to_owned())),
            )
            .build()
            .unwrap();

        assert!(client.credential("futureSecurityScheme").is_some());
    }
}
