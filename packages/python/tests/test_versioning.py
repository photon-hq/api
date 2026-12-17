import asyncio
import re
import subprocess
import sys
from importlib.resources import files
from types import ModuleType
from typing import Any

import httpx
import pytest

from photon_api import (
    ApiError,
    ApiVersionError,
    ApiVersionRetiredError,
    InvalidApiVersionError,
    RawResponse,
    TransportError,
)
from photon_api.transport import OperationSpec

OPERATION = OperationSpec(
    operation_id="versionFixture",
    method="GET",
    path="/fixture",
    safe=True,
    idempotency_key_required=False,
    success_responses={"204": None},
)


def test_common_imports_do_not_load_any_dated_client_or_its_dependencies() -> None:
    subprocess.run(
        [
            sys.executable,
            "-B",
            "-c",
            """
import sys
import photon_api
from photon_api import ApiError, RawResponse, RequestOptions, SDK_VERSION, verify_webhook

assert not {"Photon", "AsyncPhoton"} & vars(photon_api).keys()
assert not any(hasattr(photon_api, name) for name in ("DEFAULT_API_VERSION", "SOURCE_SHA256"))
assert not any(name.startswith("photon_api.v") for name in sys.modules)
assert not {"httpx", "pydantic"} & sys.modules.keys()
""",
        ],
        check=True,
    )


@pytest.mark.parametrize("name", ["Photon", "AsyncPhoton"])
def test_root_client_import_suggests_a_generated_entry_point(name: str) -> None:
    result = subprocess.run(
        [sys.executable, "-B", "-c", f"from photon_api import {name}"],
        capture_output=True,
        text=True,
    )
    assert result.returncode != 0
    hint = re.search(
        rf"ImportError: .*from photon_api\.(v\d{{4}}_\d{{2}}_\d{{2}}) import {name}", result.stderr
    )
    assert hint, result.stderr
    assert files("photon_api").joinpath(hint[1], "__init__.py").is_file()


@pytest.mark.parametrize("asynchronous", [False, True])
def test_clients_expose_every_generated_namespace(
    asynchronous: bool, dated_sdk: ModuleType
) -> None:
    def check(photon: Any) -> None:
        for name, raw_resource in vars(photon.raw).items():
            if name.startswith("_"):
                continue
            resource = getattr(photon, name)
            # The client's resource returns decoded results through its raw
            # counterpart, which returns whole responses (photon.raw).
            assert type(resource._raw_resource) is type(raw_resource)
            assert type(resource) is not type(raw_resource)

    if asynchronous:

        async def run() -> None:
            async with dated_sdk.AsyncPhoton() as photon:
                check(photon)

        asyncio.run(run())
    else:
        with dated_sdk.Photon() as photon:
            check(photon)


def test_namespaces_and_methods_are_snake_case(dated_sdk: ModuleType) -> None:
    names: list[str] = []

    def walk(resource: object) -> None:
        for name, value in vars(resource).items():
            if not name.startswith("_"):
                names.append(name)
                walk(value)
        names.extend(
            name
            for name, value in vars(type(resource)).items()
            if callable(value) and not name.startswith("_")
        )

    with dated_sdk.Photon() as photon:
        walk(photon.raw)
    assert names
    assert [name for name in names if not re.fullmatch(r"[a-z][a-z0-9_]*", name)] == []


def test_package_ships_py_typed_marker() -> None:
    assert files("photon_api").joinpath("py.typed").is_file()


@pytest.mark.parametrize("asynchronous", [False, True])
@pytest.mark.parametrize("overrides", ["none", "injected", "all"])
def test_dated_client_replaces_versions_after_header_merging_on_every_attempt(
    dated_sdk: ModuleType, asynchronous: bool, overrides: str
) -> None:
    pin = dated_sdk.__name__.rsplit(".v", 1)[1].replace("_", "-")
    assert pin == dated_sdk.API_VERSION
    sent: list[list[str]] = []
    injected = (
        [("Photon-Version", "injected"), ("PHOTON-VERSION", "duplicate")]
        if overrides != "none"
        else []
    )
    options = None
    payload: dict[str, Any] = {}
    headers = None
    if overrides == "all":
        headers = {"photon-version": "provider"}
        options = {"headers": {"Photon-Version": "call", "photon-version": "duplicate"}}
        payload = {"headers": {"PHOTON-Version": "declared", "x-fixture": "kept"}}

    def handler(request: httpx.Request) -> httpx.Response:
        sent.append(request.headers.get_list("Photon-Version"))
        if overrides == "all":
            assert request.headers.get("x-fixture") == "kept"
        if len(sent) == 1:
            return httpx.Response(503, headers={"Retry-After": "0"})
        return httpx.Response(204, headers={"pHoToN-vErSiOn": "2099-01-01"})

    def check(response: RawResponse[None], client: httpx.Client | httpx.AsyncClient) -> None:
        assert response.status == 204
        assert response.photon_version == "2099-01-01"
        assert client.headers.get_list("Photon-Version") == [value for _, value in injected]

    transport = httpx.MockTransport(handler)
    if asynchronous:

        async def run() -> None:
            async with (
                httpx.AsyncClient(transport=transport, headers=injected) as client,
                dated_sdk.AsyncPhoton(client=client, headers=headers) as photon,
            ):
                check(await photon._transport.request(OPERATION, payload, options), client)

        asyncio.run(run())
    else:
        with (
            httpx.Client(transport=transport, headers=injected) as client,
            dated_sdk.Photon(client=client, headers=headers) as photon,
        ):
            check(photon._transport.request(OPERATION, payload, options), client)
    assert sent == [[pin], [pin]]


