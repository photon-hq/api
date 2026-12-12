import re
from importlib import import_module
from pkgutil import iter_modules
from types import ModuleType

import pytest

import photon_api

_dates = [
    name
    for _, name, _ in iter_modules(photon_api.__path__)
    if re.fullmatch(r"v\d{4}_\d{2}_\d{2}", name)
]
assert _dates, "Expected a generated dated Photon SDK"


@pytest.fixture(params=_dates)
def dated_sdk(request: pytest.FixtureRequest) -> ModuleType:
    return import_module(f"photon_api.{request.param}")
