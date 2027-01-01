"""Map OpenAPI schemas to Go model types and emit their declarations."""

import json
import re
import sys

PREFIX = "#/components/schemas/"
INITIALISMS = {"id": "ID", "url": "URL", "uri": "URI", "uuid": "UUID", "ip": "IP", "http": "HTTP", "api": "API", "sso": "SSO", "sms": "SMS"}
RESERVED = {"APIVersion", "Client", "DefaultBaseURL", "NewClient", "SourceSHA256"}
# The words the Rust client uses for these symbols. Any other character goes by its code point, not its Unicode
# name, which depends on the Python version.
SYMBOLS = {
    "!": "exclamation", '"': "quote", "#": "hash", "$": "dollar", "%": "percent", "&": "ampersand",
    "'": "apostrophe", "(": "left paren", ")": "right paren", "*": "asterisk", "+": "plus", ",": "comma",
    "-": "minus", ".": "dot", "/": "slash", ":": "colon", ";": "semicolon", "<": "less than", "=": "equals",
    ">": "greater than", "?": "question", "@": "at", "[": "left bracket", "\\": "backslash",
    "]": "right bracket", "^": "caret", "_": "underscore", "`": "backtick", "{": "left brace", "|": "pipe",
    "}": "right brace", "~": "tilde",
}


def words(name: str) -> list[str]:
    parts = re.split(r"[^0-9A-Za-z]+", name)
    out: list[str] = []
    for part in parts:
        out += re.findall(r"[A-Z]+(?![a-z])|[A-Z]?[a-z]+|[0-9]+", part)
    return out


def ident(name: str) -> str:
    """Exported Go identifier for methods, service fields and constant suffixes."""
    result = "".join(w[:1].upper() + w[1:] for w in words(name))
    if not result or result[0].isdigit():
        return "X" + result
    return result


def spelled(value: str) -> str:
    """`value` with every character but ASCII letters and digits replaced by its name, as words."""
    return "".join(c if c.isascii() and c.isalnum() else f" {SYMBOLS.get(c, f'U{ord(c):04X}')} " for c in value)


def const_name(value: str) -> str:
    """Constant suffix of an enum value. A leading sign, and the symbols of a value that has no
    words, are spelled out; any other symbol only separates words."""
    if not words(value):
        return ident(spelled(value))
    return ident(spelled(value[0]) + value if value[0] in "+-" else value)


def enum_constants(go: str, values: list) -> dict[str, str]:
    """Go constant -> value for the enum type `go`. A name depends on the values alone, never
    on their order: values that would share one have all their symbols spelled out instead."""
    names = [const_name(str(value)) for value in values]
    full = [ident(spelled(str(value))) for value in values]
    previous: list[str] = []
    while names != previous:  # a name spelled out may be the one another value already has
        previous, names = names, [f if names.count(n) > 1 else n for n, f in zip(names, full)]
    out: dict[str, str] = {}
    for value, name in zip(values, names):
        const = go + name
        if const in out:
            sys.exit(f"enum values {json.dumps(out[const])} and {json.dumps(value)} are both named {const}")
        out[const] = value
    return out


def type_name(name: str) -> str:
    """Go type name of a schema, kept clear of the dated package's entry points."""
    result = ident(name)
    return result + "Model" if result in RESERVED else result


def field_name(name: str) -> str:
    result = "".join(INITIALISMS.get(w.lower(), w[:1].upper() + w[1:]) for w in words(name))
    return "X" + result if not result or result[0].isdigit() else result


def doc(text: str | None, indent: str = "") -> str:
    if not text:
        return ""
    lines = [line.rstrip() for line in text.strip().splitlines()]
    return "".join(f"{indent}// {line}\n" if line else f"{indent}//\n" for line in lines)


ANNOTATIONS = {"$comment", "default", "deprecated", "description", "example", "examples", "readOnly", "title", "writeOnly"}


def annotations_only(schema: dict, keyword: str) -> bool:
    """`keyword` with nothing beside it but annotations and extensions."""
    return keyword in schema and all(k == keyword or k in ANNOTATIONS or k.startswith("x-") for k in schema)


