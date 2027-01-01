use std::{fmt, sync::Arc, time::Duration};
use std::{future::Future, pin::Pin, time::SystemTime};

use reqwest::{Method, Response, StatusCode, header::RETRY_AFTER};
use reqwest::{
    Request,
    header::{HeaderMap, HeaderValue, IntoHeaderName, USER_AGENT},
};

use crate::{ExecuteFuture, HttpBackend, SentIdempotencyKey, TransportError};

pub(crate) mod builder;

/// The SDK `User-Agent` with no caller product tokens, as
/// [`build_default_client`] sets it.
#[cfg(feature = "events")]
pub(crate) fn default_user_agent() -> Option<HeaderValue> {
    HeaderValue::from_str(&user_agent_header(None)).ok()
}

/// A client whose `new` builds its `reqwest::Client` with
/// [`build_default_client`]: `ClientCore::new` and each dated `Client::new`.
#[doc(hidden)]
pub trait SdkDefaultClient: Sized {
    fn sdk_core_mut(&mut self) -> &mut crate::support::ClientCore;

    /// Report the SDK `User-Agent` for the event WebSocket handshake, which
    /// does not go through the `reqwest::Client` and so never sees its
    /// default header. Only the constructors that built that client call
    /// this; a client or backend the caller supplies sends no SDK value on
    /// the handshake, as on its HTTP requests.
    fn with_sdk_user_agent(mut self) -> Self {
        let core = self.sdk_core_mut();
        let inner = core.backend().clone();
        core.set_backend(Arc::new(SdkUserAgentBackend { inner }));
        self
    }
}

impl SdkDefaultClient for crate::support::ClientCore {
    fn sdk_core_mut(&mut self) -> &mut crate::support::ClientCore {
        self
    }
}

/// Executes through the backend it wraps; on the event handshake it adds the
/// SDK `User-Agent` unless that backend reports one.
struct SdkUserAgentBackend {
    inner: Arc<dyn HttpBackend>,
}

impl fmt::Debug for SdkUserAgentBackend {
    fn fmt(&self, formatter: &mut fmt::Formatter<'_>) -> fmt::Result {
        formatter
            .debug_struct("SdkUserAgentBackend")
            .field("inner", &self.inner)
            .finish()
    }
}

impl HttpBackend for SdkUserAgentBackend {
    #[cfg(feature = "events")]
    fn event_headers(&self) -> EventHeadersFuture<'_> {
        Box::pin(async {
            let mut headers = self.inner.event_headers().await;
            if !headers.contains_key(USER_AGENT)
                && let Some(user_agent) = default_user_agent()
            {
                headers.insert(USER_AGENT, user_agent);
            }
            headers
        })
    }

    fn execute(&self, request: Request) -> ExecuteFuture<'_> {
        self.inner.execute(request)
    }
}

pub fn build_default_client(
    builder: reqwest::ClientBuilder,
) -> Result<reqwest::Client, reqwest::Error> {
    let mut headers = HeaderMap::new();
    if let Ok(user_agent) = HeaderValue::from_str(&user_agent_header(None)) {
        headers.insert(USER_AGENT, user_agent);
    }
    builder.default_headers(headers).build()
}

type HeaderFuture = Pin<Box<dyn Future<Output = HeaderMap> + Send>>;
#[cfg(feature = "events")]
pub(crate) type EventHeadersFuture<'a> = Pin<Box<dyn Future<Output = HeaderMap> + Send + 'a>>;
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

pub fn mark_idempotent_operation(mut request: Request) -> Request {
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
    #[cfg(feature = "events")]
    fn event_headers(&self) -> EventHeadersFuture<'_> {
        self.inner.event_headers()
    }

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
    #[cfg(feature = "events")]
    fn event_headers(&self) -> EventHeadersFuture<'_> {
        Box::pin(async {
            let mut headers = self.headers.get().await;
            headers
                .entry(USER_AGENT)
                .or_insert_with(|| self.user_agent.clone());
            headers
        })
    }

    fn execute(&self, request: Request) -> ExecuteFuture<'_> {
        let backend = self.clone();
        Box::pin(async move { backend.execute_request(request).await })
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

/// Headers for calls made through a dated client's `with_request_options`.
///
/// These headers replace the client's value for each name except
/// `Photon-Version`; headers set by the operation still take precedence for
/// other names. The dated client always sends its own `Photon-Version`.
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
    /// for the same name. This replaces the client's value except for
    /// `Photon-Version`; headers set by the operation still take precedence
    /// for other names.
    #[must_use]
    pub fn header<K: IntoHeaderName>(mut self, name: K, value: HeaderValue) -> Self {
        self.headers.insert(name, value);
        self
    }

    #[doc(hidden)]
    pub fn layer(self, inner: Arc<dyn HttpBackend>) -> Arc<dyn HttpBackend> {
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
    #[cfg(feature = "events")]
    fn event_headers(&self) -> EventHeadersFuture<'_> {
        Box::pin(async {
            let mut headers = self.inner.event_headers().await;
            headers.extend(self.headers.clone());
            headers
        })
    }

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
mod tests;
