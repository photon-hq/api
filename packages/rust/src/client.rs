use std::{
    convert::Infallible,
    fmt,
    future::Future,
    pin::Pin,
    sync::Arc,
    time::{Duration, SystemTime},
};

use reqwest::{
    Method, Request, Response, StatusCode,
    header::{HeaderMap, HeaderValue, IntoHeaderName, RETRY_AFTER, USER_AGENT},
};

use crate::{
    Client, Credential, Error, ExecuteFuture, HttpBackend, SentIdempotencyKey, TransportError,
};

pub use crate::config_generated::{DEFAULT_API_VERSION, DEFAULT_BASE_URL, SOURCE_SHA256};

pub(crate) fn build_default_client(
    builder: reqwest::ClientBuilder,
) -> Result<reqwest::Client, reqwest::Error> {
    let mut headers = HeaderMap::new();
    if let Ok(user_agent) = HeaderValue::from_str(&user_agent_header(None)) {
        headers.insert(USER_AGENT, user_agent);
    }
    match DEFAULT_API_VERSION {
        "" => {}
        version => {
            headers.insert(
                "Photon-Version",
                reqwest::header::HeaderValue::from_static(version),
            );
        }
    }
    builder.default_headers(headers).build()
}

type HeaderFuture = Pin<Box<dyn Future<Output = HeaderMap> + Send>>;
type DynamicHeaders = dyn Fn() -> HeaderFuture + Send + Sync;

#[derive(Clone, Default)]
enum HeaderProvider {
    #[default]
    None,
    Static(HeaderMap),
    Dynamic(Arc<DynamicHeaders>),
}

impl HeaderProvider {
    async fn get(&self) -> HeaderMap {
        match self {
            Self::None => HeaderMap::new(),
            Self::Static(headers) => headers.clone(),
            Self::Dynamic(provider) => provider().await,
        }
    }
}

#[derive(Clone)]
struct PhotonBackend {
    client: reqwest::Client,
    headers: HeaderProvider,
    user_agent: HeaderValue,
    timeout: Duration,
    max_attempts: usize,
    base_delay: Duration,
    maximum_delay: Duration,
    maximum_retry_after: Duration,
}

/// Longest server-requested `Retry-After` delay honoured by default.
pub const DEFAULT_MAXIMUM_RETRY_AFTER: Duration = Duration::from_secs(60);

impl fmt::Debug for PhotonBackend {
    fn fmt(&self, formatter: &mut fmt::Formatter<'_>) -> fmt::Result {
        formatter
            .debug_struct("PhotonBackend")
            .field("timeout", &self.timeout)
            .field("max_attempts", &self.max_attempts)
            .field("base_delay", &self.base_delay)
            .field("maximum_delay", &self.maximum_delay)
            .field("maximum_retry_after", &self.maximum_retry_after)
            .finish_non_exhaustive()
    }
}

pub(crate) const IDEMPOTENT_OPERATION_HEADER: &str = "x-photon-idempotent-operation";

pub(crate) fn mark_idempotent_operation(mut request: Request) -> Request {
    if request
        .headers()
        .get("idempotency-key")
        .is_some_and(|value| value.is_empty())
    {
        request.headers_mut().remove("idempotency-key");
    }
    request
        .headers_mut()
        .insert(IDEMPOTENT_OPERATION_HEADER, HeaderValue::from_static("1"));
    request
}

pub(crate) fn new_idempotency_key() -> HeaderValue {
    let mut b: [u8; 16] = rand::random();
    b[6] = (b[6] & 0x0f) | 0x40;
    b[8] = (b[8] & 0x3f) | 0x80;
    let uuid = format!(
        "{:02x}{:02x}{:02x}{:02x}-{:02x}{:02x}-{:02x}{:02x}-{:02x}{:02x}-{:02x}{:02x}{:02x}{:02x}{:02x}{:02x}",
        b[0],
        b[1],
        b[2],
        b[3],
        b[4],
        b[5],
        b[6],
        b[7],
        b[8],
        b[9],
        b[10],
        b[11],
        b[12],
        b[13],
        b[14],
        b[15],
    );
    HeaderValue::from_str(&uuid).expect("UUIDv4 is a valid ASCII header value")
}

fn keyed(error: TransportError, key: Option<String>) -> TransportError {
    match key {
        Some(key) => error.with_idempotency_key(key),
        None => error,
    }
}

