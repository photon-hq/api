import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { datedContractPaths } from "./contract-paths.js";
import { eventModelSpec, readEventContract, type EventContract } from "./event-contract.js";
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

test("generation rejects a snapshot left behind by a lane pin update", async (context) => {
  const root = await mkdtemp(join(tmpdir(), "photon-reader-pin-"));
  context.after(() => rm(root, { recursive: true, force: true }));
  await writeAtomic(join(root, datedContractPaths(input.apiVersion, "production").events), JSON.stringify(input));
  await assert.rejects(readEventContract(root, input.apiVersion, "production", "1.2.4"), /configured Contracts version/);
});
