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
        if matches!(self.origin, ApiVersionErrorOrigin::WebSocket) {
            return f.write_str(self.code.as_str());
        }
        let reason = match self.code {
            ApiVersionErrorCode::InvalidApiVersion => "not supported",
            ApiVersionErrorCode::ApiVersionRetired => "retired",
        };
        f.write_str("Photon rejected API version")?;
        if !self.requested.is_empty() {
            write!(f, " {}", self.requested)?;
        }
        write!(f, " ({reason}).")?;
        let supported = self.supported_versions.join(", ");
        if !supported.is_empty() {
            write!(f, " Supported: {supported}.")?;
        }
        f.write_str(" Import the client from a supported dated entry point.")
    }
}

impl std::error::Error for ApiVersionError {}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::support::{ClientCore, StatusSpec, classify_error};

    #[tokio::test]
    async fn http_rejections_name_the_request_and_supported_dates() {
        let core = ClientCore::new("https://api.example.invalid", "2099-01-01").unwrap();
        for (status, code, reason) in [
            (400, "INVALID_API_VERSION", "not supported"),
            (410, "RETIRED_API_VERSION", "retired"),
        ] {
            for supported in [true, false] {
                let mut problem = serde_json::json!({
                    "code": code,
                    "detail": "The version must match a catalog entry exactly.",
                });
                let mut expected = format!("Photon rejected API version 2099-01-01 ({reason}).");
                if supported {
                    problem["supportedVersions"] = serde_json::json!(["2026-07-01", "2027-01-15"]);
                    expected.push_str(" Supported: 2026-07-01, 2027-01-15.");
                }
                expected.push_str(" Import the client from a supported dated entry point.");
                let response = http::Response::builder()
                    .status(status)
                    .body(problem.to_string())
                    .unwrap();
                let error = classify_error::<serde_json::Value>(
                    &core,
                    response.into(),
                    &[StatusSpec::Exact(status)],
                )
                .await;
                assert_eq!(error.to_string(), expected);
                let failure = error.api_version_failure().unwrap();
                assert_eq!(failure.code().as_str(), code);
                let ApiVersionErrorOrigin::Http(response) = failure.origin() else {
                    panic!("expected an HTTP origin")
                };
                assert_eq!(response.status(), status);
                assert_eq!(response.inner(), &problem.to_string());
            }
        }
    }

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
