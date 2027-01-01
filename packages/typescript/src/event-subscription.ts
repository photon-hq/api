import { readEventEnvelope, type EventEnvelope } from "./event-envelope.js";
import { EventDecodeError, EventStreamError } from "./event-errors.js";
import { ApiVersionRetiredError, InvalidApiVersionError, PhotonError } from "./errors.js";
import { resolveHeaders, type HeaderProvider } from "./transport.js";
import { userAgentHeader } from "./user-agent.js";

const setupTimeoutMs = 10_000;
const maxHeartbeatPartMs = 600_000;
const maxPacketBytes = 16 * 1024 * 1024;
const defaultQueueLimit = 128;
const ackId = "1";

export interface SubscribeOptions {
  projectId: string;
  startSeq?: number;
  queueLimit?: number;
  signal?: AbortSignal;
}

export interface EventDelivery<T> {
  readonly kind: "delivery";
  readonly event: T;
  readonly seq: number;
}

export type EventStreamItem<T> =
  | { readonly kind: "started"; readonly startSeq: number }
  | EventDelivery<T>
  | { readonly kind: "undecodable"; readonly seq: number; readonly error: EventDecodeError };

export interface EventSubscriptions<T> {
  subscribe(options: SubscribeOptions): AsyncIterable<EventStreamItem<T>>;
}

interface ClientTarget {
  baseUrl: string;
  headers?: HeaderProvider;
  userAgent?: string;
  version: string;
}

type ActiveState =
  | { phase: "connecting" }
  | { phase: "joiningNamespace"; heartbeatMs: number }
  | { phase: "awaitingAck"; heartbeatMs: number }
  | { phase: "streaming"; heartbeatMs: number };

type TerminalState =
  | { phase: "closed" }
  | { phase: "failed"; error: PhotonError };

type State = ActiveState | TerminalState;

type Action =
  | { kind: "send"; packet: string; next?: ActiveState }
  | { kind: "subscribed"; next: ActiveState; startSeq: number }
  | { kind: "delivery"; body: unknown; seq: number }
  | { kind: "ignore" };

function terminal(state: State): state is TerminalState {
  return state.phase === "closed" || state.phase === "failed";
}

function protocol(message: string): EventStreamError {
  return new EventStreamError({ kind: "protocol" }, message);
}

function disconnected(cause?: unknown): EventStreamError {
  return new EventStreamError({ kind: "disconnected" }, "Event stream disconnected", cause);
}

function record(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw protocol("Expected a Socket.IO frame object");
  }
  return value as Record<string, unknown>;
}

function frameArgs(json: string): unknown[] {
  const value: unknown = JSON.parse(json);
  if (!Array.isArray(value)) throw protocol("Expected a Socket.IO argument list");
  return value;
}

function positiveInteger(value: unknown, max = Number.MAX_SAFE_INTEGER): value is number {
  return typeof value === "number" && Number.isSafeInteger(value) && value >= 1 && value <= max;
}

function cursor(value: unknown): value is number {
  return value === 0 || positiveInteger(value);
}

function rejection(frame: Record<string, unknown>, requested: string): PhotonError {
  const { reason, supportedVersions, code, message, retryable, retryAfterMs } = frame;
  if (reason === "api_version_invalid" || reason === "api_version_retired") {
    const ErrorClass = reason === "api_version_invalid" ? InvalidApiVersionError : ApiVersionRetiredError;
    return new ErrorClass("Event subscription API version rejected", {
      requested, origin: { kind: "websocket" },
      supportedVersions: Array.isArray(supportedVersions)
        ? supportedVersions.filter((value): value is string => typeof value === "string")
        : [],
    });
  }
  if (typeof code !== "string" || !code || typeof retryable !== "boolean" ||
      (reason != null && typeof reason !== "string") ||
      (retryAfterMs != null && !positiveInteger(retryAfterMs))) {
    return protocol("Invalid event rejection");
  }
  return new EventStreamError(
    {
      kind: "rejected", code, retryable,
      ...(reason != null ? { reason } : {}),
      ...(retryAfterMs != null ? { retryAfterMs } : {}),
    },
    typeof message === "string" ? message : "Event subscription rejected",
  );
}

