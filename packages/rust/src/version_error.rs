use bytes::Bytes;
use reqwest::header::HeaderMap;

use crate::ResponseValue;

pub(crate) const VERSION_HEADER: &str = "photon-version";

pub(crate) fn echoed_version(headers: &HeaderMap) -> Option<&str> {
    headers.get(VERSION_HEADER)?.to_str().ok()
}

#[derive(Debug, Clone, Copy, PartialEq, Eq, serde::Deserialize)]
#[non_exhaustive]
pub enum ApiVersionErrorCode {
    #[serde(rename = "INVALID_API_VERSION")]
    InvalidApiVersion,
    #[serde(rename = "RETIRED_API_VERSION")]
    ApiVersionRetired,
}

impl ApiVersionErrorCode {
    pub fn as_str(self) -> &'static str {
        match self {
            Self::InvalidApiVersion => "INVALID_API_VERSION",
            Self::ApiVersionRetired => "RETIRED_API_VERSION",
        }
    }
}

#[derive(Debug, Clone)]
#[non_exhaustive]
pub enum ApiVersionErrorOrigin {
    Http(ResponseValue<Bytes>),
    WebSocket,
}

#[derive(Debug, Clone)]
#[non_exhaustive]
pub struct ApiVersionError {
    requested: String,
    supported_versions: Vec<String>,
    code: ApiVersionErrorCode,
    origin: ApiVersionErrorOrigin,
}

impl ApiVersionError {
    pub(crate) fn new(
        requested: &str,
        supported_versions: Vec<String>,
        code: ApiVersionErrorCode,
        origin: ApiVersionErrorOrigin,
    ) -> Self {
        Self {
            requested: requested.to_owned(),
            supported_versions,
            code,
            origin,
        }
    }

    pub(crate) fn from_http(requested: &str, response: ResponseValue<Bytes>) -> Option<Self> {
        #[derive(serde::Deserialize)]
        struct Problem {
            code: ApiVersionErrorCode,
            #[serde(rename = "supportedVersions")]
            supported: Option<serde_json::Value>,
        }
        let problem: Problem = serde_json::from_slice(response.inner()).ok()?;
        let supported_versions = problem
            .supported
            .as_ref()
            .and_then(serde_json::Value::as_array)
            .into_iter()
            .flatten()
            .filter_map(|value| value.as_str().map(str::to_owned))
            .collect();
        Some(Self::new(
            requested,
            supported_versions,
            problem.code,
            ApiVersionErrorOrigin::Http(response),
        ))
    }

    pub fn requested(&self) -> &str {
        &self.requested
    }

    pub fn supported_versions(&self) -> &[String] {
        &self.supported_versions
    }

    pub fn code(&self) -> ApiVersionErrorCode {
        self.code
    }

    pub fn origin(&self) -> &ApiVersionErrorOrigin {
        &self.origin
    }

    pub fn photon_version(&self) -> Option<&str> {
        match &self.origin {
            ApiVersionErrorOrigin::Http(response) => response.photon_version(),
            ApiVersionErrorOrigin::WebSocket => None,
        }
    }

    pub(crate) fn idempotency_key(&self) -> Option<&str> {
        match &self.origin {
            ApiVersionErrorOrigin::Http(response) => response.idempotency_key(),
            ApiVersionErrorOrigin::WebSocket => None,
        }
    }
}

impl std::fmt::Display for ApiVersionError {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        match &self.origin {
            ApiVersionErrorOrigin::Http(response) => {
                write!(
                    f,
                    "API version error status {} ({})",
                    response.status(),
                    self.code.as_str()
                )
            }
            ApiVersionErrorOrigin::WebSocket => f.write_str(self.code.as_str()),
        }
    }
}

impl std::error::Error for ApiVersionError {}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn websocket_rejection_has_no_http_metadata() {
        let error = ApiVersionError::new(
            "2026-10-28",
            vec!["2026-07-01".into()],
            ApiVersionErrorCode::InvalidApiVersion,
            ApiVersionErrorOrigin::WebSocket,
        );
        assert_eq!(error.requested(), "2026-10-28");
        assert_eq!(error.supported_versions(), ["2026-07-01"]);
        assert_eq!(error.code(), ApiVersionErrorCode::InvalidApiVersion);
        assert!(matches!(error.origin(), ApiVersionErrorOrigin::WebSocket));
        assert_eq!(error.photon_version(), None);
        assert_eq!(error.idempotency_key(), None);
        assert_eq!(error.to_string(), "INVALID_API_VERSION");
    }
}
