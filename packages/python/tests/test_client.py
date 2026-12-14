"""Transport tests on hand-written operations.

Behaviour on generated operations is tested against the feature-coverage
fixture (tools/conformance/fixtures/tests/python).
"""

from __future__ import annotations

import asyncio
import re

import httpx
import pytest
from pydantic import BaseModel, TypeAdapter

from photon_api import ApiError, ResponseValidationError, TransportError
from photon_api.transport import AsyncTransport, OperationSpec, SyncTransport

TEST_API_VERSION = "2026-10-28"


class CompletedFixture(BaseModel):
    value: str


class PendingFixture(BaseModel):
    value: str


def multi_success_operation(
    success_responses: dict[str, TypeAdapter[object] | None] | None = None,
) -> OperationSpec:
    return OperationSpec(
        operation_id="multiSuccessFixture",
        method="GET",
        path="/fixture",
        safe=True,
        idempotency_key_required=False,
        success_responses=(
            success_responses
            if success_responses is not None
            else {
                "201": TypeAdapter(CompletedFixture),
                "202": TypeAdapter(PendingFixture),
            }
        ),
    )


def test_sync_transport_selects_success_model_by_status() -> None:
    client = httpx.Client(
        base_url="https://isolated.example",
        transport=httpx.MockTransport(
            lambda _: httpx.Response(
                202,
                headers={"x-request-id": "req_pending"},
                json={"value": "pending"},
            )
        ),
    )
    transport = SyncTransport(
        base_url="https://isolated.example",
        api_version=TEST_API_VERSION,
        headers=None,
        timeout=5,
        max_attempts=1,
        client=client,
        strict_response_validation=True,
    )

    response = transport.request(multi_success_operation(), {})

    assert isinstance(response.data, PendingFixture)
    assert response.status == 202
    assert response.request_id == "req_pending"


def test_async_transport_selects_success_model_by_status() -> None:
    async def run() -> None:
        client = httpx.AsyncClient(
            base_url="https://isolated.example",
            transport=httpx.MockTransport(
                lambda _: httpx.Response(201, json={"value": "completed"})
            ),
        )
        transport = AsyncTransport(
            base_url="https://isolated.example",
            api_version=TEST_API_VERSION,
            headers=None,
            timeout=5,
            max_attempts=1,
            client=client,
            strict_response_validation=True,
        )

        response = await transport.request(multi_success_operation(), {})

        assert isinstance(response.data, CompletedFixture)
        await client.aclose()

    asyncio.run(run())


def test_async_transport_handles_bodyless_and_invalid_success_responses() -> None:
    async def run() -> None:
        responses = iter(
            [
                httpx.Response(
                    202,
                    headers={"x-request-id": "req_pending", "x-fixture": "yes"},
                    json={"value": "pending"},
                ),
                httpx.Response(204, headers={"x-request-id": "req_empty"}),
                httpx.Response(
                    203,
                    headers={"x-request-id": "req_undocumented"},
                    json={"value": "unknown"},
                ),
                httpx.Response(
                    201,
                    headers={"x-request-id": "req_invalid", "Photon-Version": "2099-01-01"},
                    content=b"not-json",
                ),
            ]
        )
        client = httpx.AsyncClient(
            base_url="https://isolated.example",
            transport=httpx.MockTransport(lambda _: next(responses)),
        )
        transport = AsyncTransport(
            base_url="https://isolated.example",
            api_version=TEST_API_VERSION,
            headers=None,
            timeout=5,
            max_attempts=1,
            client=client,
            strict_response_validation=True,
        )
        operation = multi_success_operation(
            {
                "201": TypeAdapter(CompletedFixture),
                "202": TypeAdapter(PendingFixture),
                "204": None,
            }
        )

        pending = await transport.request(operation, {})
        assert isinstance(pending.data, PendingFixture)
        assert pending.status == 202
        assert pending.headers["x-fixture"] == "yes"
        assert pending.request_id == "req_pending"

        empty = await transport.request(operation, {})
        assert empty.data is None
        assert empty.status == 204
        assert empty.request_id == "req_empty"
        assert empty.photon_version is None

        with pytest.raises(ResponseValidationError) as undocumented:
            await transport.request(operation, {})
        assert undocumented.value.status == 203
        assert undocumented.value.request_id == "req_undocumented"
        assert undocumented.value.raw_body

        with pytest.raises(ResponseValidationError) as invalid:
            await transport.request(operation, {})
        assert invalid.value.status == 201
        assert invalid.value.request_id == "req_invalid"
        assert invalid.value.raw_body == "not-json"
        assert invalid.value.photon_version == "2099-01-01"

        await client.aclose()

    asyncio.run(run())


