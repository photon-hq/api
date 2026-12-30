use std::time::Duration;

use futures_util::{SinkExt, Stream, StreamExt, stream};
use reqwest::{
    Method,
    header::{AUTHORIZATION, HeaderMap},
};
use serde::Deserialize;
use serde_json::{Value, json};
use tokio::{
    sync::{mpsc, oneshot},
    time::{Instant, timeout_at},
};
use tokio_tungstenite::{
    connect_async_with_config,
    tungstenite::{Message, client::IntoClientRequest, protocol::WebSocketConfig},
};

use crate::{
    ApiVersionError, ApiVersionErrorCode, ApiVersionErrorOrigin, EventDecodeError, EventEnvelope,
    EventStreamError, read_event_envelope,
    support::{AuthKind, AuthScheme, ClientCore, attach_auth},
};

const SETUP_TIMEOUT: Duration = Duration::from_secs(10);
const QUEUE_LIMIT: usize = 128;
const MAX_SEQUENCE: u64 = (1 << 53) - 1;
const ACK_ID: &str = "1";

#[derive(Clone)]
pub struct SubscribeOptions {
    pub project_id: String,
    pub start_seq: u64,
}

impl SubscribeOptions {
    pub fn new(project_id: impl Into<String>) -> Self {
        Self {
            project_id: project_id.into(),
            start_seq: 0,
        }
    }
}

#[derive(Debug)]
pub struct EventDelivery<T> {
    pub event: T,
    pub seq: u64,
}

#[derive(Debug)]
#[non_exhaustive]
pub enum EventStreamItem<T> {
    /// The subscription was accepted at the server's acknowledged cursor.
    Started {
        start_seq: u64,
    },
    Delivery(EventDelivery<T>),
    /// A delivery has a sequence, but could not be decoded. The stream continues.
    Undecodable {
        seq: u64,
        error: EventDecodeError,
    },
}

#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
struct WireError {
    code: String,
    fatal: Option<bool>,
    retryable: Option<bool>,
    retry_after_ms: Option<u64>,
    reason: Option<String>,
    #[serde(default)]
    supported_versions: Vec<String>,
}

impl WireError {
    fn rejection(self, version: &str) -> EventStreamError {
        let code = match self.reason.as_deref() {
            Some("api_version_invalid") => ApiVersionErrorCode::InvalidApiVersion,
            Some("api_version_retired") => ApiVersionErrorCode::ApiVersionRetired,
            _ => {
                return match self.retryable {
                    Some(retryable)
                        if !self.code.is_empty()
                            && self
                                .retry_after_ms
                                .is_none_or(|ms| (1..=MAX_SEQUENCE).contains(&ms)) =>
                    {
                        EventStreamError::Rejected {
                            code: self.code,
                            retryable,
                            retry_after: self.retry_after_ms.map(Duration::from_millis),
                            reason: self.reason,
                        }
                    }
                    _ => EventStreamError::Protocol("invalid event rejection"),
                };
            }
        };
        EventStreamError::ApiVersion(Box::new(ApiVersionError::new(
            version,
            self.supported_versions,
            code,
            ApiVersionErrorOrigin::WebSocket,
        )))
    }
}

enum Phase {
    Connecting,
    JoiningNamespace(Duration),
    AwaitingAck(Duration),
    Streaming(Duration),
}

enum Action {
    Send(String),
    Started { start_seq: u64 },
    Delivery { body: Value, seq: u64 },
    Continue,
}

