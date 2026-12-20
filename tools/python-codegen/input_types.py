"""Derive dictionary inputs from the generated fields and the schema's additionalProperties.

A RootModel alias is inlined, unless it refers to itself: then it becomes a named
alias (PEP 613), written as a string, so every annotation that names it is quoted too.
"""

import ast
from collections.abc import Iterator


def _fields(model: ast.ClassDef) -> Iterator[ast.AnnAssign]:
    for statement in model.body:
        if isinstance(statement, ast.AnnAssign):
            yield statement


def _key(field: ast.AnnAssign) -> tuple[str, bool]:
    assert isinstance(field.target, ast.Name)
    name = field.target.id
    default = field.value
    if isinstance(default, ast.Call) and ast.unparse(default.func) == "Field":
        options = {kw.arg: kw.value for kw in default.keywords}
        if "alias" in options:
            name = ast.literal_eval(options["alias"])
        if "default_factory" in options:
            return name, True
        default = options.get("default", default.args[0] if default.args else None)
    optional = default is not None and not (
        isinstance(default, ast.Constant) and default.value is Ellipsis
    )
    return name, optional


def _classes(source: str) -> dict[str, ast.ClassDef]:
    return {node.name: node for node in ast.parse(source).body if isinstance(node, ast.ClassDef)}


class InputTypes:
    def __init__(self, rpc: str, models: str, closed_components: set[str]) -> None:
        self.operations = {
            name: node
            for name, node in _classes(rpc).items()
            if any(ast.unparse(base) == "BaseModel" for base in node.bases)
        }
        self.models = _classes(models)
        self.closed_components = closed_components
        self.definitions: dict[str, str] = {}
        self.pending: set[str] = set()
        self.recursive: set[str] = set()

    def annotation(self, node: ast.expr, *, component: bool) -> str:
        def nested(child: ast.expr) -> str:
            return self.annotation(child, component=component)

        if isinstance(node, ast.Attribute) and ast.unparse(node.value) == "models":
            return self.reference(self.models[node.attr], component=True)
        if isinstance(node, ast.Name):
            models = self.models if component else self.operations
            if node.id in models:
                return self.reference(models[node.id], component=component)
            return node.id
        if isinstance(node, ast.Constant) and isinstance(node.value, str):
            return nested(ast.parse(node.value, mode="eval").body)
        if isinstance(node, ast.BinOp) and isinstance(node.op, ast.BitOr):
            if ast.unparse(node.right) == "MISSING":
                return nested(node.left)
            return f"{nested(node.left)} | {nested(node.right)}"
        if isinstance(node, ast.Subscript):
            kind = ast.unparse(node.value)
            args = node.slice.elts if isinstance(node.slice, ast.Tuple) else [node.slice]
            if kind == "Literal":
                return ast.unparse(node)
            if kind in {"Annotated", "models.RootModel"}:
                return nested(args[0])
            if kind == "PrefixItems":
                return "list[object]"
            if kind == "Optional":
                return f"{nested(args[0])} | None"
            if kind == "Union":
                return " | ".join(map(nested, args))
            return f"{kind}[{', '.join(map(nested, args))}]"
        return ast.unparse(node)

    def alias(self, model: ast.ClassDef) -> str:
        name = f"{model.name}TypeAlias"
        if name in self.definitions:
            return name
        if name in self.pending:
            self.recursive.add(name)
            return name
        root = next(field for field in _fields(model) if ast.unparse(field.target) == "root")
        self.pending.add(name)
        value = self.annotation(root.annotation, component=True)
        self.pending.remove(name)
        if name not in self.recursive:
            return value
        self.definitions[name] = f"{name}: TypeAlias = {value!r}"
        return name

    def reference(self, model: ast.ClassDef, *, component: bool) -> str:
        if any(isinstance(base, ast.Subscript) for base in model.bases):
            return self.alias(model)

        name = f"{model.name}TypedDict"
        if component and model.name in self.operations:
            name = f"Body{name}"
        if name in self.definitions or name in self.pending:
            return name
        self.pending.add(name)
        entries = []
        for field in _fields(model):
            key, optional = _key(field)
            value = self.annotation(field.annotation, component=component)
            if any(ref in value for ref in self.pending | self.recursive):
                value = repr(value)
            if optional:
                value = f"NotRequired[{value}]"
            entries.append(f"{key!r}: {value},")
        self.pending.remove(name)
        fields = "\n".join(entries)
        closed = not component or model.name in self.closed_components
        extra = "closed=True" if closed else "extra_items=object"
        self.definitions[name] = f"{name} = TypedDict({name!r}, {{{fields}}}, {extra})"
        return name


def render(rpc: str, models: str, closed_components: set[str]) -> str:
    types = InputTypes(rpc, models, closed_components)
    for name, model in types.operations.items():
        if name.endswith("Input"):
            types.reference(model, component=False)
    return "\n\n".join(
        [
            "# Generated from the Python operation and body models. Do not edit.\n"
            "from typing import Any, Literal, Optional, TypeAlias, Union\n"
            "from typing_extensions import NotRequired, TypedDict\n"
            "from photon_api import UploadFile",
            *types.definitions.values(),
        ]
    )
