import { assert, isObject, type JsonObject, type JsonValue } from "./shared.js";

const LEGACY_RPC_METHOD_ALIASES: Record<string, string> = {
  deleteAccount: "delete",
  getAccount: "get",
  updateAccount: "update",
  getAccountPaymentMethod: "getPaymentMethod",
  createAccountPaymentMethodCheckout: "createPaymentMethodCheckout",
  getAccountOnboarding: "get",
  updateAccountOnboarding: "update",
  completeAccountOnboarding: "complete",
  confirmAccountPhoneVerification: "confirmPhoneVerification",
  startAccountPhoneVerification: "startPhoneVerification",
  resetAccountProfilePicture: "resetProfilePicture",
  commitAccountProfilePicture: "commitProfilePicture",
  createAccountProfilePictureUpload: "createProfilePictureUpload",
  deviceAuthorize: "authorize",
  deviceToken: "token",
  getStatus: "status",
  listProjects: "list",
  createProject: "create",
  countProjects: "count",
  acceptProjectInvitation: "acceptInvitation",
  previewProjectInvitation: "previewInvitation",
  getProjectPlatforms: "list",
  getProjectImessagePlatform: "getImessage",
  listSharedLineAssignments: "list",
  createSharedLineAssignment: "create",
  releaseSharedLineAssignment: "release",
  getSharedLineAssignment: "get",
  deleteProject: "delete",
  getProject: "get",
  updateProject: "update",
  getAgentProfile: "get",
  updateAgentProfile: "update",
  resetAgentProfileAvatar: "resetAvatar",
  commitAgentProfileAvatar: "commitAvatar",
  createAgentProfileAvatarUpload: "createAvatarUpload",
  getBillingOverview: "getOverview",
  cancelSubscription: "cancelSubscription",
  listInvoices: "listInvoices",
  getBillingOperation: "getOperation",
  purchasePlan: "purchasePlan",
  resumeSubscription: "resumeSubscription",
  listProjectInvitations: "listInvitations",
  createProjectInvitation: "createInvitation",
  revokeProjectInvitation: "revokeInvitation",
  listProjectMembers: "list",
  removeProjectMember: "remove",
  updateProjectMemberRole: "updateRole",
};

interface ManifestParameter {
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
    content: Record<string, string | JsonValue>;
  };
  responses: Record<string, Record<string, string | JsonValue>>;
}

function namespaceFor(operationId: string, path: string): string[] {
  if (path.startsWith("/v1/account/billing/")) {
    return ["account", "billing"];
  }
  if (path.startsWith("/v1/account/onboarding")) {
    return ["account", "onboarding"];
  }
  if (path.startsWith("/v1/account")) {
    return ["account"];
  }
  if (path.startsWith("/v1/auth/device/")) {
    return ["auth", "device"];
  }
  if (operationId === "getStatus") {
    return ["system"];
  }
  if (path.startsWith("/v1/auth/")) {
    return ["auth"];
  }
  if (path === "/v1/organizations" || path.startsWith("/v1/organizations/")) {
    // Classify the owner before project subresources: organization billing can
    // itself contain /projects/{projectId}.
    const resource = path.split("/")[4];
    if (resource === "projects" || resource === "billing") {
      return ["organizations", resource];
    }
    return ["organizations"];
  }
  if (path.includes("/platforms/imessage/assignments")) {
    return ["projects", "platforms", "imessage", "assignments"];
  }
  if (path.includes("/platforms/")) {
    return ["projects", "platforms"];
  }
  if (path.endsWith("/platforms")) {
    return ["projects", "platforms"];
  }
  if (path.includes("/agent-profile")) {
    return ["projects", "agentProfile"];
  }
  if (path.includes("/billing")) {
    return ["projects", "billing"];
  }
  if (path.includes("/members") || path.includes("/invitations")) {
    return ["projects", "members"];
  }
  if (path.startsWith("/v1/projects")) {
    return ["projects"];
  }
  return ["system"];
}

function parametersFor(
  pathItem: JsonObject,
  operation: JsonObject,
): ManifestParameter[] {
  const parameters = [
    ...(Array.isArray(pathItem.parameters) ? pathItem.parameters : []),
    ...(Array.isArray(operation.parameters) ? operation.parameters : []),
  ];
  return parameters.flatMap((parameter): ManifestParameter[] => {
    if (!isObject(parameter) || typeof parameter.$ref === "string") {
      return [];
    }
    if (typeof parameter.name !== "string" || typeof parameter.in !== "string") {
      return [];
    }
    const result: ManifestParameter = {
      name:
        parameter.name === "Idempotency-Key"
          ? "idempotencyKey"
          : parameter.name,
      wireName: parameter.name,
      location: parameter.in,
      required: parameter.required === true,
    };
    if (parameter.schema !== undefined) {
      result.schema = parameter.schema;
    }
    return [result];
  });
}

function referenceOrValue(schema: JsonValue | undefined): string | JsonValue {
  if (isObject(schema) && typeof schema.$ref === "string") {
    return schema.$ref;
  }
  return schema ?? {};
}

export function manifestOperation(
  path: string,
  method: string,
  pathItem: JsonObject,
  operation: JsonObject,
): ManifestOperation {
  assert(
    typeof operation.operationId === "string",
    `${method.toUpperCase()} ${path} has no operationId`,
  );
  const operationId = operation.operationId;
  const rpcMethod = LEGACY_RPC_METHOD_ALIASES[operationId] ?? operationId;
  const parameters = parametersFor(pathItem, operation);
  const result: ManifestOperation = {
    operationId,
    rpcMethod,
    namespace: namespaceFor(operationId, path),
    httpMethod: method.toUpperCase(),
    path,
    safe: ["GET", "HEAD", "OPTIONS"].includes(method.toUpperCase()),
    idempotencyKeyRequired: parameters.some(
      (parameter) =>
        parameter.location === "header" &&
        parameter.wireName.toLowerCase() === "idempotency-key" &&
        parameter.required,
    ),
    parameters,
    responses: {},
  };

  for (const field of ["summary", "description"] as const) {
    if (typeof operation[field] === "string" && operation[field].trim()) {
      result[field] = operation[field];
    }
  }

  if (isObject(operation.requestBody) && isObject(operation.requestBody.content)) {
    const content: Record<string, string | JsonValue> = {};
    for (const [mediaType, media] of Object.entries(operation.requestBody.content)) {
      if (isObject(media)) {
        content[mediaType] = referenceOrValue(media.schema);
      }
    }
    result.requestBody = {
      required: operation.requestBody.required === true,
      content,
    };
  }
  if (isObject(operation.responses)) {
    for (const [status, response] of Object.entries(operation.responses)) {
      const content: Record<string, string | JsonValue> = {};
      if (isObject(response) && isObject(response.content)) {
        for (const [mediaType, media] of Object.entries(response.content)) {
          if (isObject(media)) {
            content[mediaType] = referenceOrValue(media.schema);
          }
        }
      }
      result.responses[status] = content;
    }
  }
  return result;
}
