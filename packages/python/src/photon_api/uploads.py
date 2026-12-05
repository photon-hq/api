"""Files the client uploads as a multipart/related body (RFC 2387)."""

from __future__ import annotations

import hashlib
import json
from collections.abc import Mapping
from typing import Any

from pydantic import BaseModel, ConfigDict


class UploadFile(BaseModel):
    """A file to upload: its bytes, its media type and an optional name.

    The client sends it as the two parts of a ``multipart/related`` body: JSON
    with the file's ``contentType``, ``filename`` and ``sizeBytes``, plus the
    input's ``metadata`` when it has a key, then the bytes. It sets the
    request's Content-Type and Content-Length itself.
    """

    model_config = ConfigDict(extra="forbid", frozen=True)

    data: bytes
    content_type: str
    filename: str | None = None


def multipart_related(
    file: UploadFile, metadata: Mapping[str, Any] | None = None
) -> tuple[bytes, str]:
    """Return the request body for ``file`` and its Content-Type.

    ``metadata`` goes in the JSON part when it has a key. The boundary is
    derived from the file's bytes, and from the JSON part too when it carries
    metadata, so a retry with the same Idempotency-Key and metadata sends the
    same request.
    """
    if not file.content_type.strip():
        raise ValueError(
            "An UploadFile's content_type must be the file's media type, such as image/png"
        )
    if "\r" in file.content_type or "\n" in file.content_type:
        raise ValueError("An UploadFile's content_type must not contain CR or LF")
    description: dict[str, Any] = {"contentType": file.content_type}
    if file.filename:
        description["filename"] = file.filename
    if metadata:
        description["metadata"] = dict(metadata)
    description["sizeBytes"] = len(file.data)
    part = json.dumps(description, ensure_ascii=False, separators=(",", ":"))
    digest = hashlib.sha256()
    if metadata:
        digest.update(part.encode())
    digest.update(file.data)
    boundary = "photon-" + digest.hexdigest()[:32]
    head = (
        f"--{boundary}\r\nContent-Type: application/json\r\n\r\n"
        f"{part}\r\n"
        f"--{boundary}\r\nContent-Type: {file.content_type}\r\n\r\n"
    )
    body = head.encode() + file.data + f"\r\n--{boundary}--\r\n".encode()
    return body, f"multipart/related; boundary={boundary}"
