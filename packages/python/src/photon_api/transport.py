from __future__ import annotations

import asyncio
import email.utils
import inspect
import json
import math
import platform
import random
import sys
import time
import uuid
from collections.abc import Awaitable, Callable, Mapping
from dataclasses import dataclass
from datetime import UTC, datetime
from typing import Any, cast
from urllib.parse import quote

import httpx
from pydantic import TypeAdapter, ValidationError

from ._model_base import loosen
from .errors import (
    ApiError,
    ApiVersionRetiredError,
    HttpApiVersionErrorOrigin,
    InvalidApiVersionError,
    ResponseValidationError,
    TransportError,
)
from .metadata import SDK_VERSION, RawResponse, RequestOptions
from .uploads import UploadFile, multipart_related

HeaderMap = Mapping[str, str]
SyncHeaderProvider = HeaderMap | Callable[[], HeaderMap]
AsyncHeaderProvider = HeaderMap | Callable[[], HeaderMap | Awaitable[HeaderMap]]


RETRYABLE_STATUSES = frozenset({408, 429, 502, 503, 504})
IDEMPOTENT_METHODS = frozenset({"GET", "HEAD", "OPTIONS", "TRACE", "PUT", "DELETE"})
DEFAULT_MAX_RETRY_AFTER = 60.0
_VERSION_HEADER = "Photon-Version"


def user_agent_header(product: str | None = None) -> str:
    """The User-Agent the client sends, in RFC 9110 product syntax: the caller's
    product tokens first, then ``photon-api-python/<version> (<platform>;
    <machine>) python/<version>``. The version is the installed distribution's;
    from an uninstalled source tree the SDK token has no version."""
    sdk = f"photon-api-python/{SDK_VERSION}" if SDK_VERSION is not None else "photon-api-python"
    sdk += f" ({sys.platform}; {platform.machine().lower()}) python/{platform.python_version()}"
    caller = (product or "").strip()
    return f"{caller} {sdk}" if caller else sdk


def _default_user_agent(client: httpx.Client | httpx.AsyncClient, sdk: str) -> str | None:
    """The User-Agent to add to a request whose headers set none: the SDK's, or
    none when an injected HTTPX client carries its own, which HTTPX then sends
    as its bytes. HTTPX's own default doesn't count as the client's."""
    own = [value for key, value in client.headers.raw if key.lower() == b"user-agent"]
    if own and own != [f"python-httpx/{httpx.__version__}".encode()]:
        return None
    return sdk


@dataclass(frozen=True, slots=True)
class OperationSpec:
    operation_id: str
    method: str
    path: str
    safe: bool
    idempotency_key_required: bool
    success_responses: Mapping[str, TypeAdapter[Any] | type[bytes] | None]
    request_media_type: str | None = None
    raw_request: bool = False
    file_upload: bool = False
    accept_media_types: tuple[str, ...] = ()
    idempotent: bool = False


def _render_path(template: str, values: Mapping[str, Any]) -> str:
    result = template
    for name, value in values.items():
        result = result.replace(f"{{{name}}}", quote(str(value), safe=""))
    if "{" in result or "}" in result:
        raise ValueError(f"Missing path parameter for {template}")
    return result


def _retry_after(response: httpx.Response | None) -> float | None:
    """Return the server-requested delay in seconds, or None when absent or malformed."""
    if response is None:
        return None
    retry_after = response.headers.get("retry-after")
    if not retry_after:
        return None
    try:
        seconds = float(retry_after)
    except ValueError:
        try:
            parsed = email.utils.parsedate_to_datetime(retry_after)
        except (TypeError, ValueError):
            return None
        if parsed.tzinfo is None:
            parsed = parsed.replace(tzinfo=UTC)
        return max(0.0, (parsed - datetime.now(UTC)).total_seconds())
    if not math.isfinite(seconds) or seconds < 0:
        return None
    return seconds


def _retry_delay(
    response: httpx.Response | None,
    attempt: int,
    max_retry_after: float = DEFAULT_MAX_RETRY_AFTER,
) -> float | None:
    """Delay before the next attempt, or None when Retry-After exceeds the cap.

    A server-requested delay longer than ``max_retry_after`` is never shortened;
    the caller stops retrying and surfaces that response instead.
    """
    retry_after = _retry_after(response)
    if retry_after is not None:
        return retry_after if retry_after <= max_retry_after else None
    ceiling = min(2.0, 0.25 * (2 ** (attempt - 1)))
    return random.uniform(0.0, ceiling)


def _retryable(
    operation: OperationSpec,
    headers: Mapping[str, str],
    client_headers: httpx.Headers | None = None,
) -> bool:
    return (
        operation.safe
        or operation.method.upper() in IDEMPOTENT_METHODS
        or _effective_idempotency_key(headers, client_headers) is not None
    )


