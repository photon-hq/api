import {
  isSpanContextValid,
  SpanKind,
  SpanStatusCode,
  trace,
  type Span,
} from "@opentelemetry/api";

const TRACER_NAME = "@photon-ai/sdk";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function activeTraceParent(): string | undefined {
  const spanContext = trace.getActiveSpan()?.spanContext();
  if (!spanContext || !isSpanContextValid(spanContext)) {
    return undefined;
  }
  const flags = (spanContext.traceFlags & 0xff).toString(16).padStart(2, "0");
  return `00-${spanContext.traceId.toLowerCase()}-${spanContext.spanId.toLowerCase()}-${flags}`;
}

function canAttachTraceParent(event: Record<string, unknown>): boolean {
  if (
    event.otelTraceParent !== undefined ||
    event.parentLifecycleId !== undefined
  ) {
    return false;
  }
  return event.lifecycleId === undefined
    ? event.lifecyclePhase === undefined
    : event.lifecyclePhase === "started";
}

function enrichInsightsInput<Input>(
  operationId: string,
  input: Input | undefined,
): Input | undefined {
  const traceParent = activeTraceParent();
  if (traceParent === undefined || !isRecord(input) || !isRecord(input.body)) {
    return input;
  }
  if (operationId === "ingestInsightsEvent") {
    if (!canAttachTraceParent(input.body)) {
      return input;
    }
    return {
      ...input,
      body: { ...input.body, otelTraceParent: traceParent },
    } as Input;
  }
  if (operationId === "ingestInsightsEvents" && Array.isArray(input.body.events)) {
    const events = input.body.events.map((item: unknown) =>
      isRecord(item) && canAttachTraceParent(item)
        ? { ...item, otelTraceParent: traceParent }
        : item,
    );
    return {
      ...input,
      body: { ...input.body, events },
    } as Input;
  }
  return input;
}

function recordSpanError(span: Span, error: unknown): void {
  if (error instanceof Error) {
    span.recordException(error);
  }
  span.setStatus({
    code: SpanStatusCode.ERROR,
    message: error instanceof Error ? error.message : String(error),
  });
}

function traceSendMessage<Input, Result extends { data: unknown }>(
  input: Input | undefined,
  run: (resolvedInput: Input | undefined) => Promise<Result>,
): Promise<Result> {
  const spaceId =
    isRecord(input) &&
    isRecord(input.body) &&
    typeof input.body.spaceId === "string" &&
    input.body.spaceId.length > 0
      ? input.body.spaceId
      : undefined;

  return trace.getTracer(TRACER_NAME).startActiveSpan(
    "photon.message send",
    {
      kind: SpanKind.PRODUCER,
      attributes: {
        "messaging.system": "photon",
        "messaging.operation.type": "send",
        "messaging.operation.name": "send",
        ...(spaceId !== undefined
          ? {
              "messaging.destination.name": spaceId,
              "gen_ai.conversation.id": spaceId,
            }
          : {}),
      },
    },
    async (span) => {
      try {
        const result = await run(input);
        if (
          isRecord(result.data) &&
          typeof result.data.id === "string" &&
          result.data.id.length > 0
        ) {
          span.setAttribute("messaging.message.id", result.data.id);
        }
        return result;
      } catch (error) {
        recordSpanError(span, error);
        throw error;
      } finally {
        span.end();
      }
    },
  );
}

export function invokeWithTelemetry<Input, Result extends { data: unknown }>(
  enabled: boolean,
  operationId: string,
  input: Input | undefined,
  run: (resolvedInput: Input | undefined) => Promise<Result>,
): Promise<Result> {
  if (!enabled) {
    return run(input);
  }
  if (operationId === "sendMessage") {
    return traceSendMessage(input, run);
  }
  if (
    operationId === "ingestInsightsEvent" ||
    operationId === "ingestInsightsEvents"
  ) {
    return run(enrichInsightsInput(operationId, input));
  }
  return run(input);
}