function advance(packet: string, state: ActiveState, version: string, startSeq: number): Action {
  if (packet === "1" || packet === "41") {
    throw disconnected();
  }
  if (packet.startsWith("44")) {
    throw new EventStreamError({ kind: "connectFailed" }, "Could not join the event namespace");
  }
  if (state.phase !== "connecting" && packet.startsWith("2")) {
    return { kind: "send", packet: `3${packet.slice(1)}` };
  }
  if (state.phase === "connecting" && packet.startsWith("0")) {
    const { pingInterval, pingTimeout } = record(JSON.parse(packet.slice(1)));
    if (!positiveInteger(pingInterval, maxHeartbeatPartMs) ||
        !positiveInteger(pingTimeout, maxHeartbeatPartMs)) {
      throw protocol("Invalid Engine.IO heartbeat");
    }
    return {
      kind: "send", packet: "40",
      next: { phase: "joiningNamespace", heartbeatMs: pingInterval + pingTimeout },
    };
  }
  if (state.phase === "joiningNamespace" && (packet === "40" || packet.startsWith("40{"))) {
    if (packet.length > 2) record(JSON.parse(packet.slice(2)));
    return {
      kind: "send", packet: `42${ackId}${JSON.stringify(["subscribe", { startSeq, apiVersion: version }])}`,
      next: { phase: "awaitingAck", heartbeatMs: state.heartbeatMs },
    };
  }
  if (state.phase === "awaitingAck" && packet.startsWith(`43${ackId}[`)) {
    const [raw] = frameArgs(packet.slice(2 + ackId.length));
    const ack = record(raw);
    if (ack.ok === false) throw rejection(record(ack.error), version);
    if (ack.ok !== true || typeof ack.apiVersion !== "string" || !ack.apiVersion || !cursor(ack.startSeq)) {
      throw protocol("Invalid event subscription acknowledgement");
    }
    if (ack.apiVersion !== version) {
      throw protocol(`Expected subscription API version ${version}, acknowledged ${ack.apiVersion}`);
    }
    return {
      kind: "subscribed", startSeq: ack.startSeq,
      next: { phase: "streaming", heartbeatMs: state.heartbeatMs },
    };
  }
  if ((state.phase === "awaitingAck" || state.phase === "streaming") && packet.startsWith("42[")) {
    const args = frameArgs(packet.slice(2));
    const [name, body, metadata] = args;
    if (typeof name !== "string" || args.length < 2) throw protocol("Invalid Socket.IO event");
    if (name === "delivery_error") {
      const frame = record(body);
      if (frame.fatal != null && typeof frame.fatal !== "boolean") {
        throw protocol("Invalid event error fatal flag");
      }
      if (frame.fatal !== false) throw rejection(frame, version);
    }
    if (name === "delivery") {
      if (state.phase !== "streaming") throw protocol("Delivery before subscription acknowledgement");
      const { seq } = record(metadata);
      if (!positiveInteger(seq)) throw protocol("Expected a positive delivery sequence");
      return { kind: "delivery", body, seq };
    }
    return { kind: "ignore" };
  }
  throw protocol("Unexpected Socket.IO packet");
}

function eventUrl(baseUrl: string, projectId: string): URL {
  const url = new URL(baseUrl);
  if (!(url.protocol === "https:" || url.protocol === "http:") || url.username || url.password) {
    throw new Error("Expected an HTTP API origin without embedded credentials");
  }
  url.protocol = url.protocol === "https:" ? "wss:" : "ws:";
  url.pathname = `/v1/projects/${encodeURIComponent(projectId)}/events/ws`;
  url.search = "EIO=4&transport=websocket";
  url.hash = "";
  return url;
}

async function eventHeaders(client: ClientTarget): Promise<Headers> {
  const headers = await resolveHeaders(client.headers);
  const userAgent = userAgentHeader(client.userAgent);
  if (userAgent !== undefined && !headers.has("user-agent")) headers.set("user-agent", userAgent);
  for (const name of [...headers.keys()]) {
    if (["host", "connection", "upgrade", "content-length", "transfer-encoding"].includes(name) ||
        name.startsWith("sec-websocket-")) headers.delete(name);
  }
  // Deno's WebSocket always sends its own User-Agent and would add ours as a second line.
  if (typeof process !== "undefined" && process.versions?.deno !== undefined) headers.delete("user-agent");
  return headers;
}

function openSocket(url: URL, headers: Headers): WebSocket {
  if (typeof process === "undefined" || !process.versions?.node || typeof WebSocket !== "function") {
    throw new Error("Event subscriptions require the Node.js WebSocket");
  }
  const NodeWebSocket = WebSocket as unknown as new (url: URL, options: { headers: Headers }) => WebSocket;
  return new NodeWebSocket(url, { headers });
}

function send(socket: WebSocket, packet: string): void {
  if (socket.bufferedAmount + Buffer.byteLength(packet) > maxPacketBytes) {
    throw protocol("Socket.IO send buffer limit exceeded");
  }
  if (socket.readyState !== WebSocket.OPEN) {
    throw disconnected();
  }
  try {
    socket.send(packet);
  } catch (error) {
    throw disconnected(error);
  }
}

function decodeDelivery<T>(
  action: Extract<Action, { kind: "delivery" }>, parse: (envelope: EventEnvelope) => T,
): EventStreamItem<T> {
  const { body, seq } = action;
  try {
    return { kind: "delivery", event: parse(readEventEnvelope(body)), seq };
  } catch (error) {
    return {
      kind: "undecodable", seq,
      error: error instanceof EventDecodeError ? error
        : new EventDecodeError({ kind: "malformed" }, "Could not decode the event delivery", error),
    };
  }
}