def _retryable_response(
    response: httpx.Response,
    *,
    idempotency_key: str | None,
) -> bool:
    if response.status_code in RETRYABLE_STATUSES:
        return True
    if response.status_code == 409 and idempotency_key is not None:
        try:
            body = response.json()
        except ValueError:
            return False
        return isinstance(body, dict) and body.get("code") == "IDEMPOTENCY_REQUEST_IN_PROGRESS"
    return False


def _response_data(
    response: httpx.Response,
    operation: OperationSpec,
    strict_response_validation: bool,
    *,
    requested_version: str,
    idempotency_key: str | None = None,
) -> Any:
    request_id = response.headers.get("x-request-id")
    photon_version = response.headers.get(_VERSION_HEADER)
    status_key = str(response.status_code)
    # A documented status that is not 2XX but not an error either (304 Not
    # Modified, answering a conditional request) is decoded like a success.
    if not response.is_success and status_key not in operation.success_responses:
        raw_body = response.text
        try:
            body = response.json() if raw_body else None
        except ValueError:
            body = None
        detail = body.get("detail") if isinstance(body, dict) else None
        code = body.get("code") if isinstance(body, dict) else None
        message = (
            detail
            if isinstance(detail, str)
            else f"Photon API returned HTTP {response.status_code}"
        )
        http_error = ApiError(
            message,
            status=response.status_code,
            headers=dict(response.headers),
            body=body,
            raw_body=raw_body,
            operation_id=operation.operation_id,
            request_id=request_id,
            idempotency_key=idempotency_key,
            photon_version=photon_version,
        )
        if code in ("INVALID_API_VERSION", "RETIRED_API_VERSION"):
            versions = body.get("supportedVersions")
            supported_versions = (
                tuple(v for v in versions if isinstance(v, str))
                if isinstance(versions, list)
                else ()
            )
            if code == "INVALID_API_VERSION":
                version_error, reason = InvalidApiVersionError, "not supported"
            else:
                version_error, reason = ApiVersionRetiredError, "retired"
            requested = f" {requested_version}" if requested_version else ""
            message = f"Photon rejected API version{requested} ({reason})."
            if supported := ", ".join(supported_versions):
                message += f" Supported: {supported}."
            raise version_error(
                f"{message} Import the client from a supported dated entry point.",
                origin=HttpApiVersionErrorOrigin(error=http_error),
                requested=requested_version,
                supported_versions=supported_versions,
            ) from http_error
        raise http_error

    if status_key in operation.success_responses:
        output_adapter = operation.success_responses[status_key]
    elif "2XX" in operation.success_responses:
        output_adapter = operation.success_responses["2XX"]
    else:
        raise ResponseValidationError(
            f"Undocumented successful status {response.status_code} for {operation.operation_id}",
            status=response.status_code,
            raw_body=response.text,
            operation_id=operation.operation_id,
            request_id=request_id,
            idempotency_key=idempotency_key,
            photon_version=photon_version,
        )

    if isinstance(output_adapter, type):
        return response.content

    if output_adapter is None:
        if response.content:
            raise ResponseValidationError(
                f"Expected an empty response for {operation.operation_id}",
                status=response.status_code,
                raw_body=response.text,
                operation_id=operation.operation_id,
                request_id=request_id,
                idempotency_key=idempotency_key,
                photon_version=photon_version,
            )
        return None
    try:
        return output_adapter.validate_json(response.content)
    except ValidationError as error:
        failure = error
    if not strict_response_validation:
        try:
            body = json.loads(response.content)
        except ValueError:
            pass
        else:
            # TypeAdapter keeps the type it adapts as `_type` in every Pydantic
            # release the package supports.
            return loosen(output_adapter._type, body)
    raise ResponseValidationError(
        f"Invalid response for {operation.operation_id}",
        status=response.status_code,
        raw_body=response.text,
        operation_id=operation.operation_id,
        request_id=request_id,
        idempotency_key=idempotency_key,
        photon_version=photon_version,
    ) from failure


def _raw_body(operation: OperationSpec) -> bool:
    return operation.raw_request or operation.file_upload


