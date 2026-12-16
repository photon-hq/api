use std::fmt;

use serde_json::Value;

use crate::EventDecodeError;

/// Routing metadata authenticated by a webhook signature or an authenticated socket.
#[derive(Clone, PartialEq)]
pub struct EventEnvelope {
    json: Value,
}

impl EventEnvelope {
    pub fn id(&self) -> &str {
        self.field("id")
    }

    pub fn event_type(&self) -> &str {
        self.field("type")
    }

    pub fn api_version(&self) -> &str {
        self.field("apiVersion")
    }

    fn field(&self, name: &str) -> &str {
        self.json[name].as_str().expect("validated event metadata")
    }
}

/// Read an event that arrived over your own authenticated connection to Photon,
/// such as a Socket.IO subscription, as a decoded [`serde_json::Value`].
/// This function does not verify signatures; for webhooks, use
/// [`crate::verify_webhook`] instead.
pub fn read_event_envelope(json: Value) -> Result<EventEnvelope, EventDecodeError> {
    for field in ["id", "type", "apiVersion"] {
        if json
            .get(field)
            .and_then(Value::as_str)
            .is_none_or(str::is_empty)
        {
            return Err(EventDecodeError::Malformed(
                "expected non-empty event id, type, and apiVersion",
            ));
        }
    }
    Ok(EventEnvelope { json })
}

#[cfg(feature = "event-models")]
pub fn checked_event_json<'a>(
    envelope: &'a EventEnvelope,
    expected: &str,
) -> Result<&'a Value, EventDecodeError> {
    let actual = envelope.api_version();
    if actual != expected {
        return Err(EventDecodeError::VersionMismatch {
            expected: expected.to_owned(),
            actual: actual.to_owned(),
        });
    }
    Ok(&envelope.json)
}

#[cfg(feature = "event-models")]
pub fn decode_event<T: serde::de::DeserializeOwned>(json: &Value) -> Result<T, EventDecodeError> {
    T::deserialize(json).map_err(|_| EventDecodeError::Malformed("invalid event payload"))
}

impl fmt::Debug for EventEnvelope {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        f.debug_struct("EventEnvelope")
            .field("id", &self.id())
            .field("type", &self.event_type())
            .field("api_version", &self.api_version())
            .finish()
    }
}
