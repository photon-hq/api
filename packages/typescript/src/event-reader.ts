import type { ZodType } from "zod";
import { checkedEventJson, type EventEnvelope } from "./event-envelope.js";
import { EventDecodeError } from "./event-errors.js";

export interface UnknownEvent<Date extends string> {
  readonly id: string;
  readonly type: string;
  readonly apiVersion: Date;
  readonly unknown: true;
  readonly raw: Readonly<Record<string, unknown>>;
}

export interface Reader<T> {
  readonly openSource: boolean;
  readonly variants: ReadonlyMap<string | null, ZodType<T>>;
}

export function readDatedEvent<Date extends string, T>(
  envelope: EventEnvelope,
  date: Date,
  readers: ReadonlyMap<string, Reader<T>>,
): T | UnknownEvent<Date> {
  const json = checkedEventJson(envelope, date);
  const reader = readers.get(envelope.type);
  if (reader) {
    if (typeof json.source !== "string" || !json.source) {
      throw new EventDecodeError({ kind: "malformed" }, "Expected event source");
    }
    const model = reader.variants.get(json.source) ?? reader.variants.get(null);
    if (model) {
      const parsed = model.safeParse(json);
      if (!parsed.success) throw new EventDecodeError({ kind: "malformed" }, "Invalid event payload", parsed.error);
      return parsed.data;
    }
    if (!reader.openSource) throw new EventDecodeError({ kind: "malformed" }, "Unexpected event source");
  }
  return { id: envelope.id, type: envelope.type, apiVersion: date, unknown: true, raw: structuredClone(json) };
}
