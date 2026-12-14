// Requires operations: sendMessage
import assert from "node:assert/strict";
import { AsyncLocalStorage } from "node:async_hooks";
import test, { type TestContext } from "node:test";
import {
  context,
  ROOT_CONTEXT,
  SpanKind,
  SpanStatusCode,
  trace,
  TraceFlags,
  type Attributes,
  type AttributeValue,
  type Context,
  type ContextManager,
  type Span,
  type SpanContext,
  type SpanOptions,
  type SpanStatus,
  type Tracer,
  type TracerProvider,
} from "@opentelemetry/api";
import { ApiError } from "../src/index.js";
import { invokeWithTelemetry } from "../src/telemetry.js";
import { Photon, sendMessageOperations, type SendContent } from "./entry.generated.js";
import { MESSAGE_ID, PROJECT_ID, SEND_INPUT, SENDER_ID, SPACE_ID, sentMessageResponse } from "./telemetry-message-fixture.js";

class AsyncHooksContextManager implements ContextManager {
  readonly #storage = new AsyncLocalStorage<Context>();

  active(): Context {
    return this.#storage.getStore() ?? ROOT_CONTEXT;
  }

  with<A extends unknown[], F extends (...args: A) => ReturnType<F>>(
    ctx: Context,
    fn: F,
    thisArg?: ThisParameterType<F>,
    ...args: A
  ): ReturnType<F> {
    return this.#storage.run(ctx, () => fn.apply(thisArg, args));
  }

  bind<T>(ctx: Context, target: T): T {
    if (typeof target !== "function") {
      return target;
    }
    const bound = (...args: unknown[]) =>
      this.#storage.run(ctx, () =>
        (target as (...inner: unknown[]) => unknown)(...args),
      );
    return bound as T;
  }

  enable(): this {
    return this;
  }

  disable(): this {
    this.#storage.disable();
    return this;
  }
}

class RecordedSpan implements Span {
  readonly tracerName: string;
  name: string;
  readonly kind: SpanKind;
  readonly attributes: Record<string, AttributeValue> = {};
  readonly parentSpanId: string | undefined;
  readonly exceptions: unknown[] = [];
  status: SpanStatus = { code: SpanStatusCode.UNSET };
  ended = false;
  readonly #spanContext: SpanContext;

  constructor(
    tracerName: string,
    name: string,
    spanContext: SpanContext,
    parentSpanId: string | undefined,
    options?: SpanOptions,
  ) {
    this.tracerName = tracerName;
    this.name = name;
    this.#spanContext = spanContext;
    this.parentSpanId = parentSpanId;
    this.kind = options?.kind ?? SpanKind.INTERNAL;
    if (options?.attributes) {
      this.setAttributes(options.attributes);
    }
  }

  spanContext(): SpanContext {
    return this.#spanContext;
  }

  setAttribute(key: string, value: AttributeValue): this {
    if (!this.ended) {
      this.attributes[key] = value;
    }
    return this;
  }

  setAttributes(attributes: Attributes): this {
    for (const [key, value] of Object.entries(attributes)) {
      if (value !== undefined) {
        this.setAttribute(key, value);
      }
    }
    return this;
  }

  addEvent(): this {
    return this;
  }

  addLink(): this {
    return this;
  }

  addLinks(): this {
    return this;
  }

  setStatus(status: SpanStatus): this {
    if (!this.ended) {
      this.status = status;
    }
    return this;
  }

  updateName(name: string): this {
    if (!this.ended) {
      this.name = name;
    }
    return this;
  }

  end(): void {
    this.ended = true;
  }

  isRecording(): boolean {
    return !this.ended;
  }

  recordException(exception: unknown): void {
    if (!this.ended) {
      this.exceptions.push(exception);
    }
  }
}

