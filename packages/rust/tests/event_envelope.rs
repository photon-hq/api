#![cfg(all(feature = "v2026_07_01", feature = "event-models"))]

use photon_ai_api::{
    EventDecodeError, read_event_envelope,
    v2026_07_01::{API_VERSION, Event, parse_webhook_envelope},
};
use serde_json::json;

#[test]
fn rejects_non_objects_and_missing_routing_fields() {
    for payload in [
        json!(null),
        json!([]),
        json!({"type": "future.event", "apiVersion": API_VERSION}),
        json!({"id": "evt_1", "apiVersion": API_VERSION}),
        json!({"id": "evt_1", "type": "future.event"}),
    ] {
        assert!(matches!(
            read_event_envelope(payload),
            Err(EventDecodeError::Malformed(_))
        ));
    }
}

#[test]
fn only_the_dated_parser_rejects_another_date() {
    let envelope = read_event_envelope(json!({
        "id": "evt_1", "type": "future.event", "apiVersion": "2099-01-01"
    }))
    .unwrap();
    assert!(matches!(
        parse_webhook_envelope(&envelope),
        Err(EventDecodeError::VersionMismatch { expected, actual })
            if expected == API_VERSION && actual == "2099-01-01"
    ));
}

#[test]
fn unknown_events_retain_the_payload() {
    let payload = json!({
        "id": "evt_1", "type": "future.event", "apiVersion": API_VERSION, "data": {"count": 7}
    });
    let envelope = read_event_envelope(payload.clone()).unwrap();
    assert!(matches!(
        parse_webhook_envelope(&envelope),
        Ok(Event::Unknown { raw, .. }) if raw == payload
    ));
}
