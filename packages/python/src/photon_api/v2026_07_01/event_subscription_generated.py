# Generated from the dated Contracts reader. Do not edit.
from collections.abc import AsyncGenerator

from .._event_subscription import EventStreamItem, SubscribeOptions, subscribe
from ..transport import AsyncTransport
from .config_generated import API_VERSION
from .events_generated import Event, parse_webhook_envelope

__all__ = ["EventSubscriptions", "SubscribeOptions"]


class EventSubscriptions:
    def __init__(self, transport: AsyncTransport) -> None:
        self._transport = transport

    def subscribe(self, options: SubscribeOptions) -> AsyncGenerator[EventStreamItem[Event], None]:
        return subscribe(self._transport, options, API_VERSION, parse_webhook_envelope)