fn is_idempotency_in_progress(body: &[u8]) -> bool {
    serde_json::from_slice::<serde_json::Value>(body).is_ok_and(|problem| {
        problem.get("code").and_then(serde_json::Value::as_str)
            == Some("IDEMPOTENCY_REQUEST_IN_PROGRESS")
    })
}

struct IdempotentFallbackBackend {
    inner: Arc<dyn HttpBackend>,
}

impl fmt::Debug for IdempotentFallbackBackend {
    fn fmt(&self, formatter: &mut fmt::Formatter<'_>) -> fmt::Result {
        formatter
            .debug_struct("IdempotentFallbackBackend")
            .field("inner", &self.inner)
            .finish()
    }
}

impl HttpBackend for IdempotentFallbackBackend {
    fn execute(&self, mut request: Request) -> ExecuteFuture<'_> {
        let idempotent = request
            .headers_mut()
            .remove(IDEMPOTENT_OPERATION_HEADER)
            .is_some();
        if idempotent && !has_idempotency_key(request.headers()) {
            request
                .headers_mut()
                .insert("Idempotency-Key", new_idempotency_key());
        }
        let sent_key = request
            .headers()
            .get("idempotency-key")
            .and_then(|value| value.to_str().ok())
            .filter(|value| !value.is_empty())
            .map(str::to_owned);
        let inner = self.inner.clone();
        Box::pin(async move {
            match inner.execute(request).await {
                Ok(mut response) => {
                    if let Some(key) = sent_key
                        && response.extensions().get::<SentIdempotencyKey>().is_none()
                    {
                        response
                            .extensions_mut()
                            .insert(SentIdempotencyKey::new(key));
                    }
                    Ok(response)
                }
                Err(error) => Err(keyed(error, sent_key)),
            }
        })
    }
}

pub(crate) fn wrap_idempotent_fallback(inner: Arc<dyn HttpBackend>) -> Arc<dyn HttpBackend> {
    Arc::new(IdempotentFallbackBackend { inner })
}

impl PhotonBackend {
    async fn execute_request(self, mut request: Request) -> Result<Response, TransportError> {
        let idempotent_operation = request
            .headers_mut()
            .remove(IDEMPOTENT_OPERATION_HEADER)
            .is_some();
        let template = request.try_clone();
        let mut selected_idempotency_key: Option<HeaderValue> = None;
        let mut attempts = 1;
        let mut first = Some(request);
        let mut attempt = 0;

        while attempt < attempts {
            attempt += 1;
            let mut request = if attempt == 1 {
                first.take().expect("first request is available")
            } else if let Some(request) = template.as_ref().and_then(Request::try_clone) {
                request
            } else {
                break;
            };
            *request.timeout_mut() = Some(self.timeout);
            let configured_headers = self.headers.get().await;
            merge_configured_headers(&mut request, &configured_headers);
            request
                .headers_mut()
                .entry(USER_AGENT)
                .or_insert_with(|| self.user_agent.clone());
            if attempt == 1 {
                selected_idempotency_key = request
                    .headers()
                    .get("idempotency-key")
                    .filter(|value| !value.is_empty())
                    .cloned()
                    .or_else(|| idempotent_operation.then(new_idempotency_key));
            }
            if let Some(key) = &selected_idempotency_key {
                request.headers_mut().insert("Idempotency-Key", key.clone());
            }
            let sent_key = request
                .headers()
                .get("idempotency-key")
                .and_then(|value| value.to_str().ok())
                .filter(|value| !value.is_empty())
                .map(str::to_owned);
            if selected_idempotency_key.is_none() {
                selected_idempotency_key = request
                    .headers()
                    .get("idempotency-key")
                    .filter(|value| !value.is_empty())
                    .cloned();
            }
            if attempt == 1 && template.is_some() && can_retry(&request) {
                // Decided once configured headers are merged, so an
                // Idempotency-Key from the client-wide headers enables retries too.
                attempts = self.max_attempts;
            }

            let mut response = match self.client.execute(request).await {
                Ok(response) => response,
                Err(source) => {
                    return Err(keyed(TransportError::new(source), sent_key));
                }
            };
            if attempt < attempts
                && (retryable_outcome(Some(response.status()))
                    || (sent_key.is_some() && response.status() == StatusCode::CONFLICT))
                && let Some(delay) =
                    retry_delay(retry_after(&response), self.maximum_retry_after, || {
                        jitter(&self, attempt)
                    })
            {
                if response.status() != StatusCode::CONFLICT {
                    let _ = response.bytes().await;
                    tokio::time::sleep(delay).await;
                    continue;
                }
                let url = response.url().clone();
                let status = response.status();
                let version = response.version();
                let headers = response.headers().clone();
                let bytes = response
                    .bytes()
                    .await
                    .map_err(|source| keyed(TransportError::new(source), sent_key.clone()))?;
                if is_idempotency_in_progress(&bytes) {
                    tokio::time::sleep(delay).await;
                    continue;
                }
                let mut builder = reqwest::ResponseBuilderExt::url(http::Response::builder(), url)
                    .status(status)
                    .version(version);
                *builder.headers_mut().expect("fresh builder has headers") = headers;
                response = Response::from(builder.body(bytes).expect("buffered response builds"));
            }
            if let Some(key) = sent_key {
                response
                    .extensions_mut()
                    .insert(SentIdempotencyKey::new(key));
            }
            return Ok(response);
        }

        unreachable!("the first attempt always returns or advances to a retry")
    }
}