def _request_parts(
    operation: OperationSpec,
    payload: Mapping[str, Any],
    configured_headers: HeaderMap,
    options: RequestOptions | None,
    user_agent: str | None,
) -> tuple[str, dict[str, Any], Any, dict[str, str]]:
    path = _render_path(operation.path, payload.get("path") or {})
    query = dict(payload.get("query") or {})
    body = payload.get("body")
    headers = httpx.Headers({str(key): str(value) for key, value in configured_headers.items()})
    call_headers = (options or {}).get("headers") or {}
    headers.update({str(key): str(value) for key, value in call_headers.items()})
    declared_headers = payload.get("headers") or {}
    headers.update(
        {
            str(key): str(value)
            for key, value in declared_headers.items()
            if not (str(key).lower() == "idempotency-key" and value == "")
        }
    )
    if user_agent is not None:
        headers.setdefault("User-Agent", user_agent)
    if operation.request_media_type:
        headers["Content-Type"] = operation.request_media_type
    if operation.file_upload:
        body, headers["Content-Type"] = multipart_related(
            cast(UploadFile, body), payload.get("metadata")
        )
    if operation.accept_media_types:
        headers["Accept"] = ", ".join(operation.accept_media_types)
    return path, query, body, dict(headers)


def _effective_idempotency_key(
    headers: Mapping[str, str],
    client_headers: httpx.Headers | None = None,
) -> str | None:
    for name, value in headers.items():
        if name.lower() == "idempotency-key":
            return value or None
    if client_headers is not None:
        return client_headers.get("idempotency-key") or None
    return None


def _apply_idempotency_key(
    operation: OperationSpec,
    headers: dict[str, str],
    client_headers: httpx.Headers,
    selected_key: str | None,
    attempt: int,
) -> str | None:
    if attempt == 1:
        existing = _effective_idempotency_key(headers, client_headers)
        if existing is not None:
            return existing
        if not (operation.idempotent or operation.idempotency_key_required):
            return None
        selected_key = str(uuid.uuid4())
    if selected_key is not None:
        for existing_name in [name for name in headers if name.lower() == "idempotency-key"]:
            del headers[existing_name]
        headers["Idempotency-Key"] = selected_key
    return selected_key


@dataclass(slots=True)
class _CallState:
    operation: OperationSpec
    payload: Mapping[str, Any]
    options: RequestOptions | None
    base_url: str
    api_version: str
    user_agent: str
    timeout: float
    max_attempts: int
    max_retry_after: float
    strict_response_validation: bool
    attempts: int = 1
    attempt: int = 0
    idempotency_key: str | None = None
    sent_idempotency_key: str | None = None
    last_photon_version: str | None = None
    last_error: Exception | None = None

    def next_request(
        self, configured: HeaderMap, client: httpx.Client | httpx.AsyncClient
    ) -> httpx.Request:
        self.attempt += 1
        path, query, body, headers = _request_parts(
            self.operation,
            self.payload,
            configured,
            self.options,
            _default_user_agent(client, self.user_agent),
        )
        self.idempotency_key = _apply_idempotency_key(
            self.operation, headers, client.headers, self.idempotency_key, self.attempt
        )
        if self.attempt == 1 and _retryable(self.operation, headers, client.headers):
            # Decided once configured headers are merged, so a client-wide
            # Idempotency-Key enables retries too.
            self.attempts = self.max_attempts
        request = client.build_request(
            self.operation.method,
            f"{self.base_url}{path}",
            params=query,
            **({"content": body} if _raw_body(self.operation) else {"json": body}),
            headers=headers,
            timeout=self.timeout,
        )
        request.headers[_VERSION_HEADER] = self.api_version
        self.sent_idempotency_key = request.headers.get("idempotency-key") or None
        self.idempotency_key = self.idempotency_key or self.sent_idempotency_key
        return request

    def retry_delay(self, response: httpx.Response) -> float | None:
        self.last_photon_version = response.headers.get(_VERSION_HEADER)
        self.sent_idempotency_key = response.request.headers.get("idempotency-key") or None
        if self.sent_idempotency_key is not None:
            self.idempotency_key = self.idempotency_key or self.sent_idempotency_key
            self.attempts = self.max_attempts
        if self.attempt >= self.attempts:
            return None
        retry_after = _retry_after(response)
        if retry_after is not None and retry_after > self.max_retry_after:
            return None
        if not _retryable_response(response, idempotency_key=self.sent_idempotency_key):
            return None
        return _retry_delay(response, self.attempt, self.max_retry_after)

    def finish_response(self, response: httpx.Response) -> RawResponse[Any]:
        data = _response_data(
            response,
            self.operation,
            self.strict_response_validation,
            requested_version=self.api_version,
            idempotency_key=self.sent_idempotency_key,
        )
        return RawResponse(
            data=data,
            status=response.status_code,
            headers=dict(response.headers),
            request_id=response.headers.get("x-request-id"),
            photon_version=self.last_photon_version,
        )

    def error_delay(self, error: httpx.HTTPError) -> float | None:
        self.last_error = error
        try:
            hook_key = error.request.headers.get("idempotency-key") or None
        except RuntimeError:
            hook_key = None
        if hook_key is not None:
            self.sent_idempotency_key = hook_key
            self.idempotency_key = self.idempotency_key or hook_key
            self.attempts = self.max_attempts
        if self.attempt >= self.attempts:
            return None
        return _retry_delay(None, self.attempt) or 0.0

    def transport_error(self) -> TransportError:
        return TransportError(
            "Photon request failed",
            operation_id=self.operation.operation_id,
            idempotency_key=self.sent_idempotency_key,
            photon_version=self.last_photon_version,
        )


