from __future__ import annotations

from typing import TYPE_CHECKING

from ._event_envelope import EventEnvelope, read_event_envelope
from ._event_errors import EventDecodeError, EventStreamError
from ._event_subscription import Delivery, EventDelivery, EventStreamItem, Started, Undecodable
from .errors import (
    ApiError,
    ApiVersionError,
    ApiVersionErrorOrigin,
    ApiVersionRetiredError,
    HttpApiVersionErrorOrigin,
    InvalidApiVersionError,
    PhotonError,
    ResponseValidationError,
    TransportError,
    WebSocketApiVersionErrorOrigin,
)
from .metadata import SDK_VERSION, RawResponse, RequestOptions
from .webhooks import WebhookVerificationError, verify_webhook

if TYPE_CHECKING:
    from .uploads import UploadFile
else:

    def __getattr__(name: str) -> type[UploadFile]:
        if name in ("Photon", "AsyncPhoton"):
            from ._entry_point_generated import CLIENT_MODULE

            raise ImportError(
                f"Use a dated entry point: from {__name__}.{CLIENT_MODULE} import {name}"
            )
        if name == "UploadFile":
            from .uploads import UploadFile

            return UploadFile
        raise AttributeError(f"module {__name__!r} has no attribute {name!r}")


__all__ = [
    "SDK_VERSION",
    "ApiError",
    "ApiVersionError",
    "ApiVersionErrorOrigin",
    "ApiVersionRetiredError",
    "Delivery",
    "EventDecodeError",
    "EventDelivery",
    "EventEnvelope",
    "EventStreamError",
    "EventStreamItem",
    "HttpApiVersionErrorOrigin",
    "InvalidApiVersionError",
    "PhotonError",
    "RawResponse",
    "RequestOptions",
    "ResponseValidationError",
    "Started",
    "TransportError",
    "Undecodable",
    "UploadFile",
    "WebSocketApiVersionErrorOrigin",
    "WebhookVerificationError",
    "read_event_envelope",
    "verify_webhook",
]
