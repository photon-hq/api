from collections.abc import Mapping
from copy import deepcopy
from dataclasses import dataclass
from typing import TypeVar

from pydantic import BaseModel, ValidationError

from ._event_envelope import EventEnvelope, checked_event_json
from ._event_errors import EventDecodeError, Malformed

T = TypeVar("T", bound=BaseModel)


@dataclass(frozen=True, slots=True)
class UnknownEvent:
    id: str
    type: str
    api_version: str
    raw: Mapping[str, object]


def read_dated_event(
    envelope: EventEnvelope,
    version: str,
    readers: Mapping[str, tuple[bool, Mapping[str | None, type[T]]]],
) -> T | UnknownEvent:
    value = checked_event_json(envelope, version)
    reader = readers.get(envelope.type)
    if reader is not None:
        open_source, variants = reader
        source = value.get("source")
        if not isinstance(source, str) or not source:
            raise EventDecodeError(Malformed(), "Expected event source")
        model = variants.get(source) or variants.get(None)
        if model is not None:
            try:
                return model.model_validate(value)
            except ValidationError:
                raise EventDecodeError(Malformed(), "Invalid event payload") from None
        if not open_source:
            raise EventDecodeError(Malformed(), "Unexpected event source")
    return UnknownEvent(envelope.id, envelope.type, version, deepcopy(value))
