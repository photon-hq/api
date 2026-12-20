"""A union that repeats its members' shared tag is generated under contract names."""

import copy
import json
import tempfile
import unittest
from pathlib import Path

from check_naming import model_sources, violations
from test_intersections import defined, generate, probe
from union_siblings import rewrite


def ref(name: str) -> dict[str, str]:
    return {"$ref": f"#/components/schemas/{name}"}


def tagged(tag: str, properties: dict, required: list[str]) -> dict:
    return {
        "type": "object",
        "additionalProperties": False,
        "properties": {"type": {"type": "string", "const": tag}, **properties},
        "required": ["type", *required],
    }


SCHEMAS = {
    "MarkKind": {"type": "string", "enum": ["emoji", "native"]},
    "NamedMark": tagged(
        "mark", {"kind": ref("MarkKind"), "mark": {"type": "string", "minLength": 1}}, ["mark"]
    ),
    "ImageMark": tagged(
        "mark",
        {"kind": {"type": "string", "const": "image"}, "imageId": {"type": "string"}},
        ["kind", "imageId"],
    ),
    # One member of the tagged union Part, whose value is a union of named
    # shapes; the tag beside the union repeats what each member declares.
    "Mark": {
        "description": "A mark.",
        "anyOf": [ref("NamedMark"), ref("ImageMark")],
        "properties": {"type": {"type": "string", "const": "mark"}},
        "required": ["type"],
        "type": "object",
    },
    "Text": tagged("text", {"text": {"type": "string"}}, ["text"]),
    "Part": {"anyOf": [ref("Text"), ref("Mark")]},
    "Post": {
        "type": "object",
        "additionalProperties": False,
        "properties": {"part": ref("Part")},
        "required": ["part"],
    },
}


def document(schemas: dict = SCHEMAS) -> dict:
    return {
        "openapi": "3.1.0",
        "info": {"title": "Python union siblings regression", "version": "1"},
        "paths": {},
        "components": {"schemas": copy.deepcopy(schemas)},
    }


NAMED = {"type": "mark", "mark": "+1"}
NATIVE = {"type": "mark", "kind": "native", "mark": "love"}
IMAGE = {"type": "mark", "kind": "image", "imageId": "img_1"}


