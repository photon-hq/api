from dataclasses import dataclass, field
from typing import Self

from ._event_errors import EventDecodeError, Malformed, VersionMismatch


@dataclass(frozen=True, slots=True, init=False)
class EventEnvelope:
    """Routing metadata authenticated by a webhook signature or an authenticated socket."""

    id: str
    type: str
    api_version: str
    _json: dict[str, object] = field(repr=False, compare=False)

    def __new__(cls) -> Self:
        raise TypeError("Use the SDK to authenticate an event envelope")


def read_envelope(value: object) -> EventEnvelope:
    if not isinstance(value, dict):
        raise EventDecodeError(Malformed(), "Expected a JSON event object")
    event_id, kind, version = value.get("id"), value.get("type"), value.get("apiVersion")
    if (
        not isinstance(event_id, str)
        or not event_id
        or not isinstance(kind, str)
        or not kind
        or not isinstance(version, str)
        or not version
    ):
        raise EventDecodeError(Malformed(), "Expected non-empty event id, type, and apiVersion")
    envelope = object.__new__(EventEnvelope)
    object.__setattr__(envelope, "id", event_id)
    object.__setattr__(envelope, "type", kind)
    object.__setattr__(envelope, "api_version", version)
    object.__setattr__(envelope, "_json", value)
    return envelope


def checked_event_json(envelope: EventEnvelope, expected: str) -> dict[str, object]:
    if not isinstance(envelope, EventEnvelope):
        raise EventDecodeError(Malformed(), "Expected an authenticated event envelope")
    actual = envelope.api_version
    if actual != expected:
        raise EventDecodeError(
            VersionMismatch(expected, actual),
            f"Expected event API version {expected}, received {actual}",
        )
    return envelope._json
