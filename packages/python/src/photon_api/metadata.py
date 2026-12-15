from __future__ import annotations

from collections.abc import Mapping
from dataclasses import dataclass
from importlib.metadata import PackageNotFoundError, version
from typing import Final, Generic, TypedDict, TypeVar

try:
    _sdk_version = version("photonhq-api")
except PackageNotFoundError:
    _sdk_version = None
SDK_VERSION: Final[str | None] = _sdk_version

T = TypeVar("T")


class RequestOptions(TypedDict, total=False):
    """Options for one call, passed to a method as `options=`.

    `headers` replace the client's value for that call, case-insensitively;
    a header parameter set on the operation's input takes precedence.
    `Photon-Version` is fixed by the dated client.
    """

    headers: Mapping[str, str]


@dataclass(frozen=True, slots=True)
class RawResponse(Generic[T]):
    data: T
    status: int
    headers: dict[str, str]
    request_id: str | None
    photon_version: str | None = None
