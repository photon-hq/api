import { PhotonError } from "./errors.js";

interface Malformed { readonly kind: "malformed"; }
interface VersionMismatch {
  readonly kind: "versionMismatch";
  readonly expected: string;
  readonly actual: string;
}
interface MalformedError extends PhotonError, Malformed {}
interface VersionMismatchError extends PhotonError, VersionMismatch {}

export type EventDecodeError = MalformedError | VersionMismatchError;

interface DecodeErrorConstructor {
  new (failure: Malformed | VersionMismatch, message: string, cause?: unknown): EventDecodeError;
}

export const EventDecodeError = class EventDecodeError extends PhotonError {
  declare readonly kind: (Malformed | VersionMismatch)["kind"];

  constructor(failure: Malformed | VersionMismatch, message: string, cause?: unknown) {
    super(message, { cause });
    Object.assign(this, failure);
  }
} as DecodeErrorConstructor;

interface ConnectFailed { readonly kind: "connectFailed"; }
interface Timeout { readonly kind: "timeout"; }
interface Disconnected { readonly kind: "disconnected"; }
interface Protocol { readonly kind: "protocol"; }
interface QueueFull { readonly kind: "queueFull"; }
interface Rejected {
  readonly kind: "rejected";
  readonly code: string;
  readonly retryable: boolean;
  readonly retryAfterMs?: number;
  readonly reason?: string;
}
interface ConnectFailedError extends PhotonError, ConnectFailed {}
interface TimeoutError extends PhotonError, Timeout {}
interface DisconnectedError extends PhotonError, Disconnected {}
interface ProtocolError extends PhotonError, Protocol {}
interface QueueFullError extends PhotonError, QueueFull {}
interface RejectedError extends PhotonError, Rejected {}

type StreamFailure = ConnectFailed | Timeout | Disconnected | Protocol | QueueFull | Rejected;
export type EventStreamError = ConnectFailedError | TimeoutError | DisconnectedError |
  ProtocolError | QueueFullError | RejectedError;

interface StreamErrorConstructor {
  new (failure: StreamFailure, message: string, cause?: unknown): EventStreamError;
}

export const EventStreamError = class EventStreamError extends PhotonError {
  declare readonly kind: StreamFailure["kind"];

  constructor(failure: StreamFailure, message: string, cause?: unknown) {
    super(message, { cause });
    Object.assign(this, failure);
  }
} as StreamErrorConstructor;
