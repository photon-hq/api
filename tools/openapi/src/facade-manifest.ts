import { isJsonMediaType, isMultipartRelated, selectRequestMedia, selectResponseMedia, sdkRequestNote } from "./media-types.js";
import { type JsonValue } from "./shared.js";
import { successResponses, type ManifestSuccessResponse } from "./success-responses.js";

export interface ManifestParameter {
  name: string;
  wireName: string;
  location: string;
  required: boolean;
  schema?: JsonValue;
}

export interface ManifestOperation {
  operationId: string;
  summary?: string;
  description?: string;
  rpcMethod: string;
  namespace: string[];
  httpMethod: string;
  path: string;
  safe: boolean;
  idempotencyKeyRequired: boolean;
  parameters: ManifestParameter[];
  requestBody?: {
    required: boolean;
    content: Record<string, unknown>;
  };
  responses: Record<string, Record<string, string | JsonValue>>;
}

export interface RpcManifest {
  operations: ManifestOperation[];
}

export interface TreeNode {
  children: Map<string, TreeNode>;
  operations: ManifestOperation[];
}

export function makeTree(operations: ManifestOperation[]): TreeNode {
  const root: TreeNode = { children: new Map(), operations: [] };
  for (const operation of operations) {
    let node = root;
    for (const segment of operation.namespace) {
      let child = node.children.get(segment);
      if (!child) {
        child = { children: new Map(), operations: [] };
        node.children.set(segment, child);
      }
      node = child;
    }
    node.operations.push(operation);
  }
  return root;
}

export function operationDocumentation(operation: ManifestOperation): string {
  const paragraphs = [operation.summary, operation.description]
    .filter((text): text is string =>
      typeof text === "string" && text.trim().length > 0,
    )
    .map((text) => text.trim());
  const note = sdkRequestNote(operation.requestBody?.content);
  return [...new Set([...paragraphs, ...(note ? [note] : [])])].join("\n\n");
}

export function operationSuccessResponses(
  operation: ManifestOperation,
): ManifestSuccessResponse[] {
  return successResponses(operation.operationId, operation.responses);
}

export function declaresIdempotencyKey(operation: ManifestOperation): boolean {
  return operation.parameters.some(
    (parameter) =>
      parameter.location === "header" &&
      parameter.wireName.toLowerCase() === "idempotency-key",
  );
}

export type ResponseKind = "binary" | "json" | "empty";

export interface OperationMedia {
  request?: string;
  rawRequest?: true;
  /** A file upload: the client builds its multipart/related body from the file (`isFileUpload` in media-types.ts). */
  fileUpload?: true;
  /** The operation declares an Idempotency-Key header parameter. */
  idempotent?: true;
  /** Selected success media types, one per documented success status. */
  responses: string[];
  /** Accept header values: the selected success types, then every declared error type. */
  accept: string[];
  /** How each documented success status is decoded, independent of Content-Type. */
  responseKinds: Record<string, ResponseKind>;
}

export function operationMedia(operation: ManifestOperation): OperationMedia {
  const request =
    operation.requestBody &&
    selectRequestMedia(
      operation.requestBody.content,
      `${operation.operationId} request`,
    );
  const responses = Object.entries(operation.responses)
    .filter(([status]) => /^2(?:\d\d|xx)$/i.test(status))
    .flatMap(([status, content]) => {
      const selected = selectResponseMedia(
        content,
        `${operation.operationId} response ${status}`,
      );
      return selected ? [selected.mediaType] : [];
    });
  const success = [...new Set(responses)].sort();
  const errors = Object.entries(operation.responses)
    .filter(([status]) => !/^2(?:\d\d|xx)$/i.test(status))
    .flatMap(([, content]) => Object.keys(content));
  return {
    ...(request && isJsonMediaType(request.mediaType)
      ? { request: request.mediaType }
      : {}),
    ...(request && !isJsonMediaType(request.mediaType)
      ? isMultipartRelated(request.mediaType) ? { fileUpload: true as const } : { rawRequest: true as const }
      : {}),
    ...(declaresIdempotencyKey(operation) ? { idempotent: true as const } : {}),
    responses: success,
    accept: [...new Set([...success, ...[...new Set(errors)].sort()])],
    responseKinds: Object.fromEntries(
      operationSuccessResponses(operation).map((response): [string, ResponseKind] => [
        response.status,
        response.binary ? "binary" : response.model ? "json" : "empty",
      ]),
    ),
  };
}
