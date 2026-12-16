import assert from "node:assert/strict";
import test from "node:test";
import { EventDecodeError, readEventEnvelope } from "../src/index.js";
import { parseWebhookEnvelope, TEST_API_VERSION } from "./entry.generated.js";

// No dated SDK knows this event type, so the tests hold whatever the event contract says.
const future = { id: "evt_1", type: "future.event", apiVersion: TEST_API_VERSION, data: { count: 7 } };

test("reads an authenticated object, JSON string, or UTF-8 bytes", () => {
  const json = JSON.stringify(future);
  for (const input of [future, json, new TextEncoder().encode(json)]) {
    const envelope = readEventEnvelope(input);
    assert.equal(envelope.id, future.id);
    const event = parseWebhookEnvelope(envelope);
    assert.ok(event.unknown);
    assert.deepEqual(event.raw, future);
  }
});

test("rejects malformed JSON, non-objects, and missing routing fields", () => {
  const { id, type, apiVersion } = future;
  for (const input of [null, [], "{", "42", new Uint8Array([255]), { type, apiVersion }, { id, apiVersion }, { id, type }]) {
    assert.throws(() => readEventEnvelope(input),
      (error) => error instanceof EventDecodeError && error.kind === "malformed");
  }
});

test("only the dated parser rejects a different API date", () => {
  const envelope = readEventEnvelope({ ...future, apiVersion: "2099-01-01" });
  assert.throws(() => parseWebhookEnvelope(envelope),
    (error) => error instanceof EventDecodeError && error.kind === "versionMismatch" &&
      error.expected === TEST_API_VERSION && error.actual === "2099-01-01");
});

test("unknown events retain the payload as received", () => {
  const payload = { ...future, data: { count: 7 } };
  const envelope = readEventEnvelope(payload);
  payload.data.count = 8;
  const event = parseWebhookEnvelope(envelope);
  assert.ok(event.unknown);
  assert.deepEqual(event.raw, { ...payload, data: { count: 7 } });
});