impl HttpBackend for PhotonBackend {
    fn execute(&self, request: Request) -> ExecuteFuture<'_> {
        let backend = self.clone();
        Box::pin(async move { backend.execute_request(request).await })
    }
}

#[derive(Clone)]
pub struct PhotonClientBuilder {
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

impl fmt::Debug for PhotonClientBuilder {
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

impl Default for PhotonClientBuilder {
    fn default() -> Self {
        Self {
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
}

impl PhotonClientBuilder {
    pub fn new() -> Self {
        Self::default()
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
    pub fn build(self) -> Result<Client, Error<Infallible>> {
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
        let mut client = Client::with_backend(backend.clone(), &self.base_url)?;
        client.set_backend(backend);
        for (scheme, credential) in self.credentials {
            client = client.with_credential(&scheme, credential);
        }
        Ok(client)
    }
}

fn has_idempotency_key(headers: &HeaderMap) -> bool {
    headers
        .get("idempotency-key")
        .is_some_and(|value| !value.is_empty())
}

fn can_retry(request: &Request) -> bool {
    matches!(
        *request.method(),
        Method::GET | Method::HEAD | Method::OPTIONS | Method::TRACE | Method::PUT | Method::DELETE
    ) || has_idempotency_key(request.headers())
}

fn retryable_status(status: StatusCode) -> bool {
    matches!(status.as_u16(), 408 | 429 | 502 | 503 | 504)
}

fn retryable_outcome(status: Option<StatusCode>) -> bool {
    status.is_some_and(retryable_status)
}

/// Headers for the calls made through a client from [`Client::with_request_options`].
///
/// Each header replaces the value the client would otherwise send for the same
/// name, from [`PhotonClientBuilder::static_headers`],
/// [`PhotonClientBuilder::headers`] or a supplied `reqwest::Client`'s default
/// headers, so the request carries one value. A header parameter passed to the
/// operation itself takes precedence.
#[derive(Clone, Default)]
pub struct RequestOptions {
    headers: HeaderMap,
}

impl fmt::Debug for RequestOptions {
    fn fmt(&self, formatter: &mut fmt::Formatter<'_>) -> fmt::Result {
        formatter
            .debug_struct("RequestOptions")
            .field("headers", &self.headers.keys().collect::<Vec<_>>())
            .finish()
    }
}

impl RequestOptions {
    pub fn new() -> Self {
        Self::default()
    }

    /// Send `value` as the `name` header, replacing an earlier value set here
    /// for the same name.
    #[must_use]
    pub fn header<K: IntoHeaderName>(mut self, name: K, value: HeaderValue) -> Self {
        self.headers.insert(name, value);
        self
    }

    pub(crate) fn layer(self, inner: Arc<dyn HttpBackend>) -> Arc<dyn HttpBackend> {
        Arc::new(RequestOptionsBackend {
            inner,
            headers: self.headers,
        })
    }
}

/// Adds the per-call headers before the request reaches the client's own
/// backend, which only fills headers the request does not already carry.
struct RequestOptionsBackend {
    inner: Arc<dyn HttpBackend>,
    headers: HeaderMap,
}

impl fmt::Debug for RequestOptionsBackend {
    fn fmt(&self, formatter: &mut fmt::Formatter<'_>) -> fmt::Result {
        formatter
            .debug_struct("RequestOptionsBackend")
            .field("inner", &self.inner)
            .field("headers", &self.headers.keys().collect::<Vec<_>>())
            .finish()
    }
}

impl HttpBackend for RequestOptionsBackend {
    fn execute(&self, mut request: Request) -> ExecuteFuture<'_> {
        merge_configured_headers(&mut request, &self.headers);
        self.inner.execute(request)
    }
}

fn merge_configured_headers(request: &mut Request, configured: &HeaderMap) {
    for (name, value) in configured {
        let absent_or_empty_key = !request.headers().contains_key(name)
            || (name == "idempotency-key" && !has_idempotency_key(request.headers()));
        if absent_or_empty_key {
            request.headers_mut().insert(name, value.clone());
        }
    }
}

/// The `User-Agent` the client sends, in RFC 9110 product syntax: the caller's
/// product tokens first, then `photon-api-rust/<version> (<os>; <arch>)
/// rust/<rustc version>`. build.rs records the compiler version; without it the
/// `rust/` token is left out.
fn user_agent_header(product: Option<&str>) -> String {
    let mut sdk = format!(
        "photon-api-rust/{} ({}; {})",
        env!("CARGO_PKG_VERSION"),
        std::env::consts::OS,
        std::env::consts::ARCH
    );
    if let Some(rustc) = option_env!("PHOTON_RUSTC_VERSION") {
        sdk.push_str(" rust/");
        sdk.push_str(rustc);
    }
    match product.map(str::trim) {
        Some(product) if !product.is_empty() => format!("{product} {sdk}"),
        _ => sdk,
    }
}

fn retry_after(response: &Response) -> Option<Duration> {
    let value = response.headers().get(RETRY_AFTER)?.to_str().ok()?;
    parse_retry_after(value, SystemTime::now())
}

fn parse_retry_after(value: &str, now: SystemTime) -> Option<Duration> {
    if let Ok(seconds) = value.parse::<u64>() {
        return Some(Duration::from_secs(seconds));
    }
    let retry_at = httpdate::parse_http_date(value).ok()?;
    Some(retry_at.duration_since(now).unwrap_or(Duration::ZERO))
}

/// The delay before the next attempt, or `None` when the server asked for a
/// longer wait than `maximum_retry_after` and the response should be returned.
fn retry_delay(
    retry_after: Option<Duration>,
    maximum_retry_after: Duration,
    jitter: impl FnOnce() -> Duration,
) -> Option<Duration> {
    match retry_after {
        Some(delay) if delay > maximum_retry_after => None,
        Some(delay) => Some(delay),
        None => Some(jitter()),
    }
}

fn backoff_ceiling(backend: &PhotonBackend, attempt: usize) -> Duration {
    backend
        .base_delay
        .saturating_mul(1_u32 << (attempt - 1).min(8))
        .min(backend.maximum_delay)
}

fn jitter(backend: &PhotonBackend, attempt: usize) -> Duration {
    let ceiling = backoff_ceiling(backend, attempt);
    Duration::from_secs_f64(rand::random_range(0.0..=ceiling.as_secs_f64()))
}

#[cfg(test)]
mod tests {
    use crate::SecretString;
    use reqwest::header::{AUTHORIZATION, HeaderValue};

    use super::*;

    fn is_uuid_v4(value: &str) -> bool {
        let parts: Vec<&str> = value.split('-').collect();
        parts.len() == 5
            && parts[0].len() == 8
            && parts[1].len() == 4
            && parts[2].len() == 4
            && parts[2].starts_with('4')
            && parts[3].len() == 4
            && matches!(parts[3].as_bytes()[0], b'8' | b'9' | b'a' | b'b')
            && parts[4].len() == 12
            && parts
                .iter()
                .all(|part| part.bytes().all(|b| matches!(b, b'0'..=b'9' | b'a'..=b'f')))
    }

    #[test]
    fn retries_safe_requests_and_idempotent_mutations_only() {
        for method in [
            Method::GET,
            Method::HEAD,
            Method::OPTIONS,
            Method::TRACE,
            Method::PUT,
            Method::DELETE,
        ] {
            let request = Request::new(method, "https://example.test".parse().unwrap());
            assert!(can_retry(&request));
        }

        for method in [Method::POST, Method::PATCH] {
            let request = Request::new(method.clone(), "https://example.test".parse().unwrap());
            assert!(!can_retry(&request));

            let mut empty_key = Request::new(method, "https://example.test".parse().unwrap());
            empty_key
                .headers_mut()
                .insert("idempotency-key", HeaderValue::from_static(""));
            assert!(!can_retry(&empty_key));
        }

        let mut idempotent_post =
            Request::new(Method::POST, "https://example.test".parse().unwrap());
        idempotent_post
            .headers_mut()
            .insert("idempotency-key", "stable-key".parse().unwrap());
        assert!(can_retry(&idempotent_post));
    }

    #[tokio::test]
    async fn idempotent_fallback_populates_uuid_v4_without_leaking_marker_header() {
        struct RecordingBackend {
            seen: std::sync::Mutex<Vec<(Option<String>, bool)>>,
        }
        impl fmt::Debug for RecordingBackend {
            fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
                f.write_str("RecordingBackend")
            }
        }
        impl HttpBackend for RecordingBackend {
            fn execute(&self, request: Request) -> ExecuteFuture<'_> {
                let key = request
                    .headers()
                    .get("idempotency-key")
                    .and_then(|v| v.to_str().ok())
                    .map(str::to_owned);
                let marker = request.headers().contains_key(IDEMPOTENT_OPERATION_HEADER);
                self.seen.lock().unwrap().push((key, marker));
                Box::pin(async {
                    let err = reqwest::Client::new()
                        .get("http://[::1]:0")
                        .send()
                        .await
                        .unwrap_err();
                    Err(TransportError::new(err))
                })
            }
        }

        let recorder = Arc::new(RecordingBackend {
            seen: std::sync::Mutex::new(Vec::new()),
        });
        let wrapped = wrap_idempotent_fallback(recorder.clone());

        let omitted = mark_idempotent_operation(Request::new(
            Method::POST,
            "https://example.test".parse().unwrap(),
        ));
        let _ = wrapped.execute(omitted).await;

        let mut explicit = Request::new(Method::POST, "https://example.test".parse().unwrap());
        explicit
            .headers_mut()
            .insert("Idempotency-Key", HeaderValue::from_static("caller-key"));
        let _ = wrapped.execute(mark_idempotent_operation(explicit)).await;

        let unkeyed = Request::new(Method::POST, "https://example.test".parse().unwrap());
        let _ = wrapped.execute(unkeyed).await;

        let seen = recorder.seen.lock().unwrap();
        assert_eq!(seen.len(), 3);
        assert!(seen.iter().all(|(_, marker)| !marker));
        assert!(is_uuid_v4(seen[0].0.as_deref().unwrap()));
        assert_eq!(seen[1].0.as_deref(), Some("caller-key"));
        assert_eq!(seen[2].0, None);
    }

