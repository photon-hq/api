"""The User-Agent header, tested on hand-written operations so no generated name is involved."""

from __future__ import annotations

import asyncio
import importlib.metadata
import platform
import subprocess
import sys
import tomllib
from pathlib import Path
from types import ModuleType

import httpx
import pytest

from photon_api import SDK_VERSION
from photon_api.transport import OperationSpec, user_agent_header

PLATFORM = f"({sys.platform}; {platform.machine().lower()}) python/{platform.python_version()}"
OPERATION = OperationSpec(
    operation_id="userAgentFixture",
    method="GET",
    path="/fixture",
    safe=True,
    idempotency_key_required=False,
    success_responses={"204": None},
)


def sdk_token() -> str:
    return f"photon-api-python/{importlib.metadata.version('photonhq-api')}"


def sent_user_agents(
    dated_sdk: ModuleType,
    asynchronous: bool,
    payload: dict[str, object] | None = None,
    client_headers: dict[str, str] | None = None,
    **options: object,
) -> str:
    sent: list[str] = []

    def respond(request: httpx.Request) -> httpx.Response:
        sent.append(request.headers["user-agent"])
        return httpx.Response(204)

    if asynchronous:

        async def run() -> None:
            client = httpx.AsyncClient(
                transport=httpx.MockTransport(respond), headers=client_headers
            )
            async with dated_sdk.AsyncPhoton(
                base_url="https://isolated.example", client=client, **options
            ) as photon:
                await photon._transport.request(OPERATION, payload or {})
            await client.aclose()

        asyncio.run(run())
    else:
        client = httpx.Client(transport=httpx.MockTransport(respond), headers=client_headers)
        with dated_sdk.Photon(
            base_url="https://isolated.example", client=client, **options
        ) as photon:
            photon._transport.request(OPERATION, payload or {})
        client.close()
    [user_agent] = sent
    return user_agent


def test_the_version_is_the_installed_distribution_version() -> None:
    pyproject = tomllib.loads((Path(__file__).parents[1] / "pyproject.toml").read_text())
    assert (
        SDK_VERSION == importlib.metadata.version("photonhq-api") == pyproject["project"]["version"]
    )
    assert user_agent_header().startswith(f"photon-api-python/{pyproject['project']['version']} (")


def test_the_default_names_the_sdk_platform_and_python() -> None:
    assert user_agent_header() == f"{sdk_token()} {PLATFORM}"


def test_an_uninstalled_source_tree_sends_no_version() -> None:
    result = subprocess.check_output(
        [
            sys.executable,
            "-B",
            "-c",
            """
from unittest.mock import patch
from importlib.metadata import PackageNotFoundError

with patch("importlib.metadata.version", side_effect=PackageNotFoundError("photonhq-api")):
    from photon_api import SDK_VERSION
    from photon_api.transport import user_agent_header

assert SDK_VERSION is None
print(user_agent_header())
""",
        ],
        text=True,
    )
    assert result.strip() == f"photon-api-python {PLATFORM}"


def test_the_callers_product_tokens_go_in_front_and_a_blank_value_adds_nothing() -> None:
    assert user_agent_header("myapp/1.2.3") == f"myapp/1.2.3 {sdk_token()} {PLATFORM}"
    assert user_agent_header(" myapp/1.2.3 ") == f"myapp/1.2.3 {sdk_token()} {PLATFORM}"
    assert user_agent_header("") == user_agent_header("   ") == user_agent_header()


@pytest.mark.parametrize("asynchronous", [False, True])
def test_every_request_carries_the_user_agent(asynchronous: bool, dated_sdk: ModuleType) -> None:
    assert sent_user_agents(dated_sdk, asynchronous) == f"{sdk_token()} {PLATFORM}"
    assert sent_user_agents(dated_sdk, asynchronous, user_agent="myapp/1.2.3") == (
        f"myapp/1.2.3 {sdk_token()} {PLATFORM}"
    )


@pytest.mark.parametrize("asynchronous", [False, True])
def test_a_user_agent_the_caller_sets_replaces_the_whole_value(
    asynchronous: bool, dated_sdk: ModuleType
) -> None:
    explicit = {"User-Agent": "custom/9.9"}
    for options in [{"headers": explicit}, {"headers": lambda: {"user-agent": "custom/9.9"}}]:
        assert sent_user_agents(dated_sdk, asynchronous, user_agent="myapp/1.2.3", **options) == (
            "custom/9.9"
        )
    assert (
        sent_user_agents(dated_sdk, asynchronous, {"headers": explicit}, user_agent="myapp/1.2.3")
        == "custom/9.9"
    )


@pytest.mark.parametrize("asynchronous", [False, True])
def test_a_user_agent_on_an_injected_client_replaces_the_whole_value(
    asynchronous: bool, dated_sdk: ModuleType
) -> None:
    sent = sent_user_agents(
        dated_sdk,
        asynchronous,
        client_headers={"User-Agent": "custom/9.9"},
        user_agent="myapp/1.2.3",
    )
    assert sent == "custom/9.9"


@pytest.mark.parametrize("asynchronous", [False, True])
def test_an_injected_clients_user_agent_is_sent_as_its_bytes(
    asynchronous: bool, dated_sdk: ModuleType
) -> None:
    own = b"myapp/1.0 (caf\xe9)"
    sent: list[list[bytes]] = []

    def respond(request: httpx.Request) -> httpx.Response:
        sent.append([value for key, value in request.headers.raw if key.lower() == b"user-agent"])
        return httpx.Response(204)

    transport = httpx.MockTransport(respond)
    if asynchronous:

        async def run() -> None:
            async with (
                httpx.AsyncClient(transport=transport, headers={b"User-Agent": own}) as client,
                dated_sdk.AsyncPhoton(base_url="https://isolated.example", client=client) as photon,
            ):
                await photon._transport.request(OPERATION, {})

        asyncio.run(run())
    else:
        with (
            httpx.Client(transport=transport, headers={b"User-Agent": own}) as client,
            dated_sdk.Photon(base_url="https://isolated.example", client=client) as photon,
        ):
            photon._transport.request(OPERATION, {})
    assert sent == [[own]]