class SyncTransport:
    def __init__(
        self,
        *,
        base_url: str,
        api_version: str,
        headers: SyncHeaderProvider | None,
        timeout: float,
        max_attempts: int,
        client: httpx.Client | None = None,
        max_retry_after: float = DEFAULT_MAX_RETRY_AFTER,
        user_agent: str | None = None,
        strict_response_validation: bool = False,
    ) -> None:
        self._base_url = base_url.rstrip("/")
        self._api_version = api_version
        self._headers = headers
        self._user_agent = user_agent_header(user_agent)
        self._timeout = timeout
        self._max_attempts = max(1, min(3, max_attempts))
        self._max_retry_after = max_retry_after
        self._strict_response_validation = strict_response_validation
        self._owns_client = client is None
        self._client = client or httpx.Client(timeout=timeout)

    def close(self) -> None:
        if self._owns_client:
            self._client.close()

    def request(
        self,
        operation: OperationSpec,
        payload: Mapping[str, Any],
        options: RequestOptions | None = None,
    ) -> RawResponse[Any]:
        call = _CallState(
            operation,
            payload,
            options,
            self._base_url,
            self._api_version,
            self._user_agent,
            self._timeout,
            self._max_attempts,
            self._max_retry_after,
            self._strict_response_validation,
        )
        while call.attempt < call.attempts:
            configured = self._headers() if callable(self._headers) else self._headers or {}
            if inspect.isawaitable(configured):
                raise TypeError("Photon sync header providers cannot be async")
            try:
                response = self._client.send(call.next_request(configured, self._client))
                delay = call.retry_delay(response)
                if delay is not None:
                    time.sleep(delay)
                    continue
                return call.finish_response(response)
            except httpx.HTTPError as error:
                delay = call.error_delay(error)
                if delay is None:
                    break
                time.sleep(delay)
        raise call.transport_error() from call.last_error


class AsyncTransport:
    def __init__(
        self,
        *,
        base_url: str,
        api_version: str,
        headers: AsyncHeaderProvider | None,
        timeout: float,
        max_attempts: int,
        client: httpx.AsyncClient | None = None,
        max_retry_after: float = DEFAULT_MAX_RETRY_AFTER,
        user_agent: str | None = None,
        strict_response_validation: bool = False,
    ) -> None:
        self._base_url = base_url.rstrip("/")
        self._api_version = api_version
        self._headers = headers
        self._user_agent = user_agent_header(user_agent)
        self._timeout = timeout
        self._max_attempts = max(1, min(3, max_attempts))
        self._max_retry_after = max_retry_after
        self._strict_response_validation = strict_response_validation
        self._owns_client = client is None
        self._client = client or httpx.AsyncClient(timeout=timeout)

    async def close(self) -> None:
        if self._owns_client:
            await self._client.aclose()

    async def _configured_headers(self) -> Mapping[str, str]:
        configured = self._headers() if callable(self._headers) else self._headers or {}
        return await configured if inspect.isawaitable(configured) else configured

    async def event_target(self) -> tuple[str, dict[str, str]]:
        headers = self._client.headers.copy()
        user_agent = _default_user_agent(self._client, self._user_agent)
        if user_agent is not None:
            headers["User-Agent"] = user_agent
        headers.update(await self._configured_headers())
        for name in tuple(headers):
            if name in (
                "host",
                "connection",
                "upgrade",
                "content-length",
                "transfer-encoding",
            ) or name.startswith("sec-websocket-"):
                del headers[name]
        return self._base_url, dict(headers)

    async def request(
        self,
        operation: OperationSpec,
        payload: Mapping[str, Any],
        options: RequestOptions | None = None,
    ) -> RawResponse[Any]:
        call = _CallState(
            operation,
            payload,
            options,
            self._base_url,
            self._api_version,
            self._user_agent,
            self._timeout,
            self._max_attempts,
            self._max_retry_after,
            self._strict_response_validation,
        )
        while call.attempt < call.attempts:
            configured = await self._configured_headers()
            try:
                response = await self._client.send(call.next_request(configured, self._client))
                delay = call.retry_delay(response)
                if delay is not None:
                    await asyncio.sleep(delay)
                    continue
                return call.finish_response(response)
            except httpx.HTTPError as error:
                delay = call.error_delay(error)
                if delay is None:
                    break
                await asyncio.sleep(delay)
        raise call.transport_error() from call.last_error