    #[test]
    fn only_a_problem_object_with_the_in_progress_code_is_retried() {
        assert!(is_idempotency_in_progress(
            br#"{"code":"IDEMPOTENCY_REQUEST_IN_PROGRESS","status":409}"#
        ));
        assert!(!is_idempotency_in_progress(
            br#"["IDEMPOTENCY_REQUEST_IN_PROGRESS"]"#
        ));
        assert!(!is_idempotency_in_progress(
            br#"{"code":"WIDGET_CONFLICT"}"#
        ));
        assert!(!is_idempotency_in_progress(b"not json"));
    }

    #[test]
    fn retry_statuses_match_the_transport_contract() {
        for status in [408, 429, 502, 503, 504] {
            assert!(retryable_status(StatusCode::from_u16(status).unwrap()));
        }
        for status in [400, 401, 409, 500, 501, 505] {
            assert!(!retryable_status(StatusCode::from_u16(status).unwrap()));
        }
        assert!(
            !retryable_outcome(None),
            "transport failures are not retried"
        );
    }

    #[test]
    fn retry_after_and_full_jitter_match_the_transport_contract() {
        let now = SystemTime::UNIX_EPOCH + Duration::from_secs(1_000_000);
        assert_eq!(parse_retry_after("3", now), Some(Duration::from_secs(3)));
        let retry_at = httpdate::fmt_http_date(now + Duration::from_secs(5));
        assert_eq!(
            parse_retry_after(&retry_at, now),
            Some(Duration::from_secs(5))
        );
        assert_eq!(parse_retry_after("not-a-date", now), None);

        let backend = PhotonBackend {
            client: reqwest::Client::new(),
            headers: HeaderProvider::None,
            user_agent: HeaderValue::from_static("photon-api-rust/test"),
            timeout: Duration::from_secs(30),
            max_attempts: 3,
            base_delay: Duration::from_millis(250),
            maximum_delay: Duration::from_secs(2),
            maximum_retry_after: DEFAULT_MAXIMUM_RETRY_AFTER,
        };
        for (attempt, expected) in [250, 500, 1_000, 2_000, 2_000].into_iter().enumerate() {
            let attempt = attempt + 1;
            let ceiling = Duration::from_millis(expected);
            assert_eq!(backoff_ceiling(&backend, attempt), ceiling);
            assert!(jitter(&backend, attempt) <= ceiling);
        }
    }

