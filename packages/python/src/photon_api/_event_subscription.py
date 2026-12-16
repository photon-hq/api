import asyncio
from collections import deque
from collections.abc import AsyncGenerator, Callable, Mapping
from contextlib import suppress
from dataclasses import dataclass
from enum import Enum, auto
from typing import TYPE_CHECKING, Generic, TypeAlias, TypeGuard, TypeVar
from urllib.parse import quote, urlsplit, urlunsplit

from ._event_envelope import EventEnvelope, read_event_envelope
from ._event_errors import (
    ConnectFailed,
    Disconnected,
    EventDecodeError,
    EventStreamError,
    Malformed,
    Protocol,
    QueueFull,
    Rejected,
    Timeout,
)
from .errors import (
    ApiVersionRetiredError,
    InvalidApiVersionError,
    PhotonError,
    WebSocketApiVersionErrorOrigin,
)

if TYPE_CHECKING:
    from socketio import AsyncClient

    from .transport import AsyncTransport

T = TypeVar("T")
_TIMEOUT = 10
_MAX_SAFE_INT = (1 << 53) - 1


@dataclass(frozen=True, slots=True)
class SubscribeOptions:
    project_id: str
    start_seq: int = 0
    queue_limit: int = 128


@dataclass(frozen=True, slots=True)
class Started:
    start_seq: int


@dataclass(frozen=True, slots=True)
class Delivery(Generic[T]):
    event: T
    seq: int


@dataclass(frozen=True, slots=True)
class Undecodable:
    seq: int
    error: EventDecodeError


EventStreamItem: TypeAlias = Started | Delivery[T] | Undecodable
EventDelivery = Delivery


class _Phase(Enum):
    CONNECTING = auto()
    AWAITING_ACK = auto()
    STREAMING = auto()
    CLOSING = auto()


@dataclass(frozen=True, slots=True)
class _Failed:
    error: PhotonError


def _is_safe_int(value: object, *, minimum: int = 0) -> TypeGuard[int]:
    return (
        isinstance(value, int) and not isinstance(value, bool) and minimum <= value <= _MAX_SAFE_INT
    )


def _rejection(raw: object, version: str) -> PhotonError:
    if not isinstance(raw, dict):
        return EventStreamError(Protocol(), "Expected a Socket.IO error object")
    reason = raw.get("reason")
    if reason == "api_version_invalid" or reason == "api_version_retired":
        error_type = (
            InvalidApiVersionError if reason == "api_version_invalid" else ApiVersionRetiredError
        )
        supported = raw.get("supportedVersions")
        return error_type(
            "Event subscription API version rejected",
            requested=version,
            origin=WebSocketApiVersionErrorOrigin(),
            supported_versions=tuple(value for value in supported if isinstance(value, str))
            if isinstance(supported, list)
            else (),
        )
    code, retryable, retry_after_ms = raw.get("code"), raw.get("retryable"), raw.get("retryAfterMs")
    if (
        not isinstance(code, str)
        or not code
        or not isinstance(retryable, bool)
        or (retry_after_ms is not None and not _is_safe_int(retry_after_ms, minimum=1))
        or (reason is not None and not isinstance(reason, str))
    ):
        return EventStreamError(Protocol(), "Invalid event rejection")
    return EventStreamError(
        Rejected(code, retryable, retry_after_ms=retry_after_ms, reason=reason),
        "Event subscription rejected",
    )


def subscribe(
    transport: "AsyncTransport",
    options: SubscribeOptions,
    version: str,
    parse: Callable[[EventEnvelope], T],
) -> AsyncGenerator[EventStreamItem[T], None]:
    try:
        from socketio import AsyncClient
    except ImportError:
        raise ImportError("Install photonhq-api[events] to subscribe to events") from None
    return _run(
        AsyncClient(reconnection=False, handle_sigint=False), transport, options, version, parse
    )


