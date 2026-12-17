use std::{
    env, fs,
    path::{Path, PathBuf},
};

use anyhow::{Context, Result, ensure};
use syn::{Item, ItemMod, spanned::Spanned};

pub(crate) fn dated_output() -> Result<(String, PathBuf)> {
    let date = env::var("PHOTON_SDK_DATE").context("Rust generation requires PHOTON_SDK_DATE")?;
    let bytes = date.as_bytes();
    ensure!(
        bytes.len() == 10
            && bytes.iter().enumerate().all(|(i, ch)| if i == 4 || i == 7 {
                *ch == b'-'
            } else {
                ch.is_ascii_digit()
            }),
        "Rust generation requires a YYYY-MM-DD date"
    );
    let directory = PathBuf::from("packages/rust/src").join(format!("v{}", date.replace('-', "_")));
    Ok((date, directory))
}

pub(crate) fn dated_client(mut source: String, date: &str) -> Result<(String, String)> {
    let mut module = include_str!("dated-module.rs.in").replace("{{DATE}}", date);
    let raw = env::var("PHOTON_SDK_NOTICE").unwrap_or_default();
    if raw.is_empty() {
        return Ok((source, module));
    }
    let notice: serde_json::Value = serde_json::from_str(&raw)?;
    if notice["kind"] == "retirement" {
        let text = env::var("PHOTON_SDK_NOTICE_TEXT").context("Missing retirement message")?;
        let attribute = format!("#[deprecated(note = {text:?})]");
        for item in ["pub struct Client {", "    pub struct BlockingClient {"] {
            let prefix = &item[..item.len() - item.trim_start().len()];
            let item = format!("\n{item}");
            ensure!(
                source.matches(&item).count() == 1,
                "Spargen dated item changed: {item}"
            );
            source = source.replacen(&item, &format!("\n{prefix}{attribute}{item}"), 1);
        }
        module = module
            .replace(
                "#![allow(unused_parens)]",
                "#![allow(unused_parens, deprecated)]",
            )
            .replace(
                "pub type PhotonClientBuilder",
                &format!("{attribute}\npub type PhotonClientBuilder"),
            );
    }
    Ok((source, module))
}

pub(crate) fn split_runtime(source: &str) -> Result<(String, String)> {
    let start = source
        .find("/// The freestanding runtime embedded verbatim")
        .context("Spargen's support module was not generated")?;
    let end = start
        + source[start..]
            .find("\n}\n")
            .context("Spargen's support module did not end")?
        + 3;
    let mut dated = format!(
        "{}use photon_sdk_core::__sdk as support;\n{}",
        &source[..start],
        &source[end..]
    );
    for (constructor, dependency) in [("with_client", "client"), ("with_backend", "backend")] {
        let call = format!("support::ClientCore::{constructor}({dependency}, base_url)");
        ensure!(
            dated.matches(&call).count() == 1,
            "Spargen constructor call changed: {call}"
        );
        dated = dated.replacen(
            &call,
            &format!("support::ClientCore::{constructor}({dependency}, base_url, API_VERSION)"),
            1,
        );
    }
    for variant in [
        "    Status400(Box<types::InvalidApiVersionProblem>),",
        "    Status410(Box<types::RetiredApiVersionProblem>),",
    ] {
        dated = dated.replace(
            variant,
            &format!("    /// Unreachable: the client returns [`crate::Error::ApiVersion`] first.\n{variant}"),
        );
    }
    let runtime = patch_runtime(source[start..end].to_owned())?;
    Ok((dated, runtime))
}