    #[test]
    fn retry_after_is_capped_without_shortening_the_server_delay() {
        let cap = Duration::from_secs(60);
        let fallback = || Duration::from_millis(7);
        assert_eq!(
            retry_delay(Some(Duration::from_secs(60)), cap, fallback),
            Some(Duration::from_secs(60))
        );
        assert_eq!(
            retry_delay(Some(Duration::from_secs(61)), cap, fallback),
            None
        );
        assert_eq!(
            retry_delay(Some(Duration::from_secs(u64::MAX)), cap, fallback),
            None
        );
        assert_eq!(
            retry_delay(None, cap, fallback),
            Some(Duration::from_millis(7))
        );
        assert_eq!(
            PhotonClientBuilder::new().maximum_retry_after,
            DEFAULT_MAXIMUM_RETRY_AFTER
        );
        assert_eq!(
            PhotonClientBuilder::new()
                .maximum_retry_after(Duration::from_secs(5))
                .maximum_retry_after,
            Duration::from_secs(5)
        );
    }

    #[test]
    fn operation_headers_take_precedence_over_configured_headers() {
        let mut request = Request::new(Method::GET, "https://example.test".parse().unwrap());
        request
            .headers_mut()
            .insert(AUTHORIZATION, HeaderValue::from_static("operation"));
        let mut configured = HeaderMap::new();
        configured.insert(AUTHORIZATION, HeaderValue::from_static("configured"));
        configured.insert("x-extra", HeaderValue::from_static("value"));

        merge_configured_headers(&mut request, &configured);

        assert_eq!(request.headers()[AUTHORIZATION], "operation");
        assert_eq!(request.headers()["x-extra"], "value");
    }

