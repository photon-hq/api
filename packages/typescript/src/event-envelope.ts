import { EventDecodeError } from "./event-errors.js";

declare const verified: unique symbol;

/** Routing metadata authenticated by a webhook signature or an authenticated socket. */
export interface EventEnvelope {
  readonly id: string;
  readonly type: string;
  readonly apiVersion: string;
  readonly [verified]: true;
}

type EventJson = Readonly<Record<string, unknown>>;
const snapshots = new WeakMap<EventEnvelope, EventJson>();

/**
 * Read an event that arrived over your own authenticated connection to Photon,
 * such as a Socket.IO subscription, as a decoded object, a JSON string, or
 * UTF-8 bytes. This function does not verify signatures; for webhooks, use
 * `verifyWebhook` instead.
 */
export function readEventEnvelope(json: unknown): EventEnvelope {
  try {
    if (json instanceof Uint8Array) {
      json = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(json);
    }
    json = typeof json === "string" ? JSON.parse(json) : structuredClone(json);
  } catch {
    throw new EventDecodeError({ kind: "malformed" }, "Expected a JSON event body");
  }
  if (typeof json !== "object" || json === null || Array.isArray(json)) {
    throw new EventDecodeError({ kind: "malformed" }, "Expected a JSON event object");
  }
  const { id, type, apiVersion } = json as EventJson;
  if (typeof id !== "string" || !id || typeof type !== "string" || !type ||
      typeof apiVersion !== "string" || !apiVersion) {
    throw new EventDecodeError({ kind: "malformed" }, "Expected non-empty event id, type, and apiVersion");
  }
  const envelope = Object.freeze({ id, type, apiVersion }) as EventEnvelope;
  snapshots.set(envelope, json as EventJson);
  return envelope;
}

export function checkedEventJson(envelope: EventEnvelope, expected: string): EventJson {
  const json = snapshots.get(envelope);
  if (!json) throw new EventDecodeError({ kind: "malformed" }, "Expected an authenticated event envelope");
  const actual = envelope.apiVersion;
  if (actual !== expected) {
    throw new EventDecodeError({ kind: "versionMismatch", expected, actual }, `Expected event API version ${expected}, received ${actual}`);
  }
  return json;
}