function installTelemetry(t: TestContext, traceFlags = TraceFlags.SAMPLED): {
  spans: RecordedSpan[];
  tracer: Tracer;
} {
  trace.disable();
  context.disable();
  const spans: RecordedSpan[] = [];
  let nextId = 1;
  const contextManager = new AsyncHooksContextManager().enable();
  context.setGlobalContextManager(contextManager);

  const makeTracer = (tracerName: string): Tracer => ({
    startSpan(name: string, options?: SpanOptions, ctx = context.active()): Span {
      const parent = options?.root ? undefined : trace.getSpan(ctx)?.spanContext();
      const seq = (nextId++).toString(16);
      const span = new RecordedSpan(
        tracerName,
        name,
        {
          traceId: parent?.traceId ?? seq.padStart(32, "a"),
          spanId: seq.padStart(16, "b"),
          traceFlags: parent?.traceFlags ?? traceFlags,
        },
        parent?.spanId,
        options,
      );
      spans.push(span);
      return span;
    },
    startActiveSpan<F extends (span: Span) => unknown>(
      name: string,
      optionsOrFn: SpanOptions | F,
      ctxOrFn?: Context | F,
      maybeFn?: F,
    ): ReturnType<F> {
      const options = typeof optionsOrFn === "function" ? undefined : optionsOrFn;
      const parentCtx =
        typeof optionsOrFn === "function" || typeof ctxOrFn === "function"
          ? context.active()
          : (ctxOrFn ?? context.active());
      const fn = (
        typeof optionsOrFn === "function"
          ? optionsOrFn
          : typeof ctxOrFn === "function"
            ? ctxOrFn
            : maybeFn
      ) as F;
      const span = this.startSpan(name, options, parentCtx);
      return context.with(trace.setSpan(parentCtx, span), () => fn(span)) as ReturnType<F>;
    },
  });

  const provider: TracerProvider = {
    getTracer(name: string): Tracer {
      return makeTracer(name);
    },
  };
  trace.setGlobalTracerProvider(provider);
  t.after(() => {
    trace.disable();
    context.disable();
  });
  return { spans, tracer: trace.getTracer("app-test") };
}

test("telemetry is a pure no-op when OpenTelemetry is unconfigured", async () => {
  trace.disable();
  context.disable();
  const photon = new Photon({
    strictResponseValidation: true,
    retry: false,
    fetch: async () => sentMessageResponse(),
  });
  const sent = await photon.projects.sendMessage(SEND_INPUT);
  assert.equal(sent.id, MESSAGE_ID);

  const original = {
    path: { projectId: PROJECT_ID },
    body: {
      eventId: "evt_00000000000000000000000001",
      eventName: "order.created",
      occurredAt: "2026-01-01T00:00:00.000Z",
    },
  };
  const captured = await invokeWithTelemetry(
    true,
    "ingestInsightsEvent",
    sendMessageOperations,
    original,
    async (resolved) => ({ data: resolved }),
  );
  assert.equal(captured.data, original);
  assert.equal("otelTraceParent" in original.body, false);
});

test("sendMessage attaches standard OTel messaging attributes with zero photon.* keys", async (t) => {
  const { spans, tracer } = installTelemetry(t);
  const activeSpanIdsDuringFetch: Array<string | undefined> = [];
  const photon = new Photon({
    strictResponseValidation: true,
    retry: false,
    fetch: async () => {
      activeSpanIdsDuringFetch.push(trace.getActiveSpan()?.spanContext().spanId);
      return sentMessageResponse();
    },
  });

  await tracer.startActiveSpan("agent.turn", async (parentSpan) => {
    const sent = await photon.projects.sendMessage(SEND_INPUT);
    assert.equal(sent.id, MESSAGE_ID);
    const raw = await photon.raw.projects.sendMessage(SEND_INPUT);
    assert.equal(raw.data.id, MESSAGE_ID);
    assert.equal(raw.status, 202);
    parentSpan.end();
  });

  assert.equal(spans.length, 3);
  const [parent, dataSpan, rawSpan] = spans;
  for (const sendSpan of [dataSpan!, rawSpan!]) {
    assert.equal(sendSpan.tracerName, "@photon-ai/sdk");
    assert.equal(sendSpan.name, "send");
    assert.equal(sendSpan.kind, SpanKind.PRODUCER);
    assert.equal(sendSpan.ended, true);
    assert.equal(sendSpan.spanContext().traceId, parent!.spanContext().traceId);
    assert.equal(sendSpan.parentSpanId, parent!.spanContext().spanId);
    assert.deepEqual(sendSpan.attributes, {
      "messaging.system": "photon",
      "messaging.operation.type": "send",
      "messaging.operation.name": "send",
      "messaging.destination.name": SPACE_ID,
      "gen_ai.conversation.id": SPACE_ID,
      "messaging.message.id": MESSAGE_ID,
    });
    assert.deepEqual(
      Object.keys(sendSpan.attributes).filter((key) => key.startsWith("photon.")),
      [],
    );
  }
  assert.deepEqual(activeSpanIdsDuringFetch, [
    dataSpan!.spanContext().spanId,
    rawSpan!.spanContext().spanId,
  ]);
});