impl Phase {
    fn advance(
        &mut self,
        packet: &str,
        version: &str,
        start_seq: u64,
    ) -> Result<Action, EventStreamError> {
        let protocol = || EventStreamError::Protocol("unexpected Socket.IO packet");
        if packet == "1" || packet == "41" {
            return Err(EventStreamError::Disconnected);
        }
        if packet.starts_with("44") {
            return Err(EventStreamError::ConnectFailed);
        }
        if !matches!(self, Self::Connecting)
            && let Some(ping) = packet.strip_prefix('2')
        {
            return Ok(Action::Send(format!("3{ping}")));
        }
        match self {
            Self::Connecting => {
                #[derive(Deserialize)]
                #[serde(rename_all = "camelCase")]
                struct Handshake {
                    ping_interval: u64,
                    ping_timeout: u64,
                }
                let body = packet.strip_prefix('0').ok_or_else(protocol)?;
                let open: Handshake = serde_json::from_str(body).map_err(|_| protocol())?;
                if !(1..=600_000).contains(&open.ping_interval)
                    || !(1..=600_000).contains(&open.ping_timeout)
                {
                    return Err(protocol());
                }
                *self = Self::JoiningNamespace(Duration::from_millis(
                    open.ping_interval + open.ping_timeout,
                ));
                Ok(Action::Send("40".into()))
            }
            Self::JoiningNamespace(heartbeat) if packet == "40" || packet.starts_with("40{") => {
                if packet.len() > 2 {
                    serde_json::from_str::<serde_json::Map<String, Value>>(&packet[2..])
                        .map_err(|_| protocol())?;
                }
                *self = Self::AwaitingAck(*heartbeat);
                Ok(Action::Send(format!(
                    "42{ACK_ID}{}",
                    json!(["subscribe", {"startSeq": start_seq, "apiVersion": version}])
                )))
            }
            Self::AwaitingAck(heartbeat)
                if packet
                    .strip_prefix("43")
                    .and_then(|id| id.strip_prefix(ACK_ID))
                    .is_some_and(|payload| payload.starts_with('[')) =>
            {
                #[derive(Deserialize)]
                #[serde(rename_all = "camelCase")]
                struct Ack {
                    ok: bool,
                    api_version: Option<String>,
                    start_seq: Option<u64>,
                    error: Option<WireError>,
                }
                let [ack]: [Ack; 1] =
                    serde_json::from_str(&packet[2 + ACK_ID.len()..]).map_err(|_| protocol())?;
                if !ack.ok {
                    return Err(ack.error.ok_or_else(protocol)?.rejection(version));
                }
                if ack.api_version.as_deref() != Some(version) {
                    return Err(EventStreamError::Protocol(
                        "unexpected subscription API version",
                    ));
                }
                let start_seq = ack.start_seq.filter(|seq| *seq <= MAX_SEQUENCE).ok_or(
                    EventStreamError::Protocol(
                        "expected a safe start_seq in the subscription acknowledgement",
                    ),
                )?;
                *self = Self::Streaming(*heartbeat);
                Ok(Action::Started { start_seq })
            }
            Self::AwaitingAck(_) | Self::Streaming(_) if packet.starts_with("42[") => {
                let args: Vec<Value> =
                    serde_json::from_str(&packet[2..]).map_err(|_| protocol())?;
                let mut args = args.into_iter();
                let name = args.next().ok_or_else(protocol)?;
                let body = args.next().ok_or_else(protocol)?;
                match name.as_str() {
                    Some("delivery_error") => {
                        let frame: WireError =
                            serde_json::from_value(body).map_err(|_| protocol())?;
                        if frame.fatal != Some(false) {
                            return Err(frame.rejection(version));
                        }
                        Ok(Action::Continue)
                    }
                    Some("delivery") if matches!(self, Self::Streaming(_)) => {
                        let seq = args
                            .next()
                            .and_then(|meta| meta.get("seq")?.as_u64())
                            .filter(|seq| (1..=MAX_SEQUENCE).contains(seq))
                            .ok_or_else(protocol)?;
                        Ok(Action::Delivery { body, seq })
                    }
                    Some("delivery") | None => Err(protocol()),
                    _ => Ok(Action::Continue),
                }
            }
            _ => Err(protocol()),
        }
    }
}

type SubscriptionResult<T> = Result<EventStreamItem<T>, EventStreamError>;

fn decode_delivery<T>(
    body: Value,
    seq: u64,
    parse: fn(&EventEnvelope) -> Result<T, EventDecodeError>,
) -> EventStreamItem<T> {
    match read_event_envelope(body).and_then(|envelope| parse(&envelope)) {
        Ok(event) => EventStreamItem::Delivery(EventDelivery { event, seq }),
        Err(error) => EventStreamItem::Undecodable { seq, error },
    }
}

