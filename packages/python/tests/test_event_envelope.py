import json
from types import MappingProxyType, ModuleType

import pytest

from photon_api import EventDecodeError, read_event_envelope


def test_reads_an_authenticated_mapping_or_json(dated_sdk: ModuleType) -> None:
    # No dated SDK knows this event type, so the test holds whatever the event contract says.
    future = {
        "id": "evt_1",
        "type": "future.event",
        "apiVersion": dated_sdk.API_VERSION,
        "data": {"count": 7},
    }
    text = json.dumps(future)
    for payload in (future, MappingProxyType(future), text, text.encode()):
        envelope = read_event_envelope(payload)
        assert envelope.id == future["id"]
        event = dated_sdk.parse_webhook_envelope(envelope)
        assert isinstance(event, dated_sdk.UnknownEvent)
        assert event.raw == future


@pytest.mark.parametrize(
    "payload",
    [
        None,
        [],
        "{",
        "42",
        b"\xff",
        {"type": "future.event", "apiVersion": "2026-07-01"},
        {"id": "evt_1", "apiVersion": "2026-07-01"},
        {"id": "evt_1", "type": "future.event"},
    ],
)
def test_rejects_malformed_envelopes(payload) -> None:
    with pytest.raises(EventDecodeError) as error:
        read_event_envelope(payload)
    assert error.value.failure.kind == "malformed"


def test_only_the_dated_parser_rejects_another_date(dated_sdk: ModuleType) -> None:
    envelope = read_event_envelope(
        {"id": "evt_1", "type": "future.event", "apiVersion": "2099-01-01"}
    )
    with pytest.raises(EventDecodeError) as error:
        dated_sdk.parse_webhook_envelope(envelope)
    failure = error.value.failure
    assert failure.kind == "versionMismatch"
    assert (failure.expected, failure.actual) == (dated_sdk.API_VERSION, "2099-01-01")


def test_unknown_event_retains_the_payload_as_received(dated_sdk: ModuleType) -> None:
    data = {"count": 7}
    payload = {
        "id": "evt_1",
        "type": "future.event",
        "apiVersion": dated_sdk.API_VERSION,
        "data": data,
    }
    envelope = read_event_envelope(payload)
    data["count"] = 8
    event = dated_sdk.parse_webhook_envelope(envelope)
    assert isinstance(event, dated_sdk.UnknownEvent)
    assert event.raw == {**payload, "data": {"count": 7}}