def test_success_range_and_empty_responses_are_supported() -> None:
    statuses = iter([206, 207])
    range_client = httpx.Client(
        base_url="https://isolated.example",
        transport=httpx.MockTransport(
            lambda _: httpx.Response(next(statuses), json={"value": "fallback"})
        ),
    )
    range_transport = SyncTransport(
        base_url="https://isolated.example",
        api_version=TEST_API_VERSION,
        headers=None,
        timeout=5,
        max_attempts=1,
        client=range_client,
        strict_response_validation=True,
    )
    range_operation = multi_success_operation(
        {
            "206": TypeAdapter(CompletedFixture),
            "2XX": TypeAdapter(PendingFixture),
        }
    )
    exact_response = range_transport.request(range_operation, {})
    fallback_response = range_transport.request(range_operation, {})
    assert isinstance(exact_response.data, CompletedFixture)
    assert isinstance(fallback_response.data, PendingFixture)

    empty_client = httpx.Client(
        base_url="https://isolated.example",
        transport=httpx.MockTransport(lambda _: httpx.Response(204)),
    )
    empty_transport = SyncTransport(
        base_url="https://isolated.example",
        api_version=TEST_API_VERSION,
        headers=None,
        timeout=5,
        max_attempts=1,
        client=empty_client,
        strict_response_validation=True,
    )
    empty_response = empty_transport.request(multi_success_operation({"204": None}), {})
    assert empty_response.data is None


def test_undocumented_or_invalid_success_response_raises_validation_error() -> None:
    for status, body in [(203, {"value": "unknown"}), (202, {})]:
        client = httpx.Client(
            base_url="https://isolated.example",
            transport=httpx.MockTransport(
                lambda _, status=status, body=body: httpx.Response(status, json=body)
            ),
        )
        transport = SyncTransport(
            base_url="https://isolated.example",
            api_version=TEST_API_VERSION,
            headers=None,
            timeout=5,
            max_attempts=1,
            client=client,
            strict_response_validation=True,
        )

        with pytest.raises(ResponseValidationError) as error:
            transport.request(multi_success_operation(), {})

        assert error.value.status == status
        assert error.value.raw_body


UUID_V4_RE = re.compile(r"^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$")


