import asyncio
import sys
from collections.abc import AsyncIterator, Callable
from contextlib import aclosing, asynccontextmanager
from types import ModuleType, SimpleNamespace

import pytest

from photon_api import Delivery, EventStreamError, EventStreamItem, Started, Undecodable

Frame = tuple[str, tuple[object, ...]]
Handler = Callable[..., None]


class ScriptedSocket:
    def __init__(self, frames: tuple[Frame, ...]) -> None:
        self.frames = frames
        self.handlers: dict[str, Handler] = {}
        self.disconnects = 0

    def on(self, name: str) -> Callable[[Handler], Handler]:
        def register(handler: Handler) -> Handler:
            self.handlers[name] = handler
            return handler

        return register

    async def connect(self, _url: str, **_kwargs: object) -> None:
        pass

    async def emit(self, name: str, _body: object, *, callback: Handler) -> None:
        assert name == "subscribe"
        for frame, args in self.frames:
            (callback if frame == "ack" else self.handlers[frame])(*args)

    async def disconnect(self) -> None:
        self.disconnects += 1
        self.handlers["disconnect"]()


@pytest.fixture
def subscribe(dated_sdk: ModuleType, monkeypatch: pytest.MonkeyPatch):
    @asynccontextmanager
    async def run(
        *frames: Frame, queue_limit: int = 128
    ) -> AsyncIterator[AsyncIterator[EventStreamItem[object]]]:
        socket = ScriptedSocket(frames)
        monkeypatch.setitem(
            sys.modules, "socketio", SimpleNamespace(AsyncClient=lambda **_: socket)
        )
        options = dated_sdk.SubscribeOptions(project_id="fixture", queue_limit=queue_limit)
        async with (
            dated_sdk.AsyncPhoton(base_url="https://fixture.invalid") as photon,
            aclosing(photon.events.subscribe(options)) as items,
        ):
            yield items
        await asyncio.sleep(0)
        assert socket.disconnects == 1

    return run


def ack(dated_sdk: ModuleType, **fields: object) -> Frame:
    return "ack", ({"ok": True, "apiVersion": dated_sdk.API_VERSION, **fields},)


def envelope(dated_sdk: ModuleType) -> dict[str, object]:
    return {
        "id": "evt_fixture",
        "type": "future.fixture.event",
        "apiVersion": dated_sdk.API_VERSION,
    }


def test_started_once_without_using_queue_capacity(subscribe, dated_sdk: ModuleType) -> None:
    async def check() -> None:
        async with subscribe(
            ack(dated_sdk, startSeq=8),
            ack(dated_sdk, startSeq=99),
            ("delivery", (envelope(dated_sdk), {"seq": 9})),
            queue_limit=1,
        ) as items:
            assert await anext(items) == Started(8)
            item = await anext(items)
            assert isinstance(item, Delivery) and item.seq == 9
            assert isinstance(item.event, dated_sdk.UnknownEvent)

    asyncio.run(check())


@pytest.mark.parametrize(
    "fields",
    [
        {},
        {"startSeq": None},
        {"startSeq": True},
        {"startSeq": -1},
        {"startSeq": 1.5},
        {"startSeq": 1 << 53},
    ],
)
def test_invalid_ack_never_yields_started(subscribe, dated_sdk: ModuleType, fields: dict) -> None:
    async def check() -> None:
        async with subscribe(ack(dated_sdk, **fields)) as items:
            with pytest.raises(EventStreamError) as raised:
                await anext(items)
            assert raised.value.kind == "protocol"

    asyncio.run(check())


def test_undecodable_uses_delivery_capacity(subscribe, dated_sdk: ModuleType) -> None:
    async def check() -> None:
        async with subscribe(
            ack(dated_sdk, startSeq=0),
            ("delivery", (None, {"seq": 1})),
            ("delivery", (envelope(dated_sdk), {"seq": 2})),
            queue_limit=1,
        ) as items:
            assert await anext(items) == Started(0)
            item = await anext(items)
            assert (
                isinstance(item, Undecodable) and item.seq == 1 and item.error.kind == "malformed"
            )
            with pytest.raises(EventStreamError) as raised:
                await anext(items)
            assert raised.value.kind == "queueFull"

    asyncio.run(check())