@pytest.mark.parametrize("asynchronous", [False, True])
@pytest.mark.parametrize(
    ("echoes", "expected"),
    [
        ([], None),
        (["2099-01-01"], "2099-01-01"),
        (["2099-01-01", "2099-02-01"], "2099-02-01"),
        (["2099-01-01", None], None),
    ],
)
def test_transport_error_reports_the_latest_response_echo(
    dated_sdk: ModuleType,
    asynchronous: bool,
    echoes: list[str | None],
    expected: str | None,
) -> None:
    attempts = 0

    def handler(request: httpx.Request) -> httpx.Response:
        nonlocal attempts
        attempts += 1
        if attempts > len(echoes):
            raise httpx.ConnectError("connection reset", request=request)
        headers = {"Retry-After": "0"}
        if (echo := echoes[attempts - 1]) is not None:
            headers["pHoToN-vErSiOn"] = echo
        return httpx.Response(503, headers=headers)

    transport = httpx.MockTransport(handler)
    with pytest.raises(TransportError) as failure:
        if asynchronous:

            async def run() -> None:
                async with (
                    httpx.AsyncClient(transport=transport) as client,
                    dated_sdk.AsyncPhoton(client=client, max_attempts=len(echoes) + 1) as photon,
                ):
                    await photon._transport.request(OPERATION, {})

            asyncio.run(run())
        else:
            with (
                httpx.Client(transport=transport) as client,
                dated_sdk.Photon(client=client, max_attempts=len(echoes) + 1) as photon,
            ):
                photon._transport.request(OPERATION, {})
    assert attempts == len(echoes) + 1
    assert isinstance(failure.value.__cause__, httpx.ConnectError)
    assert failure.value.photon_version == expected


@pytest.mark.parametrize("supported", [None, ["2027-01-15", "2027-06-01"]])
@pytest.mark.parametrize(
    ("status", "code", "error_type", "echo"),
    [
        (400, "INVALID_API_VERSION", InvalidApiVersionError, None),
        (410, "RETIRED_API_VERSION", ApiVersionRetiredError, None),
        (403, "FORBIDDEN", ApiError, "2099-01-01"),
    ],
)
def test_version_problems_use_common_errors_and_only_expose_the_response_version(
    dated_sdk: ModuleType,
    status: int,
    code: str,
    error_type: type[ApiError | ApiVersionError],
    echo: str | None,
    supported: list[str] | None,
) -> None:
    headers = {"Content-Type": "application/problem+json"}
    if echo is not None:
        headers["Photon-Version"] = echo
    problem: dict[str, Any] = {
        "type": "https://isolated.example/problem",
        "title": "Fixture problem",
        "status": status,
        "code": code,
    }
    if supported is not None:
        problem["detail"] = "The version must match a catalog entry exactly."
        problem["supportedVersions"] = supported
    transport = httpx.MockTransport(lambda _: httpx.Response(status, headers=headers, json=problem))
    with (
        httpx.Client(transport=transport) as client,
        dated_sdk.Photon(client=client) as photon,
        pytest.raises((ApiError, ApiVersionError)) as failure,
    ):
        photon._transport.request(OPERATION, {})
    assert type(failure.value) is error_type
    error = failure.value
    if isinstance(error, ApiVersionError):
        reason = "not supported" if status == 400 else "retired"
        dates = " Supported: 2027-01-15, 2027-06-01." if supported else ""
        assert str(error) == (
            f"Photon rejected API version {dated_sdk.API_VERSION} ({reason}).{dates}"
            " Import the client from a supported dated entry point."
        )
        assert error.requested == dated_sdk.API_VERSION
        assert error.supported_versions == tuple(supported or ())
        assert error.origin.kind == "http"
        http_error = error.origin.error
        assert error.__cause__ is http_error
        assert error.operation_id == http_error.operation_id
    else:
        http_error = error
    assert http_error.status == status
    assert str(http_error) == problem.get("detail", f"Photon API returned HTTP {status}")
    assert http_error.body == problem
    assert http_error.headers["content-type"] == "application/problem+json"
    assert http_error.photon_version == error.photon_version == echo
