"""Emit dated Go client services, typed operations and their parameters."""

import sys

from models import (
    PREFIX,
    Mapper,
    doc,
    field_name,
    ident,
    nullable_inner,
    ref_name,
    type_name,
)


class Node:
    def __init__(self, path: tuple[str, ...]) -> None:
        self.path = path
        self.children: dict[str, "Node"] = {}
        self.ops: list[dict] = []

    @property
    def go(self) -> str:
        return "".join(ident(p) for p in self.path) + "Service"


def build_tree(ops: list[dict]) -> Node:
    root = Node(())
    for op in ops:
        node = root
        for i, seg in enumerate(op["namespace"]):
            node = node.children.setdefault(seg, Node(tuple(op["namespace"][: i + 1])))
        node.ops.append(op)
    return root


def media(responses: dict) -> list[tuple[str, str, str | None]]:
    """(status, media type, schema name) for 2xx responses."""
    out = []
    for status, content in responses.items():
        if status[0] == "2":
            if not content:
                out.append((status, "", None))
            for mt, ref in content.items():
                out.append(
                    (
                        status,
                        mt,
                        ref[len(PREFIX) :] if isinstance(ref, str) and ref else None,
                    )
                )
    return out


def response_accept(op: dict, success_media_type: str) -> str:
    """Accept header of a download: its media type, then the declared error media types.

    A wildcard download already accepts every error body, so it stays `*/*`.
    """
    if success_media_type == "*/*":
        return "*/*"
    media_types = [success_media_type]
    for status, content in op["responses"].items():
        if status.startswith("2"):
            continue
        for media_type in content:
            if media_type not in media_types:
                media_types.append(media_type)
    return ", ".join(media_types)


def has_idempotency_key(op: dict) -> bool:
    return any(
        p["location"] == "header" and p["wireName"].lower() == "idempotency-key"
        for p in op["parameters"]
    )


