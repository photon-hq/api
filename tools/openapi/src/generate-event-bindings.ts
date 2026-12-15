import { eventBindings, type EventContract } from "./event-contract.js";

const quote = JSON.stringify;
const header = "Generated from the dated Contracts reader. Do not edit.";

export type EventBindings = ReturnType<typeof eventBindings>;

function modelNames(bindings: EventBindings): string[] {
  return bindings.flatMap(({ variants }) => variants.map(({ model }) => model));
}

export function typescriptEventExports(bindings: EventBindings): string {
  return `export { parseWebhook, parseWebhookEnvelope } from "./events.generated.js";
export type {
  Event,
  KnownEvent,
  ${modelNames(bindings).join(",\n  ")},
} from "./events.generated.js";
import type { Event as DatedEvent } from "./events.generated.js";
import type { EventStreamItem as SubscriptionItem } from "../event-subscription.js";
export type { SubscribeOptions } from "../event-subscription.js";
export type EventStreamItem = SubscriptionItem<DatedEvent>;
`;
}

export function typescriptEventBindings(contract: EventContract): string {
  const events = eventBindings(contract);
  const models = modelNames(events);
  const interfaces = models.map((model) =>
    `export interface ${model} extends Models.${model} { readonly unknown: false }`);
  const rows = events.map(({ type, openSource, variants }) =>
    `  [${quote(type)}, { openSource: ${openSource}, variants: new Map<string | null, ZodType<KnownEvent>>([${variants.map(({ model, source }) =>
      `[${quote(source)}, Schema.z${model}.transform((event): ${model} => ({ ...event, unknown: false }))]`).join(", ")}]) }],`);
  return `// ${header}
import type { ZodType } from "zod";
import type { EventEnvelope } from "../event-envelope.js";
import { readDatedEvent, type Reader, type UnknownEvent } from "../event-reader.js";
import { verifyWebhook, type VerifyWebhookOptions, type WebhookHeaders } from "../webhooks.js";
import { API_VERSION } from "./config.generated.js";
import type * as Models from "./event-models/types.gen.js";
import * as Schema from "./event-models/zod.gen.js";

${interfaces.join("\n")}

export type KnownEvent = ${models.join("\n  | ")};
export type Event = KnownEvent | UnknownEvent<typeof API_VERSION>;

const readers: ReadonlyMap<string, Reader<KnownEvent>> = new Map([
${rows.join("\n")}
]);

export function parseWebhookEnvelope(envelope: EventEnvelope): Event {
  return readDatedEvent(envelope, API_VERSION, readers);
}

export function parseWebhook(body: string | Uint8Array, headers: WebhookHeaders, options: VerifyWebhookOptions): Event {
  return parseWebhookEnvelope(verifyWebhook(body, headers, options));
}
`;
}

export function pythonEventBindings(contract: EventContract): string {
  const events = eventBindings(contract);
  const models = events.flatMap(({ variants }) => variants.map(({ model }) => `models.${model}`));
  const rows = events.map(({ type, openSource, variants }) =>
    `    ${quote(type)}: (${openSource ? "True" : "False"}, {${variants.map(({ model, source }) =>
      `${source === null ? "None" : quote(source)}: models.${model}`).join(", ")}}),`);
  return `# ${header}
from collections.abc import Mapping
from typing import TypeAlias

from .._event_envelope import EventEnvelope
from .._event_reader import UnknownEvent, read_dated_event
from ..webhooks import verify_webhook
from . import event_models_generated as models
from .config_generated import API_VERSION

KnownEvent: TypeAlias = (
    ${models.join("\n    | ")}
)
Event: TypeAlias = KnownEvent | UnknownEvent

READERS: dict[str, tuple[bool, dict[str | None, type[KnownEvent]]]] = {
${rows.join("\n")}
}


def parse_webhook_envelope(envelope: EventEnvelope) -> Event:
    return read_dated_event(envelope, API_VERSION, READERS)


def parse_webhook(body: bytes | str, headers: Mapping[str, str], *, secret: str) -> Event:
    return parse_webhook_envelope(verify_webhook(body, headers, secret=secret))
`;
}

export const pythonEventSubscription = `# ${header}
from collections.abc import AsyncGenerator
from .._event_subscription import EventStreamItem, SubscribeOptions, subscribe
from ..transport import AsyncTransport
from .config_generated import API_VERSION
from .events_generated import Event, parse_webhook_envelope

__all__ = ["EventSubscriptions", "SubscribeOptions"]


class EventSubscriptions:
    def __init__(self, transport: AsyncTransport) -> None:
        self._transport = transport

    def subscribe(self, options: SubscribeOptions) -> AsyncGenerator[EventStreamItem[Event], None]:
        return subscribe(self._transport, options, API_VERSION, parse_webhook_envelope)
`;

export function rustEventBindings(contract: EventContract): string {
  const events = eventBindings(contract);
  const variants = events.flatMap(({ variants }) => variants.map(({ model }) =>
    `    ${model}(Box<event_models::${model}>),`));
  const matches = events.map(({ type, openSource, variants }) => {
    const rows = variants.map(({ model, source }) =>
      `            ${source === null ? "Some(_)" : `Some(${quote(source)})`} => photon_sdk_core::__sdk::decode_event(json).map(|value| Event::${model}(Box::new(value))),`);
    if (!variants.some(({ source }) => source === null)) {
      if (openSource) rows.push("            Some(_) => Ok(unknown()),");
    }
    rows.push('            _ => Err(photon_sdk_core::EventDecodeError::Malformed("unexpected event source")),');
    return `        ${quote(type)} => match source {\n${rows.join("\n")}\n        },`;
  });
  return `// ${header}
#[derive(Debug)]
#[non_exhaustive]
pub enum Event {
${variants.join("\n")}
    Unknown { id: String, r#type: String, api_version: String, raw: serde_json::Value },
}

pub fn parse_webhook(
    body: &[u8],
    headers: &reqwest::header::HeaderMap,
    secret: &photon_sdk_core::WebhookSecret,
) -> Result<Event, photon_sdk_core::WebhookError> {
    Ok(parse_webhook_envelope(&photon_sdk_core::verify_webhook(body, headers, secret)?)?)
}

pub fn parse_webhook_envelope(envelope: &photon_sdk_core::EventEnvelope) -> Result<Event, photon_sdk_core::EventDecodeError> {
    let json = photon_sdk_core::__sdk::checked_event_json(envelope, API_VERSION)?;
    let source = json.get("source").and_then(serde_json::Value::as_str).filter(|source| !source.is_empty());
    let unknown = || Event::Unknown {
        id: envelope.id().to_owned(), r#type: envelope.event_type().to_owned(),
        api_version: envelope.api_version().to_owned(), raw: json.clone()
    };
    match envelope.event_type() {
${matches.join("\n")}
        _ => Ok(unknown()),
    }
}

#[cfg(feature = "events")]
pub use photon_sdk_core::__sdk::SubscribeOptions;

#[cfg(feature = "events")]
impl Client {
    /// Subscribe to the dated event feed. The first item on success is the acknowledged cursor.
    pub fn subscribe_events(&self, options: SubscribeOptions) -> impl futures_util::Stream<Item = Result<photon_sdk_core::EventStreamItem<Event>, photon_sdk_core::EventStreamError>> + use<> {
        photon_sdk_core::__sdk::subscribe_events(self.core().clone(), options, API_VERSION, parse_webhook_envelope)
    }
}
`;
}