enum Subscription<T> {
    Pending(Box<(ClientCore, SubscribeOptions)>),
    Running(mpsc::Receiver<SubscriptionResult<T>>),
    Closed,
}

pub fn subscribe<T: Send + 'static>(
    client: ClientCore,
    options: SubscribeOptions,
    version: &'static str,
    parse: fn(&EventEnvelope) -> Result<T, EventDecodeError>,
) -> impl Stream<Item = SubscriptionResult<T>> {
    stream::unfold(
        Subscription::Pending(Box::new((client, options))),
        move |state| async move {
            let mut receiver = match state {
                Subscription::Pending(pending) => {
                    let Ok(runtime) = tokio::runtime::Handle::try_current() else {
                        return Some((Err(EventStreamError::ConnectFailed), Subscription::Closed));
                    };
                    let (client, options) = *pending;
                    let (sender, receiver) = mpsc::channel(QUEUE_LIMIT);
                    let (start_sender, start_receiver) = oneshot::channel();
                    runtime.spawn(async move {
                        if let Err(error) =
                            run(client, options, version, parse, start_sender, &sender).await
                        {
                            let _ = sender.send(Err(error)).await;
                        }
                    });
                    if let Ok(start_seq) = start_receiver.await {
                        return Some((
                            Ok(EventStreamItem::Started { start_seq }),
                            Subscription::Running(receiver),
                        ));
                    }
                    receiver
                }
                Subscription::Running(receiver) => receiver,
                Subscription::Closed => return None,
            };
            let item = receiver.recv().await?;
            let next = if item.is_err() {
                Subscription::Closed
            } else {
                Subscription::Running(receiver)
            };
            Some((item, next))
        },
    )
}

async fn run<T>(
    client: ClientCore,
    options: SubscribeOptions,
    version: &str,
    parse: fn(&EventEnvelope) -> Result<T, EventDecodeError>,
    started: oneshot::Sender<u64>,
    sender: &mpsc::Sender<SubscriptionResult<T>>,
) -> Result<(), EventStreamError> {
    if options.project_id.is_empty() || options.start_seq > MAX_SEQUENCE {
        return Err(EventStreamError::Protocol(
            "expected a project ID and a safe start_seq",
        ));
    }
    let invalid = || EventStreamError::ConnectFailed;
    let mut url = client.base_url().clone();
    if !url.username().is_empty() || url.password().is_some() {
        return Err(invalid());
    }
    let scheme = match url.scheme() {
        "https" => "wss",
        "http" => "ws",
        _ => return Err(invalid()),
    };
    url.set_scheme(scheme).map_err(|_| invalid())?;
    url.path_segments_mut()
        .map_err(|_| invalid())?
        .clear()
        .extend(["v1", "projects", &options.project_id, "events", "ws"]);
    url.set_query(Some("EIO=4&transport=websocket"));
    url.set_fragment(None);
    let mut request = url.as_str().into_client_request().map_err(|_| invalid())?;
    let setup = Instant::now() + SETUP_TIMEOUT;
    let config = WebSocketConfig::default()
        .max_message_size(Some(16 << 20))
        .max_frame_size(Some(16 << 20));
    let (mut socket, _) = tokio::select! {
        _ = sender.closed() => return Ok(()),
        connected = timeout_at(setup, async {
            request.headers_mut().extend(event_headers(&client).await?);
            connect_async_with_config(request, Some(config), false).await
                .map_err(|_| EventStreamError::ConnectFailed)
        }) => connected.map_err(|_| EventStreamError::Timeout)??,
    };
    let result = tokio::select! {
        _ = sender.closed() => Ok(()),
        result = async {
            let mut phase = Phase::Connecting;
            let mut started = Some(started);
            loop {
                let deadline = match phase {
                    Phase::Streaming(heartbeat) => Instant::now() + heartbeat,
                    _ => setup,
                };
                let frame = timeout_at(deadline, socket.next()).await.map_err(|_| EventStreamError::Timeout)?;
                let packet = match frame {
                    Some(Ok(Message::Text(text))) => text,
                    Some(Ok(Message::Ping(_) | Message::Pong(_))) => continue,
                    Some(Ok(Message::Binary(_))) => return Err(EventStreamError::Protocol("expected a text Socket.IO packet")),
                    _ => return Err(EventStreamError::Disconnected),
                };
                match phase.advance(packet.as_str(), version, options.start_seq)? {
                    Action::Send(text) => timeout_at(deadline, socket.send(Message::Text(text.into()))).await
                        .map_err(|_| EventStreamError::Timeout)?.map_err(|_| EventStreamError::Disconnected)?,
                    Action::Started { start_seq } => {
                        let start_sender = started.take().ok_or(EventStreamError::Protocol(
                            "duplicate subscription acknowledgement",
                        ))?;
                        if start_sender.send(start_seq).is_err() {
                            return Ok(());
                        }
                    }
                    Action::Delivery { body, seq } => {
                        if sender.send(Ok(decode_delivery(body, seq, parse))).await.is_err() {
                            return Ok(());
                        }
                    }
                    Action::Continue => {}
                }
            }
        } => result,
    };
    let _ = tokio::time::timeout(Duration::from_millis(250), socket.close(None)).await;
    result
}