class OperationGenerator:
    def __init__(self, mapper: Mapper) -> None:
        self.mapper = mapper
        self.response_unions: dict[str, str] = {}

    def param_fields(self, op: dict) -> list[dict]:
        fields: list[dict] = []
        used: set[str] = set()
        for p in op["parameters"]:
            loc = p["location"]
            name = field_name(p["name"])
            if name in used:
                name = field_name(loc + "-" + p["name"])
            used.add(name)
            if loc == "path":
                typ, nilable = "string", False
            else:
                typ, nilable = self.mapper.go_type(
                    p["schema"],
                    plain_time=True,
                    hint=f"{ident(op['operationId'])}Params{name}",
                )
            is_idempotency_key = (
                loc == "header" and p["wireName"].lower() == "idempotency-key"
            )
            if not p["required"] and not nilable and not is_idempotency_key:
                typ = "*" + typ
            fields.append({"p": p, "name": name, "type": typ, "loc": loc})
        return fields

    def emit_op(self, node: Node, op: dict) -> tuple[str, str]:
        """Return (params struct, method)."""
        method_name = ident(op["rpcMethod"])
        op_type = ident(op["operationId"])
        fields = self.param_fields(op)
        body = op.get("requestBody")
        body_type = None
        raw_body = False
        file_upload = False
        if body:
            # JSON wins when a body also has a form or protobuf encoding.
            mt, ref = next(
                ((m, r) for m, r in body["content"].items() if m == "application/json"),
                next(iter(body["content"].items())),
            )
            inline_binary = isinstance(ref, dict) and ref.get("format") == "binary"
            if mt.split(";", 1)[0].strip().lower() == "multipart/related":
                # A file upload (isFileUpload in tools/openapi/src/media-types.ts):
                # the client builds the body from the file.
                file_upload, body_type = True, "*photonapi.UploadFile"
            elif mt.startswith("multipart/") or inline_binary:
                raw_body, body_type = True, "io.Reader"
            else:
                schema = {"$ref": ref} if isinstance(ref, str) else (ref or {})
                body_type, nilable = self.mapper.go_type(schema, hint=op_type + "Body")
                if (
                    not body["required"]
                    and nullable_inner(
                        self.mapper.schemas.get(ref_name(schema) or "", schema)
                    )[1]
                ):
                    # Three states, as for an optional nullable field: absent, null, value.
                    body_type = f"photonapi.Nullable[{body_type}]"
                elif not body["required"] and not nilable:
                    body_type = "*" + body_type

        ok = media(op["responses"])
        result = None  # (kind, go type)
        response_union = ""
        schemas = {(mt, n) for _, mt, n in ok}
        if not ok:
            has_redirect = any(s[0] == "3" for s in op["responses"])
            result = ("redirect", "photonapi.Redirect") if has_redirect else None
        elif len(schemas) > 1:
            # Distinct success schemas: a named union with a decoder per status's
            # schema, like the model unions, rather than an anonymous Union.
            if all(mt == "application/json" and n for _, mt, n in ok):
                # `<Operation>Response` unless the contract already has that schema.
                response_name = f"{op_type}Response"
                if response_name in self.mapper.schemas:
                    response_name = f"{op_type}Result"
                self.response_unions[response_name] = op["operationId"]
                # The carrier keeps the HTTP status that produced the body (set by
                # the client), because overlapping schemas — unions, open objects —
                # can decode as either member; the status is the discriminator.
                response_union = (
                    f"// {response_name} is the body of {method_name}: one schema per success status.\n"
                    f"type {response_name} struct {{\n\tphotonapi.Union\n\tstatus int\n}}\n\n"
                    f"// Status returns the HTTP status that produced this body, or 0 when the\n// value was not decoded from a response.\nfunc (u {response_name}) Status() int {{ return u.status }}\n\n"
                )
                statuses: dict[str, list[str]] = {}
                for status, _, n in sorted(ok):
                    statuses.setdefault(n, []).append(status)
                for n, under in statuses.items():
                    mn = type_name(n)
                    self.mapper.need(n)
                    codes = " && ".join(f"u.status != {status}" for status in under)
                    response_union += (
                        f"// As{mn} decodes the value as {mn}, the body of status {', '.join(under)}.\n"
                        f"func (u {response_name}) As{mn}() ({mn}, error) {{\n"
                        f"\tif u.status != 0 && {codes} {{\n"
                        f'\t\tvar zero {mn}\n\t\treturn zero, fmt.Errorf("photonapi: the status %d body is not {mn} (status {", ".join(under)})", u.status)\n'
                        f"\t}}\n\treturn photonapi.UnionAs[{mn}](u.Union)\n}}\n\n"
                    )
                result = ("union", response_name)
            else:
                result = ("union", "photonapi.Union")
        else:
            _, mt, n = ok[0]
            if mt == "":
                result = None
            elif mt.split(";", 1)[0].strip().lower() in (
                "*/*",
                "application/octet-stream",
                "application/pdf",
            ):
                # Every download, wildcard or a declared binary media type, streams
                # through BinaryResponse with its Content-Type and Content-Disposition.
                result = ("binary", "photonapi.BinaryResponse")
            else:
                typ, _ = self.mapper.go_type({"$ref": PREFIX + n})
                result = ("json", typ)

        params_name = f"{op_type}Params"
        has_params = bool(fields) or body_type is not None
        structure = response_union
        if has_params:
            structure += f"// {params_name} holds the parameters of {method_name}.\ntype {params_name} struct {{\n"
            for f in fields:
                p = f["p"]
                wire = p["wireName"]
                where = {"path": "path", "query": "query", "header": "header"}[f["loc"]]
                note = ""
                if wire.lower() == "idempotency-key":
                    note = " Generated when empty."
                structure += doc((p["schema"].get("description") or "").strip(), "\t")
                structure += (
                    f"\t// {f['name']} is the {where} parameter {wire}.{note}\n"
                )
                if wire.lower() == "content-length":
                    f["type"] = "int64"
                structure += f"\t{f['name']} {f['type']}\n"
            if body_type:
                structure += f"\t// Body is the request body.\n\tBody {body_type}\n"
            if file_upload:
                structure += "\t// Metadata is JSON the API stores with the file. Nil or empty sends none.\n\tMetadata map[string]any\n"
            structure += "}\n\n"

        ret = f"(*{result[1]}, error)" if result else "error"
        sig_params = (
            f"ctx context.Context, params *{params_name}, "
            if has_params
            else "ctx context.Context, "
        )
        d = doc(op.get("summary"))
        if op.get("description") and op.get("description") != op.get("summary"):
            d += "//\n" + doc(op["description"])
        code = (
            d
            + f"func (s *{node.go}) {method_name}({sig_params}opts ...photonapi.RequestOption) {ret} {{\n"
        )
        if has_params:
            code += f"\tif params == nil {{\n\t\tparams = &{params_name}{{}}\n\t}}\n"
        code += f'\tspec := transport.NewRequestSpec("{op["operationId"]}", "{op["httpMethod"]}", "{op["path"]}")\n'
        if op["safe"]:
            code += "\tspec.Safe = true\n"
        if op.get("idempotencyKeyRequired") or has_idempotency_key(op):
            code += "\tspec.Idempotent = true\n"
        if result and result[0] == "binary":
            code += f'\tspec.Accept = "{response_accept(op, ok[0][1])}"\n'
        if result and result[0] == "redirect":
            code += "\tspec.Redirect = true\n"
        if "304" in op["responses"]:
            code += "\tspec.NotModified = true\n"
        for f in fields:
            p, loc = f["p"], f["loc"]
            wire = p["wireName"]
            if loc == "path":
                code += f'\tspec.SetPath("{p["wireName"]}", params.{f["name"]})\n'
            elif loc == "query":
                code += f'\tspec.AddQuery("{wire}", params.{f["name"]})\n'
            elif wire.lower() == "content-length":
                code += f"\tspec.Length = params.{f['name']}\n"
            else:
                code += f'\tspec.SetHeader("{wire}", params.{f["name"]})\n'
        if file_upload:
            code += "\tspec.SetFile(params.Body, params.Metadata)\n"
        elif body_type and raw_body:
            code += "\tspec.RawBody = params.Body\n"
        elif body_type and not body["required"]:
            # An optional body is sent only when given; json.Marshal of nil would send null.
            given = (
                "!params.Body.IsZero()"
                if body_type.startswith("photonapi.Nullable[")
                else "params.Body != nil"
            )
            code += f"\tif {given} {{\n\t\tspec.SetJSON(params.Body)\n\t}}\n"
        elif body_type:
            code += "\tspec.SetJSON(params.Body)\n"
        if result is None:
            code += "\treturn s.c.Do(ctx, spec, nil, opts)\n}\n\n"
        else:
            code += f"\tvar out {result[1]}\n"
            if response_union:
                code += "\tspec.ResponseStatus = &out.status\n"
            code += "\tif err := s.c.Do(ctx, spec, &out, opts); err != nil {\n\t\treturn nil, err\n\t}\n\treturn &out, nil\n}\n\n"
        return structure, code

    def emit_services(
        self, ops: list[dict], deprecation: str | None = None, events: bool = False
    ) -> str:
        root = build_tree(ops)
        params_out: list[str] = []
        out = ""
        nodes: list[Node] = []

        def walk(node: Node) -> None:
            if node.path:
                nodes.append(node)
            for child in node.children.values():
                walk(child)

        walk(root)
        # Client
        out += "// Client calls the Photon API at APIVersion. Build one with NewClient.\ntype Client struct {\n"
        if events:
            out += "\tc *transport.Client\n"
        for name, child in root.children.items():
            out += f"\t{ident(name)} *{child.go}\n"
        out += "}\n\n// NewClient builds a dated Client. Without photonapi.WithBaseURL it targets DefaultBaseURL.\n"
        if deprecation is not None:
            out += f"//\n// Deprecated: {deprecation}\n"
        out += (
            "func NewClient(opts ...photonapi.Option) *Client {\n"
            "\tc := transport.New(transport.Defaults{\n"
            "\t\tBaseURL: DefaultBaseURL, APIVersion: APIVersion, SDKVersion: photonapi.SDKVersion,\n"
            "\t}, opts)\n"
        )
        out += "\tclient := &Client{c: c}\n" if events else "\tclient := &Client{}\n"
        for name, child in root.children.items():
            out += f"\tclient.{ident(name)} = new{child.go}(c)\n"
        out += "\treturn client\n}\n\n"
        for node in nodes:
            out += f"// {node.go} groups the {'.'.join(node.path)} operations.\ntype {node.go} struct {{\n\tc *transport.Client\n"
            methods = {ident(op["rpcMethod"]) for op in node.ops}
            for name, child in node.children.items():
                if ident(name) in methods:
                    sys.exit(
                        f"{node.go}: method and sub-service both named {ident(name)}"
                    )
                out += f"\t{ident(name)} *{child.go}\n"
            out += f"}}\n\nfunc new{node.go}(c *transport.Client) *{node.go} {{\n\ts := &{node.go}{{c: c}}\n"
            for name, child in node.children.items():
                out += f"\ts.{ident(name)} = new{child.go}(c)\n"
            out += "\treturn s\n}\n\n"
            for op in node.ops:
                structure, code = self.emit_op(node, op)
                params_out.append(structure)
                out += code
        return "".join(params_out) + out
