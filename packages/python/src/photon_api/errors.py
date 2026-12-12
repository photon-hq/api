from __future__ import annotations

from abc import ABC, abstractmethod
from dataclasses import dataclass, field
from typing import Any, Literal


@dataclass(frozen=True, kw_only=True)
class _ErrorMetadata:
    operation_id: str | None
    request_id: str | None
    idempotency_key: str | None
    photon_version: str | None


class PhotonError(Exception):
    def __init__(
        self,
        message: str,
        *,
        operation_id: str | None = None,
        request_id: str | None = None,
        idempotency_key: str | None = None,
        photon_version: str | None = None,
    ) -> None:
        super().__init__(message)
        self._metadata_value = _ErrorMetadata(
            operation_id=operation_id,
            request_id=request_id,
            idempotency_key=idempotency_key,
            photon_version=photon_version,
        )

    @property
    def _metadata(self) -> _ErrorMetadata:
        return self._metadata_value

    @property
    def operation_id(self) -> str | None:
        return self._metadata.operation_id

    @property
    def request_id(self) -> str | None:
        return self._metadata.request_id

    @property
    def idempotency_key(self) -> str | None:
        return self._metadata.idempotency_key

    @property
    def photon_version(self) -> str | None:
        return self._metadata.photon_version


class ResponseValidationError(PhotonError):
    def __init__(
        self,
        message: str,
        *,
        status: int,
        raw_body: str,
        operation_id: str,
        request_id: str | None,
        idempotency_key: str | None = None,
        photon_version: str | None = None,
    ) -> None:
        super().__init__(
            message,
            operation_id=operation_id,
            request_id=request_id,
            idempotency_key=idempotency_key,
            photon_version=photon_version,
        )
        self.status = status
        self.raw_body = raw_body


class TransportError(PhotonError):
    pass


class ApiError(PhotonError):
    def __init__(
        self,
        message: str,
        *,
        status: int,
        headers: dict[str, str],
        body: Any,
        raw_body: str,
        operation_id: str,
        request_id: str | None,
        idempotency_key: str | None = None,
        photon_version: str | None = None,
    ) -> None:
        super().__init__(
            message,
            operation_id=operation_id,
            idempotency_key=idempotency_key,
            request_id=request_id,
            photon_version=photon_version,
        )
        self.status = status
        self.headers = headers
        self.body = body
        self.raw_body = raw_body


@dataclass(frozen=True, kw_only=True)
class HttpApiVersionErrorOrigin:
    error: ApiError
    kind: Literal["http"] = field(init=False, default="http")


@dataclass(frozen=True, kw_only=True)
class WebSocketApiVersionErrorOrigin:
    kind: Literal["websocket"] = field(init=False, default="websocket")


ApiVersionErrorOrigin = HttpApiVersionErrorOrigin | WebSocketApiVersionErrorOrigin


class ApiVersionError(PhotonError, ABC):
    def __init__(
        self,
        message: str,
        *,
        requested: str,
        supported_versions: tuple[str, ...],
        origin: ApiVersionErrorOrigin,
    ) -> None:
        super().__init__(message)
        self.requested = requested
        self.supported_versions = supported_versions
        self.origin = origin

    @property
    def _metadata(self) -> _ErrorMetadata:
        return self.origin.error._metadata if self.origin.kind == "http" else super()._metadata

    @property
    @abstractmethod
    def code(self) -> Literal["INVALID_API_VERSION", "RETIRED_API_VERSION"]: ...


class InvalidApiVersionError(ApiVersionError):
    """The service did not recognize the requested API version."""

    @property
    def code(self) -> Literal["INVALID_API_VERSION"]:
        return "INVALID_API_VERSION"


class ApiVersionRetiredError(ApiVersionError):
    """The service no longer supports the requested API version."""

    @property
    def code(self) -> Literal["RETIRED_API_VERSION"]:
        return "RETIRED_API_VERSION"