test("sendMessage names the span after what the content does", async (t) => {
  const cases: ReadonlyArray<readonly [SendContent, string]> = [
    [{ type: "text", format: "plain", text: "Hello" }, "send"],
    [
      {
        type: "group",
        parts: [
          { type: "text", format: "plain", text: "Hello" },
          { type: "sticker", attachmentId: "pho_att_00000000000000000000000001" },
        ],
      },
      "send",
    ],
    [
      {
        type: "group",
        parts: [
          { type: "reaction", reaction: "👍" },
          { type: "text", format: "plain", text: "Hello" },
        ],
      },
      "send",
    ],
    [
      {
        type: "group",
        parts: [
          { type: "reaction", reaction: "👍" },
          { type: "reaction", reaction: "❤️" },
        ],
      },
      "react",
    ],
    [
      {
        type: "group",
        parts: [
          { type: "reaction", reaction: "👍" },
          { type: "typing", active: false },
        ],
      },
      "_OTHER",
    ],
    [{ type: "reaction", reaction: "👍" }, "react"],
    [{ type: "poll.vote", optionIds: ["opt_1"] }, "vote"],
    [{ type: "message.read" }, "mark_read"],
    [{ type: "message.delete" }, "delete"],
    [{ type: "typing", active: true }, "typing"],
    [{ type: "profile" }, "share_profile"],
  ];
  const { spans } = installTelemetry(t);
  const photon = new Photon({
    strictResponseValidation: true,
    retry: false,
    fetch: async () => sentMessageResponse(),
  });

  for (const [content] of cases) {
    await photon.projects.sendMessage({
      ...SEND_INPUT,
      body: { ...SEND_INPUT.body, content },
    });
  }

  assert.deepEqual(
    spans.map((span) => [span.name, span.attributes["messaging.operation.name"]]),
    cases.map(([, operationName]) => [operationName, operationName]),
  );
  for (const span of spans) {
    assert.equal(span.kind, SpanKind.PRODUCER);
    assert.equal(span.attributes["messaging.operation.type"], "send");
    assert.equal(span.attributes["messaging.message.id"], MESSAGE_ID);
  }
});

test("sendMessage records content the SDK cannot name as _OTHER, never send", async (t) => {
  const { spans } = installTelemetry(t);
  const contents: unknown[] = [
    { type: "contact", name: "Ada" },
    { type: "group", parts: [{ type: "contact", name: "Ada" }] },
    { type: "group", parts: [] },
    { type: "group" },
    {},
    undefined,
  ];

  for (const content of contents) {
    await invokeWithTelemetry(
      true,
      "sendMessage",
      sendMessageOperations,
      { body: { spaceId: SPACE_ID, senderId: SENDER_ID, content } },
      async () => ({ data: { id: MESSAGE_ID } }),
    );
  }

  assert.deepEqual(
    spans.map((span) => [span.name, span.attributes["messaging.operation.name"]]),
    contents.map(() => ["_OTHER", "_OTHER"]),
  );
});

test("sendMessage uses the invoking date's operation table", async (t) => {
  const { spans } = installTelemetry(t);
  const body = { ...SEND_INPUT.body, content: { type: "reaction", reaction: "👍" } };
  for (const operations of [{ text: "send" }, sendMessageOperations]) {
    await invokeWithTelemetry(true, "sendMessage", operations, { body },
      async () => ({ data: { id: MESSAGE_ID } }));
  }
  assert.deepEqual(spans.map((span) => span.name), ["_OTHER", "react"]);
});

test("sendMessage records span error status and ends the span on failure", async (t) => {
  const { spans } = installTelemetry(t);
  const photon = new Photon({
    strictResponseValidation: true,
    retry: false,
    fetch: async () =>
      Response.json(
        {
          code: "FORBIDDEN",
          detail: "Project key lacks messages:write",
          status: 403,
          title: "Forbidden",
          type: "https://photon.codes/docs/problems/forbidden",
        },
        { status: 403, headers: { "content-type": "application/problem+json" } },
      ),
  });

  await assert.rejects(photon.projects.sendMessage(SEND_INPUT), ApiError);
  assert.equal(spans.length, 1);
  assert.equal(spans[0]!.ended, true);
  assert.equal(spans[0]!.status.code, SpanStatusCode.ERROR);
  assert.match(spans[0]!.status.message ?? "", /messages:write/);
  assert.equal(spans[0]!.exceptions.length, 1);
  assert.equal(spans[0]!.attributes["messaging.message.id"], undefined);
});