async def _run(
    client: "AsyncClient",
    transport: "AsyncTransport",
    options: SubscribeOptions,
    version: str,
    parse: Callable[[EventEnvelope], T],
) -> AsyncGenerator[EventStreamItem[T], None]:
    if (
        not options.project_id
        or not _is_safe_int(options.start_seq)
        or isinstance(options.queue_limit, bool)
        or not isinstance(options.queue_limit, int)
        or options.queue_limit < 1
    ):
        raise EventStreamError(
            Protocol(), "Expected a project ID, a nonnegative start_seq, and a positive queue_limit"
        )
    state: _Phase | _Failed = _Phase.CONNECTING
    changed = asyncio.Event()
    started: Started | None = None
    events: deque[Delivery[T] | Undecodable] = deque()
    closing: asyncio.Task[None] | None = None

    async def close() -> None:
        with suppress(Exception):
            await client.disconnect()

    def fail(error: PhotonError) -> None:
        nonlocal state, closing
        if isinstance(state, _Failed) or state is _Phase.CLOSING:
            return
        was_streaming = state is _Phase.STREAMING
        state = _Failed(error)
        if was_streaming:
            closing = asyncio.create_task(close())
        changed.set()

    def ack(*args: object) -> None:
        nonlocal state, started
        if state is not _Phase.AWAITING_ACK:
            return
        raw = args[0] if args else None
        if not isinstance(raw, dict):
            fail(EventStreamError(Protocol(), "Invalid event subscription acknowledgement"))
        elif raw.get("ok") is False:
            fail(_rejection(raw.get("error"), version))
        elif raw.get("ok") is not True or not isinstance(actual := raw.get("apiVersion"), str):
            fail(EventStreamError(Protocol(), "Invalid event subscription acknowledgement"))
        elif actual != version:
            fail(EventStreamError(Protocol(), "Unexpected event subscription API version"))
        elif not _is_safe_int(start_seq := raw.get("startSeq")):
            fail(EventStreamError(Protocol(), "Expected a nonnegative acknowledged start sequence"))
        else:
            started = Started(start_seq)
            state = _Phase.STREAMING
            changed.set()

    @client.on("delivery_error")
    def delivery_error(*args: object) -> None:
        raw = args[0] if args else None
        fatal = raw.get("fatal") if isinstance(raw, dict) else None
        if fatal is not None and not isinstance(fatal, bool):
            fail(EventStreamError(Protocol(), "Invalid event error fatal flag"))
        elif fatal is not False:
            fail(_rejection(raw, version))

    @client.on("delivery")
    def delivery(*args: Mapping[str, object] | str | bytes) -> None:
        if isinstance(state, _Failed):
            return
        if state is not _Phase.STREAMING:
            fail(EventStreamError(Protocol(), "Delivery before subscription acknowledgement"))
            return
        if len(events) >= options.queue_limit:
            fail(EventStreamError(QueueFull(), "Event receive queue is full"))
            return
        if (
            len(args) < 2
            or not isinstance(args[1], dict)
            or not _is_safe_int(seq := args[1].get("seq"), minimum=1)
        ):
            fail(EventStreamError(Protocol(), "Expected a positive delivery sequence"))
            return
        try:
            events.append(Delivery(parse(read_event_envelope(args[0])), seq))
        except EventDecodeError as error:
            events.append(Undecodable(seq, error))
        except Exception:
            events.append(
                Undecodable(seq, EventDecodeError(Malformed(), "Could not decode event payload"))
            )
        changed.set()

    @client.on("disconnect")
    def disconnect(*_args: object) -> None:
        fail(EventStreamError(Disconnected(), "Event stream disconnected"))

    try:
        try:
            async with asyncio.timeout(_TIMEOUT):
                base_url, headers = await transport.event_target()
                url = urlsplit(base_url)
                if (
                    url.scheme not in ("http", "https")
                    or not url.hostname
                    or url.username is not None
                ):
                    raise EventStreamError(ConnectFailed(), "Expected an HTTP API origin")
                await client.connect(
                    urlunsplit((url.scheme, url.netloc, "", "", "")),
                    headers=headers,
                    transports=["websocket"],
                    socketio_path=f"/v1/projects/{quote(options.project_id, safe='')}/events/ws",
                    wait_timeout=_TIMEOUT,
                )
                if not isinstance(state, _Failed):
                    state = _Phase.AWAITING_ACK
                    await client.emit(
                        "subscribe",
                        {"startSeq": options.start_seq, "apiVersion": version},
                        callback=ack,
                    )
                    await changed.wait()
        except TimeoutError:
            fail(EventStreamError(Timeout(), "Event subscription timed out"))
        except PhotonError as error:
            fail(error)
        except Exception:
            fail(EventStreamError(ConnectFailed(), "Could not connect to the event stream"))
        if started is not None:
            yield started
        while True:
            if events:
                yield events.popleft()
            elif isinstance(state, _Failed):
                raise state.error
            else:
                changed.clear()
                await changed.wait()
    finally:
        if closing is None:
            state = _Phase.CLOSING
            await close()
        else:
            await closing