async fn event_headers(client: &ClientCore) -> Result<HeaderMap, EventStreamError> {
    // The `User-Agent`, like every header here, is what the backend reports.
    // `PhotonClientBuilder`, `Client::new` and `ClientCore::new` report the
    // SDK value. A client from `with_client` or `with_backend` reports none
    // unless its backend does, so it sends no SDK value here, as on its HTTP
    // requests; a `reqwest::Client`'s default headers never reach the
    // handshake.
    let mut headers = client.backend().event_headers().await;
    let schemes = [
        "projectApiKey",
        "oauth2",
        "accountServiceKey",
        "serviceIdentityBearer",
    ];
    if let Some(name) = schemes
        .into_iter()
        .find(|name| client.credential(name).is_some())
    {
        let request = client
            .http()
            .request(Method::GET, client.base_url().clone());
        let request = attach_auth(
            client,
            request,
            &[&[AuthScheme {
                name,
                kind: AuthKind::Bearer,
            }]],
        )
        .await
        .map_err(|_| EventStreamError::ConnectFailed)?
        .build()
        .map_err(|_| EventStreamError::ConnectFailed)?;
        headers.extend(request.headers().clone());
    }
    let reserved = headers
        .keys()
        .filter(|name| {
            matches!(
                name.as_str(),
                "host" | "connection" | "upgrade" | "content-length" | "transfer-encoding"
            ) || name.as_str().starts_with("sec-websocket-")
        })
        .cloned()
        .collect::<Vec<_>>();
    for name in reserved {
        headers.remove(name);
    }
    if let Some(value) = headers.get_mut(AUTHORIZATION) {
        value.set_sensitive(true);
    }
    Ok(headers)
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::__sdk::checked_event_json;
    use reqwest::header::{HeaderValue, USER_AGENT};

    const VERSION: &str = "2026-07-01";

    #[test]
    fn a_successful_ack_uses_the_server_cursor_and_advances_once() {
        let mut phase = Phase::AwaitingAck(Duration::from_secs(5));
        let packet = format!(r#"431[{{"ok":true,"apiVersion":"{VERSION}","startSeq":10}}]"#);
        assert!(matches!(
            phase.advance(&packet, VERSION, 0).unwrap(),
            Action::Started { start_seq: 10 }
        ));
        assert!(matches!(phase, Phase::Streaming(_)));
        assert!(matches!(
            phase.advance(&packet, VERSION, 0),
            Err(EventStreamError::Protocol(_))
        ));
    }

    #[test]
    fn an_ack_must_have_a_safe_cursor() {
        for field in [
            "",
            r#","startSeq":null"#,
            r#","startSeq":-1"#,
            r#","startSeq":1.5"#,
            r#","startSeq":9007199254740992"#,
        ] {
            let mut phase = Phase::AwaitingAck(Duration::from_secs(5));
            let packet = format!(r#"431[{{"ok":true,"apiVersion":"{VERSION}"{field}}}]"#);
            assert!(matches!(
                phase.advance(&packet, VERSION, 0),
                Err(EventStreamError::Protocol(_))
            ));
            assert!(matches!(phase, Phase::AwaitingAck(_)));
        }
    }

    fn sdk_user_agent() -> HeaderValue {
        crate::client::default_user_agent().unwrap()
    }

    #[derive(Debug)]
    struct OwnUserAgent;

    impl crate::HttpBackend for OwnUserAgent {
        fn event_headers(&self) -> crate::client::EventHeadersFuture<'_> {
            Box::pin(async {
                let mut headers = HeaderMap::new();
                headers.insert(USER_AGENT, HeaderValue::from_static("own-backend/1.0"));
                headers
            })
        }

        fn execute(&self, _request: reqwest::Request) -> crate::ExecuteFuture<'_> {
            unreachable!("the handshake headers send no request")
        }
    }

    #[tokio::test]
    async fn the_sdk_built_client_sends_the_sdk_user_agent() {
        let client = ClientCore::new("https://api.example.com", VERSION).unwrap();
        let headers = event_headers(&client).await.unwrap();
        assert_eq!(headers.get(USER_AGENT), Some(&sdk_user_agent()));
        assert!(
            headers[USER_AGENT]
                .to_str()
                .unwrap()
                .starts_with("photon-api-rust/")
        );
    }

    #[cfg(feature = "v2026_07_01")]
    #[tokio::test]
    async fn the_dated_client_new_sends_the_sdk_user_agent() {
        let client = crate::v2026_07_01::Client::new("https://api.example.com").unwrap();
        let headers = event_headers(client.core()).await.unwrap();
        assert_eq!(headers.get(USER_AGENT), Some(&sdk_user_agent()));
    }

    #[tokio::test]
    async fn a_caller_reqwest_client_sends_no_sdk_user_agent() {
        let own_default = reqwest::Client::builder()
            .user_agent("own/1.0")
            .build()
            .unwrap();
        for http in [reqwest::Client::new(), own_default] {
            let client = ClientCore::with_client(http, "https://api.example.com", VERSION).unwrap();
            let headers = event_headers(&client).await.unwrap();
            assert_eq!(headers.get(USER_AGENT), None);
        }
    }

    #[tokio::test]
    async fn a_caller_backend_sends_only_its_own_user_agent() {
        let silent = std::sync::Arc::new(crate::ReqwestBackend::new(reqwest::Client::new()));
        let client = ClientCore::with_backend(silent, "https://api.example.com", VERSION).unwrap();
        assert_eq!(event_headers(&client).await.unwrap().get(USER_AGENT), None);

        let client = ClientCore::with_backend(
            std::sync::Arc::new(OwnUserAgent),
            "https://api.example.com",
            VERSION,
        )
        .unwrap();
        assert_eq!(
            event_headers(&client).await.unwrap()[USER_AGENT],
            "own-backend/1.0"
        );
    }

    #[tokio::test]
    async fn a_user_agent_the_backend_reports_wins_over_the_sdk_value() {
        use crate::client::SdkDefaultClient;

        let client = ClientCore::with_backend(
            std::sync::Arc::new(OwnUserAgent),
            "https://api.example.com",
            VERSION,
        )
        .unwrap()
        .with_sdk_user_agent();
        let headers = event_headers(&client).await.unwrap();
        assert_eq!(headers[USER_AGENT], "own-backend/1.0");
        assert_eq!(headers.get_all(USER_AGENT).iter().count(), 1);
    }

    #[test]
    fn a_malformed_envelope_preserves_its_sequence() {
        let body = json!({"id": "fixture", "type": "widget.changed"});
        let parse = |envelope: &EventEnvelope| checked_event_json(envelope, VERSION).cloned();
        assert!(matches!(
            decode_delivery(body, 12, parse),
            EventStreamItem::Undecodable {
                seq: 12,
                error: EventDecodeError::Malformed(_),
            }
        ));
    }
}
