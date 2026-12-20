import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { datedContractPaths } from "./contract-paths.js";
import { declaredUnion, eventBindings, eventModelSpec, readEventContract, type EventContract } from "./event-contract.js";
import { writeAtomic } from "./shared.js";

const input: EventContract = {
  apiVersion: "2027-01-01",
  contractsVersion: "1.2.3",
  schemaRevision: "a".repeat(64),
  envelope: "#/$defs/WidgetUpdated",
  $schema: "https://json-schema.org/draft/2020-12/schema",
  events: [{ type: "widget.updated", ref: "#/$defs/WidgetUpdated", variants: [
    { source: "widget.photon", ref: "#/$defs/WidgetUpdated", dataRef: "#/$defs/WidgetData" },
  ] }],
  $defs: {
    WidgetUpdated: { type: "object", properties: { data: { $ref: "#/$defs/WidgetData" } } },
    WidgetData: { type: "object", properties: { label: { type: "string" } } },
    Unrelated: { type: "number" },
  },
};

test("event type generation projects the concrete variant and only its reachable types", () => {
  assert.deepEqual(eventModelSpec(input).components, {
    schemas: Object.assign(Object.create(null), {
      WidgetUpdated: { type: "object", properties: { data: { $ref: "#/components/schemas/WidgetData" } } },
      WidgetData: input.$defs.WidgetData,
    }),
  });
});

test("an event type is open to unknown sources when the contract declares it, whatever the reader's shape", () => {
  const variants = input.events[0]!.variants;
  const fallback = { allOf: [
    { $ref: "#/$defs/UnknownWidgetEvent" },
    { type: "object", properties: { source: { not: { enum: ["widget.photon"] } } }, required: ["source"] },
  ] };
  const contract: EventContract = {
    ...input,
    events: [
      { type: "widget.declared", ref: "#/$defs/NamedWidgetEvent",
        union: { discriminator: "source", unknown: "#/$defs/UnknownWidgetEvent" }, variants },
      // The reader's shape alone does not open an event type.
      { type: "widget.undeclared", ref: "#/$defs/InlineWidgetEvent", variants },
      // Open on another property, not to unknown sources.
      { type: "widget.kind", ref: "#/$defs/InlineWidgetEvent",
        union: { discriminator: "kind", unknown: "#/$defs/UnknownWidgetEvent" }, variants },
    ],
    $defs: {
      ...input.$defs,
      UnknownWidgetEvent: { type: "object", properties: { source: { type: "string" } } },
      InlineWidgetEvent: { anyOf: [{ $ref: "#/$defs/WidgetUpdated" }, fallback] },
      KnownWidgetEvent: { anyOf: [{ $ref: "#/$defs/WidgetUpdated" }] },
      WidgetEventWithUnknownSource: fallback,
      NamedWidgetEvent: { anyOf: [{ $ref: "#/$defs/KnownWidgetEvent" }, { $ref: "#/$defs/WidgetEventWithUnknownSource" }] },
    },
  };
  assert.deepEqual(eventBindings(contract).map(({ type, openSource }) => [type, openSource]), [
    ["widget.declared", true],
    ["widget.undeclared", false],
    ["widget.kind", false],
  ]);
});

test("a declared union names a definition of the event contract", () => {
  const event = { ...input.events[0]!, union: { discriminator: "source", unknown: "#/$defs/UnknownWidgetEvent" } };
  assert.throws(() => eventBindings({ ...input, events: [event] }), /Missing definition for #\/\$defs\/UnknownWidgetEvent/);
});

test("the declared union is read from x-photon-union first, then x-photon-extension", () => {
  const current = { discriminator: "source", unknown: "#/$defs/UnknownA", reserved: [] };
  const legacy = { discriminator: "source", fallback: "#/$defs/UnknownB", reserved: [] };
  assert.deepEqual(declaredUnion({ "x-photon-union": current, "x-photon-extension": legacy }),
    { discriminator: "source", unknown: "#/$defs/UnknownA" });
  assert.deepEqual(declaredUnion({ "x-photon-extension": legacy }), { discriminator: "source", unknown: "#/$defs/UnknownB" });
  // ADS-0011: the discriminating property is OpenAPI's, and the extension need not repeat it.
  assert.deepEqual(declaredUnion({ discriminator: { propertyName: "source" }, "x-photon-union": { unknown: "#/$defs/UnknownA" } }),
    { discriminator: "source", unknown: "#/$defs/UnknownA" });
  assert.equal(declaredUnion({ anyOf: [] }), undefined);
  assert.throws(() => declaredUnion({ "x-photon-union": { discriminator: "source" } }), /Invalid open-union declaration/);
});

test("generation rejects a snapshot left behind by a lane pin update", async (context) => {
  const root = await mkdtemp(join(tmpdir(), "photon-reader-pin-"));
  context.after(() => rm(root, { recursive: true, force: true }));
  await writeAtomic(join(root, datedContractPaths(input.apiVersion, "production").events), JSON.stringify(input));
  await assert.rejects(readEventContract(root, input.apiVersion, "production", "1.2.4"), /configured Contracts version/);
});
