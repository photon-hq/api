import {
  isSpanContextValid,
  SpanKind,
  SpanStatusCode,
  trace,
  type Span,
} from "@opentelemetry/api";

export type SendMessageOperations = Readonly<Record<string, string>>;

const TRACER_NAME = "@photon-ai/sdk";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

// Like OpenTelemetry's `_OTHER` HTTP method: a value the SDK cannot name is
// never recorded as "send", which consumers read as a message.
const OTHER_OPERATION = "_OTHER";

// sendMessage stores every content type as a Message, but only "send" puts a
// message in front of people. The generated table names what each type does;
// a group is "from_parts".
function sendOperationName(content: unknown, sendMessageOperations: SendMessageOperations): string {
  const type = isRecord(content) ? content.type : undefined;
  const operation =
    typeof type === "string" && Object.hasOwn(sendMessageOperations, type)
      ? sendMessageOperations[type]
      : undefined;
  if (operation === "from_parts") {
    return groupOperationName(isRecord(content) ? content.parts : undefined, sendMessageOperations);
  }
  return operation ?? OTHER_OPERATION;
}

// A group sends a message when any part does; otherwise it does what all of
// its parts do.
function groupOperationName(parts: unknown, sendMessageOperations: SendMessageOperations): string {
  if (!Array.isArray(parts)) {
    return OTHER_OPERATION;
  }
  const names = new Set(parts.map((part) => sendOperationName(part, sendMessageOperations)));
  if (names.has("send")) {
    return "send";
  }
  const [only] = names;
  return names.size === 1 && only !== undefined ? only : OTHER_OPERATION;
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
  sendMessageOperations: SendMessageOperations,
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
  const operationName = sendOperationName(
    isRecord(input) && isRecord(input.body) ? input.body.content : undefined,
    sendMessageOperations,
  );

  // OpenTelemetry names a messaging span "{operation} {destination}" and leaves
  // out a destination with unbounded values, such as a Space ID.
  return trace.getTracer(TRACER_NAME).startActiveSpan(
    operationName,
    {
      kind: SpanKind.PRODUCER,
      attributes: {
        "messaging.system": "photon",
        "messaging.operation.type": "send",
        "messaging.operation.name": operationName,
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
  sendMessageOperations: SendMessageOperations,
  input: Input | undefined,
  run: (resolvedInput: Input | undefined) => Promise<Result>,
): Promise<Result> {
  if (!enabled) {
    return run(input);
  }
  if (operationId === "sendMessage") {
    return traceSendMessage(sendMessageOperations, input, run);
  }
  if (
    operationId === "ingestInsightsEvent" ||
    operationId === "ingestInsightsEvents"
  ) {
    return run(enrichInsightsInput(operationId, input));
  }
  return run(input);
}
