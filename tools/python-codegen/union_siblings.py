"""Generate a union that repeats its members' shared properties as that union.

A component such as

    ReactionContent: {
        type: object, properties: {type: {const: reaction}}, required: [type],
        anyOf: [$ref NamedReactionContent, $ref ImageReactionContent],
    }

is one tagged member of an enclosing union whose own value is a union of named
shapes; the tag beside `anyOf` lets a reader of the enclosing union find the
member's tag without resolving the inner union. In JSON Schema 2020-12 every
keyword of a schema object applies to the same instance, so these siblings and
the `anyOf` both have to hold. When each member already declares every sibling
property with the same schema and requires every sibling-required one, the
union alone accepts exactly the same values.

The pinned generator instead makes a subclass of each member that adds the
siblings' properties, named after the component and the member's position
(`ReactionContent1(NamedReactionContent)`, `ReactionContent2(...)`). Neither is
a contract name, so the public naming gate rejects them.

`rewrite` removes the object keywords beside such an `anyOf` or `oneOf`
(`type: object`, `properties`, `required`; annotations and `x-` extensions
stay) when every member is a `$ref` (annotations and extensions aside) to an
object component that implies them. The schema is then generated as the union
of its members, under its own name. A union whose
members do not all imply its sibling keywords, or that has other siblings, is
left as it is, and the naming gate still reports what the generator names.
"""

import json
from urllib.parse import unquote

ANNOTATIONS = {"title", "description", "example", "examples", "deprecated", "$comment"}
PREFIX = "#/components/schemas/"
OBJECT_KEYWORDS = {"type", "properties", "required"}
# Keywords whose values are instances, not schemas.
VALUES = {"default", "const", "enum", "example", "examples"}
# Keywords whose values map names (properties, components, response codes,
# media types) to objects; a name such as `enum`, `default` or `x-id` is not
# a keyword.
NAMED = {
    "properties",
    "patternProperties",
    "dependentSchemas",
    "$defs",
    "definitions",
    "schemas",
    "paths",
    "webhooks",
    "responses",
    "content",
    "headers",
    "callbacks",
    "parameters",
    "requestBodies",
    "links",
    "encoding",
    "securitySchemes",
    "pathItems",
    "mediaTypes",
}


def _annotation(key: str) -> bool:
    return key in ANNOTATIONS or key.startswith("x-")


def _same(left: dict, right: dict) -> bool:
    """Equal schemas apart from annotations, compared as JSON (`true` is not `1`)."""

    def bare(schema: dict) -> str:
        return json.dumps(
            {key: value for key, value in schema.items() if not _annotation(key)}, sort_keys=True
        )

    return bare(left) == bare(right)


def _object_member(schemas: dict, member) -> dict | None:
    """The object component a union member refers to, or None."""
    if not isinstance(member, dict) or {key for key in member if not _annotation(key)} != {"$ref"}:
        return None
    reference = member["$ref"]
    if not (isinstance(reference, str) and reference.startswith(PREFIX)):
        return None
    name = reference.removeprefix(PREFIX).replace("~1", "/").replace("~0", "~")
    target = schemas.get(name)
    if not isinstance(target, dict) or target.get("type") != "object":
        return None
    return target if isinstance(target.get("properties"), dict) else None


def _implied(schemas: dict, schema: dict) -> bool:
    """Whether the union's members imply every object keyword beside it."""
    keywords = [keyword for keyword in ("anyOf", "oneOf") if keyword in schema]
    if len(keywords) != 1:
        return False
    (keyword,) = keywords
    siblings = {key for key in schema if not _annotation(key)} - {keyword}
    if not siblings or not siblings <= OBJECT_KEYWORDS:
        return False
    properties = schema.get("properties", {})
    required = schema.get("required", [])
    if (
        schema.get("type", "object") != "object"
        or not isinstance(properties, dict)
        or not isinstance(required, list)
    ):
        return False
    members = schema[keyword]
    if not isinstance(members, list) or not members:
        return False
    for member in members:
        target = _object_member(schemas, member)
        if target is None or not set(required) <= set(target.get("required", [])):
            return False
        for name, expected in properties.items():
            actual = target["properties"].get(name)
            if not (isinstance(expected, dict) and isinstance(actual, dict)):
                return False
            if not _same(actual, expected):
                return False
    return True


def _walk(
    node,
    schemas: dict,
    pointer: str,
    found: list,
    references: set[str],
    names: bool = False,
    data: bool = False,
) -> None:
    """Collect every `$ref`, and the unions to rewrite outside instance values
    and extensions. `names` marks a map whose keys are names, not keywords;
    `data` marks an instance value or an extension payload."""
    if isinstance(node, list):
        for index, item in enumerate(node):
            _walk(item, schemas, f"{pointer}/{index}", found, references, data=data)
        return
    if not isinstance(node, dict):
        return
    if isinstance(node.get("$ref"), str):
        references.add(node["$ref"])
    if not (names or data) and _implied(schemas, node):
        found.append((pointer, node))
    for key, value in node.items():
        escaped = str(key).replace("~", "~0").replace("/", "~1")
        if names:
            _walk(value, schemas, f"{pointer}/{escaped}", found, references, data=data)
            continue
        payload = data or key in VALUES or str(key).startswith("x-")
        _walk(
            value,
            schemas,
            f"{pointer}/{escaped}",
            found,
            references,
            names=not payload and key in NAMED,
            data=payload,
        )


def rewrite(document: dict) -> list[str]:
    """Remove implied object keywords beside unions in place; return their JSON pointers.

    Every union is judged on the unchanged input, so the result does not depend
    on the order of the components. A union whose sibling properties another
    schema refers to (`$ref` to `.../properties` or into it, percent-encoded or
    not) is left as it is.
    """
    schemas = document.get("components", {}).get("schemas", {})
    found: list[tuple[str, dict]] = []
    references: set[str] = set()
    _walk(document, schemas, "", found, references)
    # A fragment is percent-decoded before it is read as a JSON Pointer (RFC 6901, section 6).
    pointers = {unquote(reference) for reference in references}
    rewritten: list[str] = []
    for pointer, node in found:
        target = f"#{pointer}/properties"
        if any(item == target or item.startswith(f"{target}/") for item in pointers):
            continue
        for key in OBJECT_KEYWORDS:
            node.pop(key, None)
        rewritten.append(pointer)
    return rewritten