class RewriteTests(unittest.TestCase):
    def test_removes_only_siblings_every_member_implies(self):
        source = document()
        schemas = source["components"]["schemas"]
        mark = schemas["Mark"]
        # The tag differs from one member's.
        schemas["OtherTag"] = {**copy.deepcopy(mark), "properties": {"type": {"const": "other"}}}
        # A member does not require a sibling-required property.
        schemas["Unrequired"] = {**copy.deepcopy(mark), "required": ["type", "imageId"]}
        # A member is not a reference to an object component.
        schemas["InlineMember"] = {
            **copy.deepcopy(mark),
            "anyOf": [ref("NamedMark"), copy.deepcopy(SCHEMAS["ImageMark"])],
        }
        schemas["ScalarMember"] = {
            **copy.deepcopy(mark),
            "anyOf": [ref("NamedMark"), ref("MarkKind")],
        }
        # A sibling other than the object keywords.
        schemas["Closed"] = {**copy.deepcopy(mark), "additionalProperties": False}
        untouched = copy.deepcopy({name: schemas[name] for name in schemas if name != "Mark"})

        self.assertEqual(rewrite(source), ["/components/schemas/Mark"])
        self.assertEqual(
            schemas["Mark"],
            {"description": "A mark.", "anyOf": [ref("NamedMark"), ref("ImageMark")]},
        )
        self.assertEqual({name: schemas[name] for name in untouched}, untouched)

    def test_unchanged_when_a_constant_differs_only_in_json_type(self):
        source = document()
        schemas = source["components"]["schemas"]
        schemas["LiveNumber"] = {
            "type": "object",
            "properties": {"live": {"const": 1}},
            "required": ["live"],
        }
        schemas["LiveFlag"] = {
            "anyOf": [ref("LiveNumber")],
            "properties": {"live": {"const": True}},
            "required": ["live"],
            "type": "object",
        }
        flag = copy.deepcopy(schemas["LiveFlag"])
        self.assertEqual(rewrite(source), ["/components/schemas/Mark"])
        self.assertEqual(schemas["LiveFlag"], flag)

    def test_unchanged_when_another_schema_refers_into_its_properties(self):
        source = document()
        schemas = source["components"]["schemas"]
        schemas["MarkTag"] = {"$ref": "#/components/schemas/Mark/properties/type"}
        mark = copy.deepcopy(schemas["Mark"])
        self.assertEqual(rewrite(source), [])
        self.assertEqual(schemas["Mark"], mark)

    def test_unchanged_when_a_reference_names_its_properties_percent_encoded(self):
        for reference in (
            "#/components/schemas/Holder/properties/x-mark%20name/properties/type",
            "#/components/schemas/Holder/properties/x-mark%20name/properties",
        ):
            source = document()
            schemas = source["components"]["schemas"]
            schemas["Holder"] = {
                "type": "object",
                "properties": {"x-mark name": copy.deepcopy(SCHEMAS["Mark"])},
            }
            schemas["MarkTag"] = {"$ref": reference}
            mark = copy.deepcopy(schemas["Holder"]["properties"]["x-mark name"])
            self.assertEqual(rewrite(source), ["/components/schemas/Mark"], reference)
            self.assertEqual(schemas["Holder"]["properties"]["x-mark name"], mark, reference)

    def test_unchanged_when_a_reference_into_its_properties_has_a_keyword_like_name(self):
        into = {"$ref": "#/components/schemas/Mark/properties/type"}
        for place in ("property", "response"):
            source = document()
            schemas = source["components"]["schemas"]
            if place == "property":
                schemas["Holder"] = {"type": "object", "properties": {"enum": into}}
            else:
                response = {
                    "description": "A mark tag.",
                    "content": {"application/json": {"schema": into}},
                }
                source["paths"] = {"/marks": {"get": {"responses": {"default": response}}}}
            mark = copy.deepcopy(schemas["Mark"])
            self.assertEqual(rewrite(source), [], place)
            self.assertEqual(schemas["Mark"], mark, place)

    def test_unions_under_keyword_like_property_names_are_rewritten(self):
        source = document()
        schemas = source["components"]["schemas"]
        schemas["Holder"] = {
            "type": "object",
            "properties": {
                "default": copy.deepcopy(SCHEMAS["Mark"]),
                "x-mark": copy.deepcopy(SCHEMAS["Mark"]),
            },
        }
        self.assertEqual(
            sorted(rewrite(source)),
            [
                "/components/schemas/Holder/properties/default",
                "/components/schemas/Holder/properties/x-mark",
                "/components/schemas/Mark",
            ],
        )

    def test_extension_and_instance_payloads_stay_unchanged(self):
        source = document()
        schemas = source["components"]["schemas"]
        shaped = copy.deepcopy(SCHEMAS["Mark"])
        schemas["Mark"]["x-photon-note"] = copy.deepcopy(shaped)
        schemas["Holder"] = {"type": "object", "default": copy.deepcopy(shaped)}
        self.assertEqual(rewrite(source), ["/components/schemas/Mark"])
        self.assertEqual(schemas["Mark"]["x-photon-note"], shaped)
        self.assertEqual(schemas["Holder"]["default"], shaped)

    def test_annotations_and_extensions_do_not_block_the_rewrite(self):
        source = document()
        mark = source["components"]["schemas"]["Mark"]
        mark["properties"]["type"]["description"] = "The content type."
        mark["x-photon-note"] = {"kept": True}
        mark["anyOf"][1]["x-photon-platforms"] = {"imessage": [{}]}
        self.assertEqual(rewrite(source), ["/components/schemas/Mark"])
        self.assertEqual(set(mark), {"description", "anyOf", "x-photon-note"})

    def test_nested_unions_are_rewritten_in_any_component_order(self):
        outer = {
            "anyOf": [ref("Mark"), ref("VideoMark")],
            "properties": {"type": {"type": "string", "const": "mark"}},
            "required": ["type"],
            "type": "object",
        }
        video = tagged("mark", {"videoId": {"type": "string"}}, ["videoId"])
        for first in (True, False):
            schemas = {"AnyMark": outer, **SCHEMAS} if first else {**SCHEMAS, "AnyMark": outer}
            source = document({**schemas, "VideoMark": video})
            self.assertEqual(
                sorted(rewrite(source)),
                ["/components/schemas/AnyMark", "/components/schemas/Mark"],
            )
            self.assertEqual(
                source["components"]["schemas"]["AnyMark"],
                {"anyOf": [ref("Mark"), ref("VideoMark")]},
            )


class GenerationTests(unittest.TestCase):
    def test_public_lane_names_only_components_and_keeps_the_values(self):
        source = generate(document(), "production")
        self.assertEqual(defined(source) - set(SCHEMAS), set())
        self.assertIn("class Mark(RootModel[NamedMark | ImageMark]):", source)
        cases = [
            {"model": "Mark", "value": NAMED, "accepts": True},
            {"model": "Mark", "value": NATIVE, "accepts": True},
            {"model": "Mark", "value": IMAGE, "accepts": True},
            {"model": "Mark", "value": {**NAMED, "type": "text"}, "accepts": False},
            {"model": "Mark", "value": {"type": "mark", "kind": "image"}, "accepts": False},
            {"model": "Mark", "value": {"mark": "+1"}, "accepts": False},
            {"model": "Post", "value": {"part": IMAGE}, "accepts": True},
            {"model": "Post", "value": {"part": NAMED}, "accepts": True},
            {"model": "Post", "value": {"part": {"type": "text", "text": "hi"}}, "accepts": True},
            {"model": "Post", "value": {"part": {"type": "mark"}}, "accepts": False},
        ]
        checked = probe(source, cases)
        self.assertEqual(checked.returncode, 0, checked.stderr)

    def test_naming_check_finds_no_positional_classes(self):
        contract = document()
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / "sdk.json"
            path.write_text(json.dumps(contract))
            found = violations(model_sources(str(path)), contract, contract)
        self.assertEqual(found, [])


if __name__ == "__main__":
    unittest.main()