@pytest.mark.parametrize("asynchronous", [False, True])
def test_idempotent_operation_auto_generates_reuses_and_preserves_idempotency_key(
    monkeypatch: pytest.MonkeyPatch,
    asynchronous: bool,
) -> None:
    async def no_async_sleep(_: float) -> None:
        return None

    monkeypatch.setattr("photon_api.transport.time.sleep", lambda _: None)
    monkeypatch.setattr("photon_api.transport.asyncio.sleep", no_async_sleep)

    seen: list[str | None] = []

    def handler(request: httpx.Request) -> httpx.Response:
        seen.append(request.headers.get("idempotency-key"))
        if len(seen) == 1:
            return httpx.Response(503, headers={"Retry-After": "0"})
        if len(seen) == 3:
            raise httpx.ConnectError("connection reset", request=request)
        if len(seen) == 5:
            return httpx.Response(429, headers={"Retry-After": "0"})
        return httpx.Response(204)

    optional_key_op = OperationSpec(
        operation_id="createOptional",
        method="POST",
        path="/v1/items",
        safe=False,
        idempotency_key_required=False,
        idempotent=True,
        success_responses={"204": None},
    )

    if asynchronous:

        async def run() -> None:
            async with httpx.AsyncClient(transport=httpx.MockTransport(handler)) as client:
                transport = AsyncTransport(
                    base_url="https://isolated.example",
                    api_version=TEST_API_VERSION,
                    headers=None,
                    timeout=5,
                    max_attempts=3,
                    client=client,
                )
                await transport.request(optional_key_op, {})
                await transport.request(optional_key_op, {"headers": {"Idempotency-Key": ""}})
                await transport.request(
                    optional_key_op, {"headers": {"Idempotency-Key": "caller-key-1"}}
                )

        asyncio.run(run())
    else:
        with httpx.Client(transport=httpx.MockTransport(handler)) as client:
            transport = SyncTransport(
                base_url="https://isolated.example",
                api_version=TEST_API_VERSION,
                headers=None,
                timeout=5,
                max_attempts=3,
                client=client,
            )
            transport.request(optional_key_op, {})
            transport.request(optional_key_op, {"headers": {"Idempotency-Key": ""}})
            transport.request(optional_key_op, {"headers": {"Idempotency-Key": "caller-key-1"}})

    assert len(seen) == 6
    assert seen[0] is not None and UUID_V4_RE.match(seen[0])
    assert seen[0] == seen[1]
    assert seen[2] is not None and UUID_V4_RE.match(seen[2])
    assert seen[2] == seen[3]
    assert seen[0] != seen[2]
    assert seen[4] == "caller-key-1" and seen[5] == "caller-key-1"

    # Dynamic header provider changing on retry keeps the first attempt's selected key,
    # and an empty call-level key overrides a non-empty injected client header.
    provider_calls = 0
    dynamic_seen: list[tuple[str | None, str | None]] = []

    def provider() -> dict[str, str]:
        nonlocal provider_calls
        provider_calls += 1
        if provider_calls == 1:
            return {"Authorization": "Bearer tok-1"}
        return {"Authorization": "Bearer tok-2", "Idempotency-Key": "late-provider-key"}

    def dynamic_handler(request: httpx.Request) -> httpx.Response:
        dynamic_seen.append(
            (request.headers.get("idempotency-key"), request.headers.get("authorization"))
        )
        if len(dynamic_seen) == 1:
            return httpx.Response(503, headers={"Retry-After": "0"})
        return httpx.Response(204)

    if asynchronous:

        async def run_dynamic() -> None:
            async with httpx.AsyncClient(
                transport=httpx.MockTransport(dynamic_handler),
                headers={"Idempotency-Key": "client-default"},
            ) as client:
                transport = AsyncTransport(
                    base_url="https://isolated.example",
                    api_version=TEST_API_VERSION,
                    headers=provider,
                    timeout=5,
                    max_attempts=3,
                    client=client,
                )
                await transport.request(
                    optional_key_op, {}, options={"headers": {"Idempotency-Key": ""}}
                )

        asyncio.run(run_dynamic())
    else:
        with httpx.Client(
            transport=httpx.MockTransport(dynamic_handler),
            headers={"Idempotency-Key": "client-default"},
        ) as client:
            transport = SyncTransport(
                base_url="https://isolated.example",
                api_version=TEST_API_VERSION,
                headers=provider,
                timeout=5,
                max_attempts=3,
                client=client,
            )
            transport.request(optional_key_op, {}, options={"headers": {"Idempotency-Key": ""}})

    assert len(dynamic_seen) == 2
    assert dynamic_seen[0][0] is not None and UUID_V4_RE.match(dynamic_seen[0][0])
    assert dynamic_seen[0][0] == dynamic_seen[1][0]
    assert [dynamic_seen[0][1], dynamic_seen[1][1]] == ["Bearer tok-1", "Bearer tok-2"]


@pytest.mark.parametrize("asynchronous", [False, True])
def test_keyless_put_and_delete_retry_while_unkeyed_post_and_patch_do_not(
    monkeypatch: pytest.MonkeyPatch,
    asynchronous: bool,
) -> None:
    async def no_async_sleep(_: float) -> None:
        return None

    monkeypatch.setattr("photon_api.transport.time.sleep", lambda _: None)
    monkeypatch.setattr("photon_api.transport.asyncio.sleep", no_async_sleep)

    for method in ("PUT", "DELETE"):
        for failure in (503, 429, "connect"):
            attempts = 0

            def handler(request: httpx.Request, failure: int | str = failure) -> httpx.Response:
                nonlocal attempts
                attempts += 1
                assert "idempotency-key" not in request.headers
                if attempts == 1:
                    if failure == "connect":
                        raise httpx.ConnectError("reset", request=request)
                    return httpx.Response(int(failure), headers={"Retry-After": "0"})
                return httpx.Response(204)

            op = OperationSpec(
                operation_id=f"{method.lower()}Resource",
                method=method,
                path="/v1/resource",
                safe=False,
                idempotency_key_required=False,
                success_responses={"204": None},
            )
            if asynchronous:

                async def run_ok(op: OperationSpec = op, h=handler) -> None:
                    async with httpx.AsyncClient(transport=httpx.MockTransport(h)) as client:
                        transport = AsyncTransport(
                            base_url="https://isolated.example",
                            api_version=TEST_API_VERSION,
                            headers=None,
                            timeout=5,
                            max_attempts=3,
                            client=client,
                        )
                        assert (await transport.request(op, {})).status == 204

                asyncio.run(run_ok())
            else:
                with httpx.Client(transport=httpx.MockTransport(handler)) as client:
                    transport = SyncTransport(
                        base_url="https://isolated.example",
                        api_version=TEST_API_VERSION,
                        headers=None,
                        timeout=5,
                        max_attempts=3,
                        client=client,
                    )
                    assert transport.request(op, {}).status == 204
            assert attempts == 2

    for method in ("POST", "PATCH"):
        attempts = 0

        def unkeyed_handler(request: httpx.Request) -> httpx.Response:
            nonlocal attempts
            attempts += 1
            assert "idempotency-key" not in request.headers
            return httpx.Response(503, headers={"Retry-After": "0"})

        op = OperationSpec(
            operation_id=f"{method.lower()}Unkeyed",
            method=method,
            path="/v1/resource",
            safe=False,
            idempotency_key_required=False,
            success_responses={"204": None},
        )
        if asynchronous:

            async def run_fail(op: OperationSpec = op) -> None:
                async with httpx.AsyncClient(
                    transport=httpx.MockTransport(unkeyed_handler)
                ) as client:
                    transport = AsyncTransport(
                        base_url="https://isolated.example",
                        api_version=TEST_API_VERSION,
                        headers=None,
                        timeout=5,
                        max_attempts=3,
                        client=client,
                    )
                    with pytest.raises(ApiError):
                        await transport.request(op, {})

            asyncio.run(run_fail())
        else:
            with httpx.Client(transport=httpx.MockTransport(unkeyed_handler)) as client:
                transport = SyncTransport(
                    base_url="https://isolated.example",
                    api_version=TEST_API_VERSION,
                    headers=None,
                    timeout=5,
                    max_attempts=3,
                    client=client,
                )
                with pytest.raises(ApiError):
                    transport.request(op, {})
        assert attempts == 1