export async function* subscribe<T>(
  client: ClientTarget, options: SubscribeOptions, parse: (envelope: EventEnvelope) => T,
): AsyncGenerator<EventStreamItem<T>> {
  const { projectId, startSeq = 0, queueLimit = defaultQueueLimit, signal } = options;
  if (signal?.aborted) return;
  if (!projectId || !cursor(startSeq) || !positiveInteger(queueLimit)) {
    throw protocol("Expected a project ID, a nonnegative startSeq, and a positive queueLimit");
  }

  const session: { state: State } = { state: { phase: "connecting" } };
  const queue: EventStreamItem<T>[] = [];
  let socket: WebSocket | undefined;
  let opened = false;
  let notify: (() => void) | undefined;
  let setup: ReturnType<typeof setTimeout> | undefined;
  let heartbeat: ReturnType<typeof setTimeout> | undefined;
  const resetHeartbeat = (ms: number) => {
    clearTimeout(heartbeat);
    heartbeat = setTimeout(() => fail(new EventStreamError({ kind: "timeout" }, "Event stream heartbeat timed out")), ms);
  };
  const finish = (next: State) => {
    if (terminal(session.state)) return;
    session.state = next;
    if (next.phase === "streaming") {
      clearTimeout(setup);
      resetHeartbeat(next.heartbeatMs);
    }
    if (terminal(next)) {
      clearTimeout(setup);
      clearTimeout(heartbeat);
      socket?.close();
    }
    notify?.();
  };
  const fail = (error: unknown) => finish({
    phase: "failed",
    error: error instanceof PhotonError ? error
      : new EventStreamError({ kind: "protocol" }, "Could not read the event stream", error),
  });
  const abort = () => finish({ phase: "closed" });
  const onOpen = () => { opened = true; };
  const onClose = () => fail(disconnected());
  const onError = () => {
    if (opened) onClose();
    else fail(new EventStreamError({ kind: "connectFailed" }, "Could not connect to the event stream"));
  };
  const onMessage = ({ data }: MessageEvent) => {
    const { state } = session;
    if (!socket || terminal(state)) return;
    try {
      if (typeof data !== "string") throw protocol("Expected a text Socket.IO packet");
      if (Buffer.byteLength(data) > maxPacketBytes) throw protocol("Socket.IO packet is too large");
      const action = advance(data, state, client.version, startSeq);
      if (state.phase === "streaming") resetHeartbeat(state.heartbeatMs);
      if (action.kind === "send") {
        if (action.next) finish(action.next);
        send(socket, action.packet);
      } else if (action.kind === "subscribed") {
        queue.push({ kind: "started", startSeq: action.startSeq });
        finish(action.next);
      } else if (action.kind === "delivery") {
        const bufferedDeliveries = queue.length - (queue[0]?.kind === "started" ? 1 : 0);
        if (bufferedDeliveries >= queueLimit) {
          throw new EventStreamError({ kind: "queueFull" }, "Event receive queue is full");
        }
        queue.push(decodeDelivery(action, parse));
        notify?.();
      }
    } catch (error) {
      fail(error);
    }
  };

  signal?.addEventListener("abort", abort, { once: true });
  setup = setTimeout(() => fail(new EventStreamError({ kind: "timeout" }, "Event subscription timed out")), setupTimeoutMs);
  try {
    if (signal?.aborted) return;
    try {
      const url = eventUrl(client.baseUrl, projectId);
      const headers = await Promise.race([
        new Promise<undefined>((resolve) => { notify = () => resolve(undefined); }),
        eventHeaders(client),
      ]);
      notify = undefined;
      if (headers && session.state.phase === "connecting") {
        socket = openSocket(url, headers);
        socket.addEventListener("open", onOpen);
        socket.addEventListener("close", onClose);
        socket.addEventListener("error", onError);
        socket.addEventListener("message", onMessage);
      }
    } catch (error) {
      fail(new EventStreamError({ kind: "connectFailed" }, "Could not prepare event connection", error));
    }
    for (;;) {
      const { state } = session;
      if (state.phase === "closed") return;
      const next = queue.shift();
      if (next) {
        yield next;
      } else if (state.phase === "failed") {
        throw state.error;
      } else {
        await new Promise<void>((resolve) => { notify = resolve; });
        notify = undefined;
      }
    }
  } finally {
    abort();
    signal?.removeEventListener("abort", abort);
    socket?.removeEventListener("open", onOpen);
    socket?.removeEventListener("close", onClose);
    socket?.removeEventListener("error", onError);
    socket?.removeEventListener("message", onMessage);
  }
}
