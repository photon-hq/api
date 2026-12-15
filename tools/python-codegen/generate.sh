#!/usr/bin/env bash
set -euo pipefail

exec "${PYTHON_BIN:-python3}" tools/python-codegen/generate.py