test("ingestInsightsEvent and ingestInsightsEvents populate otelTraceParent when omitted", async (t) => {
  const { tracer } = installTelemetry(t, TraceFlags.NONE);

  await tracer.startActiveSpan("agent.step", async (activeSpan) => {
    const expectedTraceParent = `00-${activeSpan.spanContext().traceId}-${activeSpan.spanContext().spanId}-00`;

    const pointInput = {
      path: { projectId: PROJECT_ID },
      body: {
        eventId: "evt_00000000000000000000000001",
        eventName: "tool.invoked",
        occurredAt: "2026-01-01T00:00:00.000Z",
      },
    };
    const enrichedPoint = await invokeWithTelemetry(
      true,
      "ingestInsightsEvent",
      sendMessageOperations,
      pointInput,
      async (resolved) => ({ data: resolved }),
    );
    assert.equal("otelTraceParent" in pointInput.body, false);
    assert.deepEqual(enrichedPoint.data, {
      path: { projectId: PROJECT_ID },
      body: {
        ...pointInput.body,
        otelTraceParent: expectedTraceParent,
      },
    });

    const explicitTraceParent =
      "00-11111111111111111111111111111111-2222222222222222-01";
    const batchInput = {
      path: { projectId: PROJECT_ID },
      body: {
        events: [
          {
            eventId: "evt_00000000000000000000000002",
            eventName: "step.point",
            occurredAt: "2026-01-01T00:00:00.000Z",
          },
          {
            eventId: "evt_00000000000000000000000003",
            eventName: "step.lifecycle",
            lifecycleId: "lc_00000000000000000000000001",
            lifecyclePhase: "started",
            occurredAt: "2026-01-01T00:00:00.000Z",
          },
          {
            eventId: "evt_00000000000000000000000004",
            eventName: "step.lifecycle",
            lifecycleId: "lc_00000000000000000000000001",
            lifecyclePhase: "ended",
            occurredAt: "2026-01-01T00:00:01.000Z",
          },
          {
            eventId: "evt_00000000000000000000000005",
            eventName: "step.explicit-trace",
            occurredAt: "2026-01-01T00:00:00.000Z",
            otelTraceParent: explicitTraceParent,
          },
          {
            eventId: "evt_00000000000000000000000006",
            eventName: "step.explicit-parent",
            occurredAt: "2026-01-01T00:00:00.000Z",
            parentLifecycleId: "lc_00000000000000000000000099",
          },
        ],
      },
    };

    const enrichedBatch = await invokeWithTelemetry(
      true,
      "ingestInsightsEvents",
      sendMessageOperations,
      batchInput,
      async (resolved) => ({ data: resolved }),
    );
    const events = enrichedBatch.data!.body.events;
    assert.equal(
      (events[0] as Record<string, unknown>).otelTraceParent,
      expectedTraceParent,
    );
    assert.equal(
      (events[1] as Record<string, unknown>).otelTraceParent,
      expectedTraceParent,
    );
    assert.equal(
      "otelTraceParent" in (events[2] as Record<string, unknown>),
      false,
    );
    assert.equal(
      (events[3] as Record<string, unknown>).otelTraceParent,
      explicitTraceParent,
    );
    assert.equal(
      "otelTraceParent" in (events[4] as Record<string, unknown>),
      false,
    );
    assert.equal("otelTraceParent" in batchInput.body.events[0]!, false);
    activeSpan.end();
  });
});

test("telemetry: false disables SDK spans and traceparent injection", async (t) => {
  const { spans, tracer } = installTelemetry(t);
  const photon = new Photon({
    strictResponseValidation: true,
    retry: false,
    telemetry: false,
    fetch: async () => sentMessageResponse(),
  });

  await tracer.startActiveSpan("caller.span", async (activeSpan) => {
    const sent = await photon.projects.sendMessage(SEND_INPUT);
    assert.equal(sent.id, MESSAGE_ID);

    const eventInput = {
      path: { projectId: PROJECT_ID },
      body: {
        eventId: "evt_00000000000000000000000007",
        eventName: "order.created",
        occurredAt: "2026-01-01T00:00:00.000Z",
      },
    };
    const result = await invokeWithTelemetry(
      false,
      "ingestInsightsEvent",
      sendMessageOperations,
      eventInput,
      async (resolved) => ({ data: resolved }),
    );
    assert.equal(result.data, eventInput);
    activeSpan.end();
  });

  assert.equal(spans.length, 1);
  assert.equal(spans[0]!.name, "caller.span");
});