fn patch_runtime(mut source: String) -> Result<String> {
    let replacements = [
        (
            "            config: ClientConfig,\n            credentials:",
            "            config: ClientConfig,\n            api_version: &'static str,\n            credentials:",
        ),
        (
            "                    config: ClientConfig::default(),",
            "                    config: ClientConfig::default(),\n                    api_version,",
        ),
        (
            "            /// The retention/config settings.",
            r#"            pub(super) fn api_version(&self) -> &'static str {
                self.api_version
            }
            /// The retention/config settings."#,
        ),
        (
            "pub fn new(base_url: &str) -> Result<Self, Error<Infallible>>",
            "pub fn new(base_url: &str, api_version: &'static str) -> Result<Self, Error<Infallible>>",
        ),
        (
            ".map_err(photon_sdk_core::Error::request_construction)?, base_url)",
            ".map_err(photon_sdk_core::Error::request_construction)?, base_url, api_version)",
        ),
        (
            "pub fn with_client(\n                client: reqwest::Client,\n                base_url: &str,",
            "pub fn with_client(\n                client: reqwest::Client,\n                base_url: &str,\n                api_version: &'static str,",
        ),
        (
            "pub fn with_backend(\n                backend: Arc<dyn HttpBackend>,\n                base_url: &str,",
            "pub fn with_backend(\n                backend: Arc<dyn HttpBackend>,\n                base_url: &str,\n                api_version: &'static str,",
        ),
        (
            "http: reqwest::Client,\n                backend: Arc<dyn HttpBackend>,\n                base_url: &str,",
            "http: reqwest::Client,\n                backend: Arc<dyn HttpBackend>,\n                base_url: &str,\n                api_version: &'static str,",
        ),
        (
            "Self::assemble(client, backend, base_url)",
            "Self::assemble(client, backend, base_url, api_version)",
        ),
        (
            "Self::assemble(reqwest::Client::new(), backend, base_url)",
            "Self::assemble(reqwest::Client::new(), backend, base_url, api_version)",
        ),
        (
            "            request: Request,\n        ) -> Result<Response, Error<Infallible>> {\n            let idempotency_key",
            r#"            mut request: Request,
        ) -> Result<Response, Error<Infallible>> {
            request.headers_mut().insert(
                crate::version_error::VERSION_HEADER,
                reqwest::header::HeaderValue::from_static(core.api_version()),
            );
            let idempotency_key"#,
        ),
        (
            "            pub(crate) fn with_idempotency_key(\n                mut self,",
            "            #[doc(hidden)]\n            pub fn with_idempotency_key(\n                mut self,",
        ),
        (
            "            fn execute(&self, request: Request) -> ExecuteFuture<'_>;\n",
            r#"            fn execute(&self, request: Request) -> ExecuteFuture<'_>;

            #[cfg(feature = "events")]
            #[doc(hidden)]
            fn event_headers(&self) -> crate::client::EventHeadersFuture<'_> {
                Box::pin(async { reqwest::header::HeaderMap::new() })
            }
"#,
        ),
        (
            "            Api(ResponseValue<E>),",
            r#"            Api(ResponseValue<E>),
            /// A version failure reported by the server, independent of the operation's error model.
            ApiVersion(Box<crate::ApiVersionError>),"#,
        ),
        (
            "        impl<E> Error<E> {",
            r#"        impl<E> Error<E> {
            /// A version failure, independent of the operation's typed error body.
            pub fn api_version_failure(&self) -> Option<&crate::ApiVersionError> {
                match self {
                    Self::ApiVersion(error) => Some(error),
                    _ => None,
                }
            }

            /// The Photon-Version returned by the server, if present.
            pub fn photon_version(&self) -> Option<&str> {
                match self {
                    Self::Api(response) => response.photon_version(),
                    Self::ApiVersion(error) => error.photon_version(),
                    Self::UnexpectedStatus { headers, .. } | Self::Decode { headers, .. } => {
                        crate::version_error::echoed_version(headers)
                    }
                    Self::Transport(error) | Self::InterruptedBody(error) => error.photon_version.as_deref(),
                    Self::RequestConstruction(error) => error.photon_version.as_deref(),
                    Self::Timeout(error) => error.photon_version.as_deref(),
                    Self::Protocol(error) => error.photon_version.as_deref(),
                    Self::Redirect(error) => error.photon_version.as_deref(),
                }
            }"#,
        ),
        (
            "                    Error::Api(value) => value.idempotency_key(),",
            "                    Error::Api(value) => value.idempotency_key(),\n                    Error::ApiVersion(error) => error.idempotency_key(),",
        ),
        (
            "                    | Error::Decode { .. } => false,",
            "                    | Error::ApiVersion(_)\n                    | Error::Decode { .. } => false,",
        ),
        (
            "                    Error::Api(value) => match value.into_inner() {}",
            "                    Error::Api(value) => match value.into_inner() {}\n                    Error::ApiVersion(error) => Error::ApiVersion(error),",
        ),
        (
            "                    Error::Api(value) => Some(value.inner()),",
            "                    Error::Api(value) => Some(value.inner()),\n                    Error::ApiVersion(error) => Some(error.as_ref()),",
        ),
        (
            "            /// Consume the wrapper, yielding the decoded body.",
            r#"            /// The Photon-Version returned by the server, if present.
            pub fn photon_version(&self) -> Option<&str> {
                crate::version_error::echoed_version(&self.headers)
            }
            /// Consume the wrapper, yielding the decoded body."#,
        ),
        (
            r#"            let cap = core.config().max_error_body;
            let bytes = read_body(response, idempotency_key).await?;
            if bytes.len() <= cap {
                Ok((bytes, false))
            } else {
                Ok((bytes.slice(..cap), true))
            }"#,
            r#"            let status = response.status();
            let headers = response.headers().clone();
            let cap = core.config().max_error_body;
            let bytes = read_body(response, idempotency_key).await?;
            let truncated = bytes.len() > cap;
            let body = if truncated { bytes.slice(..cap) } else { bytes };
            let response = ResponseValue::new(status, headers, body.clone())
                .with_idempotency_key(idempotency_key.map(str::to_owned));
            if let Some(error) = crate::ApiVersionError::from_http(core.api_version(), response) {
                return Err(Error::ApiVersion(Box::new(error)));
            }
            Ok((body, truncated))"#,
        ),
    ];
    for (from, to) in replacements {
        ensure!(
            source.matches(from).count() == 1,
            "Unexpected Spargen runtime shape: {from}"
        );
        source = source.replacen(from, to, 1);
    }
    let display = "                    Error::UnexpectedStatus { status, .. } => {";
    let last = source
        .rfind(display)
        .context("Spargen error display is missing")?;
    source.insert_str(
        last,
        "                    Error::ApiVersion(error) => std::fmt::Display::fmt(error, f),\n",
    );
    retain_response_version(source)
}