def ref_name(schema: dict) -> str | None:
    """The component a schema refers to: its `$ref`, or the one `$ref` an `allOf` only wraps
    beside annotations, which is the referenced type rather than an intersection (ADS-0015)."""
    members = schema.get("allOf")
    if isinstance(members, list) and len(members) == 1 and isinstance(members[0], dict):
        if annotations_only(schema, "allOf") and annotations_only(members[0], "$ref"):
            schema = members[0]
    ref = schema.get("$ref")
    return ref[len(PREFIX):] if ref and ref.startswith(PREFIX) else None


NULL = {"type": "null"}


def is_null(schema: dict) -> bool:
    return schema.get("type") == "null"


def nullable_inner(schema: dict) -> tuple[dict, bool]:
    """Strip null from `type: [x, null]` and `anyOf: [x, null]`."""
    t = schema.get("type")
    if isinstance(t, list):
        rest = [x for x in t if x != "null"]
        if len(rest) == 1:
            return {**schema, "type": rest[0]}, "null" in t
        return schema, False
    members = schema.get("anyOf") or schema.get("oneOf")
    if members and any(is_null(m) for m in members):
        rest = [m for m in members if not is_null(m)]
        if len(rest) == 1:
            return rest[0], True
    return schema, False


def open_union(schema: dict) -> dict:
    extension = next(
        (schema[key] for key in ("x-photon-union", "x-photon-extension") if isinstance(schema.get(key), dict)),
        {},
    )
    declared = schema.get("discriminator")
    if extension and isinstance(declared, dict) and isinstance(declared.get("propertyName"), str):
        return {**extension, "discriminator": declared["propertyName"]}
    return extension


def union_members(schema: dict) -> list[dict] | None:
    members = schema.get("oneOf") or schema.get("anyOf")
    return members if members and len(members) > 0 else None


