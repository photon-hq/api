import { ZodError, type ZodType } from "zod";
import {
  ApiError,
  ApiVersionRetiredError,
  InvalidApiVersionError,
  ResponseValidationError,
  TransportError,
} from "./errors.js";
import { loosen } from "./validation.js";
import {
  attemptsMade,
  IDEMPOTENT_OPERATION_HEADER,
  idempotencyKeySent,
  type HeaderProvider,
  type RetryOptions,
} from "./transport.js";
import { invokeWithTelemetry, type SendMessageOperations } from "./telemetry.js";
import { multipartRelated } from "./uploads.js";

export interface PhotonOptions {
  baseUrl?: string;
  fetch?: typeof globalThis.fetch;
  headers?: HeaderProvider;
  timeoutMs?: number;
  retry?: RetryOptions | false;
  /**
   * Your application's product tokens, such as `myapp/1.2.3`, sent in front
   * of the SDK's own in the User-Agent header. Browsers keep their own
   * User-Agent, so it is not sent there, and Deno keeps its own on the event
   * WebSocket. A `User-Agent` in `headers` replaces the whole value.
   */
  userAgent?: string;
  /**
   * Reject a successful response whose body does not match this SDK's schema
   * with a `ResponseValidationError`. By default such a response is returned,
   * read as far as the schema allows: a member the response leaves out is
   * `undefined` and a member of another type keeps the API's value, whatever
   * the type says.
   */
  strictResponseValidation?: boolean;
  /**
   * Emit OpenTelemetry spans and attach the active trace context when a global
   * `TracerProvider` is registered (default `true`). Pass `false` to disable
   * SDK telemetry.
   */
  telemetry?: boolean;
}

interface HeyApiResult {
  data?: unknown;
  error?: unknown;
  request?: Request;
  response?: Response;
}

export interface RequestOptions {
  signal?: AbortSignal;
  headers?: HeadersInit;
}

export interface RawResponse<T> {
  data: T;
  status: number;
  headers: Headers;
  requestId?: string;
  readonly photonVersion?: string;
}

export type SdkFunction = (options: any) => any;
export type OutputSchemas<Output> = Readonly<Record<string, ZodType<Output>>>;
export type OperationMedia = Record<string, {
  request?: string;
  rawRequest?: true;
  fileUpload?: true;
  idempotent?: true;
  responses: string[];
  accept: string[];
  responseKinds: Record<string, "binary" | "json" | "empty">;
}>;

export class RpcInvoker {
  readonly #apiVersion: string;

  readonly #strictResponseValidation: boolean;

  readonly #telemetry: boolean;

  constructor(
    private readonly client: unknown,
    private readonly mediaTypes: OperationMedia,
    private readonly sendMessageOperations: SendMessageOperations,
    options: Pick<PhotonOptions, "strictResponseValidation" | "telemetry"> & { apiVersion: string },
  ) {
    this.#apiVersion = options.apiVersion;
    this.#strictResponseValidation = options.strictResponseValidation ?? false;
    this.#telemetry = options.telemetry ?? true;
  }

  async data<Input, Output>(
    operationId: string,
    sdkFunction: SdkFunction,
    outputSchemas: OutputSchemas<Output>,
    input: Input | undefined,
    requestOptions: RequestOptions | undefined,
  ): Promise<Output> {
    return (await this.raw(operationId, sdkFunction, outputSchemas, input, requestOptions)).data;
  }

  raw<Input, Output>(
    operationId: string,
    sdkFunction: SdkFunction,
    outputSchemas: OutputSchemas<Output>,
    input: Input | undefined,
    requestOptions: RequestOptions | undefined,
  ): Promise<RawResponse<Output>> {
    return invokeWithTelemetry(this.#telemetry, operationId, this.sendMessageOperations, input, (resolvedInput) =>
      this.#execute(operationId, sdkFunction, outputSchemas, resolvedInput, requestOptions),
    );
  }