fn retain_response_version(mut source: String) -> Result<String> {
    let read_body = r#"            response
                .bytes()
                .await
                .map_err(|error| {
                    Error::from_transport(
                        TransportError::new(error)
                            .or_idempotency_key(idempotency_key.map(str::to_owned)),"#;
    ensure!(
        source.matches(read_body).count() == 1,
        "Spargen's response body reader changed"
    );
    source = source.replacen(read_body, &format!(
        "            let photon_version = crate::version_error::echoed_version(response.headers()).map(str::to_owned);\n{read_body}"
    ).replace("TransportError::new(error)", "TransportError::new(error)\n                            .with_photon_version(photon_version)"), 1);
    let beginning = source
        .find("    mod error {")
        .context("Spargen's errors are missing")?;
    let end = beginning
        + source[beginning..]
            .find("\n    }\n")
            .context("Spargen's errors are not inline")?
        + 6;
    let mut errors = source[beginning..end].to_owned();
    for name in [
        "RequestError",
        "TransportError",
        "TimeoutError",
        "ProtocolError",
        "RedirectError",
    ] {
        let start = errors
            .find(&format!("pub struct {name} {{"))
            .context("Spargen's transport error changed")?;
        let close = start
            + errors[start..]
                .find("\n        }")
                .context("Spargen's transport error has no closing brace")?;
        errors.insert_str(close, "\n            photon_version: Option<String>,");
    }
    errors = errors.replace(
        "let TransportError { source, idempotency_key } = error;",
        "let TransportError { source, idempotency_key, photon_version } = error;",
    );
    let start = errors
        .find("pub(crate) fn from_transport(")
        .context("Spargen's transport classification is missing")?;
    let end_classification = start
        + errors[start..]
            .find("\n            }\n")
            .context("Spargen's transport classification changed")?;
    let classified = errors[start..end_classification].replace(
        "                        idempotency_key,\n",
        "                        idempotency_key,\n                        photon_version,\n",
    );
    ensure!(
        classified
            .matches("                        photon_version,\n")
            .count()
            == 5,
        "Spargen's transport error construction changed"
    );
    errors.replace_range(start..end_classification, &classified);
    errors = errors.replace(
        "idempotency_key: None,\n",
        "idempotency_key: None,\n                    photon_version: None,\n",
    );
    let transport_impl = errors
        .find("        impl TransportError {")
        .context("Spargen's TransportError impl changed")?;
    errors.insert_str(transport_impl + "        impl TransportError {\n".len(), r#"            pub(crate) fn with_photon_version(mut self, version: Option<String>) -> Self {
                self.photon_version = version;
                self
            }
"#);
    source.replace_range(beginning..end, &errors);
    Ok(source)
}

pub(crate) fn write_or_check(path: &Path, source: &str, check: bool) -> Result<()> {
    if check {
        ensure!(
            fs::read(path).with_context(|| format!("read {}", path.display()))?
                == source.as_bytes(),
            "{} is out of date; run `npm run generate -- --only rust`",
            path.display()
        );
    } else {
        fs::write(path, source).with_context(|| format!("write {}", path.display()))?;
    }
    Ok(())
}

fn support_module(source: &str) -> Result<ItemMod> {
    let file = syn::parse_file(source)?;
    let mut items = file.items.into_iter();
    match (items.next(), items.next()) {
        (Some(Item::Mod(module)), None) if module.ident == "support" => Ok(module),
        _ => anyhow::bail!("expected a single inline Spargen support module"),
    }
}

pub(crate) fn merge_runtime(path: &Path, runtime: &str) -> Result<()> {
    let mut existing = match fs::read_to_string(path) {
        Ok(existing) => existing,
        Err(error) if error.kind() == std::io::ErrorKind::NotFound => {
            return fs::write(path, runtime).context("write shared runtime");
        }
        Err(error) => return Err(error.into()),
    };
    if existing == runtime {
        return Ok(());
    }
    let (brace, items) = support_module(&existing)?
        .content
        .context("shared support must be inline")?;
    let (_, candidate) = support_module(runtime)?
        .content
        .context("candidate support must be inline")?;
    let mut additions = String::new();
    for item in candidate {
        let text = &runtime[item.span().byte_range()];
        if !items
            .iter()
            .any(|known| existing[known.span().byte_range()] == *text)
        {
            if let Item::Mod(ref module) = item {
                ensure!(
                    !items.iter().any(
                        |known| matches!(known, Item::Mod(known) if known.ident == module.ident)
                    ),
                    "Spargen runtime module {} differs between dates",
                    module.ident
                );
            }
            additions.push_str("    ");
            additions.push_str(text);
            additions.push('\n');
        }
    }
    if !additions.is_empty() {
        existing.insert_str(brace.span.close().byte_range().start, &additions);
        fs::write(path, existing).context("write combined shared runtime")?;
    }
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn combines_optional_runtime_items_without_duplicating_shared_types() {
        let scratch = crate::Scratch::new().unwrap();
        let path = scratch.0.join("shared.rs");
        let first = "mod support {\n    mod auth {}\n    pub use auth::Credential;\n}\n";
        let second = "mod support {\n    mod auth {}\n    mod datetime {}\n    pub use auth::Credential;\n    pub use datetime::Date;\n}\n";
        merge_runtime(&path, first).unwrap();
        merge_runtime(&path, second).unwrap();
        merge_runtime(&path, second).unwrap();
        let output = fs::read_to_string(path).unwrap();
        assert_eq!(output.matches("pub use auth::Credential;").count(), 1);
        assert_eq!(output.matches("pub use datetime::Date;").count(), 1);
        assert_eq!(support_module(&output).unwrap().content.unwrap().1.len(), 4);
    }
}