class Mapper:
    """Maps schemas to Go types. `kind` of a named schema decides nilability."""

    def __init__(self, schemas: dict) -> None:
        self.schemas = schemas
        self.visited: set[str] = set()
        self.kinds: dict[str, str] = {}
        self.needed: dict[str, None] = {}
        # Inline objects hoisted into named structs: Go name -> schema, and those not yet emitted.
        self.hoisted: dict[str, dict] = {}
        self.pending: list[str] = []

    def kind(self, name: str) -> str:
        if name in self.kinds:
            return self.kinds[name]
        self.kinds[name] = "struct"  # recursion guard
        self.kinds[name] = self._kind(self.schemas[name])
        return self.kinds[name]

    def _kind(self, s: dict) -> str:
        inner, _ = nullable_inner(s)
        if (r := ref_name(inner)):
            return self.kind(r)
        if "allOf" in inner:
            return "union" if self.allof_union(inner) else "struct"
        if union_members(inner):
            members = union_members(inner)
            if len(members) == 1 and ref_name(members[0]):
                return self.kind(ref_name(members[0]))
            if self.is_string_union(members):
                return "string"
            return "union" if self.is_object_union(members) else "any"
        t = inner.get("type")
        if "enum" in inner or "const" in inner:
            return "string" if t == "string" or t is None else "scalar"
        if t == "object":
            return "struct" if inner.get("properties") else "map"
        if t == "array":
            return "slice"
        if t in ("string", "number", "integer", "boolean"):
            return "scalar"
        return "any"

    def is_string_union(self, members: list[dict]) -> bool:
        """Every member is a plain string (or refers to one)."""
        for m in members:
            m, _ = nullable_inner(m)
            if (r := ref_name(m)):
                if self.kind(r) != "string":
                    return False
            elif m.get("type") != "string":
                return False
        return True

    def is_object_union(self, members: list[dict]) -> bool:
        """Every member is a schema reference or an object."""
        return all(ref_name(m) or m.get("type") == "object" or "properties" in m or "allOf" in m for m in members)

    def go_type(self, s: dict, plain_time: bool = False, hint: str | None = None) -> tuple[str, bool]:
        """Return (Go type, nilable). `hint` names the struct an inline object is hoisted into."""
        inner, _ = nullable_inner(s)
        if (r := ref_name(inner)):
            self.need(r)
            return type_name(r), self.kind(r) in ("map", "slice", "any")
        members = union_members(inner)
        if "allOf" in inner or (inner.get("type") == "object" and inner.get("properties") and not members):
            return self.hoist(hint, inner), False
        if members:
            if len(members) == 1:
                return self.go_type(members[0], plain_time, hint)
            if self.is_string_union(members):
                return "string", False
            if self.is_object_union(members):
                return "photonapi.Union", False
            return "any", True
        t = inner.get("type")
        if inner.get("format") == "binary":
            return "[]byte", True
        if t == "string" or (("enum" in inner or "const" in inner) and t in (None, "string")):
            if inner.get("format") == "date-time" and not plain_time:
                return "photonapi.Timestamp", False
            return "string", False
        if t == "integer":
            return "int64", False
        if t == "number":
            return "float64", False
        if t == "boolean":
            return "bool", False
        if t == "array":
            items = inner.get("items")
            if items:
                return "[]" + self.element(items, plain_time, hint and hint + "Item"), True
            return "[]any", True
        if t == "object":
            extra = inner.get("additionalProperties")
            if isinstance(extra, dict) and extra:
                return "map[string]" + self.element(extra, plain_time, hint and hint + "Value"), True
            return "map[string]any", True
        return "any", True

    def element(self, s: dict, plain_time: bool, hint: str | None) -> str:
        """Go type of an array item or map value; a nullable one is a pointer, so null survives a round trip."""
        typ, nilable = self.go_type(s, plain_time, hint)
        return "*" + typ if nullable_inner(s)[1] and not nilable else typ

    def hoist(self, name: str | None, schema: dict) -> str:
        """Name an inline object (or `allOf`) as its own struct, emitted by `drain`."""
        if name is None:
            sys.exit(f"inline object without a type name: {json.dumps(schema)[:200]}")
        if name in self.hoisted:
            if self.hoisted[name] != schema:
                sys.exit(f"inline object type {name} collides with another inline object")
            return name
        self.hoisted[name] = schema
        self.pending.append(name)
        return name

    def need(self, name: str) -> None:
        if name not in self.needed:
            self.needed[name] = None

    def allof_union(self, schema: dict) -> tuple[dict, dict] | None:
        """The union member of an `allOf[union, constraint objects...]`, with the
        constraints' properties. Such a schema is the union narrowed by constants
        (a platform, a status), which Go cannot express statically: it stays a
        Union value with the union's decoders plus one accessor per constraint."""
        union = None
        constraints: dict = {}
        for member in schema.get("allOf") or []:
            target = self.schemas[ref_name(member)] if ref_name(member) else member
            if union_members(target):
                if union is not None:
                    sys.exit("allOf with more than one union member is not supported")
                union = target
            else:
                constraints.update(target.get("properties") or {})
        return (union, constraints) if union else None
    def collect(self, schema: dict) -> None:
        """Mark every named schema reachable from `schema`."""
        if (r := ref_name(schema)):
            self.visit(r)
            return
        for key in ("allOf", "oneOf", "anyOf", "prefixItems"):
            for m in schema.get(key) or []:
                self.collect(m)
        for p in (schema.get("properties") or {}).values():
            self.collect(p)
        for key in ("items", "additionalProperties"):
            if isinstance(schema.get(key), dict):
                self.collect(schema[key])
    def visit(self, name: str) -> None:
        if name in self.visited:
            return
        self.visited.add(name)
        self.need(name)
        self.collect(self.schemas[name])
    def merged_object(self, schema: dict) -> tuple[dict, set[str]]:
        """Flatten `allOf` into one property map and required set."""
        props: dict = {}
        required: set[str] = set()
        for member in schema.get("allOf") or []:
            target = self.schemas[ref_name(member)] if ref_name(member) else member
            if union_members(target):
                sys.exit(f"allOf union member in an inline object: {json.dumps(schema)[:200]}")
            p, r = self.merged_object(target)
            props.update(p)
            required |= r
        props.update(schema.get("properties") or {})
        required |= set(schema.get("required") or [])
        return props, required
    def struct_fields(self, schema: dict, owner: str) -> str:
        props, required = self.merged_object(schema)
        out = ""
        used: set[str] = set()
        for pname, p in props.items():
            if p.get("not") == {}:
                continue
            inner, nullable = nullable_inner(p)
            optional = pname not in required
            field = field_name(pname)
            while field in used:
                field += "_"
            used.add(field)
            typ, nilable = self.go_type(p, hint=owner + field)
            tag = pname
            if optional and nullable:
                # Three states: absent, explicit null (clears the field), value.
                typ = f"photonapi.Nullable[{typ}]"
                tag += ",omitzero"
            elif optional and self._kind(p) == "map":
                # omitzero drops only a nil map, so an empty map is sent as {} (clears it in a PATCH).
                tag += ",omitzero"
            elif optional or nullable:
                if not nilable:
                    typ = "*" + typ
                tag += ",omitempty" if optional else ""
            out += doc(inner.get("description"), "\t")
            out += f'\t{field} {typ} `json:"{tag}"`\n'
        return out


    def emit_struct(self, go: str, schema: dict) -> str:
        out = doc(schema.get("description") or schema.get("title"))
        return out + f"type {go} struct {{\n{self.struct_fields(schema, go)}}}\n\n"


    def drain(self) -> str:
        """Emit the hoisted inline objects not yet emitted, after the model that reached them."""
        out = ""
        while self.pending:
            name = self.pending.pop(0)
            schema = self.hoisted[name]
            out += self.emit_named(name, schema, self._kind(schema))
        return out


    def emit_model(self, name: str) -> str:
        return self.emit_named(type_name(name), self.schemas[name], self.kind(name))

    def emit_named(self, go: str, s: dict, kind: str) -> str:
        inner, _ = nullable_inner(s)
        d = doc(s.get("description") or s.get("title"))
        if kind == "struct" and not (ref_name(inner) or (union_members(inner) and not "allOf" in inner)):
            return self.emit_struct(go, inner)
        if ref_name(inner):
            return d + f"type {go} = {type_name(ref_name(inner))}\n\n"
        members = union_members(inner)
        if members and len(members) == 1:
            typ, _ = self.go_type(members[0], hint=go + "Member")
            return d + f"type {go} = {typ}\n\n"
        if kind == "union":
            source, constraints = inner, {}
            if (narrowed := self.allof_union(inner)):
                source, constraints = narrowed
            members = union_members(source)
            ext = open_union(source)
            out = d + f"type {go} struct{{ photonapi.Union }}\n\n"
            disc = ext.get("discriminator")
            if disc:
                out += f'// Kind returns the "{disc}" discriminator, or "" when absent.\nfunc (u {go}) Kind() string {{ return u.Discriminator("{disc}") }}\n\n'
            # Method names already taken on the carrier: the Union surface, Kind,
            # and one As decoder per member; an accessor may not shadow any of them.
            taken_methods = {"Kind", "Union", "Raw", "Discriminator", "MarshalJSON", "UnmarshalJSON"}
            taken_methods |= {f"As{type_name(ref_name(m))}" for m in members if ref_name(m)}
            for pname, prop in constraints.items():
                # One accessor per string-typed constraint member (the platform, the
                # status); other members stay reachable through the decoders.
                prop_kind = self.kind(ref_name(prop)) if ref_name(prop) else self._kind(prop)
                accessor = field_name(pname)
                if prop_kind != "string" or accessor in taken_methods:
                    continue
                taken_methods.add(accessor)
                out += f'// {accessor} returns the "{pname}" member, or "" when absent.\nfunc (u {go}) {accessor}() string {{ return u.Discriminator("{pname}") }}\n\n'
            # One decoder per referenced type, even when two members refer to the same one.
            for mn in dict.fromkeys(type_name(ref_name(m)) for m in members if ref_name(m)):
                out += f"// As{mn} decodes the value as {mn}.\nfunc (u {go}) As{mn}() ({mn}, error) {{ return photonapi.UnionAs[{mn}](u.Union) }}\n\n"
            return out
        if kind == "any":
            return d + f"type {go} = any\n\n"
        if "enum" in inner and inner.get("type") in (None, "string"):
            out = d + f"type {go} string\n\nconst (\n"
            for const, value in enum_constants(go, inner["enum"]).items():
                out += f"\t{const} {go} = {json.dumps(value, ensure_ascii=False)}\n"
            return out + ")\n\n"
        typ, _ = self.go_type(inner, hint=go)
        return d + f"type {go} {typ}\n\n"
