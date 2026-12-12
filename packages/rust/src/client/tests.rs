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

    let mut idempotent_post = Request::new(Method::POST, "https://example.test".parse().unwrap());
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
    let manifest = include_str!(concat!(env!("CARGO_MANIFEST_DIR"), "/Cargo.toml"));
    let version = manifest
        .lines()
        .find_map(|line| line.strip_prefix("version = \""))
        .and_then(|rest| rest.strip_suffix('"'))
        .expect("package version");
    assert!(user_agent_header(None).starts_with(&format!("photon-api-rust/{version} (")));
}
