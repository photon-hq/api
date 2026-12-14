import assert from "node:assert/strict";
import test from "node:test";
import { EventStreamError } from "../src/event-errors.js";
import { subscribe } from "../src/event-subscription.js";
import type { HeaderValues } from "../src/transport.js";

const pendingHeaders = () => new Promise<HeaderValues>(() => {});
const target = { baseUrl: "http://127.0.0.1:1", version: "2026-07-01" };

test("the setup deadline applies while client headers are pending", async (context) => {
  context.mock.timers.enable({ apis: ["setTimeout"] });
  const stream = subscribe({ ...target, headers: pendingHeaders }, { projectId: "fixture" }, (event) => event);
  const next = stream.next();
  context.mock.timers.tick(10_000);
  await assert.rejects(next, (error) => error instanceof EventStreamError && error.kind === "timeout");
});

test("an abort during client header resolution closes without waiting for credentials", async () => {
  const stop = new AbortController();
  const stream = subscribe({
    ...target,
    headers: () => {
      stop.abort();
      return pendingHeaders();
    },
  }, { projectId: "fixture", signal: stop.signal }, (event) => event);
  assert.deepEqual(await stream.next(), { done: true, value: undefined });
});