@pytest.mark.parametrize("asynchronous", [False, True])
def test_keyed_409_in_progress_is_retried_with_the_same_key_and_errors_carry_the_key(
    monkeypatch: pytest.MonkeyPatch,
    asynchronous: bool,
) -> None:
    async def no_async_sleep(_: float) -> None:
        return None

    monkeypatch.setattr("photon_api.transport.time.sleep", lambda _: None)
    monkeypatch.setattr("photon_api.transport.asyncio.sleep", no_async_sleep)

    seen: list[str | None] = []
    replies: list[str] = []

    def handler(request: httpx.Request) -> httpx.Response:
        seen.append(request.headers.get("idempotency-key"))
        if not replies:
            return httpx.Response(204)
        code = replies.pop(0)
        if code == "network":
            raise httpx.ConnectError("connection reset", request=request)
        return httpx.Response(409, headers={"Retry-After": "0"}, json={"code": code})

    def send(operation: OperationSpec, options: dict) -> None:
        settings = {
            "base_url": "https://isolated.example",
            "api_version": TEST_API_VERSION,
            "headers": None,
            "timeout": 5,
            "max_attempts": 3,
        }
        if asynchronous:

            async def run() -> None:
                async with httpx.AsyncClient(transport=httpx.MockTransport(handler)) as client:
                    await AsyncTransport(**settings, client=client).request(operation, options)

            asyncio.run(run())
        else:
            with httpx.Client(transport=httpx.MockTransport(handler)) as client:
                SyncTransport(**settings, client=client).request(operation, options)

    post = OperationSpec(
        operation_id="createItem",
        method="POST",
        path="/v1/items",
        safe=False,
        idempotency_key_required=False,
        idempotent=True,
        success_responses={"204": None},
    )
    put = OperationSpec(
        operation_id="replaceItem",
        method="PUT",
        path="/v1/items/1",
        safe=False,
        idempotency_key_required=False,
        success_responses={"204": None},
    )
    keyed = {"headers": {"Idempotency-Key": "key-1"}}

    replies[:] = ["IDEMPOTENCY_REQUEST_IN_PROGRESS"]
    send(post, keyed)
    assert seen == ["key-1", "key-1"]

    seen.clear()
    replies[:] = ["IDEMPOTENCY_KEY_REUSED"]
    with pytest.raises(ApiError) as reused:
        send(post, keyed)
    assert seen == ["key-1"]
    assert reused.value.status == 409
    assert reused.value.idempotency_key == "key-1"

    seen.clear()
    replies[:] = ["IDEMPOTENCY_REQUEST_IN_PROGRESS"]
    with pytest.raises(ApiError) as unkeyed:
        send(put, {})
    assert seen == [None]
    assert unkeyed.value.idempotency_key is None

    seen.clear()
    replies[:] = ["network", "network", "network"]
    with pytest.raises(TransportError) as failed:
        send(post, keyed)
    assert seen == ["key-1", "key-1", "key-1"]
    assert failed.value.idempotency_key == "key-1"
    assert failed.value.photon_version is None