    #[test]
    fn user_agent_names_the_crate_version_platform_and_compiler() {
        let Some(rustc) = option_env!("PHOTON_RUSTC_VERSION") else {
            panic!("build.rs records the rustc version");
        };
        assert!(rustc.split('.').count() >= 3, "rustc version {rustc}");
        let sdk = format!(
            "photon-api-rust/{} ({}; {}) rust/{rustc}",
            env!("CARGO_PKG_VERSION"),
            std::env::consts::OS,
            std::env::consts::ARCH
        );
        assert_eq!(user_agent_header(None), sdk);
        assert_eq!(
            user_agent_header(Some("myapp/1.2.3")),
            format!("myapp/1.2.3 {sdk}")
        );
        assert_eq!(
            user_agent_header(Some(" myapp/1.2.3 ")),
            format!("myapp/1.2.3 {sdk}")
        );
        assert_eq!(user_agent_header(Some("")), sdk);
        assert_eq!(user_agent_header(Some("  ")), sdk);
    }

    #[test]
    fn the_version_is_the_crate_manifest_version() {
        let manifest = include_str!("../Cargo.toml");
        let version = manifest
            .lines()
            .find_map(|line| line.strip_prefix("version = \""))
            .and_then(|rest| rest.strip_suffix('"'))
            .expect("package version");
        assert!(user_agent_header(None).starts_with(&format!("photon-api-rust/{version} (")));
    }

    #[test]
    fn a_product_token_that_is_not_a_header_value_fails_the_build() {
        let result = PhotonClientBuilder::new()
            .user_agent("myapp/1.2.3\r\nx-injected: 1")
            .build();
        assert!(matches!(result, Err(Error::RequestConstruction(_))));
    }

    #[test]
    fn registers_credentials_for_arbitrary_security_schemes() {
        let client = PhotonClientBuilder::new()
            .credential(
                "futureSecurityScheme",
                Credential::ApiKey(SecretString::from("test-secret".to_owned())),
            )
            .build()
            .unwrap();

        assert!(client.core().credential("futureSecurityScheme").is_some());
    }
}
