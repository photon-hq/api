from dataclasses import dataclass, field
from typing import Literal

from .errors import PhotonError


@dataclass(frozen=True, slots=True)
class Malformed:
    kind: Literal["malformed"] = field(init=False, default="malformed")


@dataclass(frozen=True, slots=True)
class VersionMismatch:
    expected: str
    actual: str
    kind: Literal["versionMismatch"] = field(init=False, default="versionMismatch")


class EventDecodeError(PhotonError):
    """An authenticated envelope or payload could not be read by this date."""

    def __init__(self, failure: Malformed | VersionMismatch, message: str) -> None:
        super().__init__(message)
        self.failure = failure

    @property
    def kind(self) -> Literal["malformed", "versionMismatch"]:
        return self.failure.kind


@dataclass(frozen=True, slots=True)
class ConnectFailed:
    kind: Literal["connectFailed"] = field(init=False, default="connectFailed")


@dataclass(frozen=True, slots=True)
class Timeout:
    kind: Literal["timeout"] = field(init=False, default="timeout")


@dataclass(frozen=True, slots=True)
class Disconnected:
    kind: Literal["disconnected"] = field(init=False, default="disconnected")


@dataclass(frozen=True, slots=True)
class Protocol:
    kind: Literal["protocol"] = field(init=False, default="protocol")


@dataclass(frozen=True, slots=True)
class QueueFull:
    kind: Literal["queueFull"] = field(init=False, default="queueFull")


@dataclass(frozen=True, slots=True)
class Rejected:
    code: str
    retryable: bool
    retry_after_ms: int | None = None
    reason: str | None = None
    kind: Literal["rejected"] = field(init=False, default="rejected")


class EventStreamError(PhotonError):
    """An event subscription failed."""

    def __init__(
        self,
        failure: ConnectFailed | Timeout | Disconnected | Protocol | QueueFull | Rejected,
        message: str,
    ) -> None:
        super().__init__(message)
        self.failure = failure

    @property
    def kind(
        self,
    ) -> Literal["connectFailed", "timeout", "disconnected", "protocol", "queueFull", "rejected"]:
        return self.failure.kind