  async #execute<Input, Output>(
    operationId: string,
    sdkFunction: SdkFunction,
    outputSchemas: OutputSchemas<Output>,
    input: Input | undefined,
    requestOptions: RequestOptions | undefined,
  ): Promise<RawResponse<Output>> {
    // The input's types carry the contract; the service validates values.
    const data = (input ?? {}) as Record<string, unknown>;
    const declaredHeaders = data.headers as
      | Record<string, string | undefined>
      | undefined;
    const headers = new Headers(requestOptions?.headers);
    for (const [name, value] of Object.entries(declaredHeaders ?? {})) {
      if (value !== undefined) {
        const wireName = name === "idempotencyKey" ? "Idempotency-Key" : name;
        if (wireName.toLowerCase() === "idempotency-key" && value === "") {
          continue;
        }
        headers.set(wireName, value);
      }
    }
    const media = this.mediaTypes[operationId];
    if (media?.idempotent) headers.set(IDEMPOTENT_OPERATION_HEADER, "1");
    if (media?.request) headers.set("Content-Type", media.request);
    if (media?.accept.length) headers.set("Accept", media.accept.join(", "));
    const sdkInput = { ...data };
    delete sdkInput.headers;
    if (media?.fileUpload) {
      const upload = await multipartRelated(
        sdkInput.body,
        sdkInput.metadata as { readonly [key: string]: unknown } | undefined,
      );
      headers.set("Content-Type", upload.contentType);
      sdkInput.body = upload.body;
      delete sdkInput.metadata;
    }

    // The SDK function returns a failed decode as `error` with its response
    // (throwOnError is off), so validation failures are handled below.
    const result = (await sdkFunction({
      ...sdkInput,
      ...(media?.rawRequest || media?.fileUpload ? { bodySerializer: null } : {}),
      client: this.client,
      headers: Object.fromEntries(headers),
      signal: requestOptions?.signal,
      // Defer successful decoding so each status uses its declared
      // representation, never the response's Content-Type.
      ...(media ? { parseAs: "stream" } : {}),
    })) as HeyApiResult;

    if (!result?.response) {
      // A failure before or while reading the response, or a cancellation:
      // a TransportError naming the operation, with the underlying cause.
      const error = result?.error;
      throw new TransportError(
        error instanceof TransportError ? error.message : "Photon request failed",
        {
          cause: error instanceof TransportError ? error.cause : error,
          operationId,
          requestId: error instanceof TransportError ? error.requestId : undefined,
          photonVersion: error instanceof TransportError ? error.photonVersion : undefined,
          idempotencyKey:
            error instanceof TransportError ? error.idempotencyKey : undefined,
          attempts: error instanceof TransportError ? error.attempts : undefined,
        },
      );
    }

    const requestId = result.response.headers.get("x-request-id") ?? undefined;
    const photonVersion = result.response.headers.get("Photon-Version") ?? undefined;
    const idempotencyKey = idempotencyKeySent(result.response);
    const status = result.response.status;
    if (result.error !== undefined && !result.response.ok &&
      media?.responseKinds[String(status)] === "empty") {
      // A declared status without a body that is not an error, such as
      // 304 Not Modified answering a conditional request.
      return {
        data: undefined as Output,
        status,
        headers: result.response.headers,
        requestId,
        photonVersion,
      };
    }
    if (result.error !== undefined) {
      const errorBody = result.error;
      if (result.response.ok) {
        // A successful response the SDK function could not decode or validate.
        throw new ResponseValidationError(
          operationId,
          errorBody instanceof ZodError ? errorBody.issues : [],
          { status, cause: errorBody, requestId, photonVersion, idempotencyKey },
        );
      }
      // Any other status is the service's answer, whatever its body holds
      // (a VALIDATION_FAILED problem lists its `issues`).
      const detail =
        typeof errorBody === "object" &&
        errorBody !== null &&
        "detail" in errorBody &&
        typeof errorBody.detail === "string"
          ? errorBody.detail
          : `Photon API returned HTTP ${status}`;
      const httpError = new ApiError(detail, {
        operationId,
        requestId,
        idempotencyKey,
        attempts: attemptsMade(result.response),
        status,
        headers: result.response.headers,
        body: errorBody,
        rawBody:
          typeof errorBody === "string"
            ? errorBody
            : JSON.stringify(errorBody),
      });
      if (typeof errorBody === "object" && errorBody !== null && "code" in errorBody) {
        const { code } = errorBody;
        if (code === "INVALID_API_VERSION" || code === "RETIRED_API_VERSION") {
          const versions = "supportedVersions" in errorBody ? errorBody.supportedVersions : undefined;
          const supportedVersions = Array.isArray(versions)
            ? versions.filter((date): date is string => typeof date === "string")
            : [];
          const invalid = code === "INVALID_API_VERSION";
          const ErrorType = invalid ? InvalidApiVersionError : ApiVersionRetiredError;
          const requested = this.#apiVersion ? ` ${this.#apiVersion}` : "";
          const supported = supportedVersions.join(", ");
          const message = `Photon rejected API version${requested} (${invalid ? "not supported" : "retired"}).` +
            (supported ? ` Supported: ${supported}.` : "") +
            " Import the client from a supported dated entry point.";
          throw new ErrorType(message, {
            requested: this.#apiVersion,
            supportedVersions,
            origin: { kind: "http", error: httpError },
          });
        }
      }
      throw httpError;
    }

    if (media) {
      const documented = media.responseKinds[String(status)] !== undefined ? String(status) : "2XX";
      const kind = media.responseKinds[documented];
      if (!kind) {
        throw new ResponseValidationError(operationId, [], {
          status,
          cause: new Error(`Undocumented successful status ${status}`),
          requestId,
          photonVersion,
          idempotencyKey,
        });
      }
      let decoded: unknown;
      try {
        decoded = kind === "binary"
          ? await result.response.blob()
          : kind === "json"
            ? await result.response.text()
            : await result.response.arrayBuffer();
      } catch (error) {
        // The transport reads the body within each attempt, so this is rare;
        // like a failure before the headers, it is a TransportError whose
        // cause is the underlying error (or the caller's abort reason).
        throw new TransportError("Photon response body could not be read", {
          cause: error,
          operationId,
          requestId,
          photonVersion,
          idempotencyKey,
          attempts: attemptsMade(result.response),
        });
      }
      try {
        if (kind === "json") {
          decoded = JSON.parse(decoded as string);
        } else if (kind === "empty") {
          if ((decoded as ArrayBuffer).byteLength !== 0) {
            throw new Error("Expected an empty response");
          }
          decoded = undefined;
        }
        // Validate against the body documented for this status, not the
        // union of every success body.
        const outputSchema = outputSchemas[documented];
        if (!outputSchema) {
          throw new Error(`No response schema for status ${documented}`);
        }
        const parsed = await outputSchema.safeParseAsync(decoded);
        if (parsed.success) {
          result.data = parsed.data;
        } else if (this.#strictResponseValidation) {
          throw parsed.error;
        } else {
          result.data = loosen(outputSchema, decoded);
        }
      } catch (error) {
        throw new ResponseValidationError(
          operationId,
          error instanceof ZodError ? error.issues : [],
          { status, cause: error, requestId, photonVersion, idempotencyKey },
        );
      }
    }

    return {
      data: result.data as Output,
      status,
      headers: result.response.headers,
      requestId,
      photonVersion,
    };
  }
}
