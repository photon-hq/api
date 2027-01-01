// This file is generated from openapi/rpc-manifest.json. Do not edit.
import type { OperationMedia, RequestOptions, RpcInvoker } from "../client.js";
import * as Sdk from "./generated/sdk.gen.js";
import * as Schemas from "./schemas.js";

export const operationMediaTypes: OperationMedia = {
  "acceptOrganizationInvitation": {
    "request": "application/json",
    "idempotent": true,
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "addSpaceParticipant": {
    "request": "application/json",
    "idempotent": true,
    "responses": [],
    "accept": [
      "application/problem+json"
    ],
    "responseKinds": {
      "202": "empty",
      "204": "empty"
    }
  },
  "assignSmsLineCampaign": {
    "request": "application/json",
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json",
      "202": "json"
    }
  },
  "assignVoiceLineProfile": {
    "request": "application/json",
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "batchUpdateVoiceLineProfileAssignments": {
    "request": "application/json",
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "cancelOperation": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "cancelSsoSubscription": {
    "idempotent": true,
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "202": "json"
    }
  },
  "changeProjectSubscriptionPlan": {
    "request": "application/json",
    "idempotent": true,
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "202": "json"
    }
  },
  "checkOrganizationDeletion": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "checkProjectSlugAvailability": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "closeOrganization": {
    "request": "application/json",
    "responses": [],
    "accept": [
      "application/problem+json"
    ],
    "responseKinds": {
      "204": "empty"
    }
  },
  "commitAccountProfilePicture": {
    "request": "application/json",
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "commitAgentProfileAvatar": {
    "request": "application/json",
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "commitOrganizationAvatar": {
    "request": "application/json",
    "idempotent": true,
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "commitWhatsappLineProfilePicture": {
    "request": "application/json",
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "configureVoiceProfileOutbound": {
    "request": "application/json",
    "idempotent": true,
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json",
      "201": "json"
    }
  },
  "connectEmailDomain": {
    "request": "application/json",
    "idempotent": true,
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "202": "json"
    }
  },
  "connectTelegramBot": {
    "request": "application/json",
    "idempotent": true,
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "202": "json"
    }
  },
  "countFilteredVerificationCodes": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "countMessages": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "countProjects": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "countResourceFilteredVerificationCodes": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "countSpaces": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "countUsers": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "createAccountProfilePictureUpload": {
    "request": "application/json",
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "201": "json"
    }
  },
  "createAccountServiceKey": {
    "request": "application/json",
    "idempotent": true,
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "201": "json"
    }
  },
  "createAgentProfileAvatarUpload": {
    "request": "application/json",
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "201": "json"
    }
  },
  "createDefaultVoiceProfile": {
    "request": "application/json",
    "idempotent": true,
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json",
      "201": "json"
    }
  },
  "createDeveloperOtelExportDestination": {
    "request": "application/json",
    "idempotent": true,
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "201": "json"
    }
  },
  "createEmailInbox": {
    "request": "application/json",
    "idempotent": true,
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json",
      "202": "json"
    }
  },
  "createOrganization": {
    "request": "application/json",
    "idempotent": true,
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "201": "json"
    }
  },
  "createOrganizationAvatarUpload": {
    "request": "application/json",
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "201": "json"
    }
  },
  "createOrganizationInvitation": {
    "request": "application/json",
    "idempotent": true,
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "201": "json"
    }
  },
  "createOrganizationInvoicePaymentSession": {
    "request": "application/json",
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "201": "json"
    }
  },
  "createOrganizationOauthClient": {
    "request": "application/json",
    "idempotent": true,
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json",
      "201": "json"
    }
  },
  "createOrganizationPaymentMethodSession": {
    "idempotent": true,
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "201": "json"
    }
  },
  "createOrganizationSsoPortalLink": {
    "request": "application/json",
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "createOrGetSpace": {
    "request": "application/json",
    "idempotent": true,
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json",
      "201": "json",
      "202": "empty"
    }
  },
  "createOrGetUser": {
    "request": "application/json",
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json",
      "201": "json"
    }
  },
  "createProject": {
    "request": "application/json",
    "idempotent": true,
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "201": "json",
      "202": "json"
    }
  },
  "createProjectApiKey": {
    "request": "application/json",
    "idempotent": true,
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "201": "json"
    }
  },
  "createServiceIdentity": {
    "request": "application/json",
    "idempotent": true,
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "createServiceIdentityApiKey": {
    "request": "application/json",
    "idempotent": true,
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json",
      "201": "json"
    }
  },
  "createServiceIdentityM2MClient": {
    "request": "application/json",
    "idempotent": true,
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json",
      "201": "json"
    }
  },
  "createSharedLineAssignment": {
    "request": "application/json",
    "idempotent": true,
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "201": "json"
    }
  },
  "createTenDlcBrand": {
    "request": "application/json",
    "idempotent": true,
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "202": "json"
    }
  },
  "createTenDlcCampaign": {
    "request": "application/json",
    "idempotent": true,
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "202": "json"
    }
  },
  "createVoiceProfile": {
    "request": "application/json",
    "idempotent": true,
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "201": "json"
    }
  },
  "createWebhookDestination": {
    "request": "application/json",
    "idempotent": true,
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "201": "json"
    }
  },
  "createWhatsappLineProfilePictureUpload": {
    "request": "application/json",
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "201": "json"
    }
  },
  "createWhatsappSharedLineAssignment": {
    "request": "application/json",
    "idempotent": true,
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "201": "json"
    }
  },
  "createWhatsappVoipSender": {
    "request": "application/json",
    "idempotent": true,
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "202": "json"
    }
  },
  "deleteAccount": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "deleteDeveloperOtelExportDestination": {
    "responses": [],
    "accept": [
      "application/problem+json"
    ],
    "responseKinds": {
      "204": "empty"
    }
  },
  "deleteEmailInbox": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "202": "json"
    }
  },
  "deleteMessage": {
    "responses": [],
    "accept": [
      "application/problem+json"
    ],
    "responseKinds": {
      "202": "empty",
      "204": "empty"
    }
  },
  "deleteOrganizationOauthClient": {
    "responses": [],
    "accept": [
      "application/problem+json"
    ],
    "responseKinds": {
      "204": "empty"
    }
  },
  "deleteProject": {
    "responses": [],
    "accept": [
      "application/problem+json"
    ],
    "responseKinds": {
      "204": "empty"
    }
  },
  "deleteServiceIdentityCredential": {
    "responses": [],
    "accept": [
      "application/problem+json"
    ],
    "responseKinds": {
      "204": "empty"
    }
  },
  "deleteTenDlcBrand": {
    "responses": [],
    "accept": [
      "application/problem+json"
    ],
    "responseKinds": {
      "204": "empty"
    }
  },
  "deleteVoiceProfile": {
    "responses": [],
    "accept": [
      "application/problem+json"
    ],
    "responseKinds": {
      "204": "empty"
    }
  },
  "deleteVoiceProfileInbound": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "deleteVoiceProfileOutbound": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "deleteWebhookDestination": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "deviceAuthorize": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "deviceToken": {
    "request": "application/json",
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "disableOrganizationSso": {
    "request": "application/json",
    "idempotent": true,
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "disconnectWhatsappBusinessAccount": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json",
      "202": "json"
    }
  },
  "downloadAttachment": {
    "responses": [
      "*/*"
    ],
    "accept": [
      "*/*",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "binary"
    }
  },
  "getAccount": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "getAgentProfile": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "getAttachment": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "getBillingPlan": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "getCurrentOrganization": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "getDefaultVoiceProfile": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "getDeveloperOtelExportDestination": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "getDeveloperOtelQuerySchema": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "getDeveloperTrace": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "getEmailDeliveryMetrics": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "getEmailInbox": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "getEmailInboxOperation": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "getEmailReputation": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "getEmailSendingPolicies": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "getEventQuerySchema": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "getEventTypeSchema": {
    "responses": [
      "application/schema+json"
    ],
    "accept": [
      "application/schema+json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "getImessageFallbackMessage": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "getImessageProfileSharing": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "getMessage": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json",
      "304": "empty"
    }
  },
  "getOAuthGrant": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "getOperation": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "getOrganization": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "getOrganizationBillingAccount": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "getOrganizationBillingContact": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "getOrganizationBillingCurrentPeriod": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "getOrganizationBillingDetails": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "getOrganizationBillingOperation": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "getOrganizationConnectionStatus": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "getOrganizationCredit": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "getOrganizationInvoice": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "getOrganizationOauthClient": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "getOrganizationPaymentMethod": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "getOrganizationSsoConfiguration": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "getOrganizationSubscription": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "getProject": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "getProjectApiKey": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "getProjectBillingOperation": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "getProjectBillingUsage": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "getProjectClosureStatus": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "getProjectEmailPlatform": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "getProjectImessagePlatform": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "getProjectSubscription": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "getProjectWhatsappPlatform": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "getResource": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "getServiceIdentity": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "getServiceIdentityCredential": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "getSharedLineAssignment": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "getSmsLineCampaignAssignment": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "getSpace": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json",
      "304": "empty"
    }
  },
  "getSpaceParticipant": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json",
      "304": "empty"
    }
  },
  "getSsoSubscription": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "getTenDlcBrand": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "getTenDlcBrandOtp": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "getTenDlcCampaign": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "getTenDlcCampaignFees": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "getUser": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json",
      "304": "empty"
    }
  },
  "getUserLocation": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "getUserNotificationStatus": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "getVoiceLineProfileAssignment": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "getVoiceProfile": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "getWebhookDestination": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "getWebhookEventSchema": {
    "responses": [
      "application/schema+json"
    ],
    "accept": [
      "application/schema+json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "getWhatsappBusinessAccount": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "getWhatsappBusinessVerificationCode": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "getWhatsappLineProfile": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "getWhatsappLineProfilePicture": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "getWhatsappSharedLineAssignment": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "leaveOrganization": {
    "request": "application/json",
    "idempotent": true,
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "listAccountServiceKeys": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "listAttachments": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "listBillingPlans": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "listDeveloperOtelExportDestinations": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "listDeveloperOtelLogs": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "listDeveloperTraces": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "listEmailRecommendations": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "listEventTypes": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "listFilteredVerificationCodes": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "listMessages": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "listNumberAreaCodes": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "listNumberCountries": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "listOAuthGrants": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "listOAuthScopes": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "listOperations": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "listOrganizationCreditTransactions": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "listOrganizationInvitations": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "listOrganizationInvoices": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "listOrganizationMembers": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "listOrganizationOauthClients": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "listOrganizationPaymentActions": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "listOrganizations": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "listProjectApiKeys": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "listProjectPlatforms": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "listProjects": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "listProjectSubscriptions": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "listResourceFilteredVerificationCodes": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "listResources": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "listServiceIdentities": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "listServiceIdentityCredentials": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "listServiceIdentityPermissions": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "listSharedLineAssignments": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "listSpaceLocations": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "listSpaces": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "listTenDlcBrands": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "listTenDlcCampaignReviewHistory": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "listTenDlcCampaigns": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "listTenDlcCampaignUseCases": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "listUsers": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "listVoiceProfiles": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "listWebhookApiVersions": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "listWebhookDestinations": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "listWebhookEgressAddresses": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "listWebhookEventTypes": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "listWhatsappAccountPhoneNumbers": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "listWhatsappSharedLineAssignments": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "markSpaceRead": {
    "idempotent": true,
    "responses": [],
    "accept": [
      "application/problem+json"
    ],
    "responseKinds": {
      "202": "empty",
      "204": "empty"
    }
  },
  "notifyMessage": {
    "idempotent": true,
    "responses": [],
    "accept": [
      "application/problem+json"
    ],
    "responseKinds": {
      "202": "empty"
    }
  },
  "pingWebhookDestination": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "previewOrganizationBillingChange": {
    "request": "application/json",
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "previewOrganizationInvitation": {
    "request": "application/json",
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "previewProjectBillingChange": {
    "request": "application/json",
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "provisionImessageDedicatedLine": {
    "request": "application/json",
    "idempotent": true,
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "202": "json"
    }
  },
  "provisionWhatsappDedicatedLine": {
    "request": "application/json",
    "idempotent": true,
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "202": "json"
    }
  },
  "purchaseSmsNumber": {
    "request": "application/json",
    "idempotent": true,
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "202": "json"
    }
  },
  "queryDeveloperOtel": {
    "request": "application/json",
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "queryEvents": {
    "request": "application/json",
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "refreshOrganizationSsoConnection": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "releaseImessageDedicatedLine": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json",
      "202": "json"
    }
  },
  "releaseResource": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json",
      "202": "json"
    }
  },
  "releaseSharedLineAssignment": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "releaseWhatsappDedicatedLine": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json",
      "202": "json"
    }
  },
  "releaseWhatsappSharedLineAssignment": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "removeOrganizationAvatar": {
    "request": "application/json",
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "removeOrganizationMember": {
    "request": "application/json",
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "removeSpaceParticipant": {
    "responses": [],
    "accept": [
      "application/problem+json"
    ],
    "responseKinds": {
      "202": "empty",
      "204": "empty"
    }
  },
  "removeWhatsappLineProfilePicture": {
    "responses": [],
    "accept": [
      "application/problem+json"
    ],
    "responseKinds": {
      "204": "empty"
    }
  },
  "resendOrganizationInvitation": {
    "idempotent": true,
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "resetAccountProfilePicture": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "resetAgentProfileAvatar": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "resubmitTenDlcCampaign": {
    "request": "application/json",
    "idempotent": true,
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "202": "json"
    }
  },
  "retryOrganizationConnectionSync": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "retryWebhookDelivery": {
    "request": "application/json",
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "202": "json"
    }
  },
  "revokeAccountServiceKey": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "revokeOAuthGrant": {
    "responses": [],
    "accept": [
      "application/problem+json"
    ],
    "responseKinds": {
      "204": "empty"
    }
  },
  "revokeOrganizationInvitation": {
    "idempotent": true,
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "revokeOrganizationOauthClientPreviousSecret": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "revokeProjectApiKey": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "revokeServiceIdentityCredentialPreviousSecret": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "rotateOrganizationOauthClientSecret": {
    "request": "application/json",
    "idempotent": true,
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "rotateServiceIdentityCredentialSecret": {
    "request": "application/json",
    "idempotent": true,
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "rotateVoiceProfileOutboundCredential": {
    "request": "application/json",
    "idempotent": true,
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "rotateWebhookSigningSecret": {
    "request": "application/json",
    "idempotent": true,
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "sendMessage": {
    "request": "application/json",
    "idempotent": true,
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "202": "json"
    }
  },
  "setImessageFallbackMessage": {
    "request": "application/json",
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "setImessageProfileSharing": {
    "request": "application/json",
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "setOrganizationBillingContact": {
    "request": "application/json",
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "setWhatsappLineProfile": {
    "request": "application/json",
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "subscribeSso": {
    "request": "application/json",
    "idempotent": true,
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "202": "json"
    }
  },
  "testDeveloperOtelExportDestination": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "transferOrganizationOwnership": {
    "request": "application/json",
    "idempotent": true,
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "triggerTenDlcBrandOtp": {
    "idempotent": true,
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "202": "json"
    }
  },
  "unassignSmsLineCampaign": {
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json",
      "202": "json"
    }
  },
  "unassignVoiceLineProfile": {
    "responses": [],
    "accept": [
      "application/problem+json"
    ],
    "responseKinds": {
      "204": "empty"
    }
  },
  "updateAccount": {
    "request": "application/json",
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "updateAgentProfile": {
    "request": "application/json",
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "updateDefaultVoiceProfile": {
    "request": "application/json",
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "updateDeveloperOtelExportDestination": {
    "request": "application/json",
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "updateMessage": {
    "request": "application/json",
    "idempotent": true,
    "responses": [],
    "accept": [
      "application/problem+json"
    ],
    "responseKinds": {
      "202": "empty"
    }
  },
  "updateOAuthGrant": {
    "request": "application/json",
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "updateOrganization": {
    "request": "application/json",
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "updateOrganizationBillingDetails": {
    "request": "application/json",
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "updateOrganizationMemberRole": {
    "request": "application/json",
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "updateOrganizationOauthClient": {
    "request": "application/json",
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "updateOrganizationSsoPolicy": {
    "request": "application/json",
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "updateProject": {
    "request": "application/json",
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "updateProjectApiKey": {
    "request": "application/json",
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "updateServiceIdentity": {
    "request": "application/json",
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "updateSpace": {
    "request": "application/json",
    "idempotent": true,
    "responses": [],
    "accept": [
      "application/problem+json"
    ],
    "responseKinds": {
      "202": "empty"
    }
  },
  "updateTenDlcBrand": {
    "request": "application/json",
    "idempotent": true,
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json",
      "202": "json"
    }
  },
  "updateTenDlcCampaign": {
    "request": "application/json",
    "idempotent": true,
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json",
      "202": "json"
    }
  },
  "updateVoiceProfile": {
    "request": "application/json",
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "updateVoiceProfileInbound": {
    "request": "application/json",
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "updateVoiceProfileOutboundAuthentication": {
    "request": "application/json",
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "updateWebhookDestination": {
    "request": "application/json",
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  },
  "uploadAttachment": {
    "fileUpload": true,
    "idempotent": true,
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json",
      "201": "json"
    }
  },
  "verifyTenDlcBrandOtp": {
    "request": "application/json",
    "idempotent": true,
    "responses": [
      "application/json"
    ],
    "accept": [
      "application/json",
      "application/problem+json"
    ],
    "responseKinds": {
      "200": "json"
    }
  }
};

export const sendMessageOperations: Readonly<Record<string, string>> = {
  "text": "send",
  "attachment": "send",
  "voice": "send",
  "sticker": "send",
  "app": "send",
  "location.request": "send",
  "reaction": "react",
  "message.delete": "delete",
  "poll": "send",
  "poll.vote": "vote",
  "typing": "typing",
  "profile": "share_profile",
  "group": "from_parts"
};

export function createRpcNamespaces(invokers: RpcInvoker) {
  const data = {
    account: {
        /**
         * Commit profile picture
         *
         * Commits a profile picture previously uploaded through createAccountProfilePictureUpload. Call this only after the direct multipart upload succeeds, using the uploadId from the same upload session. The service validates the temporary object's ownership, size, content type, image bytes, dimensions, encryption, and age before changing the Account.
         */
        commitProfilePicture: (input: Schemas.CommitAccountProfilePictureInput, options?: RequestOptions) => invokers.data<Schemas.CommitAccountProfilePictureInput, Schemas.CommitAccountProfilePictureOutput>(
            "commitAccountProfilePicture",
            Sdk.commitAccountProfilePicture,
            Schemas.CommitAccountProfilePictureOutputSchemas,
            input,
            options,
        ),
        /**
         * Create Account Service Key
         *
         * Creates a service key for the authenticated account with the supplied name and optional expiresAt. Returns 201 with key metadata and a one-time credential on creation; store the credential securely because a replay with the same Idempotency-Key returns secret set to null, the listing endpoint never returns credentials, and a client that lost the first response—including when the initial request times out on the server after the key commits—must revoke or recreate the credential. Completed Idempotency-Key outcomes are retained for 24 hours from completion without sliding on retries. A same-key retry sent after the key's own expiresAt has passed returns 400 instead of the replayed 201, because expiresAt is validated before execution. These credentials act as the account and must not be distributed as project-scoped keys.
         */
        createAccountServiceKey: (input: Schemas.CreateAccountServiceKeyInput, options?: RequestOptions) => invokers.data<Schemas.CreateAccountServiceKeyInput, Schemas.CreateAccountServiceKeyOutput>(
            "createAccountServiceKey",
            Sdk.createAccountServiceKey,
            Schemas.CreateAccountServiceKeyOutputSchemas,
            input,
            options,
        ),
        /**
         * Create profile picture upload
         *
         * Creates a ten-minute, Account-bound presigned S3 POST for a JPEG, PNG, or WebP profile picture up to 5 MiB. Copy every returned formFields entry into a multipart/form-data request to uploadUrl, append the local file as the final form part, and upload it directly without sending Photon credentials. After the upload succeeds, call commitAccountProfilePicture with the returned uploadId. Do not cache or log the upload URL or form fields.
         */
        createProfilePictureUpload: (input: Schemas.CreateAccountProfilePictureUploadInput, options?: RequestOptions) => invokers.data<Schemas.CreateAccountProfilePictureUploadInput, Schemas.CreateAccountProfilePictureUploadOutput>(
            "createAccountProfilePictureUpload",
            Sdk.createAccountProfilePictureUpload,
            Schemas.CreateAccountProfilePictureUploadOutputSchemas,
            input,
            options,
        ),
        /**
         * Delete account
         *
         * Deletes the authenticated account and returns its account tombstone. The operation is rejected while the account still owns organizations; transfer or close those organizations before retrying. This endpoint acts on the caller's account and does not accept another account's identifier.
         */
        delete: (input: Schemas.DeleteAccountInput = {}, options?: RequestOptions) => invokers.data<Schemas.DeleteAccountInput, Schemas.DeleteAccountOutput>(
            "deleteAccount",
            Sdk.deleteAccount,
            Schemas.DeleteAccountOutputSchemas,
            input,
            options,
        ),
        /**
         * Get account
         *
         * Returns the profile of the authenticated account. The account is selected from the credential rather than a request parameter. A missing or deleted account is reported as an error instead of an empty profile.
         */
        get: (input: Schemas.GetAccountInput = {}, options?: RequestOptions) => invokers.data<Schemas.GetAccountInput, Schemas.GetAccountOutput>(
            "getAccount",
            Sdk.getAccount,
            Schemas.GetAccountOutputSchemas,
            input,
            options,
        ),
        /**
         * Get OAuth grant
         *
         * Returns one of the authenticated user's active grants. A revoked grant answers 404.
         */
        getOAuthGrant: (input: Schemas.GetOAuthGrantInput, options?: RequestOptions) => invokers.data<Schemas.GetOAuthGrantInput, Schemas.GetOAuthGrantOutput>(
            "getOAuthGrant",
            Sdk.getOAuthGrant,
            Schemas.GetOAuthGrantOutputSchemas,
            input,
            options,
        ),
        /**
         * List Account Service Keys
         *
         * Returns metadata for the authenticated account's unrevoked service keys, including expired keys, ordered newest first. Secret values are not returned; a key's credential is disclosed only when that key is created.
         */
        listAccountServiceKeys: (input: Schemas.ListAccountServiceKeysInput = {}, options?: RequestOptions) => invokers.data<Schemas.ListAccountServiceKeysInput, Schemas.ListAccountServiceKeysOutput>(
            "listAccountServiceKeys",
            Sdk.listAccountServiceKeys,
            Schemas.ListAccountServiceKeysOutputSchemas,
            input,
            options,
        ),
        /**
         * List OAuth grants
         *
         * Lists the applications the authenticated user has connected: one grant per connection, each to one organization and to all or selected projects.
         */
        listOAuthGrants: (input: Schemas.ListOAuthGrantsInput = {}, options?: RequestOptions) => invokers.data<Schemas.ListOAuthGrantsInput, Schemas.ListOAuthGrantsOutput>(
            "listOAuthGrants",
            Sdk.listOAuthGrants,
            Schemas.ListOAuthGrantsOutputSchemas,
            input,
            options,
        ),
        /**
         * Remove profile picture
         *
         * Removes the authenticated account's custom profile picture and returns the account using its default picture. This operation does not upload a replacement; use the upload-and-commit operations when setting a new custom picture.
         */
        resetProfilePicture: (input: Schemas.ResetAccountProfilePictureInput = {}, options?: RequestOptions) => invokers.data<Schemas.ResetAccountProfilePictureInput, Schemas.ResetAccountProfilePictureOutput>(
            "resetAccountProfilePicture",
            Sdk.resetAccountProfilePicture,
            Schemas.ResetAccountProfilePictureOutputSchemas,
            input,
            options,
        ),
        /**
         * Revoke Account Service Key
         *
         * Revokes the account-owned service key identified by serviceKeyId and returns its revoked metadata. Repeating the revocation is stable. Revocation changes the credential's validity; it does not create a replacement key.
         */
        revokeAccountServiceKey: (input: Schemas.RevokeAccountServiceKeyInput, options?: RequestOptions) => invokers.data<Schemas.RevokeAccountServiceKeyInput, Schemas.RevokeAccountServiceKeyOutput>(
            "revokeAccountServiceKey",
            Sdk.revokeAccountServiceKey,
            Schemas.RevokeAccountServiceKeyOutputSchemas,
            input,
            options,
        ),
        /**
         * Revoke OAuth grant
         *
         * Revokes one grant. Its tokens stop working at once and its refresh token ends; other grants of the same application are untouched. Safe to repeat.
         */
        revokeOAuthGrant: (input: Schemas.RevokeOAuthGrantInput, options?: RequestOptions) => invokers.data<Schemas.RevokeOAuthGrantInput, Schemas.RevokeOAuthGrantOutput>(
            "revokeOAuthGrant",
            Sdk.revokeOAuthGrant,
            Schemas.RevokeOAuthGrantOutputSchemas,
            input,
            options,
        ),
        /**
         * Update account
         *
         * Updates the supplied firstName and lastName fields on the authenticated account and returns the updated profile. Only the documented profile fields can be changed through this endpoint; profile-picture uploads and phone-number verification use their dedicated operations.
         */
        update: (input: Schemas.UpdateAccountInput, options?: RequestOptions) => invokers.data<Schemas.UpdateAccountInput, Schemas.UpdateAccountOutput>(
            "updateAccount",
            Sdk.updateAccount,
            Schemas.UpdateAccountOutputSchemas,
            input,
            options,
        ),
        /**
         * Update OAuth grant projects
         *
         * Replaces the projects a grant covers. Takes effect on the application's next request.
         */
        updateOAuthGrant: (input: Schemas.UpdateOAuthGrantInput, options?: RequestOptions) => invokers.data<Schemas.UpdateOAuthGrantInput, Schemas.UpdateOAuthGrantOutput>(
            "updateOAuthGrant",
            Sdk.updateOAuthGrant,
            Schemas.UpdateOAuthGrantOutputSchemas,
            input,
            options,
        ),
    },
    auth: {
        device: {
            /**
             * Start device authorization
             *
             * Starts the device authorization flow for a CLI or another device without a browser. Show the verification URL and user code, then poll the token endpoint at the returned interval. No request fields are required; any supplied body is ignored.
             */
            authorize: (input: Schemas.DeviceAuthorizeInput = {}, options?: RequestOptions) => invokers.data<Schemas.DeviceAuthorizeInput, Schemas.DeviceAuthorizeOutput>(
                "deviceAuthorize",
                Sdk.deviceAuthorize,
                Schemas.DeviceAuthorizeOutputSchemas,
                input,
                options,
            ),
            /**
             * Exchange device code or refresh token
             *
             * Exchanges an authorized device code or a refresh token for an access token and rotating refresh token. Accepts JSON and form-encoded bodies. While polling, wait at least interval seconds and increase the interval on slow_down. Store the new refresh token after every successful grant.
             *
             * This SDK method sends uncompressed JSON (application/json). Other request formats described above apply to direct HTTP requests.
             */
            token: (input: Schemas.DeviceTokenInput, options?: RequestOptions) => invokers.data<Schemas.DeviceTokenInput, Schemas.DeviceTokenOutput>(
                "deviceToken",
                Sdk.deviceToken,
                Schemas.DeviceTokenOutputSchemas,
                input,
                options,
            ),
        },
        /**
         * Create organization setup portal link
         *
         * Returns an organization setup portal URL. Supply returnTo and optionally intent, either sso or domain_verification; sso is the default. Open the returned URL to complete the selected setup flow.
         */
        createOrganizationSsoPortalLink: (input: Schemas.CreateOrganizationSsoPortalLinkInput, options?: RequestOptions) => invokers.data<Schemas.CreateOrganizationSsoPortalLinkInput, Schemas.CreateOrganizationSsoPortalLinkOutput>(
            "createOrganizationSsoPortalLink",
            Sdk.createOrganizationSsoPortalLink,
            Schemas.CreateOrganizationSsoPortalLinkOutputSchemas,
            input,
            options,
        ),
        /**
         * Disable organization SSO
         *
         * Deletes the provider connection, releases the SSO requirement once the connection is gone, then unbinds the chosen domains. Retry with the same Idempotency-Key to resume or await the same run; completed outcomes are retained for a non-sliding 24-hour window.
         */
        disableOrganizationSso: (input: Schemas.DisableOrganizationSsoInput, options?: RequestOptions) => invokers.data<Schemas.DisableOrganizationSsoInput, Schemas.DisableOrganizationSsoOutput>(
            "disableOrganizationSso",
            Sdk.disableOrganizationSso,
            Schemas.DisableOrganizationSsoOutputSchemas,
            input,
            options,
        ),
        /**
         * Get organization connection status
         *
         * Requires current human organization membership. Synchronization status does not attest SSO configuration or completed authorization.
         */
        getOrganizationConnectionStatus: (input: Schemas.GetOrganizationConnectionStatusInput, options?: RequestOptions) => invokers.data<Schemas.GetOrganizationConnectionStatusInput, Schemas.GetOrganizationConnectionStatusOutput>(
            "getOrganizationConnectionStatus",
            Sdk.getOrganizationConnectionStatus,
            Schemas.GetOrganizationConnectionStatusOutputSchemas,
            input,
            options,
        ),
        /**
         * Get organization SSO configuration
         *
         * Returns the selected organization’s SSO connection state, configuration version, and desired and effective policy settings. Read policySyncStatus alongside the enforcement fields to distinguish requested settings from synchronized settings.
         */
        getOrganizationSsoConfiguration: (input: Schemas.GetOrganizationSsoConfigurationInput, options?: RequestOptions) => invokers.data<Schemas.GetOrganizationSsoConfigurationInput, Schemas.GetOrganizationSsoConfigurationOutput>(
            "getOrganizationSsoConfiguration",
            Sdk.getOrganizationSsoConfiguration,
            Schemas.GetOrganizationSsoConfigurationOutputSchemas,
            input,
            options,
        ),
        /**
         * List OAuth scopes
         *
         * Lists the business permissions available to OAuth applications.
         */
        listOAuthScopes: (input: Schemas.ListOAuthScopesInput = {}, options?: RequestOptions) => invokers.data<Schemas.ListOAuthScopesInput, Schemas.ListOAuthScopesOutput>(
            "listOAuthScopes",
            Sdk.listOAuthScopes,
            Schemas.ListOAuthScopesOutputSchemas,
            input,
            options,
        ),
        /**
         * Refresh organization SSO connection
         *
         * Refreshes the selected organization’s SSO connection and returns its current connection state, configuration version and policy synchronization status. This operation takes no request body.
         */
        refreshOrganizationSsoConnection: (input: Schemas.RefreshOrganizationSsoConnectionInput, options?: RequestOptions) => invokers.data<Schemas.RefreshOrganizationSsoConnectionInput, Schemas.RefreshOrganizationSsoConnectionOutput>(
            "refreshOrganizationSsoConnection",
            Sdk.refreshOrganizationSsoConnection,
            Schemas.RefreshOrganizationSsoConnectionOutputSchemas,
            input,
            options,
        ),
        /**
         * Retry organization connection sync
         *
         * Reconciles existing local intent. Takes no body and cannot change membership, roles or authentication policy.
         */
        retryOrganizationConnectionSync: (input: Schemas.RetryOrganizationConnectionSyncInput, options?: RequestOptions) => invokers.data<Schemas.RetryOrganizationConnectionSyncInput, Schemas.RetryOrganizationConnectionSyncOutput>(
            "retryOrganizationConnectionSync",
            Sdk.retryOrganizationConnectionSync,
            Schemas.RetryOrganizationConnectionSyncOutputSchemas,
            input,
            options,
        ),
        /**
         * Update organization SSO policy
         *
         * Updates whether SSO can admit new members automatically using ssoJitEnabled and the current expectedVersion. Returns the organization’s SSO configuration and policy synchronization status; a successful response does not mean every desired policy setting has finished synchronizing.
         */
        updateOrganizationSsoPolicy: (input: Schemas.UpdateOrganizationSsoPolicyInput, options?: RequestOptions) => invokers.data<Schemas.UpdateOrganizationSsoPolicyInput, Schemas.UpdateOrganizationSsoPolicyOutput>(
            "updateOrganizationSsoPolicy",
            Sdk.updateOrganizationSsoPolicy,
            Schemas.UpdateOrganizationSsoPolicyOutputSchemas,
            input,
            options,
        ),
    },
    organizations: {
        billing: {
            /**
             * Create an invoice payment session
             *
             * Creates a hosted payment session URL for an unpaid invoice (or an authentication URL when a payment awaits customer 3DS confirmation). For an invoice whose payment dispute the organization lost, the session pays the lost amount back, which settles the dispute. Pass {} to use the default return URL, or { returnUrl } to override it. Direct the customer to the returned url to complete payment.
             */
            createOrganizationInvoicePaymentSession: (input: Schemas.CreateOrganizationInvoicePaymentSessionInput, options?: RequestOptions) => invokers.data<Schemas.CreateOrganizationInvoicePaymentSessionInput, Schemas.CreateOrganizationInvoicePaymentSessionOutput>(
                "createOrganizationInvoicePaymentSession",
                Sdk.createOrganizationInvoicePaymentSession,
                Schemas.CreateOrganizationInvoicePaymentSessionOutputSchemas,
                input,
                options,
            ),
            /**
             * Create payment method setup session
             *
             * Creates a hosted payment-method setup session URL for adding or replacing the organization's card (no request body; redirect target is configured on the payment connection). Direct the customer to url, then check getOrganizationPaymentMethod to verify capture. Supply an optional Idempotency-Key header for safe retries.
             */
            createOrganizationPaymentMethodSession: (input: Schemas.CreateOrganizationPaymentMethodSessionInput, options?: RequestOptions) => invokers.data<Schemas.CreateOrganizationPaymentMethodSessionInput, Schemas.CreateOrganizationPaymentMethodSessionOutput>(
                "createOrganizationPaymentMethodSession",
                Sdk.createOrganizationPaymentMethodSession,
                Schemas.CreateOrganizationPaymentMethodSessionOutputSchemas,
                input,
                options,
            ),
            /**
             * Get organization billing account
             *
             * Returns the organization's commercial billing account status: collectionMethod (charge_automatically or send_invoice), enterprise invoice agreement terms when applicable, dunning standing, purchaseEligibility, and billing timeZone. Does not modify billing.
             */
            getOrganizationBillingAccount: (input: Schemas.GetOrganizationBillingAccountInput, options?: RequestOptions) => invokers.data<Schemas.GetOrganizationBillingAccountInput, Schemas.GetOrganizationBillingAccountOutput>(
                "getOrganizationBillingAccount",
                Sdk.getOrganizationBillingAccount,
                Schemas.GetOrganizationBillingAccountOutputSchemas,
                input,
                options,
            ),
            /**
             * Get organization billing email recipients
             *
             * Returns the organization's configured billing email recipients and currently resolved email addresses. Defaults to the organization Owner when unset.
             */
            getOrganizationBillingContact: (input: Schemas.GetOrganizationBillingContactInput, options?: RequestOptions) => invokers.data<Schemas.GetOrganizationBillingContactInput, Schemas.GetOrganizationBillingContactOutput>(
                "getOrganizationBillingContact",
                Sdk.getOrganizationBillingContact,
                Schemas.GetOrganizationBillingContactOutputSchemas,
                input,
                options,
            ),
            /**
             * Get organization current billing period
             *
             * Returns current open billing-period charges for send_invoice organizations. Returns 404 BILLING_PERIOD_NOT_FOUND when the organization uses charge_automatically or its subscriptions do not yet share a consolidated billing period. Check getOrganizationBillingAccount for collectionMethod. Does not change billing.
             */
            getOrganizationBillingCurrentPeriod: (input: Schemas.GetOrganizationBillingCurrentPeriodInput, options?: RequestOptions) => invokers.data<Schemas.GetOrganizationBillingCurrentPeriodInput, Schemas.GetOrganizationBillingCurrentPeriodOutput>(
                "getOrganizationBillingCurrentPeriod",
                Sdk.getOrganizationBillingCurrentPeriod,
                Schemas.GetOrganizationBillingCurrentPeriodOutputSchemas,
                input,
                options,
            ),
            /**
             * Get organization billing details
             *
             * Returns the organization's invoice billing details (legal name, registration number, tax ID, address, and contact) printed under Bill to on future invoices. Unset fields are null.
             */
            getOrganizationBillingDetails: (input: Schemas.GetOrganizationBillingDetailsInput, options?: RequestOptions) => invokers.data<Schemas.GetOrganizationBillingDetailsInput, Schemas.GetOrganizationBillingDetailsOutput>(
                "getOrganizationBillingDetails",
                Sdk.getOrganizationBillingDetails,
                Schemas.GetOrganizationBillingDetailsOutputSchemas,
                input,
                options,
            ),
            /**
             * Get organization billing operation
             *
             * Returns the authoritative ADS-0004 state of an asynchronous organization billing operation (such as a one-off invoice or organization fixed-charge change). Poll while status is pending or requires_action (honoring Retry-After) until succeeded or failed.
             */
            getOrganizationBillingOperation: (input: Schemas.GetOrganizationBillingOperationInput, options?: RequestOptions) => invokers.data<Schemas.GetOrganizationBillingOperationInput, Schemas.GetOrganizationBillingOperationOutput>(
                "getOrganizationBillingOperation",
                Sdk.getOrganizationBillingOperation,
                Schemas.GetOrganizationBillingOperationOutputSchemas,
                input,
                options,
            ),
            /**
             * Get organization credit
             *
             * Returns the organization's available credit balance across credit notes, credit grants, and prepayments. Automatically offsets future subscription invoices. Does not change credit.
             */
            getOrganizationCredit: (input: Schemas.GetOrganizationCreditInput, options?: RequestOptions) => invokers.data<Schemas.GetOrganizationCreditInput, Schemas.GetOrganizationCreditOutput>(
                "getOrganizationCredit",
                Sdk.getOrganizationCredit,
                Schemas.GetOrganizationCreditOutputSchemas,
                input,
                options,
            ),
            /**
             * Get an organization invoice
             *
             * Returns a single invoice belonging to the selected organization. Does not make a payment.
             */
            getOrganizationInvoice: (input: Schemas.GetOrganizationInvoiceInput, options?: RequestOptions) => invokers.data<Schemas.GetOrganizationInvoiceInput, Schemas.GetOrganizationInvoiceOutput>(
                "getOrganizationInvoice",
                Sdk.getOrganizationInvoice,
                Schemas.GetOrganizationInvoiceOutputSchemas,
                input,
                options,
            ),
            /**
             * Get organization payment method
             *
             * Returns whether the selected organization has a default card on file and its non-sensitive card metadata. For collectionMethod, enterprise contract terms, standing, and purchase eligibility, call getOrganizationBillingAccount.
             */
            getOrganizationPaymentMethod: (input: Schemas.GetOrganizationPaymentMethodInput, options?: RequestOptions) => invokers.data<Schemas.GetOrganizationPaymentMethodInput, Schemas.GetOrganizationPaymentMethodOutput>(
                "getOrganizationPaymentMethod",
                Sdk.getOrganizationPaymentMethod,
                Schemas.GetOrganizationPaymentMethodOutputSchemas,
                input,
                options,
            ),
            /**
             * Get organization subscription
             *
             * Returns authoritative live state for the organization's own subscription, including plan details, overrides, held fixed charges, coupons, billing period, scheduled plan changes, and timeZone. Returns 404 SUBSCRIPTION_NOT_FOUND when the organization holds no subscription. Does not change plans.
             */
            getOrganizationSubscription: (input: Schemas.GetOrganizationSubscriptionInput, options?: RequestOptions) => invokers.data<Schemas.GetOrganizationSubscriptionInput, Schemas.GetOrganizationSubscriptionOutput>(
                "getOrganizationSubscription",
                Sdk.getOrganizationSubscription,
                Schemas.GetOrganizationSubscriptionOutputSchemas,
                input,
                options,
            ),
            /**
             * List organization credit transactions
             *
             * Lists the organization's credit balance transactions, newest first, including credit notes issued, credit grants, invoice applications, restorations, and voids. Pass nextPageToken as pageToken to paginate. The ledger is append-only and read as a list: a transaction has no id and no route of its own, and a transaction recorded between two page reads can repeat the last row of the earlier page.
             */
            listOrganizationCreditTransactions: (input: Schemas.ListOrganizationCreditTransactionsInput, options?: RequestOptions) => invokers.data<Schemas.ListOrganizationCreditTransactionsInput, Schemas.ListOrganizationCreditTransactionsOutput>(
                "listOrganizationCreditTransactions",
                Sdk.listOrganizationCreditTransactions,
                Schemas.ListOrganizationCreditTransactionsOutputSchemas,
                input,
                options,
            ),
            /**
             * List organization invoices
             *
             * Lists the organization's invoices, newest first, leaving out those that charge nothing. One not yet issued has status draft. Pass subject to filter to the organization or a single project, dispute to filter by how a payment dispute stands, and nextPageToken as pageToken to paginate. Does not make a payment.
             */
            listOrganizationInvoices: (input: Schemas.ListOrganizationInvoicesInput, options?: RequestOptions) => invokers.data<Schemas.ListOrganizationInvoicesInput, Schemas.ListOrganizationInvoicesOutput>(
                "listOrganizationInvoices",
                Sdk.listOrganizationInvoices,
                Schemas.ListOrganizationInvoicesOutputSchemas,
                input,
                options,
            ),
            /**
             * List organization payment actions
             *
             * Returns the selected organization's payments waiting on the customer's authentication (3DS), newest first, with what each pays for: a pending plan change, fixed-charge increase or one-off invoice, or an invoice such as a renewal. A plan change is not invoiced until it is paid, so its payment has no invoice number yet. Pass subject to list only the payments for the organization itself or one of its projects, and nextPageToken as pageToken to paginate. Pay an invoice to complete its payment; listing makes no payment.
             */
            listOrganizationPaymentActions: (input: Schemas.ListOrganizationPaymentActionsInput, options?: RequestOptions) => invokers.data<Schemas.ListOrganizationPaymentActionsInput, Schemas.ListOrganizationPaymentActionsOutput>(
                "listOrganizationPaymentActions",
                Sdk.listOrganizationPaymentActions,
                Schemas.ListOrganizationPaymentActionsOutputSchemas,
                input,
                options,
            ),
            /**
             * Preview an organization billing change
             *
             * Previews a fixed-charge quantity change on the organization's own subscription (such as SSO or 10DLC), returning simulated dueNow, dueLater, upcomingInvoices, and nextCharge. Actual fixed-charge units are purchased or released via their owning product APIs. Including promotionCode requires billing:manage. Does not change billing.
             */
            previewOrganizationBillingChange: (input: Schemas.PreviewOrganizationBillingChangeInput, options?: RequestOptions) => invokers.data<Schemas.PreviewOrganizationBillingChangeInput, Schemas.PreviewOrganizationBillingChangeOutput>(
                "previewOrganizationBillingChange",
                Sdk.previewOrganizationBillingChange,
                Schemas.PreviewOrganizationBillingChangeOutputSchemas,
                input,
                options,
            ),
            /**
             * Set organization billing email recipients
             *
             * Replaces the organization's billing email recipients. Each item is discriminated by type (account or email). Pass an empty list to restore the default (the Owner).
             */
            setOrganizationBillingContact: (input: Schemas.SetOrganizationBillingContactInput, options?: RequestOptions) => invokers.data<Schemas.SetOrganizationBillingContactInput, Schemas.SetOrganizationBillingContactOutput>(
                "setOrganizationBillingContact",
                Sdk.setOrganizationBillingContact,
                Schemas.SetOrganizationBillingContactOutputSchemas,
                input,
                options,
            ),
            /**
             * Update organization billing details
             *
             * Partially updates the organization's billing details printed on future invoices. Omitted fields remain unchanged; null or empty string clears a field. Previously issued invoice PDFs are unchanged.
             */
            updateOrganizationBillingDetails: (input: Schemas.UpdateOrganizationBillingDetailsInput, options?: RequestOptions) => invokers.data<Schemas.UpdateOrganizationBillingDetailsInput, Schemas.UpdateOrganizationBillingDetailsOutput>(
                "updateOrganizationBillingDetails",
                Sdk.updateOrganizationBillingDetails,
                Schemas.UpdateOrganizationBillingDetailsOutputSchemas,
                input,
                options,
            ),
        },
        projects: {
            /**
             * Check project slug availability
             *
             * Reports whether createProject or updateProject would accept `slug` right now. Advisory: only the write itself takes the slug, so a caller must still handle SLUG_TAKEN. A slug they would refuse on shape, including one under 3 characters, is rejected with 422; a reserved slug and one a live project holds answer `available: false` with a reason. A deleted project's slug is available. A caller without a slug of its own omits it from createProject instead.
             */
            checkProjectSlugAvailability: (input: Schemas.CheckProjectSlugAvailabilityInput, options?: RequestOptions) => invokers.data<Schemas.CheckProjectSlugAvailabilityInput, Schemas.CheckProjectSlugAvailabilityOutput>(
                "checkProjectSlugAvailability",
                Sdk.checkProjectSlugAvailability,
                Schemas.CheckProjectSlugAvailabilityOutputSchemas,
                input,
                options,
            ),
            /**
             * Count projects
             *
             * Counts the projects the same filter would list. The count is read from the primary, so it is authoritative rather than replica-lagged.
             */
            count: (input: Schemas.CountProjectsInput, options?: RequestOptions) => invokers.data<Schemas.CountProjectsInput, Schemas.CountProjectsOutput>(
                "countProjects",
                Sdk.countProjects,
                Schemas.CountProjectsOutputSchemas,
                input,
                options,
            ),
            /**
             * Create project
             *
             * Creates in the authorized organization. In addition to account credentials, explicitly granted Service Identity API keys and M2M tokens may create projects. Project API keys cannot create projects. Caller identity and credential evidence come only from the trusted authorization context. The slug is optional: without one, it is derived from name, with a short suffix when that is taken. A sent slug is stored exactly as sent, must be 3 to 63 lowercase ASCII alphanumerics separated by single hyphens, and cannot be reserved or held by another live project. Either way it is globally unique among live projects, and updateProject can change it later. Completed Idempotency-Key outcomes are retained for a non-sliding 24-hour window.
             */
            create: (input: Schemas.CreateProjectInput, options?: RequestOptions) => invokers.data<Schemas.CreateProjectInput, Schemas.CreateProjectOutput>(
                "createProject",
                Sdk.createProject,
                Schemas.CreateProjectOutputSchemas,
                input,
                options,
            ),
            /**
             * Get project closure status
             *
             * Returns closure progress for projectId within organizationId, including deletionOperationId, domain progress and ready. This read operation does not initiate deletion.
             */
            getProjectClosureStatus: (input: Schemas.GetProjectClosureStatusInput, options?: RequestOptions) => invokers.data<Schemas.GetProjectClosureStatusInput, Schemas.GetProjectClosureStatusOutput>(
                "getProjectClosureStatus",
                Sdk.getProjectClosureStatus,
                Schemas.GetProjectClosureStatusOutputSchemas,
                input,
                options,
            ),
            /**
             * List projects
             *
             * Returns a cursor-paginated page of the active projects in organizationId. Filter using query and the documented creation-time bounds, and navigate with pageSize and pageToken. Project roles are not returned and role is not a supported filter.
             */
            list: (input: Schemas.ListProjectsInput, options?: RequestOptions) => invokers.data<Schemas.ListProjectsInput, Schemas.ListProjectsOutput>(
                "listProjects",
                Sdk.listProjects,
                Schemas.ListProjectsOutputSchemas,
                input,
                options,
            ),
        },
        /**
         * Accept an invitation to all organization projects
         *
         * Accepts an invitation by its token and adds the signed-in account to the organization with the invited role. An existing member keeps their role, except a Viewer who joined through SSO just-in-time provisioning and whose role has never been changed, who takes the invited role; a removed member can rejoin only with an invitation created after the removal, else 409. The account's verified email must match the invited address, the invitation must be pending and unexpired, and its inviter must still be an Owner or Admin; in an organization that requires SSO it returns 403, because the invitee joins by signing in through that SSO instead. Call it with account credentials acting as the account itself and an optional Idempotency-Key header. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries.
         */
        acceptOrganizationInvitation: (input: Schemas.AcceptOrganizationInvitationInput, options?: RequestOptions) => invokers.data<Schemas.AcceptOrganizationInvitationInput, Schemas.AcceptOrganizationInvitationOutput>(
            "acceptOrganizationInvitation",
            Sdk.acceptOrganizationInvitation,
            Schemas.AcceptOrganizationInvitationOutputSchemas,
            input,
            options,
        ),
        /**
         * Cancel the SSO subscription
         *
         * Cancels the organization's SSO subscription at once, but only after SSO has been turned off: while SSO is still required it returns 409. The unused days become organization credit, and SSO setup closes. Only Owners and Admins can call it, with account credentials and an optional Idempotency-Key header. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries.
         */
        cancelSsoSubscription: (input: Schemas.CancelSsoSubscriptionInput, options?: RequestOptions) => invokers.data<Schemas.CancelSsoSubscriptionInput, Schemas.CancelSsoSubscriptionOutput>(
            "cancelSsoSubscription",
            Sdk.cancelSsoSubscription,
            Schemas.CancelSsoSubscriptionOutputSchemas,
            input,
            options,
        ),
        /**
         * Check organization deletion prerequisites
         *
         * Reports whether the organization can be deleted now (canDelete), the blockers to clear first, such as active projects or unpaid invoices, and the version to send to closeOrganization. The answer is advisory, because deletion checks again. Only the Owner can call it, with account credentials; in an organization that requires SSO, sign in through SSO, because Account Service Keys are refused.
         */
        checkOrganizationDeletion: (input: Schemas.CheckOrganizationDeletionInput, options?: RequestOptions) => invokers.data<Schemas.CheckOrganizationDeletionInput, Schemas.CheckOrganizationDeletionOutput>(
            "checkOrganizationDeletion",
            Sdk.checkOrganizationDeletion,
            Schemas.CheckOrganizationDeletionOutputSchemas,
            input,
            options,
        ),
        /**
         * Delete organization
         *
         * Deletes the organization: it leaves normal access when the call returns 204, and Photon then releases its app installations, registrations and billing subscriptions in the background. It cannot be undone and needs no active projects, nothing owed, and the expectedVersion from checkOrganizationDeletion; a blocked or stale request returns 409. Only the Owner can call it, with account credentials (in an organization that requires SSO, a session signed in through SSO).
         */
        closeOrganization: (input: Schemas.CloseOrganizationInput, options?: RequestOptions) => invokers.data<Schemas.CloseOrganizationInput, Schemas.CloseOrganizationOutput>(
            "closeOrganization",
            Sdk.closeOrganization,
            Schemas.CloseOrganizationOutputSchemas,
            input,
            options,
        ),
        /**
         * Commit an organization avatar
         *
         * Sets the organization's avatar to an image uploaded with createOrganizationAvatarUpload, after checking its size, type and contents, and discards the previous avatar; an invalid or expired upload is rejected. Owners and Admins can call it with account credentials. Send the current version as expectedVersion, because a stale version returns 409, and an optional Idempotency-Key header. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries.
         */
        commitOrganizationAvatar: (input: Schemas.CommitOrganizationAvatarInput, options?: RequestOptions) => invokers.data<Schemas.CommitOrganizationAvatarInput, Schemas.CommitOrganizationAvatarOutput>(
            "commitOrganizationAvatar",
            Sdk.commitOrganizationAvatar,
            Schemas.CommitOrganizationAvatarOutputSchemas,
            input,
            options,
        ),
        /**
         * Create an organization
         *
         * Creates an organization with the supplied name and makes the calling account its Owner; SSO and just-in-time provisioning start disabled. Billing is set up after the response, so the 201 body has no billingInitialization; read it from getOrganization or listOrganizations to follow the setup. Call it with account credentials acting as the account itself and an optional Idempotency-Key header; an account that is closing gets 409. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries.
         */
        createOrganization: (input: Schemas.CreateOrganizationInput, options?: RequestOptions) => invokers.data<Schemas.CreateOrganizationInput, Schemas.CreateOrganizationOutput>(
            "createOrganization",
            Sdk.createOrganization,
            Schemas.CreateOrganizationOutputSchemas,
            input,
            options,
        ),
        /**
         * Create an organization avatar upload
         *
         * Upload a JPEG, PNG, or WebP image up to 5 MiB with every returned form field and the file last. Upload directly without Photon credentials, then commit the uploadId. Do not log or cache upload URLs or fields.
         */
        createOrganizationAvatarUpload: (input: Schemas.CreateOrganizationAvatarUploadInput, options?: RequestOptions) => invokers.data<Schemas.CreateOrganizationAvatarUploadInput, Schemas.CreateOrganizationAvatarUploadOutput>(
            "createOrganizationAvatarUpload",
            Sdk.createOrganizationAvatarUpload,
            Schemas.CreateOrganizationAvatarUploadOutputSchemas,
            input,
            options,
        ),
        /**
         * Invite a Member or Viewer to all organization projects
         *
         * Invites an email address to the organization as a Member or Viewer and emails it a link that stays valid for 7 days; the Admin and Owner roles can't be invited. Owners and Admins can call it with account credentials and an optional Idempotency-Key header. Inviting an address that has a pending invitation for the same role resends it and a different role returns 409, while sending too often (twice within a minute, more than 30 an hour or 100 pending per organization) returns 429. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries.
         */
        createOrganizationInvitation: (input: Schemas.CreateOrganizationInvitationInput, options?: RequestOptions) => invokers.data<Schemas.CreateOrganizationInvitationInput, Schemas.CreateOrganizationInvitationOutput>(
            "createOrganizationInvitation",
            Sdk.createOrganizationInvitation,
            Schemas.CreateOrganizationInvitationOutputSchemas,
            input,
            options,
        ),
        /**
         * Create an organization OAuth client
         *
         * Creates a third-party OAuth application with its first secret, which the 201 answer returns once as `secret`. Store it securely: it cannot be read again. Retrying with the same Idempotency-Key answers 200 with the same application and `secret: null`; without a key, a retry creates another application. A replay never returns the secret again, so a client that lost the 201 answer must rotate the secret or create a new application. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries.
         */
        createOrganizationOauthClient: (input: Schemas.CreateOrganizationOauthClientInput, options?: RequestOptions) => invokers.data<Schemas.CreateOrganizationOauthClientInput, Schemas.CreateOrganizationOauthClientOutput>(
            "createOrganizationOauthClient",
            Sdk.createOrganizationOauthClient,
            Schemas.CreateOrganizationOauthClientOutputSchemas,
            input,
            options,
        ),
        /**
         * Create an organization Service Identity
         *
         * Creates an active Service Identity, a machine identity owned by the organization, with a name and a non-empty set of permissions from listServiceIdentityPermissions; it starts with no credentials. Owners and Admins can call it with account credentials and an optional Idempotency-Key header. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries.
         */
        createServiceIdentity: (input: Schemas.CreateServiceIdentityInput, options?: RequestOptions) => invokers.data<Schemas.CreateServiceIdentityInput, Schemas.CreateServiceIdentityOutput>(
            "createServiceIdentity",
            Sdk.createServiceIdentity,
            Schemas.CreateServiceIdentityOutputSchemas,
            input,
            options,
        ),
        /**
         * Create a Service Identity API key
         *
         * Creates an API key for an active Service Identity that no app installation manages; the key acts with the identity's current permissions. The 201 answer returns the key once as `secret`. Retrying with the same Idempotency-Key answers 200 with `secret: null`; without a key, a retry creates another. A replay never returns the key again, so a client that lost the 201 answer must delete it and create a new one. expectedIdentityVersion must match the identity's current version, else 409. Owners and Admins can call it with account credentials. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries.
         */
        createServiceIdentityApiKey: (input: Schemas.CreateServiceIdentityApiKeyInput, options?: RequestOptions) => invokers.data<Schemas.CreateServiceIdentityApiKeyInput, Schemas.CreateServiceIdentityApiKeyOutput>(
            "createServiceIdentityApiKey",
            Sdk.createServiceIdentityApiKey,
            Schemas.CreateServiceIdentityApiKeyOutputSchemas,
            input,
            options,
        ),
        /**
         * Create a Service Identity M2M client
         *
         * Creates an M2M client for an active Service Identity that no app installation manages: its own `clientId` and a secret, returned once as `secret`, to exchange for access tokens by client credentials. Retrying with the same Idempotency-Key answers 200 with `secret: null`; without a key, a retry creates another. A replay never returns the secret again, so a client that lost the 201 answer must rotate the secret or delete the client and create a new one. expectedIdentityVersion must match the identity's current version, else 409. Owners and Admins can call it with account credentials. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries.
         */
        createServiceIdentityM2MClient: (input: Schemas.CreateServiceIdentityM2MClientInput, options?: RequestOptions) => invokers.data<Schemas.CreateServiceIdentityM2MClientInput, Schemas.CreateServiceIdentityM2MClientOutput>(
            "createServiceIdentityM2MClient",
            Sdk.createServiceIdentityM2MClient,
            Schemas.CreateServiceIdentityM2MClientOutputSchemas,
            input,
            options,
        ),
        /**
         * Register a brand
         *
         * Registers an encrypted US 10DLC brand. Registration is free, but it is refused with 402 before anything is created when the organization has no payment method on file, or has an invoice overdue 7 days or more or a disputed payment. Registration starts immediately and consumes one of the organization's rolling registration slots; deleting the brand later does not return the slot. The response is redacted; EIN and phone are write-only and represented only by their last four characters. Poll the URL in Location while status is submitting or submitted. Idempotency-Key is optional: a retry with the same key and request within at least 24 hours of completion repeats nothing and answers the outcome of the first, and retries do not extend that window.
         */
        createTenDlcBrand: (input: Schemas.CreateTenDlcBrandInput, options?: RequestOptions) => invokers.data<Schemas.CreateTenDlcBrandInput, Schemas.CreateTenDlcBrandOutput>(
            "createTenDlcBrand",
            Sdk.createTenDlcBrand,
            Schemas.CreateTenDlcBrandOutputSchemas,
            input,
            options,
        ),
        /**
         * Register a campaign
         *
         * Creates a campaign for an organization-owned brand, charges the non-refundable registration amount, and submits automatically after brand verification and qualification. The selected use cases are immutable after submission. Replay a pending request with the same body and Idempotency-Key; a request sent without a key can't be replayed, and sending it again registers another campaign. Idempotency-Key is optional: a retry with the same key and request within at least 24 hours of completion repeats nothing and answers the outcome of the first, and retries do not extend that window.
         */
        createTenDlcCampaign: (input: Schemas.CreateTenDlcCampaignInput, options?: RequestOptions) => invokers.data<Schemas.CreateTenDlcCampaignInput, Schemas.CreateTenDlcCampaignOutput>(
            "createTenDlcCampaign",
            Sdk.createTenDlcCampaign,
            Schemas.CreateTenDlcCampaignOutputSchemas,
            input,
            options,
        ),
        /**
         * Delete an organization OAuth client
         *
         * Deletes the application with every secret, ends every grant made to it, and stops its tokens. A later read or delete answers 404.
         */
        deleteOrganizationOauthClient: (input: Schemas.DeleteOrganizationOauthClientInput, options?: RequestOptions) => invokers.data<Schemas.DeleteOrganizationOauthClientInput, Schemas.DeleteOrganizationOauthClientOutput>(
            "deleteOrganizationOauthClient",
            Sdk.deleteOrganizationOauthClient,
            Schemas.DeleteOrganizationOauthClientOutputSchemas,
            input,
            options,
        ),
        /**
         * Delete a Service Identity credential
         *
         * Deletes an API key or M2M client; this can't be undone. Its secrets stop working, and the tokens an M2M client obtained stop being accepted at once. A later read or delete answers 404.
         */
        deleteServiceIdentityCredential: (input: Schemas.DeleteServiceIdentityCredentialInput, options?: RequestOptions) => invokers.data<Schemas.DeleteServiceIdentityCredentialInput, Schemas.DeleteServiceIdentityCredentialOutput>(
            "deleteServiceIdentityCredential",
            Sdk.deleteServiceIdentityCredential,
            Schemas.DeleteServiceIdentityCredentialOutputSchemas,
            input,
            options,
        ),
        /**
         * Delete an unverified brand registration
         *
         * Deletes a brand whose registration was never verified: one in status otp_required or action_required that has no campaigns. The deletion is final once this returns; the brand is no longer listed, and every route addressing its ID returns BRAND_NOT_FOUND. Deleting a brand that is already deleted also returns BRAND_NOT_FOUND, so a client that retries after a lost response can treat it as done. A deleted brand still counts toward the organization's rolling registration limit.
         */
        deleteTenDlcBrand: (input: Schemas.DeleteTenDlcBrandInput, options?: RequestOptions) => invokers.data<Schemas.DeleteTenDlcBrandInput, Schemas.DeleteTenDlcBrandOutput>(
            "deleteTenDlcBrand",
            Sdk.deleteTenDlcBrand,
            Schemas.DeleteTenDlcBrandOutputSchemas,
            input,
            options,
        ),
        /**
         * Read the credential's organization
         *
         * Reads the organization the credential is bound to: the organization an OAuth grant was consented for, or a Service Identity's own organization. Use it to discover which organization an integration acts for, and pass its organizationId to organization-scoped operations.
         */
        getCurrentOrganization: (input: Schemas.GetCurrentOrganizationInput = {}, options?: RequestOptions) => invokers.data<Schemas.GetCurrentOrganizationInput, Schemas.GetCurrentOrganizationOutput>(
            "getCurrentOrganization",
            Sdk.getCurrentOrganization,
            Schemas.GetCurrentOrganizationOutputSchemas,
            input,
            options,
        ),
        /**
         * Read organization name and avatar
         *
         * Returns the organization's name, avatar URL, version and billing setup progress. Any member can read it with account credentials, and a Service Identity granted organization:read or an OAuth grant with the organization:read scope can read the organization it is bound to. Send version as expectedVersion when renaming the organization or changing its avatar.
         */
        getOrganization: (input: Schemas.GetOrganizationInput, options?: RequestOptions) => invokers.data<Schemas.GetOrganizationInput, Schemas.GetOrganizationOutput>(
            "getOrganization",
            Sdk.getOrganization,
            Schemas.GetOrganizationOutputSchemas,
            input,
            options,
        ),
        /**
         * Read an organization OAuth client
         *
         * Returns one third-party OAuth application the organization owns, with its secret's last characters but never the secret. Any member can call it with account credentials. The ETag response header is the value its writes take in If-Match.
         */
        getOrganizationOauthClient: (input: Schemas.GetOrganizationOauthClientInput, options?: RequestOptions) => invokers.data<Schemas.GetOrganizationOauthClientInput, Schemas.GetOrganizationOauthClientOutput>(
            "getOrganizationOauthClient",
            Sdk.getOrganizationOauthClient,
            Schemas.GetOrganizationOauthClientOutputSchemas,
            input,
            options,
        ),
        /**
         * Read a Service Identity
         *
         * Returns one Service Identity with its permissions, status and version. Any member can call it with account credentials. Send version as expectedVersion to updateServiceIdentity, or as expectedIdentityVersion when creating a credential.
         */
        getServiceIdentity: (input: Schemas.GetServiceIdentityInput, options?: RequestOptions) => invokers.data<Schemas.GetServiceIdentityInput, Schemas.GetServiceIdentityOutput>(
            "getServiceIdentity",
            Sdk.getServiceIdentity,
            Schemas.GetServiceIdentityOutputSchemas,
            input,
            options,
        ),
        /**
         * Read a Service Identity credential
         *
         * Returns one API key or M2M client of a Service Identity, with its secret's last characters but never the secret. The ETag response header is the value its writes take in If-Match.
         */
        getServiceIdentityCredential: (input: Schemas.GetServiceIdentityCredentialInput, options?: RequestOptions) => invokers.data<Schemas.GetServiceIdentityCredentialInput, Schemas.GetServiceIdentityCredentialOutput>(
            "getServiceIdentityCredential",
            Sdk.getServiceIdentityCredential,
            Schemas.GetServiceIdentityCredentialOutputSchemas,
            input,
            options,
        ),
        /**
         * Read SSO subscription
         *
         * Returns the organization's SSO subscription: its state, the current monthly price and billing period, whether a payment method must be added first, and whether SSO can be set up (canConfigure). Only Owners and Admins can call it, with account credentials. Send its amount, currency and currentPeriodEnd as the quote when subscribing.
         */
        getSsoSubscription: (input: Schemas.GetSsoSubscriptionInput, options?: RequestOptions) => invokers.data<Schemas.GetSsoSubscriptionInput, Schemas.GetSsoSubscriptionOutput>(
            "getSsoSubscription",
            Sdk.getSsoSubscription,
            Schemas.GetSsoSubscriptionOutputSchemas,
            input,
            options,
        ),
        /**
         * Get a redacted brand
         *
         * Returns the redacted registration record for brandId within the selected organization. Use this representation to inspect registration state; it does not return every sensitive field originally submitted when the brand was registered. Supply organizationId for the organization that owns the registration.
         */
        getTenDlcBrand: (input: Schemas.GetTenDlcBrandInput, options?: RequestOptions) => invokers.data<Schemas.GetTenDlcBrandInput, Schemas.GetTenDlcBrandOutput>(
            "getTenDlcBrand",
            Sdk.getTenDlcBrand,
            Schemas.GetTenDlcBrandOutputSchemas,
            input,
            options,
        ),
        /**
         * Get sole-proprietor OTP status
         *
         * Returns the redacted one-time-password verification state for an organization-owned brand. OTP verification applies only to sole-proprietor brands. Reading this endpoint does not request another code or verify a supplied code; use the trigger and verification operations for those actions. Supply organizationId for the organization that owns the registration.
         */
        getTenDlcBrandOtp: (input: Schemas.GetTenDlcBrandOtpInput, options?: RequestOptions) => invokers.data<Schemas.GetTenDlcBrandOtpInput, Schemas.GetTenDlcBrandOtpOutput>(
            "getTenDlcBrandOtp",
            Sdk.getTenDlcBrandOtp,
            Schemas.GetTenDlcBrandOtpOutputSchemas,
            input,
            options,
        ),
        /**
         * Get a campaign
         *
         * Returns the registration record and current state of campaignId within the selected organization. This is the read operation for observing a campaign after registration or correction; a successful read does not itself indicate that registration has been approved. Supply organizationId for the organization that owns the registration.
         */
        getTenDlcCampaign: (input: Schemas.GetTenDlcCampaignInput, options?: RequestOptions) => invokers.data<Schemas.GetTenDlcCampaignInput, Schemas.GetTenDlcCampaignOutput>(
            "getTenDlcCampaign",
            Sdk.getTenDlcCampaign,
            Schemas.GetTenDlcCampaignOutputSchemas,
            input,
            options,
        ),
        /**
         * Get campaign fees
         *
         * Returns what registering a campaign bills the selected organization: the non-refundable registration fee, charged again on every resubmission, and this organization's monthly fee for each campaign, billed from carrier approval. Amounts are in cents and exclude tax. Show them before creating or resubmitting a campaign.
         */
        getTenDlcCampaignFees: (input: Schemas.GetTenDlcCampaignFeesInput, options?: RequestOptions) => invokers.data<Schemas.GetTenDlcCampaignFeesInput, Schemas.GetTenDlcCampaignFeesOutput>(
            "getTenDlcCampaignFees",
            Sdk.getTenDlcCampaignFees,
            Schemas.GetTenDlcCampaignFeesOutputSchemas,
            input,
            options,
        ),
        /**
         * Leave an organization; Owners must transfer or close first
         *
         * Removes the authenticated account's own membership. Nothing is revoked: the account's sessions, OAuth grants and Account Service Keys stop being accepted for the organization and its projects shortly after the call, and project API keys and Service Identity credentials it created keep working until they are revoked. Any member except the Owner can call it, with account credentials or an OAuth grant for this organization with the organization:read scope; the Owner gets 409 and must transfer ownership or delete the organization first. Send the caller's own membership version as expectedVersion, because a stale version returns 409, and an optional Idempotency-Key header. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries.
         */
        leaveOrganization: (input: Schemas.LeaveOrganizationInput, options?: RequestOptions) => invokers.data<Schemas.LeaveOrganizationInput, Schemas.LeaveOrganizationOutput>(
            "leaveOrganization",
            Sdk.leaveOrganization,
            Schemas.LeaveOrganizationOutputSchemas,
            input,
            options,
        ),
        /**
         * List pending organization invitations
         *
         * Lists the organization's pending, unexpired invitations, newest first, one page at a time: pageSize sets the page size, and nextPageToken, sent back as pageToken, reads the next page. Accepted, revoked and expired invitations are left out, and invitation links are never returned. Owners and Admins can call it with account credentials.
         */
        listOrganizationInvitations: (input: Schemas.ListOrganizationInvitationsInput, options?: RequestOptions) => invokers.data<Schemas.ListOrganizationInvitationsInput, Schemas.ListOrganizationInvitationsOutput>(
            "listOrganizationInvitations",
            Sdk.listOrganizationInvitations,
            Schemas.ListOrganizationInvitationsOutputSchemas,
            input,
            options,
        ),
        /**
         * List current organization members
         *
         * Lists the organization's active members, ordered by account ID, with each member's role, membership version and account profile (name, email and picture); a member whose account is missing or deleted has a null profile. Any member can call it with account credentials, or with an OAuth grant for this organization that has the organization:read scope. It returns one page at a time: pageSize sets the page size, and nextPageToken, sent back as pageToken, reads the next page.
         */
        listOrganizationMembers: (input: Schemas.ListOrganizationMembersInput, options?: RequestOptions) => invokers.data<Schemas.ListOrganizationMembersInput, Schemas.ListOrganizationMembersOutput>(
            "listOrganizationMembers",
            Sdk.listOrganizationMembers,
            Schemas.ListOrganizationMembersOutputSchemas,
            input,
            options,
        ),
        /**
         * List organization OAuth clients
         *
         * Lists the third-party OAuth applications the organization owns, never their secrets, in one unpaginated response: an organization has at most 10. Any member can call it with account credentials.
         */
        listOrganizationOauthClients: (input: Schemas.ListOrganizationOauthClientsInput, options?: RequestOptions) => invokers.data<Schemas.ListOrganizationOauthClientsInput, Schemas.ListOrganizationOauthClientsOutput>(
            "listOrganizationOauthClients",
            Sdk.listOrganizationOauthClients,
            Schemas.ListOrganizationOauthClientsOutputSchemas,
            input,
            options,
        ),
        /**
         * List organizations
         *
         * Lists the active organizations the authenticated account belongs to, oldest first, one page at a time: pageSize sets the page size, and nextPageToken, sent back as pageToken, reads the next page. ownedOrganizationIds marks the organizations on the page that the account owns. Call it with account credentials acting as the account itself; OAuth grants and Service Identities are refused.
         */
        listOrganizations: (input: Schemas.ListOrganizationsInput = {}, options?: RequestOptions) => invokers.data<Schemas.ListOrganizationsInput, Schemas.ListOrganizationsOutput>(
            "listOrganizations",
            Sdk.listOrganizations,
            Schemas.ListOrganizationsOutputSchemas,
            input,
            options,
        ),
        /**
         * List organization Service Identities
         *
         * Lists every Service Identity in the organization, oldest first, including disabled ones and those managed by app installations, one page at a time: pageSize sets the page size, and nextPageToken, sent back as pageToken, reads the next page. Any member can call it with account credentials. It returns identity metadata only, never credentials.
         */
        listServiceIdentities: (input: Schemas.ListServiceIdentitiesInput, options?: RequestOptions) => invokers.data<Schemas.ListServiceIdentitiesInput, Schemas.ListServiceIdentitiesOutput>(
            "listServiceIdentities",
            Sdk.listServiceIdentities,
            Schemas.ListServiceIdentitiesOutputSchemas,
            input,
            options,
        ),
        /**
         * List Service Identity credentials
         *
         * Lists a Service Identity's API keys and M2M clients, oldest first, never their secrets, in one unpaginated response: an identity holds at most 10. Only Owners and Admins can call it, with account credentials.
         */
        listServiceIdentityCredentials: (input: Schemas.ListServiceIdentityCredentialsInput, options?: RequestOptions) => invokers.data<Schemas.ListServiceIdentityCredentialsInput, Schemas.ListServiceIdentityCredentialsOutput>(
            "listServiceIdentityCredentials",
            Sdk.listServiceIdentityCredentials,
            Schemas.ListServiceIdentityCredentialsOutputSchemas,
            input,
            options,
        ),
        /**
         * List grantable Service Identity permissions
         *
         * The permissions a Service Identity or installable app may be granted: the machine set of the current auth contract, sorted. Create, update, and app declarations accept exactly these values.
         */
        listServiceIdentityPermissions: (input: Schemas.ListServiceIdentityPermissionsInput, options?: RequestOptions) => invokers.data<Schemas.ListServiceIdentityPermissionsInput, Schemas.ListServiceIdentityPermissionsOutput>(
            "listServiceIdentityPermissions",
            Sdk.listServiceIdentityPermissions,
            Schemas.ListServiceIdentityPermissionsOutputSchemas,
            input,
            options,
        ),
        /**
         * List brands
         *
         * Lists the selected organization's 10DLC brands, a page at a time. Use status to filter the result, and pageSize and pageToken to page through it: pass the nextPageToken of one page as the pageToken of the next, until a page has no nextPageToken. Entries use a brand summary representation (identifier, display name, profile type, entity type when present, status and timestamps) rather than the full redacted brand; use getTenDlcBrand to read a brand's redacted registration details. Supply organizationId for the organization that owns the registration.
         */
        listTenDlcBrands: (input: Schemas.ListTenDlcBrandsInput, options?: RequestOptions) => invokers.data<Schemas.ListTenDlcBrandsInput, Schemas.ListTenDlcBrandsOutput>(
            "listTenDlcBrands",
            Sdk.listTenDlcBrands,
            Schemas.ListTenDlcBrandsOutputSchemas,
            input,
            options,
        ),
        /**
         * List campaign review history
         *
         * Returns observed review-state changes for an organization-owned campaign, ordered newest first. Navigate the result with pageSize and pageToken. The history records changes already observed by Photon; it does not initiate a new review or resubmit the campaign. Supply organizationId for the organization that owns the registration.
         */
        listTenDlcCampaignReviewHistory: (input: Schemas.ListTenDlcCampaignReviewHistoryInput, options?: RequestOptions) => invokers.data<Schemas.ListTenDlcCampaignReviewHistoryInput, Schemas.ListTenDlcCampaignReviewHistoryOutput>(
            "listTenDlcCampaignReviewHistory",
            Sdk.listTenDlcCampaignReviewHistory,
            Schemas.ListTenDlcCampaignReviewHistoryOutputSchemas,
            input,
            options,
        ),
        /**
         * List campaigns
         *
         * Lists 10DLC campaigns visible within the selected organization. Filter by brandId, status or useCases, and use pageSize and pageToken to page through the result: pass the nextPageToken of one page as the pageToken of the next, until a page has no nextPageToken. The result describes campaign registration state; listing a campaign does not submit or modify it. Supply organizationId for the organization that owns the registration.
         */
        listTenDlcCampaigns: (input: Schemas.ListTenDlcCampaignsInput, options?: RequestOptions) => invokers.data<Schemas.ListTenDlcCampaignsInput, Schemas.ListTenDlcCampaignsOutput>(
            "listTenDlcCampaigns",
            Sdk.listTenDlcCampaigns,
            Schemas.ListTenDlcCampaignsOutputSchemas,
            input,
            options,
        ),
        /**
         * List campaign use cases
         *
         * Returns the selectable messaging purposes and the allowed selection count. Campaign registration types are derived automatically from the brand profile and selected purposes.
         */
        listTenDlcCampaignUseCases: (input: Schemas.ListTenDlcCampaignUseCasesInput, options?: RequestOptions) => invokers.data<Schemas.ListTenDlcCampaignUseCasesInput, Schemas.ListTenDlcCampaignUseCasesOutput>(
            "listTenDlcCampaignUseCases",
            Sdk.listTenDlcCampaignUseCases,
            Schemas.ListTenDlcCampaignUseCasesOutputSchemas,
            input,
            options,
        ),
        /**
         * Preview an organization invitation after sign-in
         *
         * Returns what an invitation offers to the signed-in account that holds its token: the organization, role, expiry, member count and inviter with masked email addresses, whether the account's verified email matches the invitation, and whether SSO is required to accept it. Call it with account credentials acting as the account itself; it changes nothing. An unknown token returns 404, and an expired or revoked invitation, or one accepted by another account, returns 409.
         */
        previewOrganizationInvitation: (input: Schemas.PreviewOrganizationInvitationInput, options?: RequestOptions) => invokers.data<Schemas.PreviewOrganizationInvitationInput, Schemas.PreviewOrganizationInvitationOutput>(
            "previewOrganizationInvitation",
            Sdk.previewOrganizationInvitation,
            Schemas.PreviewOrganizationInvitationOutputSchemas,
            input,
            options,
        ),
        /**
         * Remove an organization avatar
         *
         * Removes the organization's custom avatar, so avatarUrl becomes null, and returns the organization with its new version. Owners and Admins can call it with account credentials. Send the current version as expectedVersion, because a stale version returns 409.
         */
        removeOrganizationAvatar: (input: Schemas.RemoveOrganizationAvatarInput, options?: RequestOptions) => invokers.data<Schemas.RemoveOrganizationAvatarInput, Schemas.RemoveOrganizationAvatarOutput>(
            "removeOrganizationAvatar",
            Sdk.removeOrganizationAvatar,
            Schemas.RemoveOrganizationAvatarOutputSchemas,
            input,
            options,
        ),
        /**
         * Remove a member from the organization
         *
         * Removes an active member from the organization. Nothing is revoked: their sessions, OAuth grants and Account Service Keys stop being accepted for the organization and its projects shortly after the call, and project API keys and Service Identity credentials they created or hold keep working until an Owner or Admin revokes them. Owners and Admins can call it with account credentials, but only the Owner can remove an Admin, and neither the Owner nor the caller can be removed here (409; leave with leaveOrganization). Send the member's current membership version as expectedVersion, because a stale version returns 409.
         */
        removeOrganizationMember: (input: Schemas.RemoveOrganizationMemberInput, options?: RequestOptions) => invokers.data<Schemas.RemoveOrganizationMemberInput, Schemas.RemoveOrganizationMemberOutput>(
            "removeOrganizationMember",
            Sdk.removeOrganizationMember,
            Schemas.RemoveOrganizationMemberOutputSchemas,
            input,
            options,
        ),
        /**
         * Resend an organization invitation
         *
         * Emails a pending invitation again with the same link and restarts its 7-day expiry. Owners and Admins can call it with account credentials and an optional Idempotency-Key header. An expired, revoked or accepted invitation returns 409, and a resend within 60 seconds of the last send, or past the organization's 30 sends an hour, returns 429. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries.
         */
        resendOrganizationInvitation: (input: Schemas.ResendOrganizationInvitationInput, options?: RequestOptions) => invokers.data<Schemas.ResendOrganizationInvitationInput, Schemas.ResendOrganizationInvitationOutput>(
            "resendOrganizationInvitation",
            Sdk.resendOrganizationInvitation,
            Schemas.ResendOrganizationInvitationOutputSchemas,
            input,
            options,
        ),
        /**
         * Resubmit a rejected campaign
         *
         * Resubmits saved campaign corrections, with an optional appeal explanation. An explanation is required when content has not changed. If-Match must carry the ETag from your latest read of the campaign. Each accepted resubmission incurs the existing non-refundable registration amount. Replay pending requests with the same body, If-Match and Idempotency-Key; a request sent without a key can't be replayed. Idempotency-Key is optional: a retry with the same key and request within at least 24 hours of completion repeats nothing and answers the outcome of the first, and retries do not extend that window.
         */
        resubmitTenDlcCampaign: (input: Schemas.ResubmitTenDlcCampaignInput, options?: RequestOptions) => invokers.data<Schemas.ResubmitTenDlcCampaignInput, Schemas.ResubmitTenDlcCampaignOutput>(
            "resubmitTenDlcCampaign",
            Sdk.resubmitTenDlcCampaign,
            Schemas.ResubmitTenDlcCampaignOutputSchemas,
            input,
            options,
        ),
        /**
         * Revoke an organization invitation
         *
         * Revokes an invitation so its link can no longer be previewed or accepted; no email is sent, and an accepted invitation can't be revoked (409). Owners and Admins can call it with account credentials and an optional Idempotency-Key header. Revoking an invitation that is already revoked or expired succeeds. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries.
         */
        revokeOrganizationInvitation: (input: Schemas.RevokeOrganizationInvitationInput, options?: RequestOptions) => invokers.data<Schemas.RevokeOrganizationInvitationInput, Schemas.RevokeOrganizationInvitationOutput>(
            "revokeOrganizationInvitation",
            Sdk.revokeOrganizationInvitation,
            Schemas.RevokeOrganizationInvitationOutputSchemas,
            input,
            options,
        ),
        /**
         * End an organization OAuth client's previous secret
         *
         * Ends the previous secret now, before the end its rotation chose. The current secret goes on working. Repeating it changes nothing.
         */
        revokeOrganizationOauthClientPreviousSecret: (input: Schemas.RevokeOrganizationOauthClientPreviousSecretInput, options?: RequestOptions) => invokers.data<Schemas.RevokeOrganizationOauthClientPreviousSecretInput, Schemas.RevokeOrganizationOauthClientPreviousSecretOutput>(
            "revokeOrganizationOauthClientPreviousSecret",
            Sdk.revokeOrganizationOauthClientPreviousSecret,
            Schemas.RevokeOrganizationOauthClientPreviousSecretOutputSchemas,
            input,
            options,
        ),
        /**
         * End a Service Identity M2M client's previous secret
         *
         * Ends an M2M client's previous secret now, before the end its rotation chose. The current secret goes on working. Repeating it changes nothing. An API key answers 409.
         */
        revokeServiceIdentityCredentialPreviousSecret: (input: Schemas.RevokeServiceIdentityCredentialPreviousSecretInput, options?: RequestOptions) => invokers.data<Schemas.RevokeServiceIdentityCredentialPreviousSecretInput, Schemas.RevokeServiceIdentityCredentialPreviousSecretOutput>(
            "revokeServiceIdentityCredentialPreviousSecret",
            Sdk.revokeServiceIdentityCredentialPreviousSecret,
            Schemas.RevokeServiceIdentityCredentialPreviousSecretOutputSchemas,
            input,
            options,
        ),
        /**
         * Rotate an organization OAuth client's secret
         *
         * Gives the application a new secret, returned once as `secret`. The current one becomes the previous secret and keeps working for `expirePreviousSecretIn` seconds; a previous secret that still works ends at once. Send an Idempotency-Key and keep it across retries: a retry answers `secret: null`, while a new key or unkeyed retry rotates again and ends the secret it replaced. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries.
         */
        rotateOrganizationOauthClientSecret: (input: Schemas.RotateOrganizationOauthClientSecretInput, options?: RequestOptions) => invokers.data<Schemas.RotateOrganizationOauthClientSecretInput, Schemas.RotateOrganizationOauthClientSecretOutput>(
            "rotateOrganizationOauthClientSecret",
            Sdk.rotateOrganizationOauthClientSecret,
            Schemas.RotateOrganizationOauthClientSecretOutputSchemas,
            input,
            options,
        ),
        /**
         * Rotate a Service Identity M2M client's secret
         *
         * Gives an M2M client a new secret, returned once as `secret`, and keeps its client ID. The current one becomes the previous secret and keeps working for `expirePreviousSecretIn` seconds; a previous secret that still works ends at once. Send an Idempotency-Key and keep it across retries: a retry answers `secret: null`, while a new key or unkeyed retry rotates again and ends the secret it replaced. An API key answers 409. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries.
         */
        rotateServiceIdentityCredentialSecret: (input: Schemas.RotateServiceIdentityCredentialSecretInput, options?: RequestOptions) => invokers.data<Schemas.RotateServiceIdentityCredentialSecretInput, Schemas.RotateServiceIdentityCredentialSecretOutput>(
            "rotateServiceIdentityCredentialSecret",
            Sdk.rotateServiceIdentityCredentialSecret,
            Schemas.RotateServiceIdentityCredentialSecretOutputSchemas,
            input,
            options,
        ),
        /**
         * Subscribe to organization SSO
         *
         * Starts the organization's SSO subscription, billed monthly in advance and prorated. Send the current quote from getSsoSubscription as expectedAmount, expectedCurrency and expectedCurrentPeriodEnd, because a changed price returns 409; the 202 means the request was accepted, and the charge and its outcome then show in the subscription's state. Only Owners and Admins can call it, with account credentials and an optional Idempotency-Key header. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries.
         */
        subscribeSso: (input: Schemas.SubscribeSsoInput, options?: RequestOptions) => invokers.data<Schemas.SubscribeSsoInput, Schemas.SubscribeSsoOutput>(
            "subscribeSso",
            Sdk.subscribeSso,
            Schemas.SubscribeSsoOutputSchemas,
            input,
            options,
        ),
        /**
         * Transfer organization ownership to an existing member
         *
         * Makes another active member the Owner and turns the current Owner into a Member. Only the Owner can call it, with account credentials and an optional Idempotency-Key header. Send the organization's current version, not a membership version, as expectedVersion; a stale version or naming yourself returns 409. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries.
         */
        transferOrganizationOwnership: (input: Schemas.TransferOrganizationOwnershipInput, options?: RequestOptions) => invokers.data<Schemas.TransferOrganizationOwnershipInput, Schemas.TransferOrganizationOwnershipOutput>(
            "transferOrganizationOwnership",
            Sdk.transferOrganizationOwnership,
            Schemas.TransferOrganizationOwnershipOutputSchemas,
            input,
            options,
        ),
        /**
         * Trigger sole-proprietor OTP
         *
         * Requests delivery of a verification code for an organization-owned sole-proprietor brand. A 202 response acknowledges the delivery request and does not mean the brand has been verified. Inspect the OTP status and submit the received code through verifyTenDlcBrandOtp. Requests may be rate limited. Idempotency-Key is optional: a retry with the same key and request within at least 24 hours of completion repeats nothing and answers the outcome of the first, and retries do not extend that window. Supply organizationId for the organization that owns the registration.
         */
        triggerTenDlcBrandOtp: (input: Schemas.TriggerTenDlcBrandOtpInput, options?: RequestOptions) => invokers.data<Schemas.TriggerTenDlcBrandOtpInput, Schemas.TriggerTenDlcBrandOtpOutput>(
            "triggerTenDlcBrandOtp",
            Sdk.triggerTenDlcBrandOtp,
            Schemas.TriggerTenDlcBrandOtpOutputSchemas,
            input,
            options,
        ),
        /**
         * Change organization name
         *
         * Renames the organization and returns it with its new version. Owners and Admins can call it with account credentials. Send the current version as expectedVersion, because a stale version returns 409.
         */
        updateOrganization: (input: Schemas.UpdateOrganizationInput, options?: RequestOptions) => invokers.data<Schemas.UpdateOrganizationInput, Schemas.UpdateOrganizationOutput>(
            "updateOrganization",
            Sdk.updateOrganization,
            Schemas.UpdateOrganizationOutputSchemas,
            input,
            options,
        ),
        /**
         * Change an organization member's role across all projects
         *
         * Changes an active member's role to admin, member or viewer. Owners and Admins can call it with account credentials, but only the Owner can make someone an Admin or change an Admin's role, and nobody can change the Owner's role or their own here (409). Send the member's current membership version as expectedVersion, because a stale version returns 409.
         */
        updateOrganizationMemberRole: (input: Schemas.UpdateOrganizationMemberRoleInput, options?: RequestOptions) => invokers.data<Schemas.UpdateOrganizationMemberRoleInput, Schemas.UpdateOrganizationMemberRoleOutput>(
            "updateOrganizationMemberRole",
            Sdk.updateOrganizationMemberRole,
            Schemas.UpdateOrganizationMemberRoleOutputSchemas,
            input,
            options,
        ),
        /**
         * Update an organization OAuth client
         *
         * Requires If-Match from the latest answer that returned the client. A stale value returns 412; a rotation makes earlier ETags stale too.
         */
        updateOrganizationOauthClient: (input: Schemas.UpdateOrganizationOauthClientInput, options?: RequestOptions) => invokers.data<Schemas.UpdateOrganizationOauthClientInput, Schemas.UpdateOrganizationOauthClientOutput>(
            "updateOrganizationOauthClient",
            Sdk.updateOrganizationOauthClient,
            Schemas.UpdateOrganizationOauthClientOutputSchemas,
            input,
            options,
        ),
        /**
         * Update a Service Identity
         *
         * Changes a Service Identity's name, its permissions (the list replaces the current one) or its status. Disabling an identity stops its API keys and M2M tokens from authorizing requests without revoking them, and an identity managed by an app installation can't be changed (409). Owners and Admins can call it with account credentials; send the current version as expectedVersion, because a stale version returns 409.
         */
        updateServiceIdentity: (input: Schemas.UpdateServiceIdentityInput, options?: RequestOptions) => invokers.data<Schemas.UpdateServiceIdentityInput, Schemas.UpdateServiceIdentityOutput>(
            "updateServiceIdentity",
            Sdk.updateServiceIdentity,
            Schemas.UpdateServiceIdentityOutputSchemas,
            input,
            options,
        ),
        /**
         * Correct a brand
         *
         * Updates a brand with a JSON Merge Patch of its profile: the fields the body names change, address merges field by field, and the rest keep their values. A PATCH containing only supportEmail commits synchronously. Registry-facing and mixed changes use a durable correction: the complete revised profile becomes active atomically once the registry applies it, and if registration then fails the brand reports action_required with that profile and its failureReasons. On a brand whose registration was not accepted, the same PATCH fixes and resubmits it; resubmitting unchanged details returns REGISTRATION_DETAILS_UNCHANGED. A brand's profile type is immutable. For a personal brand, omit profile.phone unless capabilities.editableFields lists it. Once the registry has created a record, submitting a phone number returns INVALID_LIFECYCLE_STATE (409), even if registration failed. Idempotency-Key is optional: a retry with the same key and request within at least 24 hours of completion repeats nothing and answers the outcome of the first, and retries do not extend that window.
         */
        updateTenDlcBrand: (input: Schemas.UpdateTenDlcBrandInput, options?: RequestOptions) => invokers.data<Schemas.UpdateTenDlcBrandInput, Schemas.UpdateTenDlcBrandOutput>(
            "updateTenDlcBrand",
            Sdk.updateTenDlcBrand,
            Schemas.UpdateTenDlcBrandOutputSchemas,
            input,
            options,
        ),
        /**
         * Update a campaign
         *
         * Updates the campaign fields the body names, as a JSON Merge Patch: an omitted field keeps its value, and null removes embeddedLinkSample. If-Match must carry the ETag from your latest read of the campaign. Name changes are local and allowed in every state. Eligible rejected campaigns save content locally until resubmit. Ready campaigns allow asynchronous sample changes. Other states lock campaign content. Idempotency-Key is optional: a retry with the same key and request within at least 24 hours of completion repeats nothing and answers the outcome of the first, and retries do not extend that window.
         */
        updateTenDlcCampaign: (input: Schemas.UpdateTenDlcCampaignInput, options?: RequestOptions) => invokers.data<Schemas.UpdateTenDlcCampaignInput, Schemas.UpdateTenDlcCampaignOutput>(
            "updateTenDlcCampaign",
            Sdk.updateTenDlcCampaign,
            Schemas.UpdateTenDlcCampaignOutputSchemas,
            input,
            options,
        ),
        /**
         * Verify sole-proprietor OTP
         *
         * Submits otpPin for the selected organization-owned sole-proprietor brand and returns its updated, redacted verification state. A rejected code, a locked verification flow, or rate limiting is reported as an error; read the current OTP status before deciding whether to request another code. Idempotency-Key is optional: a retry with the same key and request within at least 24 hours of completion repeats nothing and answers the outcome of the first, and retries do not extend that window. Supply organizationId for the organization that owns the registration.
         */
        verifyTenDlcBrandOtp: (input: Schemas.VerifyTenDlcBrandOtpInput, options?: RequestOptions) => invokers.data<Schemas.VerifyTenDlcBrandOtpInput, Schemas.VerifyTenDlcBrandOtpOutput>(
            "verifyTenDlcBrandOtp",
            Sdk.verifyTenDlcBrandOtp,
            Schemas.VerifyTenDlcBrandOtpOutputSchemas,
            input,
            options,
        ),
    },
    projects: {
        agentProfile: {
            /**
             * Commit agent avatar
             *
             * Commits an agent avatar previously uploaded through createAgentProfileAvatarUpload. Call this only after the direct multipart upload succeeds, using the uploadId from the same upload session. The service validates the temporary object's Project ownership, size, content type, image bytes, dimensions, encryption, and age before changing the agent profile.
             */
            commitAvatar: (input: Schemas.CommitAgentProfileAvatarInput, options?: RequestOptions) => invokers.data<Schemas.CommitAgentProfileAvatarInput, Schemas.CommitAgentProfileAvatarOutput>(
                "commitAgentProfileAvatar",
                Sdk.commitAgentProfileAvatar,
                Schemas.CommitAgentProfileAvatarOutputSchemas,
                input,
                options,
            ),
            /**
             * Create agent avatar upload
             *
             * Creates a ten-minute, Project-bound presigned S3 POST for a JPEG, PNG, or WebP agent avatar up to 5 MiB. Copy every returned formFields entry into a multipart/form-data request to uploadUrl, append the local file as the final form part, and upload it directly without sending Photon credentials. After the upload succeeds, call commitAgentProfileAvatar with the returned uploadId. Do not cache or log the upload URL or form fields.
             */
            createAvatarUpload: (input: Schemas.CreateAgentProfileAvatarUploadInput, options?: RequestOptions) => invokers.data<Schemas.CreateAgentProfileAvatarUploadInput, Schemas.CreateAgentProfileAvatarUploadOutput>(
                "createAgentProfileAvatarUpload",
                Sdk.createAgentProfileAvatarUpload,
                Schemas.CreateAgentProfileAvatarUploadOutputSchemas,
                input,
                options,
            ),
            /**
             * Get agent profile
             *
             * Returns the agent profile belonging to the identified project. The profile is project-scoped and is distinct from the authenticated account's personal profile. Use the dedicated avatar operations when uploading or removing an agent avatar.
             */
            get: (input: Schemas.GetAgentProfileInput, options?: RequestOptions) => invokers.data<Schemas.GetAgentProfileInput, Schemas.GetAgentProfileOutput>(
                "getAgentProfile",
                Sdk.getAgentProfile,
                Schemas.GetAgentProfileOutputSchemas,
                input,
                options,
            ),
            /**
             * Reset agent avatar
             *
             * Replaces the selected project's agent avatar with the project's default avatar, a generated planet image derived from the project ID, and returns the updated agent profile. The reset does not restore an earlier avatar: a custom avatar it replaces is discarded and must be uploaded and committed again to use it. When the default avatar is already in use, the profile is returned unchanged. This does not change the account's personal profile picture.
             */
            resetAvatar: (input: Schemas.ResetAgentProfileAvatarInput, options?: RequestOptions) => invokers.data<Schemas.ResetAgentProfileAvatarInput, Schemas.ResetAgentProfileAvatarOutput>(
                "resetAgentProfileAvatar",
                Sdk.resetAgentProfileAvatar,
                Schemas.ResetAgentProfileAvatarOutputSchemas,
                input,
                options,
            ),
            /**
             * Update agent profile
             *
             * Updates the supplied firstName and lastName fields in the project's agent profile and returns the updated profile. Avatar upload, commit and reset are separate operations. The caller must be authorized to change configuration for the selected project.
             */
            update: (input: Schemas.UpdateAgentProfileInput, options?: RequestOptions) => invokers.data<Schemas.UpdateAgentProfileInput, Schemas.UpdateAgentProfileOutput>(
                "updateAgentProfile",
                Sdk.updateAgentProfile,
                Schemas.UpdateAgentProfileOutputSchemas,
                input,
                options,
            ),
        },
        billing: {
            /**
             * Change a project subscription's plan
             *
             * Changes the plan one of the project's subscriptions holds, redeeming promotionCode when given. Moving to a higher tier upgrades immediately; moving to a lower tier schedules a downgrade at period end. To leave a paid plan, change to the category's default plan (isDefault: true in listBillingPlans); to cancel a scheduledPlanChange, change to the plan currently held. Returns 202 Accepted with an ADS-0004 operation and a Location header to poll until succeeded or failed; replaying the request returns the same operation. Requires project:manage_billing. An Idempotency-Key header is optional; completed idempotency records are retained for at least 24 hours without sliding on retry. A project another service manages answers 409 PROJECT_MANAGED: change its plan through that service. A plan change refused because a partner manages the organization's billing answers 409 BILLING_PARTNER_MANAGED.
             */
            changeProjectSubscriptionPlan: (input: Schemas.ChangeProjectSubscriptionPlanInput, options?: RequestOptions) => invokers.data<Schemas.ChangeProjectSubscriptionPlanInput, Schemas.ChangeProjectSubscriptionPlanOutput>(
                "changeProjectSubscriptionPlan",
                Sdk.changeProjectSubscriptionPlan,
                Schemas.ChangeProjectSubscriptionPlanOutputSchemas,
                input,
                options,
            ),
            /**
             * Get a billing plan
             *
             * Returns a single published billing plan by its id. No authentication is required. Reading the catalog does not change billing.
             */
            getBillingPlan: (input: Schemas.GetBillingPlanInput, options?: RequestOptions) => invokers.data<Schemas.GetBillingPlanInput, Schemas.GetBillingPlanOutput>(
                "getBillingPlan",
                Sdk.getBillingPlan,
                Schemas.GetBillingPlanOutputSchemas,
                input,
                options,
            ),
            /**
             * Get project billing operation
             *
             * Returns the authoritative ADS-0004 state of an asynchronous project billing operation. Poll while status is pending or requires_action (honoring Retry-After) until succeeded or failed.
             */
            getProjectBillingOperation: (input: Schemas.GetProjectBillingOperationInput, options?: RequestOptions) => invokers.data<Schemas.GetProjectBillingOperationInput, Schemas.GetProjectBillingOperationOutput>(
                "getProjectBillingOperation",
                Sdk.getProjectBillingOperation,
                Schemas.GetProjectBillingOperationOutputSchemas,
                input,
                options,
            ),
            /**
             * Get project billing usage
             *
             * Returns the current billing-period metered usage of each subscription the project holds: its period, accrued cost, and usage per metric. Optionally filter by category. Requires project:read_usage. Does not modify billing.
             */
            getProjectBillingUsage: (input: Schemas.GetProjectBillingUsageInput, options?: RequestOptions) => invokers.data<Schemas.GetProjectBillingUsageInput, Schemas.GetProjectBillingUsageOutput>(
                "getProjectBillingUsage",
                Sdk.getProjectBillingUsage,
                Schemas.GetProjectBillingUsageOutputSchemas,
                input,
                options,
            ),
            /**
             * Get a project subscription
             *
             * Returns the authoritative live state of one of the project's subscriptions: the summary fields plus active plan terms, overrides, held fixed charges, coupons, billing period, and timeZone. Returns 404 SUBSCRIPTION_NOT_FOUND when the project holds no such subscription. Requires project:read_billing.
             */
            getProjectSubscription: (input: Schemas.GetProjectSubscriptionInput, options?: RequestOptions) => invokers.data<Schemas.GetProjectSubscriptionInput, Schemas.GetProjectSubscriptionOutput>(
                "getProjectSubscription",
                Sdk.getProjectSubscription,
                Schemas.GetProjectSubscriptionOutputSchemas,
                input,
                options,
            ),
            /**
             * List billing plans
             *
             * Lists published public billing plans. Optionally filter by category. No authentication is required. Reading the catalog does not change billing.
             */
            listBillingPlans: (input: Schemas.ListBillingPlansInput = {}, options?: RequestOptions) => invokers.data<Schemas.ListBillingPlansInput, Schemas.ListBillingPlansOutput>(
                "listBillingPlans",
                Sdk.listBillingPlans,
                Schemas.ListBillingPlansOutputSchemas,
                input,
                options,
            ),
            /**
             * List project subscriptions
             *
             * Lists a summary of each subscription the project holds, from low-latency snapshots: the plan held, the feature entitlements in effect, the payer's standing, and a scheduled plan change. For pricing, held fixed charges, coupons, and the billing period, read the subscription by id with getProjectSubscription. Requires project:read_usage.
             */
            listProjectSubscriptions: (input: Schemas.ListProjectSubscriptionsInput, options?: RequestOptions) => invokers.data<Schemas.ListProjectSubscriptionsInput, Schemas.ListProjectSubscriptionsOutput>(
                "listProjectSubscriptions",
                Sdk.listProjectSubscriptions,
                Schemas.ListProjectSubscriptionsOutputSchemas,
                input,
                options,
            ),
            /**
             * Preview a project billing change
             *
             * Previews a plan change (type: plan_change) or fixed-charge quantity change (type: fixed_charge) on one of the project's subscriptions, named by subscriptionId, returning simulated dueNow, dueLater, upcomingInvoices, and nextCharge. Execute plan changes with changeProjectSubscriptionPlan; fixed-charge units (such as dedicated lines and phone numbers) are purchased or released via their owning product APIs. Including promotionCode requires project:manage_billing. Does not modify billing.
             */
            previewProjectBillingChange: (input: Schemas.PreviewProjectBillingChangeInput, options?: RequestOptions) => invokers.data<Schemas.PreviewProjectBillingChangeInput, Schemas.PreviewProjectBillingChangeOutput>(
                "previewProjectBillingChange",
                Sdk.previewProjectBillingChange,
                Schemas.PreviewProjectBillingChangeOutputSchemas,
                input,
                options,
            ),
        },
        platforms: {
            imessage: {
                assignments: {
                    /**
                     * Create shared line assignment
                     *
                     * Maps an end user's iMessage handle — an E.164 phone number or an email address — onto one of the project's pooled shared iMessage lines, consuming a seat from the project's entitlement. The assigned number is allocated by the server. When an email address is supplied in `email` the user is sent an invite asynchronously to that address; it is never inferred from the handle, and the response never reports whether the send succeeded. Idempotency-Key is optional and retained for a non-sliding 24-hour window from completion. Requires the platforms:write permission bound to the project resource in the path.
                     */
                    create: (input: Schemas.CreateSharedLineAssignmentInput, options?: RequestOptions) => invokers.data<Schemas.CreateSharedLineAssignmentInput, Schemas.CreateSharedLineAssignmentOutput>(
                        "createSharedLineAssignment",
                        Sdk.createSharedLineAssignment,
                        Schemas.CreateSharedLineAssignmentOutputSchemas,
                        input,
                        options,
                    ),
                    /**
                     * Get shared line assignment
                     *
                     * Reads one shared line assignment. Requires the platforms:read permission bound to the project resource in the path.
                     */
                    get: (input: Schemas.GetSharedLineAssignmentInput, options?: RequestOptions) => invokers.data<Schemas.GetSharedLineAssignmentInput, Schemas.GetSharedLineAssignmentOutput>(
                        "getSharedLineAssignment",
                        Sdk.getSharedLineAssignment,
                        Schemas.GetSharedLineAssignmentOutputSchemas,
                        input,
                        options,
                    ),
                    /**
                     * List shared line assignments
                     *
                     * Lists the project's shared line assignments, oldest first. Released assignments are excluded unless includeReleased is set. Requires the platforms:read permission bound to the project resource in the path.
                     */
                    list: (input: Schemas.ListSharedLineAssignmentsInput, options?: RequestOptions) => invokers.data<Schemas.ListSharedLineAssignmentsInput, Schemas.ListSharedLineAssignmentsOutput>(
                        "listSharedLineAssignments",
                        Sdk.listSharedLineAssignments,
                        Schemas.ListSharedLineAssignmentsOutputSchemas,
                        input,
                        options,
                    ),
                    /**
                     * Release shared line assignment
                     *
                     * Releases a shared line assignment, freeing both its seat and its handle for reassignment. The row is retained for audit and returned with releasedAt set, so repeating the call is safe. Requires the platforms:write permission bound to the project resource in the path.
                     */
                    release: (input: Schemas.ReleaseSharedLineAssignmentInput, options?: RequestOptions) => invokers.data<Schemas.ReleaseSharedLineAssignmentInput, Schemas.ReleaseSharedLineAssignmentOutput>(
                        "releaseSharedLineAssignment",
                        Sdk.releaseSharedLineAssignment,
                        Schemas.ReleaseSharedLineAssignmentOutputSchemas,
                        input,
                        options,
                    ),
                },
            },
            /**
             * Assign or replace SMS line campaign
             *
             * Attach a ready campaign from this project’s organization to its line. Requires platforms:write for the project; human and machine actors retain their authenticated identity. Requires the current assignment version. Provider provisioning runs asynchronously. If the operation fails, its `error` is the problem of one of these codes: `SMS_CAMPAIGN_PROVIDER_REJECTED`, `SMS_CAMPAIGN_RECONCILIATION_REQUIRED`, `SMS_CAMPAIGN_REVOKED`.
             */
            assignSmsLineCampaign: (input: Schemas.AssignSmsLineCampaignInput, options?: RequestOptions) => invokers.data<Schemas.AssignSmsLineCampaignInput, Schemas.AssignSmsLineCampaignOutput>(
                "assignSmsLineCampaign",
                Sdk.assignSmsLineCampaign,
                Schemas.AssignSmsLineCampaignOutputSchemas,
                input,
                options,
            ),
            /**
             * Assign Voice line profile
             *
             * Assigns or replaces a line's explicit additional-profile override when the resource version matches. The current default cannot be assigned explicitly. The pstn_voice ability remains the admission source of truth. Requires platforms:write bound to the path project.
             */
            assignVoiceLineProfile: (input: Schemas.AssignVoiceLineProfileInput, options?: RequestOptions) => invokers.data<Schemas.AssignVoiceLineProfileInput, Schemas.AssignVoiceLineProfileOutput>(
                "assignVoiceLineProfile",
                Sdk.assignVoiceLineProfile,
                Schemas.AssignVoiceLineProfileOutputSchemas,
                input,
                options,
            ),
            /**
             * Batch update Voice line assignments
             *
             * Atomically sets additional-profile overrides or switches lines back to the project default for up to 100 Voice-capable lines. A null profileId means use the default. Every expected resource version must match or no line changes. Requires platforms:write bound to the path project.
             */
            batchUpdateVoiceLineProfileAssignments: (input: Schemas.BatchUpdateVoiceLineProfileAssignmentsInput, options?: RequestOptions) => invokers.data<Schemas.BatchUpdateVoiceLineProfileAssignmentsInput, Schemas.BatchUpdateVoiceLineProfileAssignmentsOutput>(
                "batchUpdateVoiceLineProfileAssignments",
                Sdk.batchUpdateVoiceLineProfileAssignments,
                Schemas.BatchUpdateVoiceLineProfileAssignmentsOutputSchemas,
                input,
                options,
            ),
            /**
             * Cancel operation
             *
             * Withdraws a provision that has not been fulfilled yet. This is an operations action rather than a DELETE, because there is nothing to delete: no resource exists until the work commits. Whether it is accepted depends on the resource type — a dedicated iMessage line may sit waiting on inventory for hours and withdrawing costs nothing, while an SMS number is cancellable during inventory waiting and answers 409 once the workflow commits to its first provider order. Campaign assignment and detachment operations cannot be cancelled in any state. Wait for completion before requesting another change; that new change is not a guaranteed rollback. The output-only `cancellable` field is a snapshot; the cancellation transaction always checks the current phase under a row lock. A cancel that loses the race against the work finishing also answers 409: the resource exists and is billed for, so what you want then is to release it. Nothing is charged for a cancelled provision — billing runs after the work, so there is never anything to refund. Requires the platforms:write permission bound to the project resource in the path.
             */
            cancelOperation: (input: Schemas.CancelOperationInput, options?: RequestOptions) => invokers.data<Schemas.CancelOperationInput, Schemas.CancelOperationOutput>(
                "cancelOperation",
                Sdk.cancelOperation,
                Schemas.CancelOperationOutputSchemas,
                input,
                options,
            ),
            /**
             * Commit WhatsApp line profile picture
             *
             * Validates an uploaded picture and makes it the custom picture of a line in custom mode. 409 when the line is not in custom mode, before If-Match is compared. If-Match compares the picture's entity-tag; a line with no picture has none, so a first commit with If-Match answers 412. Answers once the line applied it, within about 20 seconds, with the same failures as setting the profile; 502 with reason picture_not_applied when the picture was refused: the line is unchanged, the line's change may be used, and the upload can be committed again. Repeating the commit that made the current picture answers it at once without comparing If-Match, unless another change to the line is pending (409); repeating a commit that is still being applied joins it after the same If-Match comparison, so on a line with no picture a repeat with If-Match answers 412. Requires platforms:write bound to the path project.
             */
            commitWhatsappLineProfilePicture: (input: Schemas.CommitWhatsappLineProfilePictureInput, options?: RequestOptions) => invokers.data<Schemas.CommitWhatsappLineProfilePictureInput, Schemas.CommitWhatsappLineProfilePictureOutput>(
                "commitWhatsappLineProfilePicture",
                Sdk.commitWhatsappLineProfilePicture,
                Schemas.CommitWhatsappLineProfilePictureOutputSchemas,
                input,
                options,
            ),
            /**
             * Configure Voice outbound credential
             *
             * Configures a SIP credential for outbound calls from a profile when the shared profile version matches. Outbound calls are paid usage, so the organization needs a payment method and no invoices overdue 7 days or more; otherwise this returns 402 ENTITLEMENT_REQUIRED with a reason. authentication.algorithm is required: SHA-256 is recommended, while MD5 is a weaker legacy option supported over UDP, TCP, and TLS; TLS is strongly recommended because UDP and TCP do not encrypt SIP signaling. The profileId may identify the default or an additional profile. The new password is returned once and is never recoverable: an idempotent replay returns null for authentication.password, so if the initial response is lost the client must call POST /v1/projects/{projectId}/platforms/voice/profiles/{profileId}/outbound/rotate to mint a new password. Idempotency-Key is optional and retained permanently per project and operation (exceeding the 24-hour non-sliding minimum). Requires platforms:write bound to the path project.
             */
            configureVoiceProfileOutbound: (input: Schemas.ConfigureVoiceProfileOutboundInput, options?: RequestOptions) => invokers.data<Schemas.ConfigureVoiceProfileOutboundInput, Schemas.ConfigureVoiceProfileOutboundOutput>(
                "configureVoiceProfileOutbound",
                Sdk.configureVoiceProfileOutbound,
                Schemas.ConfigureVoiceProfileOutboundOutputSchemas,
                input,
                options,
            ),
            /**
             * Connect email domain
             *
             * Reserves a normalized DNS domain and starts its durable email-provider setup. The accepted provision consumes one email-domain entitlement slot until it fails, is cancelled, or becomes a live resource; the plan's email.max_email_domains value sets the project limit. The customer resource does not exist until provider identity and DNS setup reach READY; poll the returned operation for progress. A domain may have only one unfinished provision or live resource globally. Email domains have no additional per-domain charge. Idempotency-Key is optional and permanent when supplied (retained permanently, exceeding the 24-hour non-sliding minimum): replaying the same key and canonical domain returns the original operation forever. Requires the platforms:write permission bound to the project resource in the path. If the operation fails, its `error` is the problem of one of these codes: `EMAIL_DOMAIN_PROVIDER_REJECTED`, `EMAIL_DOMAIN_VERIFICATION_FAILED`, `EMAIL_DOMAIN_VERIFICATION_TIMED_OUT`, `EMAIL_TENANT_SETUP_TIMED_OUT`.
             */
            connectEmailDomain: (input: Schemas.ConnectEmailDomainInput, options?: RequestOptions) => invokers.data<Schemas.ConnectEmailDomainInput, Schemas.ConnectEmailDomainOutput>(
                "connectEmailDomain",
                Sdk.connectEmailDomain,
                Schemas.ConnectEmailDomainOutputSchemas,
                input,
                options,
            ),
            /**
             * Connect Telegram bot
             *
             * Starts a free managed Telegram bot connection. Each project may own one current bot and have one unfinished Telegram provision, including user interaction and failure cleanup. Idempotency-Key is optional and permanent when supplied (retained permanently, exceeding the 24-hour non-sliding minimum): a matching key replays its original operation before either conflict check, even after completion or while a newer setup is active. Otherwise, an unfinished provision takes precedence over an existing bot and returns 409 TELEGRAM_PROVISION_IN_PROGRESS with its operationId and operationUrl; resume it, cancel it while cancellation is available, or wait for it to finish. Only when no provision is active does an existing non-retired bot return 409 TELEGRAM_BOT_ALREADY_CONNECTED with its resourceId; disconnect it before connecting another, even if messaging is disabled or disconnect is unfinished. Rejected keys remain reusable. Open detail.setupUrl to create a new bot, whose name and username are chosen in Telegram, or to connect an existing managed bot, then poll Location. The link remains usable while the operation is active and never expires. POST, GET and list share the same operation details. The API includes detail.setupUrl only for callers with platforms:write for the project; read-only callers receive the other details unchanged. If the operation fails, its `error` is the problem of one of these codes: `TELEGRAM_BOT_ALREADY_CONNECTED`, `TELEGRAM_CONFIGURATION_FAILED`.
             */
            connectTelegramBot: (input: Schemas.ConnectTelegramBotInput, options?: RequestOptions) => invokers.data<Schemas.ConnectTelegramBotInput, Schemas.ConnectTelegramBotOutput>(
                "connectTelegramBot",
                Sdk.connectTelegramBot,
                Schemas.ConnectTelegramBotOutputSchemas,
                input,
                options,
            ),
            /**
             * Count filtered verification codes
             *
             * Counts the verification codes Photon kept from this project's dedicated lines, optionally for one `platform`. Without `receivedAfter` and `receivedBefore` the window is the 30 days before the request; a window longer than 366 days is rejected. The response echoes the window it resolved, so the number always says which period it covers. Requires the platforms:read permission bound to the project resource in the path.
             */
            countFilteredVerificationCodes: (input: Schemas.CountFilteredVerificationCodesInput, options?: RequestOptions) => invokers.data<Schemas.CountFilteredVerificationCodesInput, Schemas.CountFilteredVerificationCodesOutput>(
                "countFilteredVerificationCodes",
                Sdk.countFilteredVerificationCodes,
                Schemas.CountFilteredVerificationCodesOutputSchemas,
                input,
                options,
            ),
            /**
             * Count a line's filtered verification codes
             *
             * Counts the verification codes Photon kept from one dedicated line. Without `receivedAfter` and `receivedBefore` the window is the 30 days before the request; a window longer than 366 days is rejected. The response echoes the window it resolved, so the number always says which period it covers. Answers 404 unless the project holds the resource now. Codes from an earlier tenure stay in the project-wide list. Filter by `platform` — a dedicated line receives both iMessage and WhatsApp. Requires the platforms:read permission bound to the project resource in the path.
             */
            countResourceFilteredVerificationCodes: (input: Schemas.CountResourceFilteredVerificationCodesInput, options?: RequestOptions) => invokers.data<Schemas.CountResourceFilteredVerificationCodesInput, Schemas.CountResourceFilteredVerificationCodesOutput>(
                "countResourceFilteredVerificationCodes",
                Sdk.countResourceFilteredVerificationCodes,
                Schemas.CountResourceFilteredVerificationCodesOutputSchemas,
                input,
                options,
            ),
            /**
             * Create default Voice profile
             *
             * Creates the project default Voice profile when absent. Repeating the request without a key returns the existing default with 200 when its protocol and mediaEncryption match, without changing its version; a different existing default answers 409 VOICE_DEFAULT_PROFILE_EXISTS. Idempotency-Key is optional and retained for 24 hours from completion: a retry with the same key and body returns the default with 200, and the same key with a different body answers 422 IDEMPOTENCY_KEY_REUSED. Direction configuration is managed separately. Requires platforms:write bound to the path project.
             */
            createDefaultVoiceProfile: (input: Schemas.CreateDefaultVoiceProfileInput, options?: RequestOptions) => invokers.data<Schemas.CreateDefaultVoiceProfileInput, Schemas.CreateDefaultVoiceProfileOutput>(
                "createDefaultVoiceProfile",
                Sdk.createDefaultVoiceProfile,
                Schemas.CreateDefaultVoiceProfileOutputSchemas,
                input,
                options,
            ),
            /**
             * Create email Inbox
             *
             * Claims the address localPart@domain on a hosted domain, or a random unused address on domain when localPart is omitted. An address in use, reserved by Photon or released earlier returns 409 EMAIL_INBOX_ADDRESS_TAKEN; released addresses are never assigned again. The plan's email.max_email_inboxes value sets the project's Inbox limit, which is separate from its custom-domain limit; creates in progress count toward it. Poll the operation in Location until the Inbox is ready. Read response.resourceId on success, then get the resource to find detail.address. To send from it, create or get the email User for that address and use its id as senderId. An optional Idempotency-Key is scoped to this project and endpoint: a retry with the same key and body returns the operation the first request started, and the same key with a different body returns 422 IDEMPOTENCY_KEY_REUSED. A refused request starts no operation, so a retry with its key is checked again. Requires platforms:write. If the operation fails, its `error` is the problem of one of these codes: `EMAIL_INBOX_PROVISION_FAILED`.
             */
            createEmailInbox: (input: Schemas.CreateEmailInboxInput, options?: RequestOptions) => invokers.data<Schemas.CreateEmailInboxInput, Schemas.CreateEmailInboxOutput>(
                "createEmailInbox",
                Sdk.createEmailInbox,
                Schemas.CreateEmailInboxOutputSchemas,
                input,
                options,
            ),
            /**
             * Create Voice profile
             *
             * Creates a direction-neutral additional Voice profile. The project default must already exist. Idempotency-Key is optional and retained for 24 hours from completion: a retry with the same key and body returns the profile it created without creating another (404 VOICE_PROFILE_NOT_FOUND once that profile is deleted), and the same key with a different body answers 422 IDEMPOTENCY_KEY_REUSED. Requires platforms:write bound to the path project.
             */
            createVoiceProfile: (input: Schemas.CreateVoiceProfileInput, options?: RequestOptions) => invokers.data<Schemas.CreateVoiceProfileInput, Schemas.CreateVoiceProfileOutput>(
                "createVoiceProfile",
                Sdk.createVoiceProfile,
                Schemas.CreateVoiceProfileOutputSchemas,
                input,
                options,
            ),
            /**
             * Create WhatsApp line profile picture upload
             *
             * Creates a 10-minute presigned upload for a JPEG, PNG, or WebP picture of at most 5 MiB and 4096 pixels per side. Changes nothing. Send the file as multipart/form-data to uploadUrl with every form field, without Photon credentials, then commit it with commitWhatsappLineProfilePicture. Requires platforms:write bound to the path project.
             */
            createWhatsappLineProfilePictureUpload: (input: Schemas.CreateWhatsappLineProfilePictureUploadInput, options?: RequestOptions) => invokers.data<Schemas.CreateWhatsappLineProfilePictureUploadInput, Schemas.CreateWhatsappLineProfilePictureUploadOutput>(
                "createWhatsappLineProfilePictureUpload",
                Sdk.createWhatsappLineProfilePictureUpload,
                Schemas.CreateWhatsappLineProfilePictureUploadOutputSchemas,
                input,
                options,
            ),
            /**
             * Create WhatsApp shared line assignment
             *
             * Maps an end user's phone number onto one of the project's pooled shared WhatsApp lines, consuming a seat from the project's WhatsApp entitlement. The assigned number is allocated by the server. When an email address is supplied the user is sent an invite asynchronously; the response never reports whether that succeeded. Idempotency-Key is optional and retained for a non-sliding 24-hour window from completion. Requires the platforms:write permission bound to the project resource in the path.
             */
            createWhatsappSharedLineAssignment: (input: Schemas.CreateWhatsappSharedLineAssignmentInput, options?: RequestOptions) => invokers.data<Schemas.CreateWhatsappSharedLineAssignmentInput, Schemas.CreateWhatsappSharedLineAssignmentOutput>(
                "createWhatsappSharedLineAssignment",
                Sdk.createWhatsappSharedLineAssignment,
                Schemas.CreateWhatsappSharedLineAssignmentOutputSchemas,
                input,
                options,
            ),
            /**
             * Create WhatsApp VoIP sender
             *
             * Registers an active, SMS-capable Photon VoIP line on this project's connected WhatsApp Business Account. The account is resolved server-side; callers never select a WABA. The platform creates or reuses the Meta number, requests and consumes the SMS ownership code internally, verifies it, and registers the sender. displayName is optional; when omitted the project agent profile name is snapshotted before acceptance. The VoIP line remains a separate resource and never receives the whatsapp_business ability. Idempotency-Key is optional and permanent when supplied (retained permanently, exceeding the 24-hour non-sliding minimum): replaying the same key and request parameters returns the original operation forever. Requires the platforms:write permission bound to the project resource in the path. If the operation fails, its `error` is the problem of one of these codes: `WHATSAPP_AUTHORIZATION_REVOKED`, `WHATSAPP_DISPLAY_NAME_CONFLICT`, `WHATSAPP_NUMBER_ADD_REFUSED`, `WHATSAPP_NUMBER_LOOKUP_FAILED`, `WHATSAPP_REGISTRATION_REFUSED`, `WHATSAPP_VERIFICATION_REFUSED`, `WHATSAPP_VERIFICATION_REQUEST_REFUSED`, `WHATSAPP_VERIFICATION_TIMED_OUT`.
             */
            createWhatsappVoipSender: (input: Schemas.CreateWhatsappVoipSenderInput, options?: RequestOptions) => invokers.data<Schemas.CreateWhatsappVoipSenderInput, Schemas.CreateWhatsappVoipSenderOutput>(
                "createWhatsappVoipSender",
                Sdk.createWhatsappVoipSender,
                Schemas.CreateWhatsappVoipSenderOutputSchemas,
                input,
                options,
            ),
            /**
             * Delete email Inbox
             *
             * Releases one hosted email Inbox. The address is tombstoned and never assigned again. Answers 202 with Location at the Inbox operation; poll it until the Release finishes. A successful Release means Photon has applied the tombstone; a send that passed its final check may still finish. If the Release fails, delete the Inbox again to start a new Release; the address stays released throughout. Takes no Idempotency-Key: releasing the same Inbox twice is the same request. An Inbox that is already released, or an ID that is not an Inbox of this project, returns 404. Requires platforms:write. If the operation fails, its `error` is the problem of one of these codes: `EMAIL_INBOX_RELEASE_FAILED`.
             */
            deleteEmailInbox: (input: Schemas.DeleteEmailInboxInput, options?: RequestOptions) => invokers.data<Schemas.DeleteEmailInboxInput, Schemas.DeleteEmailInboxOutput>(
                "deleteEmailInbox",
                Sdk.deleteEmailInbox,
                Schemas.DeleteEmailInboxOutputSchemas,
                input,
                options,
            ),
            /**
             * Delete Voice profile
             *
             * Deletes an additional profile when expectedVersion matches. Assigned profiles require force=true, which atomically removes every stored override so affected lines follow the default. The default can never be deleted. Requires platforms:write bound to the path project.
             */
            deleteVoiceProfile: (input: Schemas.DeleteVoiceProfileInput, options?: RequestOptions) => invokers.data<Schemas.DeleteVoiceProfileInput, Schemas.DeleteVoiceProfileOutput>(
                "deleteVoiceProfile",
                Sdk.deleteVoiceProfile,
                Schemas.DeleteVoiceProfileOutputSchemas,
                input,
                options,
            ),
            /**
             * Delete Voice inbound configuration
             *
             * Removes a profile's inbound destination when the shared profile version matches. The profileId may identify the default or an additional profile. The profile and its line assignments remain. Removing a destination that is already absent changes nothing and keeps the profile version. Requires platforms:write bound to the path project.
             */
            deleteVoiceProfileInbound: (input: Schemas.DeleteVoiceProfileInboundInput, options?: RequestOptions) => invokers.data<Schemas.DeleteVoiceProfileInboundInput, Schemas.DeleteVoiceProfileInboundOutput>(
                "deleteVoiceProfileInbound",
                Sdk.deleteVoiceProfileInbound,
                Schemas.DeleteVoiceProfileInboundOutputSchemas,
                input,
                options,
            ),
            /**
             * Revoke Voice outbound credential
             *
             * Revokes outbound calling for a profile when the shared profile version matches. The profileId may identify the default or an additional profile. The profile, inbound destination, and line assignments remain. Requires platforms:write bound to the path project.
             */
            deleteVoiceProfileOutbound: (input: Schemas.DeleteVoiceProfileOutboundInput, options?: RequestOptions) => invokers.data<Schemas.DeleteVoiceProfileOutboundInput, Schemas.DeleteVoiceProfileOutboundOutput>(
                "deleteVoiceProfileOutbound",
                Sdk.deleteVoiceProfileOutbound,
                Schemas.DeleteVoiceProfileOutboundOutputSchemas,
                input,
                options,
            ),
            /**
             * Disconnect WhatsApp Business account
             *
             * Disconnects every attached WhatsApp sender, then unsubscribes our app and removes the project's business account connection. Photon VoIP lines and the numbers in Meta remain. Poll the returned operation. Meta's answers do not fail it: each sender is released as `DELETE /platforms/resources/:resourceId` does, and our app's unsubscribe is a best effort, tried up to three times, a second or two apart, only while the failure is temporary. New signups are blocked while disconnecting, and existing provisions must finish before this request can be accepted. If the operation fails, its `error` is the problem of one of these codes: `WHATSAPP_ACCOUNT_DISCONNECT_FAILED`.
             */
            disconnectWhatsappBusinessAccount: (input: Schemas.DisconnectWhatsappBusinessAccountInput, options?: RequestOptions) => invokers.data<Schemas.DisconnectWhatsappBusinessAccountInput, Schemas.DisconnectWhatsappBusinessAccountOutput>(
                "disconnectWhatsappBusinessAccount",
                Sdk.disconnectWhatsappBusinessAccount,
                Schemas.DisconnectWhatsappBusinessAccountOutputSchemas,
                input,
                options,
            ),
            /**
             * Get default Voice profile
             *
             * Gets the profile currently selected as the project default, including its optional inbound delivery state. Requires platforms:read bound to the path project.
             */
            getDefaultVoiceProfile: (input: Schemas.GetDefaultVoiceProfileInput, options?: RequestOptions) => invokers.data<Schemas.GetDefaultVoiceProfileInput, Schemas.GetDefaultVoiceProfileOutput>(
                "getDefaultVoiceProfile",
                Sdk.getDefaultVoiceProfile,
                Schemas.GetDefaultVoiceProfileOutputSchemas,
                input,
                options,
            ),
            /**
             * Get email delivery metrics
             *
             * Reads cached supplementary email series for the exact Project and rolling day or week. Coverage is eligible single-recipient messages; multi-recipient and simulator traffic is excluded. Observed complaints include reported feedback only. Missing data is distinct from zero. Original timestamps and availability are preserved; freshness describes retrieval, not complete event coverage. These series are not complete recipient totals, billing totals or Photon reputation rates. This read never queries the delivery provider or authorizes sending. Requires platforms:read for the path Project.
             */
            getEmailDeliveryMetrics: (input: Schemas.GetEmailDeliveryMetricsInput, options?: RequestOptions) => invokers.data<Schemas.GetEmailDeliveryMetricsInput, Schemas.GetEmailDeliveryMetricsOutput>(
                "getEmailDeliveryMetrics",
                Sdk.getEmailDeliveryMetrics,
                Schemas.GetEmailDeliveryMetricsOutputSchemas,
                input,
                options,
            ),
            /**
             * Get email Inbox
             *
             * Reads one hosted email Inbox. This is the same resource GET /v1/projects/{projectId}/platforms/resources/{resourceId} returns, with detail.address. A released Inbox stays readable and reads `retired`. An ID that is not an Inbox of this project returns 404. Requires platforms:read.
             */
            getEmailInbox: (input: Schemas.GetEmailInboxInput, options?: RequestOptions) => invokers.data<Schemas.GetEmailInboxInput, Schemas.GetEmailInboxOutput>(
                "getEmailInbox",
                Sdk.getEmailInbox,
                Schemas.GetEmailInboxOutputSchemas,
                input,
                options,
            ),
            /**
             * Get email Inbox operation
             *
             * Reads a hosted Inbox creation or release operation. Poll at the Retry-After interval while it is pending or running. A successful release means Photon has applied the tombstone; a send that passed its final check may still finish.
             */
            getEmailInboxOperation: (input: Schemas.GetEmailInboxOperationInput, options?: RequestOptions) => invokers.data<Schemas.GetEmailInboxOperationInput, Schemas.GetEmailInboxOperationOutput>(
                "getEmailInboxOperation",
                Sdk.getEmailInboxOperation,
                Schemas.GetEmailInboxOperationOutputSchemas,
                input,
                options,
            ),
            /**
             * Get email reputation
             *
             * Reads the Project's email sending reputation as Photon's reputation policy evaluates it: hard bounce and spam complaint counts and rates over the last 24 hours and 7 days, the thresholds that apply to the Project, the current verdict, and whether the policy has paused the Project's sending, with when and why. Rates count recipient deliveries the provider accepted; feedback Photon support reviewed and set aside is excluded. Operator, Organization and billing pauses are returned by the email sending policies. Requires platforms:read for the path Project.
             */
            getEmailReputation: (input: Schemas.GetEmailReputationInput, options?: RequestOptions) => invokers.data<Schemas.GetEmailReputationInput, Schemas.GetEmailReputationOutput>(
                "getEmailReputation",
                Sdk.getEmailReputation,
                Schemas.GetEmailReputationOutputSchemas,
                input,
                options,
            ),
            /**
             * Get email sending policies
             *
             * Reads Organization email recipient allowances shared across all its Projects, with rolling 60-second and 24-hour windows. Also returns Project and Organization review status and Photon policy pauses. Projects have no separate recipient quota. These limits are independent of subscription allowances. A policy pause blocks sending; an unpaused policy does not guarantee that every domain, suppression or account check permits a send. Requires platforms:read for the path Project.
             */
            getEmailSendingPolicies: (input: Schemas.GetEmailSendingPoliciesInput, options?: RequestOptions) => invokers.data<Schemas.GetEmailSendingPoliciesInput, Schemas.GetEmailSendingPoliciesOutput>(
                "getEmailSendingPolicies",
                Sdk.getEmailSendingPolicies,
                Schemas.GetEmailSendingPoliciesOutputSchemas,
                input,
                options,
            ),
            /**
             * Get project iMessage platform
             *
             * Reports whether the project is on shared or dedicated iMessage lines, derived from its billing entitlements. Shared mode carries the seat cap. Both say whether a dedicated line requested now would be assigned without waiting. Requires the platforms:read permission bound to the project resource in the path.
             */
            getImessage: (input: Schemas.GetProjectImessagePlatformInput, options?: RequestOptions) => invokers.data<Schemas.GetProjectImessagePlatformInput, Schemas.GetProjectImessagePlatformOutput>(
                "getProjectImessagePlatform",
                Sdk.getProjectImessagePlatform,
                Schemas.GetProjectImessagePlatformOutputSchemas,
                input,
                options,
            ),
            /**
             * Get iMessage fallback message
             *
             * Reads the project's fallback message: what its dedicated lines reply to people who text them by SMS while the number cannot use iMessage, such as during a number migration, and whether they do. Whatever the setting, a line replies only while its `detail.imessageHealth.imessageOnPhoneNumber.status` is `unavailable`. Shared lines have none. Off with no message until set. The fallback message is offered only to organizations Photon has enabled for it; for any other organization this answers 403 IMESSAGE_FALLBACK_MESSAGE_NOT_AVAILABLE. Requires platforms:read bound to the path project.
             */
            getImessageFallbackMessage: (input: Schemas.GetImessageFallbackMessageInput, options?: RequestOptions) => invokers.data<Schemas.GetImessageFallbackMessageInput, Schemas.GetImessageFallbackMessageOutput>(
                "getImessageFallbackMessage",
                Sdk.getImessageFallbackMessage,
                Schemas.GetImessageFallbackMessageOutputSchemas,
                input,
                options,
            ),
            /**
             * Get iMessage profile sharing
             *
             * Reads whether the project's dedicated lines share their iMessage contact profile automatically. Off until set. Requires platforms:read bound to the path project.
             */
            getImessageProfileSharing: (input: Schemas.GetImessageProfileSharingInput, options?: RequestOptions) => invokers.data<Schemas.GetImessageProfileSharingInput, Schemas.GetImessageProfileSharingOutput>(
                "getImessageProfileSharing",
                Sdk.getImessageProfileSharing,
                Schemas.GetImessageProfileSharingOutputSchemas,
                input,
                options,
            ),
            /**
             * Get operation
             *
             * Reads one operation using the same operation representation as creation and list. The API includes detail.setupUrl only with platforms:write for this project. This is the polling endpoint every asynchronous request here points its Location at, and it resolves from the moment that request is accepted — an operation is committed before its work is dispatched, so there is no window in which the URL 404s. Poll until `state` is one of `succeeded`, `failed` or `cancelled`, pacing from the Retry-After the accepting response returned. While an email domain waits for DNS, `detail` always contains the manual records and may additionally contain `automaticSetup` with a signed provider URL to open separately. Once the operation has produced a resource, the response carries that resource too, so the poll that finishes is also the one that tells you what you got. `succeeded` means the work is done; billing runs behind it and is not something the caller waits on. Operations are never purged, so a 404 means the id was never this project's. A hosted email Inbox creation or release is read from GET /v1/projects/{projectId}/platforms/email/operations/{operationId} instead, so its id answers 404 here. Requires the platforms:read permission bound to the project resource in the path.
             */
            getOperation: (input: Schemas.GetOperationInput, options?: RequestOptions) => invokers.data<Schemas.GetOperationInput, Schemas.GetOperationOutput>(
                "getOperation",
                Sdk.getOperation,
                Schemas.GetOperationOutputSchemas,
                input,
                options,
            ),
            /**
             * Get project Email platform
             *
             * Lists the hosted domains this project can create Inboxes on, the values POST /v1/projects/{projectId}/platforms/email/inboxes accepts as domain. The list differs between Photon environments, so read it instead of hardcoding one. Answered in-process, so it survives an outage of the private service. Requires the platforms:read permission bound to the project resource in the path.
             */
            getProjectEmailPlatform: (input: Schemas.GetProjectEmailPlatformInput, options?: RequestOptions) => invokers.data<Schemas.GetProjectEmailPlatformInput, Schemas.GetProjectEmailPlatformOutput>(
                "getProjectEmailPlatform",
                Sdk.getProjectEmailPlatform,
                Schemas.GetProjectEmailPlatformOutputSchemas,
                input,
                options,
            ),
            /**
             * Get project WhatsApp platform
             *
             * Reports whether the project is on shared or dedicated WhatsApp lines, derived from its billing entitlements. Shared mode carries the seat cap. Both say whether a dedicated line requested now would be assigned without waiting. Requires the platforms:read permission bound to the project resource in the path.
             */
            getProjectWhatsappPlatform: (input: Schemas.GetProjectWhatsappPlatformInput, options?: RequestOptions) => invokers.data<Schemas.GetProjectWhatsappPlatformInput, Schemas.GetProjectWhatsappPlatformOutput>(
                "getProjectWhatsappPlatform",
                Sdk.getProjectWhatsappPlatform,
                Schemas.GetProjectWhatsappPlatformOutputSchemas,
                input,
                options,
            ),
            /**
             * Get resource
             *
             * Reads one resource the project holds. A released number stays readable and reads `retired`, because it remains part of this project's history. A dedicated line given back does NOT: returning it to inventory is what makes it claimable by someone else, so it answers 404 and the operation that returned it is the record that this project once held it. Requires the platforms:read permission bound to the project resource in the path.
             */
            getResource: (input: Schemas.GetResourceInput, options?: RequestOptions) => invokers.data<Schemas.GetResourceInput, Schemas.GetResourceOutput>(
                "getResource",
                Sdk.getResource,
                Schemas.GetResourceOutputSchemas,
                input,
                options,
            ),
            /**
             * Get SMS line campaign assignment
             *
             * Read the last confirmed campaign and current eligibility. Follow changes through their operations. Eligibility is a control-plane assessment, not a delivery or recipient-consent guarantee.
             */
            getSmsLineCampaignAssignment: (input: Schemas.GetSmsLineCampaignAssignmentInput, options?: RequestOptions) => invokers.data<Schemas.GetSmsLineCampaignAssignmentInput, Schemas.GetSmsLineCampaignAssignmentOutput>(
                "getSmsLineCampaignAssignment",
                Sdk.getSmsLineCampaignAssignment,
                Schemas.GetSmsLineCampaignAssignmentOutputSchemas,
                input,
                options,
            ),
            /**
             * Get Voice line profile assignment
             *
             * Gets the explicit additional-profile override for an owned Voice-capable line. A line following the project default returns 200 without profileId. Requires platforms:read bound to the path project.
             */
            getVoiceLineProfileAssignment: (input: Schemas.GetVoiceLineProfileAssignmentInput, options?: RequestOptions) => invokers.data<Schemas.GetVoiceLineProfileAssignmentInput, Schemas.GetVoiceLineProfileAssignmentOutput>(
                "getVoiceLineProfileAssignment",
                Sdk.getVoiceLineProfileAssignment,
                Schemas.GetVoiceLineProfileAssignmentOutputSchemas,
                input,
                options,
            ),
            /**
             * Get Voice profile
             *
             * Gets one reusable Voice profile, including its optional inbound delivery state. Requires platforms:read bound to the path project.
             */
            getVoiceProfile: (input: Schemas.GetVoiceProfileInput, options?: RequestOptions) => invokers.data<Schemas.GetVoiceProfileInput, Schemas.GetVoiceProfileOutput>(
                "getVoiceProfile",
                Sdk.getVoiceProfile,
                Schemas.GetVoiceProfileOutputSchemas,
                input,
                options,
            ),
            /**
             * Get WhatsApp Business account
             *
             * Gets the one WhatsApp Business Account this project has connected, with its number of live senders. Senders are resources and are listed by GET /platforms/resources?ability=whatsapp_business. The account is not a resource and carries no access token. Meta's retained numbers are listed separately by GET /platforms/whatsapp-business/account/phone-numbers. `subscribedAt` is absent until our app is attached to the account's webhooks. Requires the platforms:read permission bound to the project resource in the path.
             */
            getWhatsappBusinessAccount: (input: Schemas.GetWhatsappBusinessAccountInput, options?: RequestOptions) => invokers.data<Schemas.GetWhatsappBusinessAccountInput, Schemas.GetWhatsappBusinessAccountOutput>(
                "getWhatsappBusinessAccount",
                Sdk.getWhatsappBusinessAccount,
                Schemas.GetWhatsappBusinessAccountOutputSchemas,
                input,
                options,
            ),
            /**
             * Get WhatsApp Business verification code
             *
             * Returns the latest six-digit WhatsApp Business ownership code received by SMS for an active Photon VOIP number, but only when its provider timestamp is strictly newer than the required receivedAfter boundary. receivedAfter must be an RFC 3339 timestamp between this request's arrival time and two minutes before it; once it expires, restart Meta's verification flow with a new boundary. A missing newer code is a retryable 404 with Retry-After: 2. Poll after 2, 4, 8, then 10 seconds, applying ±20% jitter and capping later intervals at 10 seconds. Stop when the original boundary is two minutes old. Responses are never cached. Requires the platforms:write permission bound to the project resource in the path.
             */
            getWhatsappBusinessVerificationCode: (input: Schemas.GetWhatsappBusinessVerificationCodeInput, options?: RequestOptions) => invokers.data<Schemas.GetWhatsappBusinessVerificationCodeInput, Schemas.GetWhatsappBusinessVerificationCodeOutput>(
                "getWhatsappBusinessVerificationCode",
                Sdk.getWhatsappBusinessVerificationCode,
                Schemas.GetWhatsappBusinessVerificationCodeOutputSchemas,
                input,
                options,
            ),
            /**
             * Get WhatsApp line profile
             *
             * Reads what the dedicated WhatsApp line is set to show people: the project's agent profile, its own name, or nothing of the project, and in resolvedProfile the name and picture that gives it. A line is in project mode until another mode is set, including a line the project just got. A write is stored only once the line applied it. In project mode resolvedProfile is the agent profile as it is now, which the line takes on in the background, usually within minutes and up to 24 hours when the line has used its changes; when the agent profile can't be read, the request answers 503. Requires platforms:read bound to the path project.
             */
            getWhatsappLineProfile: (input: Schemas.GetWhatsappLineProfileInput, options?: RequestOptions) => invokers.data<Schemas.GetWhatsappLineProfileInput, Schemas.GetWhatsappLineProfileOutput>(
                "getWhatsappLineProfile",
                Sdk.getWhatsappLineProfile,
                Schemas.GetWhatsappLineProfileOutputSchemas,
                input,
                options,
            ),
            /**
             * Get WhatsApp line profile picture
             *
             * Reads the custom picture of a line in custom mode. 404 when the line has none. Requires platforms:read bound to the path project.
             */
            getWhatsappLineProfilePicture: (input: Schemas.GetWhatsappLineProfilePictureInput, options?: RequestOptions) => invokers.data<Schemas.GetWhatsappLineProfilePictureInput, Schemas.GetWhatsappLineProfilePictureOutput>(
                "getWhatsappLineProfilePicture",
                Sdk.getWhatsappLineProfilePicture,
                Schemas.GetWhatsappLineProfilePictureOutputSchemas,
                input,
                options,
            ),
            /**
             * Get WhatsApp shared line assignment
             *
             * Reads one WhatsApp shared line assignment. Requires the platforms:read permission bound to the project resource in the path.
             */
            getWhatsappSharedLineAssignment: (input: Schemas.GetWhatsappSharedLineAssignmentInput, options?: RequestOptions) => invokers.data<Schemas.GetWhatsappSharedLineAssignmentInput, Schemas.GetWhatsappSharedLineAssignmentOutput>(
                "getWhatsappSharedLineAssignment",
                Sdk.getWhatsappSharedLineAssignment,
                Schemas.GetWhatsappSharedLineAssignmentOutputSchemas,
                input,
                options,
            ),
            /**
             * List email recommendations
             *
             * Reads Photon guidance from stored sending policies, sending setup and domain checks. Project and Organization restrictions repeat on each page of domain observations. Follow nextPageToken until it is absent; domainObservations describe only the current page. Recommendations are advisory reads, never permission to send or resume. Reputation-rate guidance and supplementary delivery advice are explicitly unavailable until their sources are integrated. An empty list does not indicate healthy reputation or resolved findings. Requires platforms:read for the path Project.
             */
            listEmailRecommendations: (input: Schemas.ListEmailRecommendationsInput, options?: RequestOptions) => invokers.data<Schemas.ListEmailRecommendationsInput, Schemas.ListEmailRecommendationsOutput>(
                "listEmailRecommendations",
                Sdk.listEmailRecommendations,
                Schemas.ListEmailRecommendationsOutputSchemas,
                input,
                options,
            ),
            /**
             * List filtered verification codes
             *
             * Lists the verification codes Photon kept from this project's dedicated lines. Inbound messages that carry a one-time code are filtered before delivery; this is the record that they arrived, so a quiet line can be told apart from a broken one. It records the receiving line, its platform and when the code arrived — never the code itself. Each entry names the dedicated line (`resourceId`) that received it. Newest first, within an optional inclusive `receivedAfter`/`receivedBefore` window. A page may hold fewer than `pageSize` entries and still return a `nextPageToken`; only its absence means the end. Filter by `platform`; to read one line, use its own filtered-otp path. Requires the platforms:read permission bound to the project resource in the path.
             */
            listFilteredVerificationCodes: (input: Schemas.ListFilteredVerificationCodesInput, options?: RequestOptions) => invokers.data<Schemas.ListFilteredVerificationCodesInput, Schemas.ListFilteredVerificationCodesOutput>(
                "listFilteredVerificationCodes",
                Sdk.listFilteredVerificationCodes,
                Schemas.ListFilteredVerificationCodesOutputSchemas,
                input,
                options,
            ),
            /**
             * List number area codes
             *
             * Lists current provider coverage for US local numbers, sorted and deduplicated. Coverage does not guarantee inventory carrying every required feature. New area-specific purchases must use a listed code; accepted purchases keep waiting if coverage later changes. Requires platforms:read for the path project.
             */
            listNumberAreaCodes: (input: Schemas.ListNumberAreaCodesInput, options?: RequestOptions) => invokers.data<Schemas.ListNumberAreaCodesInput, Schemas.ListNumberAreaCodesOutput>(
                "listNumberAreaCodes",
                Sdk.listNumberAreaCodes,
                Schemas.ListNumberAreaCodesOutputSchemas,
                input,
                options,
            ),
            /**
             * List number countries
             *
             * Lists supported purchase countries independently of current provider inventory. Requires platforms:read for the path project.
             */
            listNumberCountries: (input: Schemas.ListNumberCountriesInput, options?: RequestOptions) => invokers.data<Schemas.ListNumberCountriesInput, Schemas.ListNumberCountriesOutput>(
                "listNumberCountries",
                Sdk.listNumberCountries,
                Schemas.ListNumberCountriesOutputSchemas,
                input,
                options,
            ),
            /**
             * List operations
             *
             * Lists the project's operations using the same operation representation as creation and GET. The API includes detail.setupUrl only with platforms:write for this project. Results are oldest first — every provision and release it has ever asked for, including the ones still running. A resource only appears once it is real, so nothing half-built shows up in the resource list. Hosted email Inbox creations and releases are not listed here: poll each one at the Location its request returned. Filter by `resourceId` to get one resource's whole history, which for a pooled line is every tenure this project has had on it. `state` is comma-separated; `type` accepts one operation type and an absent filter means everything, including failed and cancelled operations. `endedAfter` keeps only operations that finished after that instant, so what failed or was withdrawn recently is one short page. Requires the platforms:read permission bound to the project resource in the path.
             */
            listOperations: (input: Schemas.ListOperationsInput, options?: RequestOptions) => invokers.data<Schemas.ListOperationsInput, Schemas.ListOperationsOutput>(
                "listOperations",
                Sdk.listOperations,
                Schemas.ListOperationsOutputSchemas,
                input,
                options,
            ),
            /**
             * List project platforms
             *
             * Lists the platform types available to this project. Every project currently sees the same fixed public contract, answered in-process rather than forwarded, so the list survives an outage of the private service. The project binding exists so that answer can narrow per project without moving the route. Requires the platforms:read permission bound to the project resource in the path.
             */
            listProjectPlatforms: (input: Schemas.ListProjectPlatformsInput, options?: RequestOptions) => invokers.data<Schemas.ListProjectPlatformsInput, Schemas.ListProjectPlatformsOutput>(
                "listProjectPlatforms",
                Sdk.listProjectPlatforms,
                Schemas.ListProjectPlatformsOutputSchemas,
                input,
                options,
            ),
            /**
             * List a line's filtered verification codes
             *
             * Lists the verification codes Photon kept from one dedicated line. Inbound messages that carry a one-time code are filtered before delivery; this is the record that they arrived, so a quiet line can be told apart from a broken one. It records the receiving line, its platform and when the code arrived — never the code itself. Each entry names the dedicated line (`resourceId`) that received it. Newest first, within an optional inclusive `receivedAfter`/`receivedBefore` window. A page may hold fewer than `pageSize` entries and still return a `nextPageToken`; only its absence means the end. Answers 404 unless the project holds the resource now. Codes from an earlier tenure stay in the project-wide list. Filter by `platform` — a dedicated line receives both iMessage and WhatsApp. Requires the platforms:read permission bound to the project resource in the path.
             */
            listResourceFilteredVerificationCodes: (input: Schemas.ListResourceFilteredVerificationCodesInput, options?: RequestOptions) => invokers.data<Schemas.ListResourceFilteredVerificationCodesInput, Schemas.ListResourceFilteredVerificationCodesOutput>(
                "listResourceFilteredVerificationCodes",
                Sdk.listResourceFilteredVerificationCodes,
                Schemas.ListResourceFilteredVerificationCodesOutputSchemas,
                input,
                options,
            ),
            /**
             * List resources
             *
             * Lists the project's resources, oldest first, including retired ones unless `state` filters them out. Filter by `type`, by enabled `ability` and by comma-separated `state`. Lifecycle states are unallocated, active and retired; active means owned and non-retired, not provider-confirmed readiness. Every VoIP resource includes detail.activationState: activating or active, defaulting to active without owner-matched saved state. state=active includes numbers still activating. Requires the platforms:read permission bound to the project resource in the path.
             */
            listResources: (input: Schemas.ListResourcesInput, options?: RequestOptions) => invokers.data<Schemas.ListResourcesInput, Schemas.ListResourcesOutput>(
                "listResources",
                Sdk.listResources,
                Schemas.ListResourcesOutputSchemas,
                input,
                options,
            ),
            /**
             * List Voice profiles
             *
             * Lists reusable Voice profiles in this project. Requires platforms:read bound to the path project.
             */
            listVoiceProfiles: (input: Schemas.ListVoiceProfilesInput, options?: RequestOptions) => invokers.data<Schemas.ListVoiceProfilesInput, Schemas.ListVoiceProfilesOutput>(
                "listVoiceProfiles",
                Sdk.listVoiceProfiles,
                Schemas.ListVoiceProfilesOutputSchemas,
                input,
                options,
            ),
            /**
             * List WhatsApp account phone numbers
             *
             * Lists the connected WABA's phone numbers directly from Meta, including numbers whose Photon sender was disconnected. Ownership is photon for a number in this project's current Photon inventory and meta otherwise. Match a Photon SMS number by its E.164 phoneNumber and reuse its existing displayName when reconnecting. A null name is unavailable, not permission to choose a new name. A failed lookup returns an error rather than an empty list. Numbers are ordered by phoneNumberId and paged: follow nextPageToken until it is absent before concluding a number is not in the WABA. Requires platforms:read on the path project.
             */
            listWhatsappAccountPhoneNumbers: (input: Schemas.ListWhatsappAccountPhoneNumbersInput, options?: RequestOptions) => invokers.data<Schemas.ListWhatsappAccountPhoneNumbersInput, Schemas.ListWhatsappAccountPhoneNumbersOutput>(
                "listWhatsappAccountPhoneNumbers",
                Sdk.listWhatsappAccountPhoneNumbers,
                Schemas.ListWhatsappAccountPhoneNumbersOutputSchemas,
                input,
                options,
            ),
            /**
             * List WhatsApp shared line assignments
             *
             * Lists the project's WhatsApp shared line assignments, oldest first. Released assignments are excluded unless includeReleased is set. Requires the platforms:read permission bound to the project resource in the path.
             */
            listWhatsappSharedLineAssignments: (input: Schemas.ListWhatsappSharedLineAssignmentsInput, options?: RequestOptions) => invokers.data<Schemas.ListWhatsappSharedLineAssignmentsInput, Schemas.ListWhatsappSharedLineAssignmentsOutput>(
                "listWhatsappSharedLineAssignments",
                Sdk.listWhatsappSharedLineAssignments,
                Schemas.ListWhatsappSharedLineAssignmentsOutputSchemas,
                input,
                options,
            ),
            /**
             * Provision dedicated iMessage line
             *
             * Claims one dedicated iMessage line for the project and enables iMessage on it. Always answers 202 with an operation: dedicated lines are allocated from available capacity, and unavailable capacity causes a wait rather than a failure — this can legitimately stay `running` for hours, which is exactly why the response is a handle to poll rather than a number. The project's messaging subscription must grant the dedicated iMessage lines entitlement (`imessage_dedicated_lines.can_purchase`), and that is checked before capacity is reserved. The line's own charge starts when a line is claimed; the subscription that grants the entitlement bills on its own terms, which cancelling a request does not change. Waiting requests are served first come, first served. One that is still waiting is cancelled with a `reason` if the project is deleted (`project_deleted`) or its plan stops selling dedicated lines (`entitlement_lost`); while the payer is restricted for overdue payment it keeps waiting. If you no longer want to wait, POST to the operation's cancel endpoint, which charges nothing for the line. Idempotency-Key is optional and permanent when supplied (retained permanently, exceeding the 24-hour non-sliding minimum): repeating it returns the same operation forever, and a further line needs a new key or no key, including while others are still waiting. An optional promotionCode is checked and claimed here, before the request waits for a line: a code that can't be used answers 409 PROMOTION_CODE_REJECTED and starts nothing. Requires the platforms:write permission bound to the project resource in the path. If the operation fails, its `error` is the problem of one of these codes: `CHARGE_REFUSED`, `ENTERPRISE_PLAN_REQUIRED`.
             */
            provisionImessageDedicatedLine: (input: Schemas.ProvisionImessageDedicatedLineInput, options?: RequestOptions) => invokers.data<Schemas.ProvisionImessageDedicatedLineInput, Schemas.ProvisionImessageDedicatedLineOutput>(
                "provisionImessageDedicatedLine",
                Sdk.provisionImessageDedicatedLine,
                Schemas.ProvisionImessageDedicatedLineOutputSchemas,
                input,
                options,
            ),
            /**
             * Provision dedicated WhatsApp line
             *
             * Provisions one dedicated WhatsApp line with WhatsApp and shared Voice enabled. Dedicated WhatsApp lines are offered only to organizations Photon has enabled for them; for any other organization this answers 403 WHATSAPP_PERSONAL_NOT_AVAILABLE before the plan is checked, and starts nothing. It attaches to an eligible iMessage line the project already owns when possible so both products keep the same number; otherwise it claims healthy, available WhatsApp-capable dedicated-line inventory. Always answers 202, because waiting when no inventory is available is not a failure. The product opens its own charge period after the abilities are enabled; Voice has no separate charge. Waiting requests are served first come, first served, and are cancelled with a `reason` exactly as for a dedicated iMessage line. Cancel the returned operation to stop waiting. An optional promotionCode is checked and claimed here, before the request waits for a line: a code that can't be used answers 409 PROMOTION_CODE_REJECTED and starts nothing. Idempotency-Key is optional and permanent when supplied (retained permanently, exceeding the 24-hour non-sliding minimum): repeating it returns the same operation forever. If the operation fails, its `error` is the problem of one of these codes: `CHARGE_REFUSED`, `ENTERPRISE_PLAN_REQUIRED`.
             */
            provisionWhatsappDedicatedLine: (input: Schemas.ProvisionWhatsappDedicatedLineInput, options?: RequestOptions) => invokers.data<Schemas.ProvisionWhatsappDedicatedLineInput, Schemas.ProvisionWhatsappDedicatedLineOutput>(
                "provisionWhatsappDedicatedLine",
                Sdk.provisionWhatsappDedicatedLine,
                Schemas.ProvisionWhatsappDedicatedLineOutputSchemas,
                input,
                options,
            ),
            /**
             * Purchase SMS number
             *
             * Buys one US local number from the provider and records it as a resource with SMS enabled. Requires countryCode (US) and accepts an optional three-digit geographic areaCode. The server selects an exact matching number. While inventory is empty the operation keeps searching, and the caller can cancel it until ordering begins; a search still empty one minute after the operation was created fails it with `NUMBER_INVENTORY_UNAVAILABLE`. Always answers 202 with an operation: the work runs behind the response, and the Location points at the operation to poll. New area-specific requests must appear in current provider coverage; discover it with GET /sms/numbers/area-codes?countryCode=US. Coverage and subscription checks run before operation creation. Billing follows delivery. Replays return the original operation without checking current coverage. Idempotency-Key is optional and permanent when supplied (retained permanently, exceeding the 24-hour non-sliding minimum): repeating it returns the same operation forever, never a second number. A further number needs a new key or no key, including while others are still running. An optional promotionCode is redeemed with the number's charge, which follows delivery: a code billing refuses hands the number back, and its release operation carries the refusal (`reason` `charge_refused`, with `detail.chargeRefusal` `{ code: "promotion_code_rejected", detail: <why> }`). Requires the platforms:write permission bound to the project resource in the path. If the operation fails, its `error` is the problem of one of these codes: `ENTITLEMENT_REQUIRED`, `NUMBER_INVENTORY_UNAVAILABLE`, `NUMBER_ORDER_FAILED`, `NUMBER_ORDER_RECONCILIATION_REQUIRED`, `NUMBER_SEARCH_FAILED`.
             */
            purchaseSmsNumber: (input: Schemas.PurchaseSmsNumberInput, options?: RequestOptions) => invokers.data<Schemas.PurchaseSmsNumberInput, Schemas.PurchaseSmsNumberOutput>(
                "purchaseSmsNumber",
                Sdk.purchaseSmsNumber,
                Schemas.PurchaseSmsNumberOutputSchemas,
                input,
                options,
            ),
            /**
             * Release dedicated iMessage line
             *
             * Removes only iMessage from one dedicated line. Shared Voice is removed only when WhatsApp is absent; if WhatsApp remains, Voice, the resource, ownership, and phone number are preserved. Usually finishes inside this request and answers 200; a slow workflow answers 202 with an operation to poll. Takes no Idempotency-Key because the open iMessage charge period identifies this product tenure. If the operation fails, its `error` is the problem of one of these codes: `RESOURCE_NOT_FOUND`.
             */
            releaseImessageDedicatedLine: (input: Schemas.ReleaseImessageDedicatedLineInput, options?: RequestOptions) => invokers.data<Schemas.ReleaseImessageDedicatedLineInput, Schemas.ReleaseImessageDedicatedLineOutput>(
                "releaseImessageDedicatedLine",
                Sdk.releaseImessageDedicatedLine,
                Schemas.ReleaseImessageDedicatedLineOutputSchemas,
                input,
                options,
            ),
            /**
             * Release resource
             *
             * Gives one resource back, whatever it is. What that means is the resource's own business: an SMS number goes back to the provider and is retired, a dedicated iMessage line goes back to the shared pool and stays in existence for someone else to claim. Either way the provider is contacted first where there is one, then a single transaction disables every ability, ends the project's hold and closes the charge period — so a provider that refuses leaves the resource exactly as it was, still owned and still billed. A WhatsApp Business sender is the exception: Meta never holds its release. A number on a Photon VoIP line is deregistered as a best effort, tried up to three times, a second or two apart, only while the failure is temporary; a number the customer brought is not sent to Meta at all; the sender is retired either way, and the number stays in the customer's WhatsApp Business Account. Usually finishes inside this request and answers 200; if the provider is slow it answers 202 and the Location points at the operation to poll. The decrement runs behind the answer either way, so the resource is gone when you are told it is. Takes no Idempotency-Key — releasing the same resource twice is the same request. Releasing one that is already gone answers 404. A hosted email Inbox answers 409 EMAIL_INBOX_ROUTE_REQUIRED: delete it with DELETE /v1/projects/{projectId}/platforms/email/inboxes/{inboxId}. Requires the platforms:write permission bound to the project resource in the path. If the operation fails, its `error` is the problem of one of these codes: `EMAIL_DOMAIN_RELEASE_FAILED`, `NUMBER_RELEASE_FAILED`, `RESOURCE_NOT_FOUND`, `TELEGRAM_RELEASE_FAILED`, `WHATSAPP_SENDER_RELEASE_FAILED`.
             */
            releaseResource: (input: Schemas.ReleaseResourceInput, options?: RequestOptions) => invokers.data<Schemas.ReleaseResourceInput, Schemas.ReleaseResourceOutput>(
                "releaseResource",
                Sdk.releaseResource,
                Schemas.ReleaseResourceOutputSchemas,
                input,
                options,
            ),
            /**
             * Release dedicated WhatsApp line
             *
             * Removes only WhatsApp from one dedicated line. Shared Voice is removed only when iMessage is absent; if iMessage remains, Voice, the resource, ownership, and phone number are preserved. Usually finishes inside this request and answers 200; a slow workflow answers 202 with an operation to poll. Takes no Idempotency-Key because the open WhatsApp charge period identifies this product tenure. If the operation fails, its `error` is the problem of one of these codes: `RESOURCE_NOT_FOUND`.
             */
            releaseWhatsappDedicatedLine: (input: Schemas.ReleaseWhatsappDedicatedLineInput, options?: RequestOptions) => invokers.data<Schemas.ReleaseWhatsappDedicatedLineInput, Schemas.ReleaseWhatsappDedicatedLineOutput>(
                "releaseWhatsappDedicatedLine",
                Sdk.releaseWhatsappDedicatedLine,
                Schemas.ReleaseWhatsappDedicatedLineOutputSchemas,
                input,
                options,
            ),
            /**
             * Release WhatsApp shared line assignment
             *
             * Releases a WhatsApp shared line assignment, freeing its seat for reassignment. The row is retained for audit and returned with releasedAt set, so repeating the call is safe. Requires the platforms:write permission bound to the project resource in the path.
             */
            releaseWhatsappSharedLineAssignment: (input: Schemas.ReleaseWhatsappSharedLineAssignmentInput, options?: RequestOptions) => invokers.data<Schemas.ReleaseWhatsappSharedLineAssignmentInput, Schemas.ReleaseWhatsappSharedLineAssignmentOutput>(
                "releaseWhatsappSharedLineAssignment",
                Sdk.releaseWhatsappSharedLineAssignment,
                Schemas.ReleaseWhatsappSharedLineAssignmentOutputSchemas,
                input,
                options,
            ),
            /**
             * Remove WhatsApp line profile picture
             *
             * Removes the custom picture and keeps the name, and answers once the line applied it, within about 20 seconds, with the same failures as setting the profile. If-Match compares the picture's entity-tag; a line with no picture has none, so a removal with If-Match then answers 412, even while another change to the line is pending. Without If-Match a removal succeeds at once when there is no picture, unless another change to the line is pending (409). Requires platforms:write bound to the path project.
             */
            removeWhatsappLineProfilePicture: (input: Schemas.RemoveWhatsappLineProfilePictureInput, options?: RequestOptions) => invokers.data<Schemas.RemoveWhatsappLineProfilePictureInput, Schemas.RemoveWhatsappLineProfilePictureOutput>(
                "removeWhatsappLineProfilePicture",
                Sdk.removeWhatsappLineProfilePicture,
                Schemas.RemoveWhatsappLineProfilePictureOutputSchemas,
                input,
                options,
            ),
            /**
             * Rotate Voice outbound credential
             *
             * Rotates a SIP profile's outbound credential when expectedVersion matches. The profileId may identify the default or an additional profile. Normal rotation gives the previous credential one hour of grace; emergency rotation gives none. The new password is returned once and is never recoverable: an idempotent replay returns null for password, so if the initial response is lost the client must call this endpoint again with a new Idempotency-Key and the current expectedVersion to mint a new password. Idempotency-Key is optional and retained permanently per project and operation (exceeding the 24-hour non-sliding minimum). Requires platforms:write bound to the path project.
             */
            rotateVoiceProfileOutboundCredential: (input: Schemas.RotateVoiceProfileOutboundCredentialInput, options?: RequestOptions) => invokers.data<Schemas.RotateVoiceProfileOutboundCredentialInput, Schemas.RotateVoiceProfileOutboundCredentialOutput>(
                "rotateVoiceProfileOutboundCredential",
                Sdk.rotateVoiceProfileOutboundCredential,
                Schemas.RotateVoiceProfileOutboundCredentialOutputSchemas,
                input,
                options,
            ),
            /**
             * Set iMessage fallback message
             *
             * Replaces the project's fallback message, which every dedicated line of the project uses. Turning it on needs a message; turning it off keeps the message you send, and `null` removes it. Each line picks up its setting on its own schedule, so a change takes effect within minutes rather than at once. Writing the current value changes nothing, so a repeated request needs no Idempotency-Key. The fallback message is offered only to organizations Photon has enabled for it; for any other organization this answers 403 IMESSAGE_FALLBACK_MESSAGE_NOT_AVAILABLE. Requires platforms:write bound to the path project.
             */
            setImessageFallbackMessage: (input: Schemas.SetImessageFallbackMessageInput, options?: RequestOptions) => invokers.data<Schemas.SetImessageFallbackMessageInput, Schemas.SetImessageFallbackMessageOutput>(
                "setImessageFallbackMessage",
                Sdk.setImessageFallbackMessage,
                Schemas.SetImessageFallbackMessageOutputSchemas,
                input,
                options,
            ),
            /**
             * Set iMessage profile sharing
             *
             * Turns automatic sharing of the iMessage contact profile on or off for the project's dedicated lines. Lines in none mode and shared lines never share. Writing the current value changes nothing, so a repeated request needs no Idempotency-Key. The setting does not change any line's resourceVersion. Requires platforms:write bound to the path project.
             */
            setImessageProfileSharing: (input: Schemas.SetImessageProfileSharingInput, options?: RequestOptions) => invokers.data<Schemas.SetImessageProfileSharingInput, Schemas.SetImessageProfileSharingOutput>(
                "setImessageProfileSharing",
                Sdk.setImessageProfileSharing,
                Schemas.SetImessageProfileSharingOutputSchemas,
                input,
                options,
            ),
            /**
             * Set WhatsApp line profile
             *
             * Sets what the dedicated WhatsApp line shows people, and answers once the line applied it, within about 20 seconds. Project and none remove the custom name and picture. Writing the current setting, such as project to a line that is still in project mode, changes nothing and answers at once, unless another change to the line is pending (409). The line takes at most one change an hour and three in 24 hours, counting changes Photon makes itself, such as an agent profile change reaching a line in project mode: without one left the request answers 429 with Retry-After. 502 when the line refused the change or confirmed only part of it: after a refusal the line is unchanged and the line's change may be used, and after a partial change Photon checks what the line shows and puts it right; either way a repeat starts a new change and can answer 429. 503 when Photon couldn't put the change on the line right now; the line is unchanged. 409 with Retry-After while another change to the line is being applied, even to a write that would change nothing. 504 when the line did not confirm the change in time: nothing is stored until it does, and repeating the request joins the change while it is still being applied; once the change has ended, Photon checks what the line shows and puts it right, and a repeat starts a new change. A write that sets project, or one with If-Match to a line in project mode, reads the agent profile before it compares If-Match; when it can't be read, the request answers 503 and changes nothing. Requires platforms:write bound to the path project.
             */
            setWhatsappLineProfile: (input: Schemas.SetWhatsappLineProfileInput, options?: RequestOptions) => invokers.data<Schemas.SetWhatsappLineProfileInput, Schemas.SetWhatsappLineProfileOutput>(
                "setWhatsappLineProfile",
                Sdk.setWhatsappLineProfile,
                Schemas.SetWhatsappLineProfileOutputSchemas,
                input,
                options,
            ),
            /**
             * Unassign SMS line campaign
             *
             * Any project writer, including a scoped API key, may detach the campaign. The number and campaign remain owned. Requires expectedVersion. Local eligibility is blocked immediately; provider detachment runs asynchronously. If the operation fails, its `error` is the problem of one of these codes: `SMS_CAMPAIGN_PROVIDER_REJECTED`, `SMS_CAMPAIGN_RECONCILIATION_REQUIRED`, `SMS_CAMPAIGN_REVOKED`.
             */
            unassignSmsLineCampaign: (input: Schemas.UnassignSmsLineCampaignInput, options?: RequestOptions) => invokers.data<Schemas.UnassignSmsLineCampaignInput, Schemas.UnassignSmsLineCampaignOutput>(
                "unassignSmsLineCampaign",
                Sdk.unassignSmsLineCampaign,
                Schemas.UnassignSmsLineCampaignOutputSchemas,
                input,
                options,
            ),
            /**
             * Unassign Voice line profile
             *
             * Removes a line's explicit override when the resource version matches so the line follows the project default. Profiles and the pstn_voice ability are unchanged. Requires platforms:write bound to the path project.
             */
            unassignVoiceLineProfile: (input: Schemas.UnassignVoiceLineProfileInput, options?: RequestOptions) => invokers.data<Schemas.UnassignVoiceLineProfileInput, Schemas.UnassignVoiceLineProfileOutput>(
                "unassignVoiceLineProfile",
                Sdk.unassignVoiceLineProfile,
                Schemas.UnassignVoiceLineProfileOutputSchemas,
                input,
                options,
            ),
            /**
             * Update default Voice profile
             *
             * Patches the default profile's protocol or mediaEncryption when expectedVersion matches. Omitted fields are preserved. Its server-assigned name is immutable, and directional configuration addresses the profile by the id this resource returns. Requires platforms:write bound to the path project.
             */
            updateDefaultVoiceProfile: (input: Schemas.UpdateDefaultVoiceProfileInput, options?: RequestOptions) => invokers.data<Schemas.UpdateDefaultVoiceProfileInput, Schemas.UpdateDefaultVoiceProfileOutput>(
                "updateDefaultVoiceProfile",
                Sdk.updateDefaultVoiceProfile,
                Schemas.UpdateDefaultVoiceProfileOutputSchemas,
                input,
                options,
            ),
            /**
             * Update Voice profile
             *
             * Patches an additional profile's name, protocol, or mediaEncryption when expectedVersion matches. Omitted fields are preserved. The default profile's metadata changes only through PATCH /v1/projects/{projectId}/platforms/voice/profiles/default, so a name, protocol, or mediaEncryption patch addressed to its profileId is refused with 409. Directional configuration is managed through the profile's inbound and outbound endpoints. Requires platforms:write bound to the path project.
             */
            updateVoiceProfile: (input: Schemas.UpdateVoiceProfileInput, options?: RequestOptions) => invokers.data<Schemas.UpdateVoiceProfileInput, Schemas.UpdateVoiceProfileOutput>(
                "updateVoiceProfile",
                Sdk.updateVoiceProfile,
                Schemas.UpdateVoiceProfileOutputSchemas,
                input,
                options,
            ),
            /**
             * Update Voice inbound configuration
             *
             * Updates selected fields of a profile's inbound destination when the shared profile version matches. The profileId may identify the default or an additional profile. At least one of destinationUri or credentials is required. Credential omission preserves destination authentication, null removes it, and an object replaces it atomically. A request whose fields all match what is stored changes nothing and keeps the profile version. Requires platforms:write bound to the path project.
             */
            updateVoiceProfileInbound: (input: Schemas.UpdateVoiceProfileInboundInput, options?: RequestOptions) => invokers.data<Schemas.UpdateVoiceProfileInboundInput, Schemas.UpdateVoiceProfileInboundOutput>(
                "updateVoiceProfileInbound",
                Sdk.updateVoiceProfileInbound,
                Schemas.UpdateVoiceProfileInboundOutputSchemas,
                input,
                options,
            ),
            /**
             * Update Voice outbound authentication
             *
             * Changes a SIP profile's outbound Digest algorithm when expectedVersion matches. The profileId may identify the default or an additional profile. This policy-only change preserves the password, username, and any previous-password grace deadline. SHA-256 is recommended; MD5 is a weaker legacy option. Returns non-secret outbound metadata and the profile version. Requires platforms:write bound to the path project.
             */
            updateVoiceProfileOutboundAuthentication: (input: Schemas.UpdateVoiceProfileOutboundAuthenticationInput, options?: RequestOptions) => invokers.data<Schemas.UpdateVoiceProfileOutboundAuthenticationInput, Schemas.UpdateVoiceProfileOutboundAuthenticationOutput>(
                "updateVoiceProfileOutboundAuthentication",
                Sdk.updateVoiceProfileOutboundAuthentication,
                Schemas.UpdateVoiceProfileOutboundAuthenticationOutputSchemas,
                input,
                options,
            ),
        },
        /**
         * Add a Space participant
         *
         * Adds a Project User to a Space that supports participant management. Returns 204 when the User already participates, or an empty 202 when accepted.
         */
        addSpaceParticipant: (input: Schemas.AddSpaceParticipantInput, options?: RequestOptions) => invokers.data<Schemas.AddSpaceParticipantInput, Schemas.AddSpaceParticipantOutput>(
            "addSpaceParticipant",
            Sdk.addSpaceParticipant,
            Schemas.AddSpaceParticipantOutputSchemas,
            input,
            options,
        ),
        /**
         * Count Messages
         *
         * Counts matching Messages before pagination. Delivery updates do not add Messages; results are eventually consistent.
         */
        countMessages: (input: Schemas.CountMessagesInput, options?: RequestOptions) => invokers.data<Schemas.CountMessagesInput, Schemas.CountMessagesOutput>(
            "countMessages",
            Sdk.countMessages,
            Schemas.CountMessagesOutputSchemas,
            input,
            options,
        ),
        /**
         * Count Spaces
         *
         * Counts distinct Spaces matching the list filters; multiple matching Messages count once. Results are eventually consistent.
         */
        countSpaces: (input: Schemas.CountSpacesInput, options?: RequestOptions) => invokers.data<Schemas.CountSpacesInput, Schemas.CountSpacesOutput>(
            "countSpaces",
            Sdk.countSpaces,
            Schemas.CountSpacesOutputSchemas,
            input,
            options,
        ),
        /**
         * Count Users
         *
         * Counts distinct Users matching the list filters, including incoming senders or outgoing recipients selected by Message filters. Results are eventually consistent.
         */
        countUsers: (input: Schemas.CountUsersInput, options?: RequestOptions) => invokers.data<Schemas.CountUsersInput, Schemas.CountUsersOutput>(
            "countUsers",
            Sdk.countUsers,
            Schemas.CountUsersOutputSchemas,
            input,
            options,
        ),
        /**
         * Create trace export destination
         *
         * Creates a trace export destination for the project, up to 5 destinations per project with unique names. Supplied headers are write-only and encrypted at rest; responses return only sorted lowercase header names. Supply an optional Idempotency-Key to retry the same request in this project. The original result is retained for 24 hours from completion, without extending the window on replay.
         */
        createDeveloperOtelExportDestination: (input: Schemas.CreateDeveloperOtelExportDestinationInput, options?: RequestOptions) => invokers.data<Schemas.CreateDeveloperOtelExportDestinationInput, Schemas.CreateDeveloperOtelExportDestinationOutput>(
            "createDeveloperOtelExportDestination",
            Sdk.createDeveloperOtelExportDestination,
            Schemas.CreateDeveloperOtelExportDestinationOutputSchemas,
            input,
            options,
        ),
        /**
         * Create or get a Space
         *
         * Creates or returns a project Space. When supplied, Idempotency-Key binds the project, platform, unordered initial User IDs, explicit actorId (when provided), and initial group name (when provided) for at least 24 hours after workflow completion; omitting it starts an independent request. Concurrent matching requests join the same operation; conflicting reuse returns 422 immediately, including while in flight. A new email key creates a new thread; direct Spaces and SMS groups converge by participants. Every creation and successful replay requires at least one currently project-owned Agent, or for iMessage a shared-line Agent in a direct Space whose peer has an active Assignment of this project on that line. When actorId is omitted, Photon infers the executing Agent line from the Space participants, selecting the earliest-created project line when multiple lines participate. Optional name applies only when creating a new group Space on platforms that declare creation-time naming; direct Spaces and platforms without creation-time naming reject name with OPERATION_UNAVAILABLE. For iMessage, an existing exact match is reused; otherwise the selected dedicated phone Agent creates the native direct chat or group. Multiple matching native groups return SPACE_AMBIGUOUS; incomplete group membership cannot establish an exact match. Replays return 200 and the current stored Space, with Idempotent-Replayed: true. A timeout does not cancel accepted work: retry the same key and input when Idempotency-Key was supplied; retrying without one starts a new request.
         */
        createOrGetSpace: (input: Schemas.CreateOrGetSpaceInput, options?: RequestOptions) => invokers.data<Schemas.CreateOrGetSpaceInput, Schemas.CreateOrGetSpaceOutput>(
            "createOrGetSpace",
            Sdk.createOrGetSpace,
            Schemas.CreateOrGetSpaceOutputSchemas,
            input,
            options,
        ),
        /**
         * Create or get a User
         *
         * Creates or reconciles a User by normalized handle. WhatsApp and iMessage phone classification uses line allocation and project ownership; New iMessage email handles start as Human without lookup; existing email identities retain their producer-observed classification and ownership. WhatsApp Business uses project ownership. These three platforms perform no provider profile or enrichment fetch. Shared Agents expose type=shared without ownership IDs; dedicated Agents expose resourceId for this project or pairwise managedBy for another project. Dedicated lines without an active owner are unavailable. SMS retains its existing ownership and phone number enrichment behavior. Email retains domain ownership resolution, lowercase ASCII domains and case-preserved local parts. Dependency failures fail before classification writes. The natural identity is the project path ID, platform, and handle. Retrying after a committed creation whose response was lost returns the same User with 200 rather than replaying 201.
         */
        createOrGetUser: (input: Schemas.CreateOrGetUserInput, options?: RequestOptions) => invokers.data<Schemas.CreateOrGetUserInput, Schemas.CreateOrGetUserOutput>(
            "createOrGetUser",
            Sdk.createOrGetUser,
            Schemas.CreateOrGetUserOutputSchemas,
            input,
            options,
        ),
        /**
         * Create project API key
         *
         * Creates a key bound to the selected project using the supplied name, permissions and optional expiry. The secret is returned only in the initial 201 response; idempotent replays within the non-sliding 24-hour Idempotency-Key retention window return 201 with secret set to null and Idempotent-Replayed: true, and a client that lost the first response must recreate the key because other reads never return it. Store it securely. The key is scoped to this project and does not grant account-level access.
         */
        createProjectApiKey: (input: Schemas.CreateProjectApiKeyInput, options?: RequestOptions) => invokers.data<Schemas.CreateProjectApiKeyInput, Schemas.CreateProjectApiKeyOutput>(
            "createProjectApiKey",
            Sdk.createProjectApiKey,
            Schemas.CreateProjectApiKeyOutputSchemas,
            input,
            options,
        ),
        /**
         * Create webhook destination
         *
         * Creates a webhook destination for the selected project using its URL, payload API version, event selection and other documented settings. The initial 201 response includes the signing secret once, never in destination reads; store it securely for signature verification. Completed Idempotency-Key outcomes are retained for at least 24 hours from completion without extending expiry on retries: a retry with the same optional Idempotency-Key and request body within that window returns 201 with signingSecret set to null and Idempotent-Replayed: true without creating a second destination, and if the initial response is lost you must rotate the signing secret or recreate the destination. The API version must be selectable and selected event types must belong to that version's catalog.
         */
        createWebhookDestination: (input: Schemas.CreateWebhookDestinationInput, options?: RequestOptions) => invokers.data<Schemas.CreateWebhookDestinationInput, Schemas.CreateWebhookDestinationOutput>(
            "createWebhookDestination",
            Sdk.createWebhookDestination,
            Schemas.CreateWebhookDestinationOutputSchemas,
            input,
            options,
        ),
        /**
         * Delete project
         *
         * Deletes the identified project using a credential authorized for project management, and returns no body. The project is unavailable as soon as this succeeds, and deleting it again also succeeds. Cleanup of what the project used continues afterwards; use getProjectClosureStatus with the organization and project identifiers to read its progress. A project API key is not an accepted credential for this operation.
         */
        delete: (input: Schemas.DeleteProjectInput, options?: RequestOptions) => invokers.data<Schemas.DeleteProjectInput, Schemas.DeleteProjectOutput>(
            "deleteProject",
            Sdk.deleteProject,
            Schemas.DeleteProjectOutputSchemas,
            input,
            options,
        ),
        /**
         * Delete trace export destination
         *
         * Permanently deletes a trace export destination owned by the project.
         */
        deleteDeveloperOtelExportDestination: (input: Schemas.DeleteDeveloperOtelExportDestinationInput, options?: RequestOptions) => invokers.data<Schemas.DeleteDeveloperOtelExportDestinationInput, Schemas.DeleteDeveloperOtelExportDestinationOutput>(
            "deleteDeveloperOtelExportDestination",
            Sdk.deleteDeveloperOtelExportDestination,
            Schemas.DeleteDeveloperOtelExportDestinationOutputSchemas,
            input,
            options,
        ),
        /**
         * Delete a Message
         *
         * Deletes an outbound Message or withdraws an outbound reaction or poll vote sent by a Project Agent line. Returns 204 when already deleted, or an empty 202 when accepted for asynchronous execution.
         */
        deleteMessage: (input: Schemas.DeleteMessageInput, options?: RequestOptions) => invokers.data<Schemas.DeleteMessageInput, Schemas.DeleteMessageOutput>(
            "deleteMessage",
            Sdk.deleteMessage,
            Schemas.DeleteMessageOutputSchemas,
            input,
            options,
        ),
        /**
         * Delete webhook destination
         *
         * Deletes the selected project's destination and returns its stable tombstone. Repeated deletion returns the deletion representation. This operation removes the destination configuration; it is separate from disabling a destination through an update.
         */
        deleteWebhookDestination: (input: Schemas.DeleteWebhookDestinationInput, options?: RequestOptions) => invokers.data<Schemas.DeleteWebhookDestinationInput, Schemas.DeleteWebhookDestinationOutput>(
            "deleteWebhookDestination",
            Sdk.deleteWebhookDestination,
            Schemas.DeleteWebhookDestinationOutputSchemas,
            input,
            options,
        ),
        /**
         * Download attachment
         *
         * Downloads an Attachment's bytes. If unavailable after fifteen seconds, returns ATTACHMENT_NOT_READY with Retry-After: 5.
         */
        downloadAttachment: (input: Schemas.DownloadAttachmentInput, options?: RequestOptions) => invokers.data<Schemas.DownloadAttachmentInput, Schemas.DownloadAttachmentOutput>(
            "downloadAttachment",
            Sdk.downloadAttachment,
            Schemas.DownloadAttachmentOutputSchemas,
            input,
            options,
        ),
        /**
         * Get project
         *
         * Returns the identified project's settings for an authorized caller. The credential must be allowed to access that project; possession of an unrelated project's key does not provide access. Missing and deleted projects are reported through the documented error responses.
         */
        get: (input: Schemas.GetProjectInput, options?: RequestOptions) => invokers.data<Schemas.GetProjectInput, Schemas.GetProjectOutput>(
            "getProject",
            Sdk.getProject,
            Schemas.GetProjectOutputSchemas,
            input,
            options,
        ),
        /**
         * Get attachment
         *
         * Returns an Attachment's metadata. Use the content endpoint to download its bytes. If its metadata is unavailable after fifteen seconds, returns ATTACHMENT_NOT_READY with Retry-After: 5.
         */
        getAttachment: (input: Schemas.GetAttachmentInput, options?: RequestOptions) => invokers.data<Schemas.GetAttachmentInput, Schemas.GetAttachmentOutput>(
            "getAttachment",
            Sdk.getAttachment,
            Schemas.GetAttachmentOutputSchemas,
            input,
            options,
        ),
        /**
         * Get trace export destination
         *
         * Returns one trace export destination owned by the project. Header values are never returned.
         */
        getDeveloperOtelExportDestination: (input: Schemas.GetDeveloperOtelExportDestinationInput, options?: RequestOptions) => invokers.data<Schemas.GetDeveloperOtelExportDestinationInput, Schemas.GetDeveloperOtelExportDestinationOutput>(
            "getDeveloperOtelExportDestination",
            Sdk.getDeveloperOtelExportDestination,
            Schemas.GetDeveloperOtelExportDestinationOutputSchemas,
            input,
            options,
        ),
        /**
         * Get the Developer OTel query schema
         *
         * Returns the logical tables and columns the advanced query endpoint can read, together with the supported SQL capabilities and request limits. Callers, especially agents, should read this schema instead of guessing column names.
         */
        getDeveloperOtelQuerySchema: (input: Schemas.GetDeveloperOtelQuerySchemaInput, options?: RequestOptions) => invokers.data<Schemas.GetDeveloperOtelQuerySchemaInput, Schemas.GetDeveloperOtelQuerySchemaOutput>(
            "getDeveloperOtelQuerySchema",
            Sdk.getDeveloperOtelQuerySchema,
            Schemas.GetDeveloperOtelQuerySchemaOutputSchemas,
            input,
            options,
        ),
        /**
         * Get a Developer trace
         *
         * Returns the complete Project-visible stored OTLP trace without rewriting Span fields or attributes.
         */
        getDeveloperTrace: (input: Schemas.GetDeveloperTraceInput, options?: RequestOptions) => invokers.data<Schemas.GetDeveloperTraceInput, Schemas.GetDeveloperTraceOutput>(
            "getDeveloperTrace",
            Sdk.getDeveloperTrace,
            Schemas.GetDeveloperTraceOutputSchemas,
            input,
            options,
        ),
        /**
         * Get the Events SQL schema
         *
         * Returns the SQL schema of the change history tables (message_events, space_events, user_events, call_events), supported queries, and limits for the selected API version.
         */
        getEventQuerySchema: (input: Schemas.GetEventQuerySchemaInput, options?: RequestOptions) => invokers.data<Schemas.GetEventQuerySchemaInput, Schemas.GetEventQuerySchemaOutput>(
            "getEventQuerySchema",
            Sdk.getEventQuerySchema,
            Schemas.GetEventQuerySchemaOutputSchemas,
            input,
            options,
        ),
        /**
         * Get a Message
         *
         * Returns one stored Message by canonical Photon Message ID on any supported contract platform. The globally unique Message ID is resolved within the authorized Project. Unsupported platform Messages are outside this collection and return MESSAGE_NOT_FOUND.
         */
        getMessage: (input: Schemas.GetMessageInput, options?: RequestOptions) => invokers.data<Schemas.GetMessageInput, Schemas.GetMessageOutput>(
            "getMessage",
            Sdk.getMessage,
            Schemas.GetMessageOutputSchemas,
            input,
            options,
        ),
        /**
         * Get project API key
         *
         * Returns the identified key on the selected project. Revoked and expired keys are returned too: revokedAt and expiresAt tell them apart from a live key. The response contains key metadata and permissions, never the secret value.
         */
        getProjectApiKey: (input: Schemas.GetProjectApiKeyInput, options?: RequestOptions) => invokers.data<Schemas.GetProjectApiKeyInput, Schemas.GetProjectApiKeyOutput>(
            "getProjectApiKey",
            Sdk.getProjectApiKey,
            Schemas.GetProjectApiKeyOutputSchemas,
            input,
            options,
        ),
        /**
         * Get a Space
         *
         * Returns one stored Space by canonical Photon Space ID. A Space of a kind its platform does not support returns OPERATION_UNAVAILABLE.
         */
        getSpace: (input: Schemas.GetSpaceInput, options?: RequestOptions) => invokers.data<Schemas.GetSpaceInput, Schemas.GetSpaceOutput>(
            "getSpace",
            Sdk.getSpace,
            Schemas.GetSpaceOutputSchemas,
            input,
            options,
        ),
        /**
         * Get a Space participant
         *
         * Returns one User participating in the Space. Returns SPACE_NOT_FOUND when the Space does not exist, PARTICIPANT_NOT_FOUND when the User is not a participant in this Space, or USER_NOT_FOUND when the participant's User record cannot be read.
         */
        getSpaceParticipant: (input: Schemas.GetSpaceParticipantInput, options?: RequestOptions) => invokers.data<Schemas.GetSpaceParticipantInput, Schemas.GetSpaceParticipantOutput>(
            "getSpaceParticipant",
            Sdk.getSpaceParticipant,
            Schemas.GetSpaceParticipantOutputSchemas,
            input,
            options,
        ),
        /**
         * Get an User
         *
         * Returns one User after refreshing its Human or Agent classification and project ownership where supported. iMessage email identities retain their producer-observed classification and ownership because no current email ownership lookup is available. WhatsApp, WhatsApp Business and iMessage perform no provider fetch; only SMS Human classifications perform a phone number lookup. Current-project Agents expose resourceId; external-project Agents expose only pairwise managedBy. Conditional response evaluation uses the post-reconciliation representation. Stored reads use each platform definition; projection requires adapter support.
         */
        getUser: (input: Schemas.GetUserInput, options?: RequestOptions) => invokers.data<Schemas.GetUserInput, Schemas.GetUserOutput>(
            "getUser",
            Sdk.getUser,
            Schemas.GetUserOutputSchemas,
            input,
            options,
        ),
        /**
         * Get a User's shared location
         *
         * Queries the messaging platform in real time for the location this User is currently sharing with the querying Agent line. Returns null coordinates, address, and locatedAt when the User shares location but has no current fix.
         */
        getUserLocation: (input: Schemas.GetUserLocationInput, options?: RequestOptions) => invokers.data<Schemas.GetUserLocationInput, Schemas.GetUserLocationOutput>(
            "getUserLocation",
            Sdk.getUserLocation,
            Schemas.GetUserLocationOutputSchemas,
            input,
            options,
        ),
        /**
         * Get a User's notification status
         *
         * Queries the messaging platform in real time to check whether notifications from the querying Agent line are currently silenced for this User, such as when Focus or Do Not Disturb is active.
         */
        getUserNotificationStatus: (input: Schemas.GetUserNotificationStatusInput, options?: RequestOptions) => invokers.data<Schemas.GetUserNotificationStatusInput, Schemas.GetUserNotificationStatusOutput>(
            "getUserNotificationStatus",
            Sdk.getUserNotificationStatus,
            Schemas.GetUserNotificationStatusOutputSchemas,
            input,
            options,
        ),
        /**
         * Get webhook destination
         *
         * Returns the configuration of one webhook destination belonging to the selected project. Only disabled destinations include `disabledReason`. Missing or deleted destinations are reported as errors. This read never returns the signing secret.
         */
        getWebhookDestination: (input: Schemas.GetWebhookDestinationInput, options?: RequestOptions) => invokers.data<Schemas.GetWebhookDestinationInput, Schemas.GetWebhookDestinationOutput>(
            "getWebhookDestination",
            Sdk.getWebhookDestination,
            Schemas.GetWebhookDestinationOutputSchemas,
            input,
            options,
        ),
        /**
         * Get webhook event schema
         *
         * Returns the published reader JSON Schema for eventType. The required apiVersion query parameter selects the webhook API version. A missing, malformed or unknown version returns 400 WEBHOOK_API_VERSION_UNSUPPORTED with supportedVersions. Photon-Version selects the HTTP contract independently. The response media type is application/schema+json; an authorized conditional request may return 304 without a body. Unsupported event/version combinations are rejected. [Event types](https://photon.codes/docs/beta/message-delivery/event-types) describes the event types of each apiVersion and the fields every event has.
         */
        getWebhookEventSchema: (input: Schemas.GetWebhookEventSchemaInput, options?: RequestOptions) => invokers.data<Schemas.GetWebhookEventSchemaInput, Schemas.GetWebhookEventSchemaOutput>(
            "getWebhookEventSchema",
            Sdk.getWebhookEventSchema,
            Schemas.GetWebhookEventSchemaOutputSchemas,
            input,
            options,
        ),
        /**
         * List attachments
         *
         * Lists the Project's Attachment metadata, with optional time filters. An Attachment can be absent until its upload finishes, which advances its updatedAt; follow changes with updatedSince.
         */
        listAttachments: (input: Schemas.ListAttachmentsInput, options?: RequestOptions) => invokers.data<Schemas.ListAttachmentsInput, Schemas.ListAttachmentsOutput>(
            "listAttachments",
            Sdk.listAttachments,
            Schemas.ListAttachmentsOutputSchemas,
            input,
            options,
        ),
        /**
         * List trace export destinations
         *
         * Lists trace export destinations configured for the project. Header values are never returned; only sorted lowercase header names are included.
         */
        listDeveloperOtelExportDestinations: (input: Schemas.ListDeveloperOtelExportDestinationsInput, options?: RequestOptions) => invokers.data<Schemas.ListDeveloperOtelExportDestinationsInput, Schemas.ListDeveloperOtelExportDestinationsOutput>(
            "listDeveloperOtelExportDestinations",
            Sdk.listDeveloperOtelExportDestinations,
            Schemas.ListDeveloperOtelExportDestinationsOutputSchemas,
            input,
            options,
        ),
        /**
         * List Developer OTel log records
         *
         * Returns Project-visible Developer LogRecords in Timestamp, TraceId, SpanId descending order; records that tie on all three keep the same order on every call. The from/to range uses RFC 3339 timestamps at millisecond precision. To read the next page, send nextPageToken as pageToken with the same range and filters, until a response has no nextPageToken.
         */
        listDeveloperOtelLogs: (input: Schemas.ListDeveloperOtelLogsInput, options?: RequestOptions) => invokers.data<Schemas.ListDeveloperOtelLogsInput, Schemas.ListDeveloperOtelLogsOutput>(
            "listDeveloperOtelLogs",
            Sdk.listDeveloperOtelLogs,
            Schemas.ListDeveloperOtelLogsOutputSchemas,
            input,
            options,
        ),
        /**
         * List Developer traces
         *
         * Returns root Span summaries in Timestamp and TraceId descending order. The from/to range uses RFC 3339 timestamps at millisecond precision. To read the next page, send nextPageToken as pageToken with the same range and filters, until a response has no nextPageToken.
         */
        listDeveloperTraces: (input: Schemas.ListDeveloperTracesInput, options?: RequestOptions) => invokers.data<Schemas.ListDeveloperTracesInput, Schemas.ListDeveloperTracesOutput>(
            "listDeveloperTraces",
            Sdk.listDeveloperTraces,
            Schemas.ListDeveloperTracesOutputSchemas,
            input,
            options,
        ),
        /**
         * List Messages
         *
         * Lists the Project's Messages, with optional resource, conversation, soft-delete, and time filters. Results are eventually consistent.
         */
        listMessages: (input: Schemas.ListMessagesInput, options?: RequestOptions) => invokers.data<Schemas.ListMessagesInput, Schemas.ListMessagesOutput>(
            "listMessages",
            Sdk.listMessages,
            Schemas.ListMessagesOutputSchemas,
            input,
            options,
        ),
        /**
         * List project API keys
         *
         * Lists the API keys on the selected project, ordered newest first. Revoked keys are not listed; expired keys stay listed until they are revoked. Entries contain key metadata and permissions, never secret values. Use the returned identifiers to manage an existing key; lost secrets cannot be recovered through this operation.
         */
        listProjectApiKeys: (input: Schemas.ListProjectApiKeysInput, options?: RequestOptions) => invokers.data<Schemas.ListProjectApiKeysInput, Schemas.ListProjectApiKeysOutput>(
            "listProjectApiKeys",
            Sdk.listProjectApiKeys,
            Schemas.ListProjectApiKeysOutputSchemas,
            input,
            options,
        ),
        /**
         * List shared locations in a Space
         *
         * Lists Space participants who currently share their live location with the querying Agent line. Queries the platform in real time rather than stored Photon state. When actorId is omitted, Photon infers the executing Agent line from the Space participants.
         */
        listSpaceLocations: (input: Schemas.ListSpaceLocationsInput, options?: RequestOptions) => invokers.data<Schemas.ListSpaceLocationsInput, Schemas.ListSpaceLocationsOutput>(
            "listSpaceLocations",
            Sdk.listSpaceLocations,
            Schemas.ListSpaceLocationsOutputSchemas,
            input,
            options,
        ),
        /**
         * List Spaces
         *
         * Lists the Project's stored Spaces, with optional participant and Message filters. Results are eventually consistent.
         */
        listSpaces: (input: Schemas.ListSpacesInput, options?: RequestOptions) => invokers.data<Schemas.ListSpacesInput, Schemas.ListSpacesOutput>(
            "listSpaces",
            Sdk.listSpaces,
            Schemas.ListSpacesOutputSchemas,
            input,
            options,
        ),
        /**
         * List Users
         *
         * Lists stored Users without refreshing their classification; use Get User for current details. Message filters select incoming senders or outgoing recipients, excluding the Message's own endpoint.
         */
        listUsers: (input: Schemas.ListUsersInput, options?: RequestOptions) => invokers.data<Schemas.ListUsersInput, Schemas.ListUsersOutput>(
            "listUsers",
            Sdk.listUsers,
            Schemas.ListUsersOutputSchemas,
            input,
            options,
        ),
        /**
         * List webhook API versions
         *
         * Lists the published webhook payload API versions and their lifecycle metadata. The list is the same for every project. Use the selectable indicator when choosing a version for a destination. These payload dates are separate from SDK package versions. An authorized conditional request may return 304 without a response body.
         */
        listWebhookApiVersions: (input: Schemas.ListWebhookApiVersionsInput, options?: RequestOptions) => invokers.data<Schemas.ListWebhookApiVersionsInput, Schemas.ListWebhookApiVersionsOutput>(
            "listWebhookApiVersions",
            Sdk.listWebhookApiVersions,
            Schemas.ListWebhookApiVersionsOutputSchemas,
            input,
            options,
        ),
        /**
         * List webhook destinations
         *
         * Returns a cursor-paginated page of the project's non-deleted webhook destinations. Disabled destinations include `disabledReason`. Use pageSize and pageToken to navigate the results. The listing never returns signing secrets.
         */
        listWebhookDestinations: (input: Schemas.ListWebhookDestinationsInput, options?: RequestOptions) => invokers.data<Schemas.ListWebhookDestinationsInput, Schemas.ListWebhookDestinationsOutput>(
            "listWebhookDestinations",
            Sdk.listWebhookDestinations,
            Schemas.ListWebhookDestinationsOutputSchemas,
            input,
            options,
        ),
        /**
         * List webhook egress addresses
         *
         * Returns the public network addresses from which this environment sends webhook deliveries. Use this information when configuring the receiving system's network allowlist. The result is environment-specific and does not describe the API service's ingress addresses.
         */
        listWebhookEgressAddresses: (input: Schemas.ListWebhookEgressAddressesInput, options?: RequestOptions) => invokers.data<Schemas.ListWebhookEgressAddressesInput, Schemas.ListWebhookEgressAddressesOutput>(
            "listWebhookEgressAddresses",
            Sdk.listWebhookEgressAddresses,
            Schemas.ListWebhookEgressAddressesOutputSchemas,
            input,
            options,
        ),
        /**
         * List webhook event types
         *
         * Lists webhook event types with descriptions, audiences and reader-schema URLs. The required apiVersion query parameter selects the webhook API version. A missing, malformed or unknown version returns 400 WEBHOOK_API_VERSION_UNSUPPORTED with supportedVersions. Photon-Version selects the HTTP contract independently. Use this versioned catalog when selecting a destination's enabledEvents. The response may include version-retirement information; an authorized conditional request can return 304 without a body. [Event types](https://photon.codes/docs/beta/message-delivery/event-types) describes the event types of each apiVersion and the fields every event has.
         */
        listWebhookEventTypes: (input: Schemas.ListWebhookEventTypesInput, options?: RequestOptions) => invokers.data<Schemas.ListWebhookEventTypesInput, Schemas.ListWebhookEventTypesOutput>(
            "listWebhookEventTypes",
            Sdk.listWebhookEventTypes,
            Schemas.ListWebhookEventTypesOutputSchemas,
            input,
            options,
        ),
        /**
         * Mark a Space as read
         *
         * Marks a Space as read on platforms that support conversation-level read receipts. Returns 204 when no unread change remains, or an empty 202 when accepted; success is reported as space.reads.updated, failure as space.read.failed.
         */
        markSpaceRead: (input: Schemas.MarkSpaceReadInput, options?: RequestOptions) => invokers.data<Schemas.MarkSpaceReadInput, Schemas.MarkSpaceReadOutput>(
            "markSpaceRead",
            Sdk.markSpaceRead,
            Schemas.MarkSpaceReadOutputSchemas,
            input,
            options,
        ),
        /**
         * Notify recipient of a Message
         *
         * Requests a notify-anyway alert for an outbound Message sent by a Project Agent line when the recipient has silenced notifications. Does not modify the Message or advance updatedAt. Returns an empty 202 when accepted; subscribe to message.notified and message.notify.failed for the asynchronous outcome.
         */
        notifyMessage: (input: Schemas.NotifyMessageInput, options?: RequestOptions) => invokers.data<Schemas.NotifyMessageInput, Schemas.NotifyMessageOutput>(
            "notifyMessage",
            Sdk.notifyMessage,
            Schemas.NotifyMessageOutputSchemas,
            input,
            options,
        ),
        /**
         * Ping webhook destination
         *
         * Sends one signed webhook.ping event, built for the destination's API version, to an enabled destination that the project created, and waits up to 5 seconds for the endpoint's answer. The response says which HTTP status the endpoint answered with, or why no answer arrived. Redirects are not followed, so any 3xx, 4xx or 5xx status counts as an answer. A ping is sent once and never retried, and no answer, such as 410, changes the destination. A disabled destination answers 409 WEBHOOK_DESTINATION_DISABLED until it is enabled, and a deleted one answers 410 WEBHOOK_DESTINATION_DELETED. A 429 means too many pings are in progress; wait for the Retry-After interval before sending another.
         */
        pingWebhookDestination: (input: Schemas.PingWebhookDestinationInput, options?: RequestOptions) => invokers.data<Schemas.PingWebhookDestinationInput, Schemas.PingWebhookDestinationOutput>(
            "pingWebhookDestination",
            Sdk.pingWebhookDestination,
            Schemas.PingWebhookDestinationOutputSchemas,
            input,
            options,
        ),
        /**
         * Query Developer OTel data
         *
         * Executes one parameterized, read-only ClickHouse SELECT statement against the current Project's telemetry tables (otel_logs, otel_traces) and hourly rollup views (otel_request_hours, otel_delivery_duration_hours, otel_delivery_count_hours), plus the cluster-wide otel_rollup_hours completion watermark view. Supports non-recursive CTEs, subqueries, JOINs, and UNION; SELECT without FROM remains disabled, as do GLOBAL, ASOF, and PASTE JOIN. Every tenant source is subject to the authorized Project's Row Policies; otel_rollup_hours carries no tenant data. This advanced endpoint supplements the basic resource endpoints.
         */
        queryDeveloperOtel: (input: Schemas.QueryDeveloperOtelInput, options?: RequestOptions) => invokers.data<Schemas.QueryDeveloperOtelInput, Schemas.QueryDeveloperOtelOutput>(
            "queryDeveloperOtel",
            Sdk.queryDeveloperOtel,
            Schemas.QueryDeveloperOtelOutputSchemas,
            input,
            options,
        ),
        /**
         * Query events
         *
         * Runs one read-only ClickHouse SQL SELECT statement over the Project's message_events, space_events, user_events, call_events tables, at most 65536 UTF-8 bytes. Get the SQL schema for supported columns, capabilities, and limits.
         *
         * parameters holds the values for the {name:Type} placeholders in sql, keyed by name and passed as strings. Placeholders take scalar types only, so pass a list as one delimited string. At most 64 parameters and 32768 UTF-8 bytes in total.
         */
        queryEvents: (input: Schemas.QueryEventsInput, options?: RequestOptions) => invokers.data<Schemas.QueryEventsInput, Schemas.QueryEventsOutput>(
            "queryEvents",
            Sdk.queryEvents,
            Schemas.QueryEventsOutputSchemas,
            input,
            options,
        ),
        /**
         * Remove a Space participant
         *
         * Removes a participant User from a Space that supports participant management, or leaves the group when userId is the Agent line itself. Returns 204 when the User is already absent, or an empty 202 when accepted.
         */
        removeSpaceParticipant: (input: Schemas.RemoveSpaceParticipantInput, options?: RequestOptions) => invokers.data<Schemas.RemoveSpaceParticipantInput, Schemas.RemoveSpaceParticipantOutput>(
            "removeSpaceParticipant",
            Sdk.removeSpaceParticipant,
            Schemas.RemoveSpaceParticipantOutputSchemas,
            input,
            options,
        ),
        /**
         * Retry webhook delivery
         *
         * Requests an immediate attempt of the selected delivery if it is still the waiting head for its destination and event type. This overrides the current backoff, including Retry-After, once. It preserves event identity and the retry budget. Delivered, active, disabled and dead-lettered deliveries cannot be retried. A 202 acknowledges the wake-up, not successful delivery.
         */
        retryWebhookDelivery: (input: Schemas.RetryWebhookDeliveryInput, options?: RequestOptions) => invokers.data<Schemas.RetryWebhookDeliveryInput, Schemas.RetryWebhookDeliveryOutput>(
            "retryWebhookDelivery",
            Sdk.retryWebhookDelivery,
            Schemas.RetryWebhookDeliveryOutputSchemas,
            input,
            options,
        ),
        /**
         * Revoke project API key
         *
         * Revokes the identified key on the selected project and returns its revoked metadata. Repeating the deletion returns the same revokedAt value. This operation does not rotate the key or return a replacement secret. A key whose managedBy is set is revoked only by that service and returns 409 API_KEY_MANAGED.
         */
        revokeProjectApiKey: (input: Schemas.RevokeProjectApiKeyInput, options?: RequestOptions) => invokers.data<Schemas.RevokeProjectApiKeyInput, Schemas.RevokeProjectApiKeyOutput>(
            "revokeProjectApiKey",
            Sdk.revokeProjectApiKey,
            Schemas.RevokeProjectApiKeyOutputSchemas,
            input,
            options,
        ),
        /**
         * Rotate webhook signing secret
         *
         * Rotates the signing secret for the selected project's webhook destination and returns the new secret once. The optional overlapSeconds controls the requested overlap with the previous secret according to the documented request constraints. Store the new secret securely and update the receiver's signature verification configuration; destination reads never return it. Completed Idempotency-Key outcomes are retained for at least 24 hours from completion without extending expiry on retries: a retry with the same optional Idempotency-Key and request body within that window returns 200 with signingSecret set to null and Idempotent-Replayed: true without rotating again, and if the initial response is lost you must rotate the secret again with a new key.
         */
        rotateWebhookSigningSecret: (input: Schemas.RotateWebhookSigningSecretInput, options?: RequestOptions) => invokers.data<Schemas.RotateWebhookSigningSecretInput, Schemas.RotateWebhookSigningSecretOutput>(
            "rotateWebhookSigningSecret",
            Sdk.rotateWebhookSigningSecret,
            Schemas.RotateWebhookSigningSecretOutputSchemas,
            input,
            options,
        ),
        /**
         * Send a Message
         *
         * Sends SMS, email, WhatsApp Personal, WhatsApp Business, iMessage, or Telegram text and image messages. A shared iMessage line sends only in direct Spaces, only to a peer with an active Assignment who has messaged it since that Assignment. SMS and MMS require current Platforms authorization for the sender and every recipient; campaign eligibility is required unless every recipient is in-network. Accepts an optional Idempotency-Key scoped to the Project and sendMessage operation, retaining deduplication records for at least 24 hours; omitting it sends a new Message.
         */
        sendMessage: (input: Schemas.SendMessageInput, options?: RequestOptions) => invokers.data<Schemas.SendMessageInput, Schemas.SendMessageOutput>(
            "sendMessage",
            Sdk.sendMessage,
            Schemas.SendMessageOutputSchemas,
            input,
            options,
        ),
        /**
         * Test trace export destination
         *
         * Sends one synthetic OTLP span to the project's export destination without changing its delivery health or configuration.
         */
        testDeveloperOtelExportDestination: (input: Schemas.TestDeveloperOtelExportDestinationInput, options?: RequestOptions) => invokers.data<Schemas.TestDeveloperOtelExportDestinationInput, Schemas.TestDeveloperOtelExportDestinationOutput>(
            "testDeveloperOtelExportDestination",
            Sdk.testDeveloperOtelExportDestination,
            Schemas.TestDeveloperOtelExportDestinationOutputSchemas,
            input,
            options,
        ),
        /**
         * Update project
         *
         * Updates the identified project's name, slug, or both, and returns the updated project; an omitted field keeps its value. A slug is checked as createProject checks one: 422 for its shape, 400 INVALID_ARGUMENT when reserved, 409 SLUG_TAKEN when another live project holds it. The old slug is freed at once and does not redirect. Use an authorized account or organization service-identity credential; a project API key is not accepted.
         */
        update: (input: Schemas.UpdateProjectInput, options?: RequestOptions) => invokers.data<Schemas.UpdateProjectInput, Schemas.UpdateProjectOutput>(
            "updateProject",
            Sdk.updateProject,
            Schemas.UpdateProjectOutputSchemas,
            input,
            options,
        ),
        /**
         * Update trace export destination
         *
         * Updates a trace export destination. Include replacement headers or an empty headers object when moving a destination with stored headers to a different origin. Header values are never returned. Changing the canonical endpoint, replacing headers, or enabling a paused or exporter-disabled destination resets health to active.
         */
        updateDeveloperOtelExportDestination: (input: Schemas.UpdateDeveloperOtelExportDestinationInput, options?: RequestOptions) => invokers.data<Schemas.UpdateDeveloperOtelExportDestinationInput, Schemas.UpdateDeveloperOtelExportDestinationOutput>(
            "updateDeveloperOtelExportDestination",
            Sdk.updateDeveloperOtelExportDestination,
            Schemas.UpdateDeveloperOtelExportDestinationOutputSchemas,
            input,
            options,
        ),
        /**
         * Update a Message
         *
         * Requests an update to an outbound Message sent by a Project Agent line, or to a received collaborative Message (such as a poll) on platforms that support it. Returns an empty 202 when accepted; subscribe to message.updated and message.update.failed for the asynchronous outcome.
         */
        updateMessage: (input: Schemas.UpdateMessageInput, options?: RequestOptions) => invokers.data<Schemas.UpdateMessageInput, Schemas.UpdateMessageOutput>(
            "updateMessage",
            Sdk.updateMessage,
            Schemas.UpdateMessageOutputSchemas,
            input,
            options,
        ),
        /**
         * Update project API key
         *
         * Renames the identified project key, replaces its permission list, or both, and returns the updated metadata. A supplied permission list replaces the whole list. Sending the name and permissions the key already has leaves it unchanged. This request does not create a new secret or change the key's expiry or project binding. A key whose managedBy is set is changed only by that service and returns 409 API_KEY_MANAGED.
         */
        updateProjectApiKey: (input: Schemas.UpdateProjectApiKeyInput, options?: RequestOptions) => invokers.data<Schemas.UpdateProjectApiKeyInput, Schemas.UpdateProjectApiKeyOutput>(
            "updateProjectApiKey",
            Sdk.updateProjectApiKey,
            Schemas.UpdateProjectApiKeyOutputSchemas,
            input,
            options,
        ),
        /**
         * Update a Space
         *
         * Updates Space metadata (name, avatar, or background) on a supported Space kind. Returns an empty 202 when accepted; subscribe to space.updated and space.update.failed for the outcome.
         */
        updateSpace: (input: Schemas.UpdateSpaceInput, options?: RequestOptions) => invokers.data<Schemas.UpdateSpaceInput, Schemas.UpdateSpaceOutput>(
            "updateSpace",
            Sdk.updateSpace,
            Schemas.UpdateSpaceOutputSchemas,
            input,
            options,
        ),
        /**
         * Update webhook destination
         *
         * Updates the supplied URL, name, description, status, enabledEvents or apiVersion fields on a project's webhook destination and returns its updated configuration. apiVersion changes only when the destination is disabled before or after the request. Event selections are checked against the versioned catalog of the resulting API version; signing-secret rotation is a separate operation.
         */
        updateWebhookDestination: (input: Schemas.UpdateWebhookDestinationInput, options?: RequestOptions) => invokers.data<Schemas.UpdateWebhookDestinationInput, Schemas.UpdateWebhookDestinationOutput>(
            "updateWebhookDestination",
            Sdk.updateWebhookDestination,
            Schemas.UpdateWebhookDestinationOutputSchemas,
            input,
            options,
        ),
        /**
         * Upload attachment
         *
         * Uploads a file and returns its Attachment once ready to download. When supplied, Idempotency-Key deduplicates uploads within the Project over the declared metadata and file bytes, retaining completed records for at least 24 hours; omitting it starts an independent upload.
         */
        uploadAttachment: (input: Schemas.UploadAttachmentInput, options?: RequestOptions) => invokers.data<Schemas.UploadAttachmentInput, Schemas.UploadAttachmentOutput>(
            "uploadAttachment",
            Sdk.uploadAttachment,
            Schemas.UploadAttachmentOutputSchemas,
            input,
            options,
        ),
    },
    system: {
        /**
         * Get an event type's reader schema
         *
         * Returns the reader JSON Schema for an event in the selected webhook API version. The required apiVersion query parameter selects the webhook API version. A missing, malformed or unknown version returns 400 WEBHOOK_API_VERSION_UNSUPPORTED with supportedVersions. Photon-Version selects the HTTP contract independently. A matching If-None-Match returns 304 without a body.
         */
        getEventTypeSchema: (input: Schemas.GetEventTypeSchemaInput, options?: RequestOptions) => invokers.data<Schemas.GetEventTypeSchemaInput, Schemas.GetEventTypeSchemaOutput>(
            "getEventTypeSchema",
            Sdk.getEventTypeSchema,
            Schemas.GetEventTypeSchemaOutputSchemas,
            input,
            options,
        ),
        /**
         * List event types
         *
         * Lists the events for the selected webhook API version; GET /v1/event-types/{eventType}/schema returns each one's reader schema. The required apiVersion query parameter selects the webhook API version. A missing, malformed or unknown version returns 400 WEBHOOK_API_VERSION_UNSUPPORTED with supportedVersions. Photon-Version selects the HTTP contract independently. A matching If-None-Match returns 304 without a body.
         */
        listEventTypes: (input: Schemas.ListEventTypesInput, options?: RequestOptions) => invokers.data<Schemas.ListEventTypesInput, Schemas.ListEventTypesOutput>(
            "listEventTypes",
            Sdk.listEventTypes,
            Schemas.ListEventTypesOutputSchemas,
            input,
            options,
        ),
    },
  };
  const raw = {
    account: {
        /**
         * Commit profile picture
         *
         * Commits a profile picture previously uploaded through createAccountProfilePictureUpload. Call this only after the direct multipart upload succeeds, using the uploadId from the same upload session. The service validates the temporary object's ownership, size, content type, image bytes, dimensions, encryption, and age before changing the Account.
         */
        commitProfilePicture: (input: Schemas.CommitAccountProfilePictureInput, options?: RequestOptions) => invokers.raw<Schemas.CommitAccountProfilePictureInput, Schemas.CommitAccountProfilePictureOutput>(
            "commitAccountProfilePicture",
            Sdk.commitAccountProfilePicture,
            Schemas.CommitAccountProfilePictureOutputSchemas,
            input,
            options,
        ),
        /**
         * Create Account Service Key
         *
         * Creates a service key for the authenticated account with the supplied name and optional expiresAt. Returns 201 with key metadata and a one-time credential on creation; store the credential securely because a replay with the same Idempotency-Key returns secret set to null, the listing endpoint never returns credentials, and a client that lost the first response—including when the initial request times out on the server after the key commits—must revoke or recreate the credential. Completed Idempotency-Key outcomes are retained for 24 hours from completion without sliding on retries. A same-key retry sent after the key's own expiresAt has passed returns 400 instead of the replayed 201, because expiresAt is validated before execution. These credentials act as the account and must not be distributed as project-scoped keys.
         */
        createAccountServiceKey: (input: Schemas.CreateAccountServiceKeyInput, options?: RequestOptions) => invokers.raw<Schemas.CreateAccountServiceKeyInput, Schemas.CreateAccountServiceKeyOutput>(
            "createAccountServiceKey",
            Sdk.createAccountServiceKey,
            Schemas.CreateAccountServiceKeyOutputSchemas,
            input,
            options,
        ),
        /**
         * Create profile picture upload
         *
         * Creates a ten-minute, Account-bound presigned S3 POST for a JPEG, PNG, or WebP profile picture up to 5 MiB. Copy every returned formFields entry into a multipart/form-data request to uploadUrl, append the local file as the final form part, and upload it directly without sending Photon credentials. After the upload succeeds, call commitAccountProfilePicture with the returned uploadId. Do not cache or log the upload URL or form fields.
         */
        createProfilePictureUpload: (input: Schemas.CreateAccountProfilePictureUploadInput, options?: RequestOptions) => invokers.raw<Schemas.CreateAccountProfilePictureUploadInput, Schemas.CreateAccountProfilePictureUploadOutput>(
            "createAccountProfilePictureUpload",
            Sdk.createAccountProfilePictureUpload,
            Schemas.CreateAccountProfilePictureUploadOutputSchemas,
            input,
            options,
        ),
        /**
         * Delete account
         *
         * Deletes the authenticated account and returns its account tombstone. The operation is rejected while the account still owns organizations; transfer or close those organizations before retrying. This endpoint acts on the caller's account and does not accept another account's identifier.
         */
        delete: (input: Schemas.DeleteAccountInput = {}, options?: RequestOptions) => invokers.raw<Schemas.DeleteAccountInput, Schemas.DeleteAccountOutput>(
            "deleteAccount",
            Sdk.deleteAccount,
            Schemas.DeleteAccountOutputSchemas,
            input,
            options,
        ),
        /**
         * Get account
         *
         * Returns the profile of the authenticated account. The account is selected from the credential rather than a request parameter. A missing or deleted account is reported as an error instead of an empty profile.
         */
        get: (input: Schemas.GetAccountInput = {}, options?: RequestOptions) => invokers.raw<Schemas.GetAccountInput, Schemas.GetAccountOutput>(
            "getAccount",
            Sdk.getAccount,
            Schemas.GetAccountOutputSchemas,
            input,
            options,
        ),
        /**
         * Get OAuth grant
         *
         * Returns one of the authenticated user's active grants. A revoked grant answers 404.
         */
        getOAuthGrant: (input: Schemas.GetOAuthGrantInput, options?: RequestOptions) => invokers.raw<Schemas.GetOAuthGrantInput, Schemas.GetOAuthGrantOutput>(
            "getOAuthGrant",
            Sdk.getOAuthGrant,
            Schemas.GetOAuthGrantOutputSchemas,
            input,
            options,
        ),
        /**
         * List Account Service Keys
         *
         * Returns metadata for the authenticated account's unrevoked service keys, including expired keys, ordered newest first. Secret values are not returned; a key's credential is disclosed only when that key is created.
         */
        listAccountServiceKeys: (input: Schemas.ListAccountServiceKeysInput = {}, options?: RequestOptions) => invokers.raw<Schemas.ListAccountServiceKeysInput, Schemas.ListAccountServiceKeysOutput>(
            "listAccountServiceKeys",
            Sdk.listAccountServiceKeys,
            Schemas.ListAccountServiceKeysOutputSchemas,
            input,
            options,
        ),
        /**
         * List OAuth grants
         *
         * Lists the applications the authenticated user has connected: one grant per connection, each to one organization and to all or selected projects.
         */
        listOAuthGrants: (input: Schemas.ListOAuthGrantsInput = {}, options?: RequestOptions) => invokers.raw<Schemas.ListOAuthGrantsInput, Schemas.ListOAuthGrantsOutput>(
            "listOAuthGrants",
            Sdk.listOAuthGrants,
            Schemas.ListOAuthGrantsOutputSchemas,
            input,
            options,
        ),
        /**
         * Remove profile picture
         *
         * Removes the authenticated account's custom profile picture and returns the account using its default picture. This operation does not upload a replacement; use the upload-and-commit operations when setting a new custom picture.
         */
        resetProfilePicture: (input: Schemas.ResetAccountProfilePictureInput = {}, options?: RequestOptions) => invokers.raw<Schemas.ResetAccountProfilePictureInput, Schemas.ResetAccountProfilePictureOutput>(
            "resetAccountProfilePicture",
            Sdk.resetAccountProfilePicture,
            Schemas.ResetAccountProfilePictureOutputSchemas,
            input,
            options,
        ),
        /**
         * Revoke Account Service Key
         *
         * Revokes the account-owned service key identified by serviceKeyId and returns its revoked metadata. Repeating the revocation is stable. Revocation changes the credential's validity; it does not create a replacement key.
         */
        revokeAccountServiceKey: (input: Schemas.RevokeAccountServiceKeyInput, options?: RequestOptions) => invokers.raw<Schemas.RevokeAccountServiceKeyInput, Schemas.RevokeAccountServiceKeyOutput>(
            "revokeAccountServiceKey",
            Sdk.revokeAccountServiceKey,
            Schemas.RevokeAccountServiceKeyOutputSchemas,
            input,
            options,
        ),
        /**
         * Revoke OAuth grant
         *
         * Revokes one grant. Its tokens stop working at once and its refresh token ends; other grants of the same application are untouched. Safe to repeat.
         */
        revokeOAuthGrant: (input: Schemas.RevokeOAuthGrantInput, options?: RequestOptions) => invokers.raw<Schemas.RevokeOAuthGrantInput, Schemas.RevokeOAuthGrantOutput>(
            "revokeOAuthGrant",
            Sdk.revokeOAuthGrant,
            Schemas.RevokeOAuthGrantOutputSchemas,
            input,
            options,
        ),
        /**
         * Update account
         *
         * Updates the supplied firstName and lastName fields on the authenticated account and returns the updated profile. Only the documented profile fields can be changed through this endpoint; profile-picture uploads and phone-number verification use their dedicated operations.
         */
        update: (input: Schemas.UpdateAccountInput, options?: RequestOptions) => invokers.raw<Schemas.UpdateAccountInput, Schemas.UpdateAccountOutput>(
            "updateAccount",
            Sdk.updateAccount,
            Schemas.UpdateAccountOutputSchemas,
            input,
            options,
        ),
        /**
         * Update OAuth grant projects
         *
         * Replaces the projects a grant covers. Takes effect on the application's next request.
         */
        updateOAuthGrant: (input: Schemas.UpdateOAuthGrantInput, options?: RequestOptions) => invokers.raw<Schemas.UpdateOAuthGrantInput, Schemas.UpdateOAuthGrantOutput>(
            "updateOAuthGrant",
            Sdk.updateOAuthGrant,
            Schemas.UpdateOAuthGrantOutputSchemas,
            input,
            options,
        ),
    },
    auth: {
        device: {
            /**
             * Start device authorization
             *
             * Starts the device authorization flow for a CLI or another device without a browser. Show the verification URL and user code, then poll the token endpoint at the returned interval. No request fields are required; any supplied body is ignored.
             */
            authorize: (input: Schemas.DeviceAuthorizeInput = {}, options?: RequestOptions) => invokers.raw<Schemas.DeviceAuthorizeInput, Schemas.DeviceAuthorizeOutput>(
                "deviceAuthorize",
                Sdk.deviceAuthorize,
                Schemas.DeviceAuthorizeOutputSchemas,
                input,
                options,
            ),
            /**
             * Exchange device code or refresh token
             *
             * Exchanges an authorized device code or a refresh token for an access token and rotating refresh token. Accepts JSON and form-encoded bodies. While polling, wait at least interval seconds and increase the interval on slow_down. Store the new refresh token after every successful grant.
             *
             * This SDK method sends uncompressed JSON (application/json). Other request formats described above apply to direct HTTP requests.
             */
            token: (input: Schemas.DeviceTokenInput, options?: RequestOptions) => invokers.raw<Schemas.DeviceTokenInput, Schemas.DeviceTokenOutput>(
                "deviceToken",
                Sdk.deviceToken,
                Schemas.DeviceTokenOutputSchemas,
                input,
                options,
            ),
        },
        /**
         * Create organization setup portal link
         *
         * Returns an organization setup portal URL. Supply returnTo and optionally intent, either sso or domain_verification; sso is the default. Open the returned URL to complete the selected setup flow.
         */
        createOrganizationSsoPortalLink: (input: Schemas.CreateOrganizationSsoPortalLinkInput, options?: RequestOptions) => invokers.raw<Schemas.CreateOrganizationSsoPortalLinkInput, Schemas.CreateOrganizationSsoPortalLinkOutput>(
            "createOrganizationSsoPortalLink",
            Sdk.createOrganizationSsoPortalLink,
            Schemas.CreateOrganizationSsoPortalLinkOutputSchemas,
            input,
            options,
        ),
        /**
         * Disable organization SSO
         *
         * Deletes the provider connection, releases the SSO requirement once the connection is gone, then unbinds the chosen domains. Retry with the same Idempotency-Key to resume or await the same run; completed outcomes are retained for a non-sliding 24-hour window.
         */
        disableOrganizationSso: (input: Schemas.DisableOrganizationSsoInput, options?: RequestOptions) => invokers.raw<Schemas.DisableOrganizationSsoInput, Schemas.DisableOrganizationSsoOutput>(
            "disableOrganizationSso",
            Sdk.disableOrganizationSso,
            Schemas.DisableOrganizationSsoOutputSchemas,
            input,
            options,
        ),
        /**
         * Get organization connection status
         *
         * Requires current human organization membership. Synchronization status does not attest SSO configuration or completed authorization.
         */
        getOrganizationConnectionStatus: (input: Schemas.GetOrganizationConnectionStatusInput, options?: RequestOptions) => invokers.raw<Schemas.GetOrganizationConnectionStatusInput, Schemas.GetOrganizationConnectionStatusOutput>(
            "getOrganizationConnectionStatus",
            Sdk.getOrganizationConnectionStatus,
            Schemas.GetOrganizationConnectionStatusOutputSchemas,
            input,
            options,
        ),
        /**
         * Get organization SSO configuration
         *
         * Returns the selected organization’s SSO connection state, configuration version, and desired and effective policy settings. Read policySyncStatus alongside the enforcement fields to distinguish requested settings from synchronized settings.
         */
        getOrganizationSsoConfiguration: (input: Schemas.GetOrganizationSsoConfigurationInput, options?: RequestOptions) => invokers.raw<Schemas.GetOrganizationSsoConfigurationInput, Schemas.GetOrganizationSsoConfigurationOutput>(
            "getOrganizationSsoConfiguration",
            Sdk.getOrganizationSsoConfiguration,
            Schemas.GetOrganizationSsoConfigurationOutputSchemas,
            input,
            options,
        ),
        /**
         * List OAuth scopes
         *
         * Lists the business permissions available to OAuth applications.
         */
        listOAuthScopes: (input: Schemas.ListOAuthScopesInput = {}, options?: RequestOptions) => invokers.raw<Schemas.ListOAuthScopesInput, Schemas.ListOAuthScopesOutput>(
            "listOAuthScopes",
            Sdk.listOAuthScopes,
            Schemas.ListOAuthScopesOutputSchemas,
            input,
            options,
        ),
        /**
         * Refresh organization SSO connection
         *
         * Refreshes the selected organization’s SSO connection and returns its current connection state, configuration version and policy synchronization status. This operation takes no request body.
         */
        refreshOrganizationSsoConnection: (input: Schemas.RefreshOrganizationSsoConnectionInput, options?: RequestOptions) => invokers.raw<Schemas.RefreshOrganizationSsoConnectionInput, Schemas.RefreshOrganizationSsoConnectionOutput>(
            "refreshOrganizationSsoConnection",
            Sdk.refreshOrganizationSsoConnection,
            Schemas.RefreshOrganizationSsoConnectionOutputSchemas,
            input,
            options,
        ),
        /**
         * Retry organization connection sync
         *
         * Reconciles existing local intent. Takes no body and cannot change membership, roles or authentication policy.
         */
        retryOrganizationConnectionSync: (input: Schemas.RetryOrganizationConnectionSyncInput, options?: RequestOptions) => invokers.raw<Schemas.RetryOrganizationConnectionSyncInput, Schemas.RetryOrganizationConnectionSyncOutput>(
            "retryOrganizationConnectionSync",
            Sdk.retryOrganizationConnectionSync,
            Schemas.RetryOrganizationConnectionSyncOutputSchemas,
            input,
            options,
        ),
        /**
         * Update organization SSO policy
         *
         * Updates whether SSO can admit new members automatically using ssoJitEnabled and the current expectedVersion. Returns the organization’s SSO configuration and policy synchronization status; a successful response does not mean every desired policy setting has finished synchronizing.
         */
        updateOrganizationSsoPolicy: (input: Schemas.UpdateOrganizationSsoPolicyInput, options?: RequestOptions) => invokers.raw<Schemas.UpdateOrganizationSsoPolicyInput, Schemas.UpdateOrganizationSsoPolicyOutput>(
            "updateOrganizationSsoPolicy",
            Sdk.updateOrganizationSsoPolicy,
            Schemas.UpdateOrganizationSsoPolicyOutputSchemas,
            input,
            options,
        ),
    },
    organizations: {
        billing: {
            /**
             * Create an invoice payment session
             *
             * Creates a hosted payment session URL for an unpaid invoice (or an authentication URL when a payment awaits customer 3DS confirmation). For an invoice whose payment dispute the organization lost, the session pays the lost amount back, which settles the dispute. Pass {} to use the default return URL, or { returnUrl } to override it. Direct the customer to the returned url to complete payment.
             */
            createOrganizationInvoicePaymentSession: (input: Schemas.CreateOrganizationInvoicePaymentSessionInput, options?: RequestOptions) => invokers.raw<Schemas.CreateOrganizationInvoicePaymentSessionInput, Schemas.CreateOrganizationInvoicePaymentSessionOutput>(
                "createOrganizationInvoicePaymentSession",
                Sdk.createOrganizationInvoicePaymentSession,
                Schemas.CreateOrganizationInvoicePaymentSessionOutputSchemas,
                input,
                options,
            ),
            /**
             * Create payment method setup session
             *
             * Creates a hosted payment-method setup session URL for adding or replacing the organization's card (no request body; redirect target is configured on the payment connection). Direct the customer to url, then check getOrganizationPaymentMethod to verify capture. Supply an optional Idempotency-Key header for safe retries.
             */
            createOrganizationPaymentMethodSession: (input: Schemas.CreateOrganizationPaymentMethodSessionInput, options?: RequestOptions) => invokers.raw<Schemas.CreateOrganizationPaymentMethodSessionInput, Schemas.CreateOrganizationPaymentMethodSessionOutput>(
                "createOrganizationPaymentMethodSession",
                Sdk.createOrganizationPaymentMethodSession,
                Schemas.CreateOrganizationPaymentMethodSessionOutputSchemas,
                input,
                options,
            ),
            /**
             * Get organization billing account
             *
             * Returns the organization's commercial billing account status: collectionMethod (charge_automatically or send_invoice), enterprise invoice agreement terms when applicable, dunning standing, purchaseEligibility, and billing timeZone. Does not modify billing.
             */
            getOrganizationBillingAccount: (input: Schemas.GetOrganizationBillingAccountInput, options?: RequestOptions) => invokers.raw<Schemas.GetOrganizationBillingAccountInput, Schemas.GetOrganizationBillingAccountOutput>(
                "getOrganizationBillingAccount",
                Sdk.getOrganizationBillingAccount,
                Schemas.GetOrganizationBillingAccountOutputSchemas,
                input,
                options,
            ),
            /**
             * Get organization billing email recipients
             *
             * Returns the organization's configured billing email recipients and currently resolved email addresses. Defaults to the organization Owner when unset.
             */
            getOrganizationBillingContact: (input: Schemas.GetOrganizationBillingContactInput, options?: RequestOptions) => invokers.raw<Schemas.GetOrganizationBillingContactInput, Schemas.GetOrganizationBillingContactOutput>(
                "getOrganizationBillingContact",
                Sdk.getOrganizationBillingContact,
                Schemas.GetOrganizationBillingContactOutputSchemas,
                input,
                options,
            ),
            /**
             * Get organization current billing period
             *
             * Returns current open billing-period charges for send_invoice organizations. Returns 404 BILLING_PERIOD_NOT_FOUND when the organization uses charge_automatically or its subscriptions do not yet share a consolidated billing period. Check getOrganizationBillingAccount for collectionMethod. Does not change billing.
             */
            getOrganizationBillingCurrentPeriod: (input: Schemas.GetOrganizationBillingCurrentPeriodInput, options?: RequestOptions) => invokers.raw<Schemas.GetOrganizationBillingCurrentPeriodInput, Schemas.GetOrganizationBillingCurrentPeriodOutput>(
                "getOrganizationBillingCurrentPeriod",
                Sdk.getOrganizationBillingCurrentPeriod,
                Schemas.GetOrganizationBillingCurrentPeriodOutputSchemas,
                input,
                options,
            ),
            /**
             * Get organization billing details
             *
             * Returns the organization's invoice billing details (legal name, registration number, tax ID, address, and contact) printed under Bill to on future invoices. Unset fields are null.
             */
            getOrganizationBillingDetails: (input: Schemas.GetOrganizationBillingDetailsInput, options?: RequestOptions) => invokers.raw<Schemas.GetOrganizationBillingDetailsInput, Schemas.GetOrganizationBillingDetailsOutput>(
                "getOrganizationBillingDetails",
                Sdk.getOrganizationBillingDetails,
                Schemas.GetOrganizationBillingDetailsOutputSchemas,
                input,
                options,
            ),
            /**
             * Get organization billing operation
             *
             * Returns the authoritative ADS-0004 state of an asynchronous organization billing operation (such as a one-off invoice or organization fixed-charge change). Poll while status is pending or requires_action (honoring Retry-After) until succeeded or failed.
             */
            getOrganizationBillingOperation: (input: Schemas.GetOrganizationBillingOperationInput, options?: RequestOptions) => invokers.raw<Schemas.GetOrganizationBillingOperationInput, Schemas.GetOrganizationBillingOperationOutput>(
                "getOrganizationBillingOperation",
                Sdk.getOrganizationBillingOperation,
                Schemas.GetOrganizationBillingOperationOutputSchemas,
                input,
                options,
            ),
            /**
             * Get organization credit
             *
             * Returns the organization's available credit balance across credit notes, credit grants, and prepayments. Automatically offsets future subscription invoices. Does not change credit.
             */
            getOrganizationCredit: (input: Schemas.GetOrganizationCreditInput, options?: RequestOptions) => invokers.raw<Schemas.GetOrganizationCreditInput, Schemas.GetOrganizationCreditOutput>(
                "getOrganizationCredit",
                Sdk.getOrganizationCredit,
                Schemas.GetOrganizationCreditOutputSchemas,
                input,
                options,
            ),
            /**
             * Get an organization invoice
             *
             * Returns a single invoice belonging to the selected organization. Does not make a payment.
             */
            getOrganizationInvoice: (input: Schemas.GetOrganizationInvoiceInput, options?: RequestOptions) => invokers.raw<Schemas.GetOrganizationInvoiceInput, Schemas.GetOrganizationInvoiceOutput>(
                "getOrganizationInvoice",
                Sdk.getOrganizationInvoice,
                Schemas.GetOrganizationInvoiceOutputSchemas,
                input,
                options,
            ),
            /**
             * Get organization payment method
             *
             * Returns whether the selected organization has a default card on file and its non-sensitive card metadata. For collectionMethod, enterprise contract terms, standing, and purchase eligibility, call getOrganizationBillingAccount.
             */
            getOrganizationPaymentMethod: (input: Schemas.GetOrganizationPaymentMethodInput, options?: RequestOptions) => invokers.raw<Schemas.GetOrganizationPaymentMethodInput, Schemas.GetOrganizationPaymentMethodOutput>(
                "getOrganizationPaymentMethod",
                Sdk.getOrganizationPaymentMethod,
                Schemas.GetOrganizationPaymentMethodOutputSchemas,
                input,
                options,
            ),
            /**
             * Get organization subscription
             *
             * Returns authoritative live state for the organization's own subscription, including plan details, overrides, held fixed charges, coupons, billing period, scheduled plan changes, and timeZone. Returns 404 SUBSCRIPTION_NOT_FOUND when the organization holds no subscription. Does not change plans.
             */
            getOrganizationSubscription: (input: Schemas.GetOrganizationSubscriptionInput, options?: RequestOptions) => invokers.raw<Schemas.GetOrganizationSubscriptionInput, Schemas.GetOrganizationSubscriptionOutput>(
                "getOrganizationSubscription",
                Sdk.getOrganizationSubscription,
                Schemas.GetOrganizationSubscriptionOutputSchemas,
                input,
                options,
            ),
            /**
             * List organization credit transactions
             *
             * Lists the organization's credit balance transactions, newest first, including credit notes issued, credit grants, invoice applications, restorations, and voids. Pass nextPageToken as pageToken to paginate. The ledger is append-only and read as a list: a transaction has no id and no route of its own, and a transaction recorded between two page reads can repeat the last row of the earlier page.
             */
            listOrganizationCreditTransactions: (input: Schemas.ListOrganizationCreditTransactionsInput, options?: RequestOptions) => invokers.raw<Schemas.ListOrganizationCreditTransactionsInput, Schemas.ListOrganizationCreditTransactionsOutput>(
                "listOrganizationCreditTransactions",
                Sdk.listOrganizationCreditTransactions,
                Schemas.ListOrganizationCreditTransactionsOutputSchemas,
                input,
                options,
            ),
            /**
             * List organization invoices
             *
             * Lists the organization's invoices, newest first, leaving out those that charge nothing. One not yet issued has status draft. Pass subject to filter to the organization or a single project, dispute to filter by how a payment dispute stands, and nextPageToken as pageToken to paginate. Does not make a payment.
             */
            listOrganizationInvoices: (input: Schemas.ListOrganizationInvoicesInput, options?: RequestOptions) => invokers.raw<Schemas.ListOrganizationInvoicesInput, Schemas.ListOrganizationInvoicesOutput>(
                "listOrganizationInvoices",
                Sdk.listOrganizationInvoices,
                Schemas.ListOrganizationInvoicesOutputSchemas,
                input,
                options,
            ),
            /**
             * List organization payment actions
             *
             * Returns the selected organization's payments waiting on the customer's authentication (3DS), newest first, with what each pays for: a pending plan change, fixed-charge increase or one-off invoice, or an invoice such as a renewal. A plan change is not invoiced until it is paid, so its payment has no invoice number yet. Pass subject to list only the payments for the organization itself or one of its projects, and nextPageToken as pageToken to paginate. Pay an invoice to complete its payment; listing makes no payment.
             */
            listOrganizationPaymentActions: (input: Schemas.ListOrganizationPaymentActionsInput, options?: RequestOptions) => invokers.raw<Schemas.ListOrganizationPaymentActionsInput, Schemas.ListOrganizationPaymentActionsOutput>(
                "listOrganizationPaymentActions",
                Sdk.listOrganizationPaymentActions,
                Schemas.ListOrganizationPaymentActionsOutputSchemas,
                input,
                options,
            ),
            /**
             * Preview an organization billing change
             *
             * Previews a fixed-charge quantity change on the organization's own subscription (such as SSO or 10DLC), returning simulated dueNow, dueLater, upcomingInvoices, and nextCharge. Actual fixed-charge units are purchased or released via their owning product APIs. Including promotionCode requires billing:manage. Does not change billing.
             */
            previewOrganizationBillingChange: (input: Schemas.PreviewOrganizationBillingChangeInput, options?: RequestOptions) => invokers.raw<Schemas.PreviewOrganizationBillingChangeInput, Schemas.PreviewOrganizationBillingChangeOutput>(
                "previewOrganizationBillingChange",
                Sdk.previewOrganizationBillingChange,
                Schemas.PreviewOrganizationBillingChangeOutputSchemas,
                input,
                options,
            ),
            /**
             * Set organization billing email recipients
             *
             * Replaces the organization's billing email recipients. Each item is discriminated by type (account or email). Pass an empty list to restore the default (the Owner).
             */
            setOrganizationBillingContact: (input: Schemas.SetOrganizationBillingContactInput, options?: RequestOptions) => invokers.raw<Schemas.SetOrganizationBillingContactInput, Schemas.SetOrganizationBillingContactOutput>(
                "setOrganizationBillingContact",
                Sdk.setOrganizationBillingContact,
                Schemas.SetOrganizationBillingContactOutputSchemas,
                input,
                options,
            ),
            /**
             * Update organization billing details
             *
             * Partially updates the organization's billing details printed on future invoices. Omitted fields remain unchanged; null or empty string clears a field. Previously issued invoice PDFs are unchanged.
             */
            updateOrganizationBillingDetails: (input: Schemas.UpdateOrganizationBillingDetailsInput, options?: RequestOptions) => invokers.raw<Schemas.UpdateOrganizationBillingDetailsInput, Schemas.UpdateOrganizationBillingDetailsOutput>(
                "updateOrganizationBillingDetails",
                Sdk.updateOrganizationBillingDetails,
                Schemas.UpdateOrganizationBillingDetailsOutputSchemas,
                input,
                options,
            ),
        },
        projects: {
            /**
             * Check project slug availability
             *
             * Reports whether createProject or updateProject would accept `slug` right now. Advisory: only the write itself takes the slug, so a caller must still handle SLUG_TAKEN. A slug they would refuse on shape, including one under 3 characters, is rejected with 422; a reserved slug and one a live project holds answer `available: false` with a reason. A deleted project's slug is available. A caller without a slug of its own omits it from createProject instead.
             */
            checkProjectSlugAvailability: (input: Schemas.CheckProjectSlugAvailabilityInput, options?: RequestOptions) => invokers.raw<Schemas.CheckProjectSlugAvailabilityInput, Schemas.CheckProjectSlugAvailabilityOutput>(
                "checkProjectSlugAvailability",
                Sdk.checkProjectSlugAvailability,
                Schemas.CheckProjectSlugAvailabilityOutputSchemas,
                input,
                options,
            ),
            /**
             * Count projects
             *
             * Counts the projects the same filter would list. The count is read from the primary, so it is authoritative rather than replica-lagged.
             */
            count: (input: Schemas.CountProjectsInput, options?: RequestOptions) => invokers.raw<Schemas.CountProjectsInput, Schemas.CountProjectsOutput>(
                "countProjects",
                Sdk.countProjects,
                Schemas.CountProjectsOutputSchemas,
                input,
                options,
            ),
            /**
             * Create project
             *
             * Creates in the authorized organization. In addition to account credentials, explicitly granted Service Identity API keys and M2M tokens may create projects. Project API keys cannot create projects. Caller identity and credential evidence come only from the trusted authorization context. The slug is optional: without one, it is derived from name, with a short suffix when that is taken. A sent slug is stored exactly as sent, must be 3 to 63 lowercase ASCII alphanumerics separated by single hyphens, and cannot be reserved or held by another live project. Either way it is globally unique among live projects, and updateProject can change it later. Completed Idempotency-Key outcomes are retained for a non-sliding 24-hour window.
             */
            create: (input: Schemas.CreateProjectInput, options?: RequestOptions) => invokers.raw<Schemas.CreateProjectInput, Schemas.CreateProjectOutput>(
                "createProject",
                Sdk.createProject,
                Schemas.CreateProjectOutputSchemas,
                input,
                options,
            ),
            /**
             * Get project closure status
             *
             * Returns closure progress for projectId within organizationId, including deletionOperationId, domain progress and ready. This read operation does not initiate deletion.
             */
            getProjectClosureStatus: (input: Schemas.GetProjectClosureStatusInput, options?: RequestOptions) => invokers.raw<Schemas.GetProjectClosureStatusInput, Schemas.GetProjectClosureStatusOutput>(
                "getProjectClosureStatus",
                Sdk.getProjectClosureStatus,
                Schemas.GetProjectClosureStatusOutputSchemas,
                input,
                options,
            ),
            /**
             * List projects
             *
             * Returns a cursor-paginated page of the active projects in organizationId. Filter using query and the documented creation-time bounds, and navigate with pageSize and pageToken. Project roles are not returned and role is not a supported filter.
             */
            list: (input: Schemas.ListProjectsInput, options?: RequestOptions) => invokers.raw<Schemas.ListProjectsInput, Schemas.ListProjectsOutput>(
                "listProjects",
                Sdk.listProjects,
                Schemas.ListProjectsOutputSchemas,
                input,
                options,
            ),
        },
        /**
         * Accept an invitation to all organization projects
         *
         * Accepts an invitation by its token and adds the signed-in account to the organization with the invited role. An existing member keeps their role, except a Viewer who joined through SSO just-in-time provisioning and whose role has never been changed, who takes the invited role; a removed member can rejoin only with an invitation created after the removal, else 409. The account's verified email must match the invited address, the invitation must be pending and unexpired, and its inviter must still be an Owner or Admin; in an organization that requires SSO it returns 403, because the invitee joins by signing in through that SSO instead. Call it with account credentials acting as the account itself and an optional Idempotency-Key header. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries.
         */
        acceptOrganizationInvitation: (input: Schemas.AcceptOrganizationInvitationInput, options?: RequestOptions) => invokers.raw<Schemas.AcceptOrganizationInvitationInput, Schemas.AcceptOrganizationInvitationOutput>(
            "acceptOrganizationInvitation",
            Sdk.acceptOrganizationInvitation,
            Schemas.AcceptOrganizationInvitationOutputSchemas,
            input,
            options,
        ),
        /**
         * Cancel the SSO subscription
         *
         * Cancels the organization's SSO subscription at once, but only after SSO has been turned off: while SSO is still required it returns 409. The unused days become organization credit, and SSO setup closes. Only Owners and Admins can call it, with account credentials and an optional Idempotency-Key header. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries.
         */
        cancelSsoSubscription: (input: Schemas.CancelSsoSubscriptionInput, options?: RequestOptions) => invokers.raw<Schemas.CancelSsoSubscriptionInput, Schemas.CancelSsoSubscriptionOutput>(
            "cancelSsoSubscription",
            Sdk.cancelSsoSubscription,
            Schemas.CancelSsoSubscriptionOutputSchemas,
            input,
            options,
        ),
        /**
         * Check organization deletion prerequisites
         *
         * Reports whether the organization can be deleted now (canDelete), the blockers to clear first, such as active projects or unpaid invoices, and the version to send to closeOrganization. The answer is advisory, because deletion checks again. Only the Owner can call it, with account credentials; in an organization that requires SSO, sign in through SSO, because Account Service Keys are refused.
         */
        checkOrganizationDeletion: (input: Schemas.CheckOrganizationDeletionInput, options?: RequestOptions) => invokers.raw<Schemas.CheckOrganizationDeletionInput, Schemas.CheckOrganizationDeletionOutput>(
            "checkOrganizationDeletion",
            Sdk.checkOrganizationDeletion,
            Schemas.CheckOrganizationDeletionOutputSchemas,
            input,
            options,
        ),
        /**
         * Delete organization
         *
         * Deletes the organization: it leaves normal access when the call returns 204, and Photon then releases its app installations, registrations and billing subscriptions in the background. It cannot be undone and needs no active projects, nothing owed, and the expectedVersion from checkOrganizationDeletion; a blocked or stale request returns 409. Only the Owner can call it, with account credentials (in an organization that requires SSO, a session signed in through SSO).
         */
        closeOrganization: (input: Schemas.CloseOrganizationInput, options?: RequestOptions) => invokers.raw<Schemas.CloseOrganizationInput, Schemas.CloseOrganizationOutput>(
            "closeOrganization",
            Sdk.closeOrganization,
            Schemas.CloseOrganizationOutputSchemas,
            input,
            options,
        ),
        /**
         * Commit an organization avatar
         *
         * Sets the organization's avatar to an image uploaded with createOrganizationAvatarUpload, after checking its size, type and contents, and discards the previous avatar; an invalid or expired upload is rejected. Owners and Admins can call it with account credentials. Send the current version as expectedVersion, because a stale version returns 409, and an optional Idempotency-Key header. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries.
         */
        commitOrganizationAvatar: (input: Schemas.CommitOrganizationAvatarInput, options?: RequestOptions) => invokers.raw<Schemas.CommitOrganizationAvatarInput, Schemas.CommitOrganizationAvatarOutput>(
            "commitOrganizationAvatar",
            Sdk.commitOrganizationAvatar,
            Schemas.CommitOrganizationAvatarOutputSchemas,
            input,
            options,
        ),
        /**
         * Create an organization
         *
         * Creates an organization with the supplied name and makes the calling account its Owner; SSO and just-in-time provisioning start disabled. Billing is set up after the response, so the 201 body has no billingInitialization; read it from getOrganization or listOrganizations to follow the setup. Call it with account credentials acting as the account itself and an optional Idempotency-Key header; an account that is closing gets 409. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries.
         */
        createOrganization: (input: Schemas.CreateOrganizationInput, options?: RequestOptions) => invokers.raw<Schemas.CreateOrganizationInput, Schemas.CreateOrganizationOutput>(
            "createOrganization",
            Sdk.createOrganization,
            Schemas.CreateOrganizationOutputSchemas,
            input,
            options,
        ),
        /**
         * Create an organization avatar upload
         *
         * Upload a JPEG, PNG, or WebP image up to 5 MiB with every returned form field and the file last. Upload directly without Photon credentials, then commit the uploadId. Do not log or cache upload URLs or fields.
         */
        createOrganizationAvatarUpload: (input: Schemas.CreateOrganizationAvatarUploadInput, options?: RequestOptions) => invokers.raw<Schemas.CreateOrganizationAvatarUploadInput, Schemas.CreateOrganizationAvatarUploadOutput>(
            "createOrganizationAvatarUpload",
            Sdk.createOrganizationAvatarUpload,
            Schemas.CreateOrganizationAvatarUploadOutputSchemas,
            input,
            options,
        ),
        /**
         * Invite a Member or Viewer to all organization projects
         *
         * Invites an email address to the organization as a Member or Viewer and emails it a link that stays valid for 7 days; the Admin and Owner roles can't be invited. Owners and Admins can call it with account credentials and an optional Idempotency-Key header. Inviting an address that has a pending invitation for the same role resends it and a different role returns 409, while sending too often (twice within a minute, more than 30 an hour or 100 pending per organization) returns 429. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries.
         */
        createOrganizationInvitation: (input: Schemas.CreateOrganizationInvitationInput, options?: RequestOptions) => invokers.raw<Schemas.CreateOrganizationInvitationInput, Schemas.CreateOrganizationInvitationOutput>(
            "createOrganizationInvitation",
            Sdk.createOrganizationInvitation,
            Schemas.CreateOrganizationInvitationOutputSchemas,
            input,
            options,
        ),
        /**
         * Create an organization OAuth client
         *
         * Creates a third-party OAuth application with its first secret, which the 201 answer returns once as `secret`. Store it securely: it cannot be read again. Retrying with the same Idempotency-Key answers 200 with the same application and `secret: null`; without a key, a retry creates another application. A replay never returns the secret again, so a client that lost the 201 answer must rotate the secret or create a new application. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries.
         */
        createOrganizationOauthClient: (input: Schemas.CreateOrganizationOauthClientInput, options?: RequestOptions) => invokers.raw<Schemas.CreateOrganizationOauthClientInput, Schemas.CreateOrganizationOauthClientOutput>(
            "createOrganizationOauthClient",
            Sdk.createOrganizationOauthClient,
            Schemas.CreateOrganizationOauthClientOutputSchemas,
            input,
            options,
        ),
        /**
         * Create an organization Service Identity
         *
         * Creates an active Service Identity, a machine identity owned by the organization, with a name and a non-empty set of permissions from listServiceIdentityPermissions; it starts with no credentials. Owners and Admins can call it with account credentials and an optional Idempotency-Key header. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries.
         */
        createServiceIdentity: (input: Schemas.CreateServiceIdentityInput, options?: RequestOptions) => invokers.raw<Schemas.CreateServiceIdentityInput, Schemas.CreateServiceIdentityOutput>(
            "createServiceIdentity",
            Sdk.createServiceIdentity,
            Schemas.CreateServiceIdentityOutputSchemas,
            input,
            options,
        ),
        /**
         * Create a Service Identity API key
         *
         * Creates an API key for an active Service Identity that no app installation manages; the key acts with the identity's current permissions. The 201 answer returns the key once as `secret`. Retrying with the same Idempotency-Key answers 200 with `secret: null`; without a key, a retry creates another. A replay never returns the key again, so a client that lost the 201 answer must delete it and create a new one. expectedIdentityVersion must match the identity's current version, else 409. Owners and Admins can call it with account credentials. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries.
         */
        createServiceIdentityApiKey: (input: Schemas.CreateServiceIdentityApiKeyInput, options?: RequestOptions) => invokers.raw<Schemas.CreateServiceIdentityApiKeyInput, Schemas.CreateServiceIdentityApiKeyOutput>(
            "createServiceIdentityApiKey",
            Sdk.createServiceIdentityApiKey,
            Schemas.CreateServiceIdentityApiKeyOutputSchemas,
            input,
            options,
        ),
        /**
         * Create a Service Identity M2M client
         *
         * Creates an M2M client for an active Service Identity that no app installation manages: its own `clientId` and a secret, returned once as `secret`, to exchange for access tokens by client credentials. Retrying with the same Idempotency-Key answers 200 with `secret: null`; without a key, a retry creates another. A replay never returns the secret again, so a client that lost the 201 answer must rotate the secret or delete the client and create a new one. expectedIdentityVersion must match the identity's current version, else 409. Owners and Admins can call it with account credentials. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries.
         */
        createServiceIdentityM2MClient: (input: Schemas.CreateServiceIdentityM2MClientInput, options?: RequestOptions) => invokers.raw<Schemas.CreateServiceIdentityM2MClientInput, Schemas.CreateServiceIdentityM2MClientOutput>(
            "createServiceIdentityM2MClient",
            Sdk.createServiceIdentityM2MClient,
            Schemas.CreateServiceIdentityM2MClientOutputSchemas,
            input,
            options,
        ),
        /**
         * Register a brand
         *
         * Registers an encrypted US 10DLC brand. Registration is free, but it is refused with 402 before anything is created when the organization has no payment method on file, or has an invoice overdue 7 days or more or a disputed payment. Registration starts immediately and consumes one of the organization's rolling registration slots; deleting the brand later does not return the slot. The response is redacted; EIN and phone are write-only and represented only by their last four characters. Poll the URL in Location while status is submitting or submitted. Idempotency-Key is optional: a retry with the same key and request within at least 24 hours of completion repeats nothing and answers the outcome of the first, and retries do not extend that window.
         */
        createTenDlcBrand: (input: Schemas.CreateTenDlcBrandInput, options?: RequestOptions) => invokers.raw<Schemas.CreateTenDlcBrandInput, Schemas.CreateTenDlcBrandOutput>(
            "createTenDlcBrand",
            Sdk.createTenDlcBrand,
            Schemas.CreateTenDlcBrandOutputSchemas,
            input,
            options,
        ),
        /**
         * Register a campaign
         *
         * Creates a campaign for an organization-owned brand, charges the non-refundable registration amount, and submits automatically after brand verification and qualification. The selected use cases are immutable after submission. Replay a pending request with the same body and Idempotency-Key; a request sent without a key can't be replayed, and sending it again registers another campaign. Idempotency-Key is optional: a retry with the same key and request within at least 24 hours of completion repeats nothing and answers the outcome of the first, and retries do not extend that window.
         */
        createTenDlcCampaign: (input: Schemas.CreateTenDlcCampaignInput, options?: RequestOptions) => invokers.raw<Schemas.CreateTenDlcCampaignInput, Schemas.CreateTenDlcCampaignOutput>(
            "createTenDlcCampaign",
            Sdk.createTenDlcCampaign,
            Schemas.CreateTenDlcCampaignOutputSchemas,
            input,
            options,
        ),
        /**
         * Delete an organization OAuth client
         *
         * Deletes the application with every secret, ends every grant made to it, and stops its tokens. A later read or delete answers 404.
         */
        deleteOrganizationOauthClient: (input: Schemas.DeleteOrganizationOauthClientInput, options?: RequestOptions) => invokers.raw<Schemas.DeleteOrganizationOauthClientInput, Schemas.DeleteOrganizationOauthClientOutput>(
            "deleteOrganizationOauthClient",
            Sdk.deleteOrganizationOauthClient,
            Schemas.DeleteOrganizationOauthClientOutputSchemas,
            input,
            options,
        ),
        /**
         * Delete a Service Identity credential
         *
         * Deletes an API key or M2M client; this can't be undone. Its secrets stop working, and the tokens an M2M client obtained stop being accepted at once. A later read or delete answers 404.
         */
        deleteServiceIdentityCredential: (input: Schemas.DeleteServiceIdentityCredentialInput, options?: RequestOptions) => invokers.raw<Schemas.DeleteServiceIdentityCredentialInput, Schemas.DeleteServiceIdentityCredentialOutput>(
            "deleteServiceIdentityCredential",
            Sdk.deleteServiceIdentityCredential,
            Schemas.DeleteServiceIdentityCredentialOutputSchemas,
            input,
            options,
        ),
        /**
         * Delete an unverified brand registration
         *
         * Deletes a brand whose registration was never verified: one in status otp_required or action_required that has no campaigns. The deletion is final once this returns; the brand is no longer listed, and every route addressing its ID returns BRAND_NOT_FOUND. Deleting a brand that is already deleted also returns BRAND_NOT_FOUND, so a client that retries after a lost response can treat it as done. A deleted brand still counts toward the organization's rolling registration limit.
         */
        deleteTenDlcBrand: (input: Schemas.DeleteTenDlcBrandInput, options?: RequestOptions) => invokers.raw<Schemas.DeleteTenDlcBrandInput, Schemas.DeleteTenDlcBrandOutput>(
            "deleteTenDlcBrand",
            Sdk.deleteTenDlcBrand,
            Schemas.DeleteTenDlcBrandOutputSchemas,
            input,
            options,
        ),
        /**
         * Read the credential's organization
         *
         * Reads the organization the credential is bound to: the organization an OAuth grant was consented for, or a Service Identity's own organization. Use it to discover which organization an integration acts for, and pass its organizationId to organization-scoped operations.
         */
        getCurrentOrganization: (input: Schemas.GetCurrentOrganizationInput = {}, options?: RequestOptions) => invokers.raw<Schemas.GetCurrentOrganizationInput, Schemas.GetCurrentOrganizationOutput>(
            "getCurrentOrganization",
            Sdk.getCurrentOrganization,
            Schemas.GetCurrentOrganizationOutputSchemas,
            input,
            options,
        ),
        /**
         * Read organization name and avatar
         *
         * Returns the organization's name, avatar URL, version and billing setup progress. Any member can read it with account credentials, and a Service Identity granted organization:read or an OAuth grant with the organization:read scope can read the organization it is bound to. Send version as expectedVersion when renaming the organization or changing its avatar.
         */
        getOrganization: (input: Schemas.GetOrganizationInput, options?: RequestOptions) => invokers.raw<Schemas.GetOrganizationInput, Schemas.GetOrganizationOutput>(
            "getOrganization",
            Sdk.getOrganization,
            Schemas.GetOrganizationOutputSchemas,
            input,
            options,
        ),
        /**
         * Read an organization OAuth client
         *
         * Returns one third-party OAuth application the organization owns, with its secret's last characters but never the secret. Any member can call it with account credentials. The ETag response header is the value its writes take in If-Match.
         */
        getOrganizationOauthClient: (input: Schemas.GetOrganizationOauthClientInput, options?: RequestOptions) => invokers.raw<Schemas.GetOrganizationOauthClientInput, Schemas.GetOrganizationOauthClientOutput>(
            "getOrganizationOauthClient",
            Sdk.getOrganizationOauthClient,
            Schemas.GetOrganizationOauthClientOutputSchemas,
            input,
            options,
        ),
        /**
         * Read a Service Identity
         *
         * Returns one Service Identity with its permissions, status and version. Any member can call it with account credentials. Send version as expectedVersion to updateServiceIdentity, or as expectedIdentityVersion when creating a credential.
         */
        getServiceIdentity: (input: Schemas.GetServiceIdentityInput, options?: RequestOptions) => invokers.raw<Schemas.GetServiceIdentityInput, Schemas.GetServiceIdentityOutput>(
            "getServiceIdentity",
            Sdk.getServiceIdentity,
            Schemas.GetServiceIdentityOutputSchemas,
            input,
            options,
        ),
        /**
         * Read a Service Identity credential
         *
         * Returns one API key or M2M client of a Service Identity, with its secret's last characters but never the secret. The ETag response header is the value its writes take in If-Match.
         */
        getServiceIdentityCredential: (input: Schemas.GetServiceIdentityCredentialInput, options?: RequestOptions) => invokers.raw<Schemas.GetServiceIdentityCredentialInput, Schemas.GetServiceIdentityCredentialOutput>(
            "getServiceIdentityCredential",
            Sdk.getServiceIdentityCredential,
            Schemas.GetServiceIdentityCredentialOutputSchemas,
            input,
            options,
        ),
        /**
         * Read SSO subscription
         *
         * Returns the organization's SSO subscription: its state, the current monthly price and billing period, whether a payment method must be added first, and whether SSO can be set up (canConfigure). Only Owners and Admins can call it, with account credentials. Send its amount, currency and currentPeriodEnd as the quote when subscribing.
         */
        getSsoSubscription: (input: Schemas.GetSsoSubscriptionInput, options?: RequestOptions) => invokers.raw<Schemas.GetSsoSubscriptionInput, Schemas.GetSsoSubscriptionOutput>(
            "getSsoSubscription",
            Sdk.getSsoSubscription,
            Schemas.GetSsoSubscriptionOutputSchemas,
            input,
            options,
        ),
        /**
         * Get a redacted brand
         *
         * Returns the redacted registration record for brandId within the selected organization. Use this representation to inspect registration state; it does not return every sensitive field originally submitted when the brand was registered. Supply organizationId for the organization that owns the registration.
         */
        getTenDlcBrand: (input: Schemas.GetTenDlcBrandInput, options?: RequestOptions) => invokers.raw<Schemas.GetTenDlcBrandInput, Schemas.GetTenDlcBrandOutput>(
            "getTenDlcBrand",
            Sdk.getTenDlcBrand,
            Schemas.GetTenDlcBrandOutputSchemas,
            input,
            options,
        ),
        /**
         * Get sole-proprietor OTP status
         *
         * Returns the redacted one-time-password verification state for an organization-owned brand. OTP verification applies only to sole-proprietor brands. Reading this endpoint does not request another code or verify a supplied code; use the trigger and verification operations for those actions. Supply organizationId for the organization that owns the registration.
         */
        getTenDlcBrandOtp: (input: Schemas.GetTenDlcBrandOtpInput, options?: RequestOptions) => invokers.raw<Schemas.GetTenDlcBrandOtpInput, Schemas.GetTenDlcBrandOtpOutput>(
            "getTenDlcBrandOtp",
            Sdk.getTenDlcBrandOtp,
            Schemas.GetTenDlcBrandOtpOutputSchemas,
            input,
            options,
        ),
        /**
         * Get a campaign
         *
         * Returns the registration record and current state of campaignId within the selected organization. This is the read operation for observing a campaign after registration or correction; a successful read does not itself indicate that registration has been approved. Supply organizationId for the organization that owns the registration.
         */
        getTenDlcCampaign: (input: Schemas.GetTenDlcCampaignInput, options?: RequestOptions) => invokers.raw<Schemas.GetTenDlcCampaignInput, Schemas.GetTenDlcCampaignOutput>(
            "getTenDlcCampaign",
            Sdk.getTenDlcCampaign,
            Schemas.GetTenDlcCampaignOutputSchemas,
            input,
            options,
        ),
        /**
         * Get campaign fees
         *
         * Returns what registering a campaign bills the selected organization: the non-refundable registration fee, charged again on every resubmission, and this organization's monthly fee for each campaign, billed from carrier approval. Amounts are in cents and exclude tax. Show them before creating or resubmitting a campaign.
         */
        getTenDlcCampaignFees: (input: Schemas.GetTenDlcCampaignFeesInput, options?: RequestOptions) => invokers.raw<Schemas.GetTenDlcCampaignFeesInput, Schemas.GetTenDlcCampaignFeesOutput>(
            "getTenDlcCampaignFees",
            Sdk.getTenDlcCampaignFees,
            Schemas.GetTenDlcCampaignFeesOutputSchemas,
            input,
            options,
        ),
        /**
         * Leave an organization; Owners must transfer or close first
         *
         * Removes the authenticated account's own membership. Nothing is revoked: the account's sessions, OAuth grants and Account Service Keys stop being accepted for the organization and its projects shortly after the call, and project API keys and Service Identity credentials it created keep working until they are revoked. Any member except the Owner can call it, with account credentials or an OAuth grant for this organization with the organization:read scope; the Owner gets 409 and must transfer ownership or delete the organization first. Send the caller's own membership version as expectedVersion, because a stale version returns 409, and an optional Idempotency-Key header. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries.
         */
        leaveOrganization: (input: Schemas.LeaveOrganizationInput, options?: RequestOptions) => invokers.raw<Schemas.LeaveOrganizationInput, Schemas.LeaveOrganizationOutput>(
            "leaveOrganization",
            Sdk.leaveOrganization,
            Schemas.LeaveOrganizationOutputSchemas,
            input,
            options,
        ),
        /**
         * List pending organization invitations
         *
         * Lists the organization's pending, unexpired invitations, newest first, one page at a time: pageSize sets the page size, and nextPageToken, sent back as pageToken, reads the next page. Accepted, revoked and expired invitations are left out, and invitation links are never returned. Owners and Admins can call it with account credentials.
         */
        listOrganizationInvitations: (input: Schemas.ListOrganizationInvitationsInput, options?: RequestOptions) => invokers.raw<Schemas.ListOrganizationInvitationsInput, Schemas.ListOrganizationInvitationsOutput>(
            "listOrganizationInvitations",
            Sdk.listOrganizationInvitations,
            Schemas.ListOrganizationInvitationsOutputSchemas,
            input,
            options,
        ),
        /**
         * List current organization members
         *
         * Lists the organization's active members, ordered by account ID, with each member's role, membership version and account profile (name, email and picture); a member whose account is missing or deleted has a null profile. Any member can call it with account credentials, or with an OAuth grant for this organization that has the organization:read scope. It returns one page at a time: pageSize sets the page size, and nextPageToken, sent back as pageToken, reads the next page.
         */
        listOrganizationMembers: (input: Schemas.ListOrganizationMembersInput, options?: RequestOptions) => invokers.raw<Schemas.ListOrganizationMembersInput, Schemas.ListOrganizationMembersOutput>(
            "listOrganizationMembers",
            Sdk.listOrganizationMembers,
            Schemas.ListOrganizationMembersOutputSchemas,
            input,
            options,
        ),
        /**
         * List organization OAuth clients
         *
         * Lists the third-party OAuth applications the organization owns, never their secrets, in one unpaginated response: an organization has at most 10. Any member can call it with account credentials.
         */
        listOrganizationOauthClients: (input: Schemas.ListOrganizationOauthClientsInput, options?: RequestOptions) => invokers.raw<Schemas.ListOrganizationOauthClientsInput, Schemas.ListOrganizationOauthClientsOutput>(
            "listOrganizationOauthClients",
            Sdk.listOrganizationOauthClients,
            Schemas.ListOrganizationOauthClientsOutputSchemas,
            input,
            options,
        ),
        /**
         * List organizations
         *
         * Lists the active organizations the authenticated account belongs to, oldest first, one page at a time: pageSize sets the page size, and nextPageToken, sent back as pageToken, reads the next page. ownedOrganizationIds marks the organizations on the page that the account owns. Call it with account credentials acting as the account itself; OAuth grants and Service Identities are refused.
         */
        listOrganizations: (input: Schemas.ListOrganizationsInput = {}, options?: RequestOptions) => invokers.raw<Schemas.ListOrganizationsInput, Schemas.ListOrganizationsOutput>(
            "listOrganizations",
            Sdk.listOrganizations,
            Schemas.ListOrganizationsOutputSchemas,
            input,
            options,
        ),
        /**
         * List organization Service Identities
         *
         * Lists every Service Identity in the organization, oldest first, including disabled ones and those managed by app installations, one page at a time: pageSize sets the page size, and nextPageToken, sent back as pageToken, reads the next page. Any member can call it with account credentials. It returns identity metadata only, never credentials.
         */
        listServiceIdentities: (input: Schemas.ListServiceIdentitiesInput, options?: RequestOptions) => invokers.raw<Schemas.ListServiceIdentitiesInput, Schemas.ListServiceIdentitiesOutput>(
            "listServiceIdentities",
            Sdk.listServiceIdentities,
            Schemas.ListServiceIdentitiesOutputSchemas,
            input,
            options,
        ),
        /**
         * List Service Identity credentials
         *
         * Lists a Service Identity's API keys and M2M clients, oldest first, never their secrets, in one unpaginated response: an identity holds at most 10. Only Owners and Admins can call it, with account credentials.
         */
        listServiceIdentityCredentials: (input: Schemas.ListServiceIdentityCredentialsInput, options?: RequestOptions) => invokers.raw<Schemas.ListServiceIdentityCredentialsInput, Schemas.ListServiceIdentityCredentialsOutput>(
            "listServiceIdentityCredentials",
            Sdk.listServiceIdentityCredentials,
            Schemas.ListServiceIdentityCredentialsOutputSchemas,
            input,
            options,
        ),
        /**
         * List grantable Service Identity permissions
         *
         * The permissions a Service Identity or installable app may be granted: the machine set of the current auth contract, sorted. Create, update, and app declarations accept exactly these values.
         */
        listServiceIdentityPermissions: (input: Schemas.ListServiceIdentityPermissionsInput, options?: RequestOptions) => invokers.raw<Schemas.ListServiceIdentityPermissionsInput, Schemas.ListServiceIdentityPermissionsOutput>(
            "listServiceIdentityPermissions",
            Sdk.listServiceIdentityPermissions,
            Schemas.ListServiceIdentityPermissionsOutputSchemas,
            input,
            options,
        ),
        /**
         * List brands
         *
         * Lists the selected organization's 10DLC brands, a page at a time. Use status to filter the result, and pageSize and pageToken to page through it: pass the nextPageToken of one page as the pageToken of the next, until a page has no nextPageToken. Entries use a brand summary representation (identifier, display name, profile type, entity type when present, status and timestamps) rather than the full redacted brand; use getTenDlcBrand to read a brand's redacted registration details. Supply organizationId for the organization that owns the registration.
         */
        listTenDlcBrands: (input: Schemas.ListTenDlcBrandsInput, options?: RequestOptions) => invokers.raw<Schemas.ListTenDlcBrandsInput, Schemas.ListTenDlcBrandsOutput>(
            "listTenDlcBrands",
            Sdk.listTenDlcBrands,
            Schemas.ListTenDlcBrandsOutputSchemas,
            input,
            options,
        ),
        /**
         * List campaign review history
         *
         * Returns observed review-state changes for an organization-owned campaign, ordered newest first. Navigate the result with pageSize and pageToken. The history records changes already observed by Photon; it does not initiate a new review or resubmit the campaign. Supply organizationId for the organization that owns the registration.
         */
        listTenDlcCampaignReviewHistory: (input: Schemas.ListTenDlcCampaignReviewHistoryInput, options?: RequestOptions) => invokers.raw<Schemas.ListTenDlcCampaignReviewHistoryInput, Schemas.ListTenDlcCampaignReviewHistoryOutput>(
            "listTenDlcCampaignReviewHistory",
            Sdk.listTenDlcCampaignReviewHistory,
            Schemas.ListTenDlcCampaignReviewHistoryOutputSchemas,
            input,
            options,
        ),
        /**
         * List campaigns
         *
         * Lists 10DLC campaigns visible within the selected organization. Filter by brandId, status or useCases, and use pageSize and pageToken to page through the result: pass the nextPageToken of one page as the pageToken of the next, until a page has no nextPageToken. The result describes campaign registration state; listing a campaign does not submit or modify it. Supply organizationId for the organization that owns the registration.
         */
        listTenDlcCampaigns: (input: Schemas.ListTenDlcCampaignsInput, options?: RequestOptions) => invokers.raw<Schemas.ListTenDlcCampaignsInput, Schemas.ListTenDlcCampaignsOutput>(
            "listTenDlcCampaigns",
            Sdk.listTenDlcCampaigns,
            Schemas.ListTenDlcCampaignsOutputSchemas,
            input,
            options,
        ),
        /**
         * List campaign use cases
         *
         * Returns the selectable messaging purposes and the allowed selection count. Campaign registration types are derived automatically from the brand profile and selected purposes.
         */
        listTenDlcCampaignUseCases: (input: Schemas.ListTenDlcCampaignUseCasesInput, options?: RequestOptions) => invokers.raw<Schemas.ListTenDlcCampaignUseCasesInput, Schemas.ListTenDlcCampaignUseCasesOutput>(
            "listTenDlcCampaignUseCases",
            Sdk.listTenDlcCampaignUseCases,
            Schemas.ListTenDlcCampaignUseCasesOutputSchemas,
            input,
            options,
        ),
        /**
         * Preview an organization invitation after sign-in
         *
         * Returns what an invitation offers to the signed-in account that holds its token: the organization, role, expiry, member count and inviter with masked email addresses, whether the account's verified email matches the invitation, and whether SSO is required to accept it. Call it with account credentials acting as the account itself; it changes nothing. An unknown token returns 404, and an expired or revoked invitation, or one accepted by another account, returns 409.
         */
        previewOrganizationInvitation: (input: Schemas.PreviewOrganizationInvitationInput, options?: RequestOptions) => invokers.raw<Schemas.PreviewOrganizationInvitationInput, Schemas.PreviewOrganizationInvitationOutput>(
            "previewOrganizationInvitation",
            Sdk.previewOrganizationInvitation,
            Schemas.PreviewOrganizationInvitationOutputSchemas,
            input,
            options,
        ),
        /**
         * Remove an organization avatar
         *
         * Removes the organization's custom avatar, so avatarUrl becomes null, and returns the organization with its new version. Owners and Admins can call it with account credentials. Send the current version as expectedVersion, because a stale version returns 409.
         */
        removeOrganizationAvatar: (input: Schemas.RemoveOrganizationAvatarInput, options?: RequestOptions) => invokers.raw<Schemas.RemoveOrganizationAvatarInput, Schemas.RemoveOrganizationAvatarOutput>(
            "removeOrganizationAvatar",
            Sdk.removeOrganizationAvatar,
            Schemas.RemoveOrganizationAvatarOutputSchemas,
            input,
            options,
        ),
        /**
         * Remove a member from the organization
         *
         * Removes an active member from the organization. Nothing is revoked: their sessions, OAuth grants and Account Service Keys stop being accepted for the organization and its projects shortly after the call, and project API keys and Service Identity credentials they created or hold keep working until an Owner or Admin revokes them. Owners and Admins can call it with account credentials, but only the Owner can remove an Admin, and neither the Owner nor the caller can be removed here (409; leave with leaveOrganization). Send the member's current membership version as expectedVersion, because a stale version returns 409.
         */
        removeOrganizationMember: (input: Schemas.RemoveOrganizationMemberInput, options?: RequestOptions) => invokers.raw<Schemas.RemoveOrganizationMemberInput, Schemas.RemoveOrganizationMemberOutput>(
            "removeOrganizationMember",
            Sdk.removeOrganizationMember,
            Schemas.RemoveOrganizationMemberOutputSchemas,
            input,
            options,
        ),
        /**
         * Resend an organization invitation
         *
         * Emails a pending invitation again with the same link and restarts its 7-day expiry. Owners and Admins can call it with account credentials and an optional Idempotency-Key header. An expired, revoked or accepted invitation returns 409, and a resend within 60 seconds of the last send, or past the organization's 30 sends an hour, returns 429. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries.
         */
        resendOrganizationInvitation: (input: Schemas.ResendOrganizationInvitationInput, options?: RequestOptions) => invokers.raw<Schemas.ResendOrganizationInvitationInput, Schemas.ResendOrganizationInvitationOutput>(
            "resendOrganizationInvitation",
            Sdk.resendOrganizationInvitation,
            Schemas.ResendOrganizationInvitationOutputSchemas,
            input,
            options,
        ),
        /**
         * Resubmit a rejected campaign
         *
         * Resubmits saved campaign corrections, with an optional appeal explanation. An explanation is required when content has not changed. If-Match must carry the ETag from your latest read of the campaign. Each accepted resubmission incurs the existing non-refundable registration amount. Replay pending requests with the same body, If-Match and Idempotency-Key; a request sent without a key can't be replayed. Idempotency-Key is optional: a retry with the same key and request within at least 24 hours of completion repeats nothing and answers the outcome of the first, and retries do not extend that window.
         */
        resubmitTenDlcCampaign: (input: Schemas.ResubmitTenDlcCampaignInput, options?: RequestOptions) => invokers.raw<Schemas.ResubmitTenDlcCampaignInput, Schemas.ResubmitTenDlcCampaignOutput>(
            "resubmitTenDlcCampaign",
            Sdk.resubmitTenDlcCampaign,
            Schemas.ResubmitTenDlcCampaignOutputSchemas,
            input,
            options,
        ),
        /**
         * Revoke an organization invitation
         *
         * Revokes an invitation so its link can no longer be previewed or accepted; no email is sent, and an accepted invitation can't be revoked (409). Owners and Admins can call it with account credentials and an optional Idempotency-Key header. Revoking an invitation that is already revoked or expired succeeds. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries.
         */
        revokeOrganizationInvitation: (input: Schemas.RevokeOrganizationInvitationInput, options?: RequestOptions) => invokers.raw<Schemas.RevokeOrganizationInvitationInput, Schemas.RevokeOrganizationInvitationOutput>(
            "revokeOrganizationInvitation",
            Sdk.revokeOrganizationInvitation,
            Schemas.RevokeOrganizationInvitationOutputSchemas,
            input,
            options,
        ),
        /**
         * End an organization OAuth client's previous secret
         *
         * Ends the previous secret now, before the end its rotation chose. The current secret goes on working. Repeating it changes nothing.
         */
        revokeOrganizationOauthClientPreviousSecret: (input: Schemas.RevokeOrganizationOauthClientPreviousSecretInput, options?: RequestOptions) => invokers.raw<Schemas.RevokeOrganizationOauthClientPreviousSecretInput, Schemas.RevokeOrganizationOauthClientPreviousSecretOutput>(
            "revokeOrganizationOauthClientPreviousSecret",
            Sdk.revokeOrganizationOauthClientPreviousSecret,
            Schemas.RevokeOrganizationOauthClientPreviousSecretOutputSchemas,
            input,
            options,
        ),
        /**
         * End a Service Identity M2M client's previous secret
         *
         * Ends an M2M client's previous secret now, before the end its rotation chose. The current secret goes on working. Repeating it changes nothing. An API key answers 409.
         */
        revokeServiceIdentityCredentialPreviousSecret: (input: Schemas.RevokeServiceIdentityCredentialPreviousSecretInput, options?: RequestOptions) => invokers.raw<Schemas.RevokeServiceIdentityCredentialPreviousSecretInput, Schemas.RevokeServiceIdentityCredentialPreviousSecretOutput>(
            "revokeServiceIdentityCredentialPreviousSecret",
            Sdk.revokeServiceIdentityCredentialPreviousSecret,
            Schemas.RevokeServiceIdentityCredentialPreviousSecretOutputSchemas,
            input,
            options,
        ),
        /**
         * Rotate an organization OAuth client's secret
         *
         * Gives the application a new secret, returned once as `secret`. The current one becomes the previous secret and keeps working for `expirePreviousSecretIn` seconds; a previous secret that still works ends at once. Send an Idempotency-Key and keep it across retries: a retry answers `secret: null`, while a new key or unkeyed retry rotates again and ends the secret it replaced. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries.
         */
        rotateOrganizationOauthClientSecret: (input: Schemas.RotateOrganizationOauthClientSecretInput, options?: RequestOptions) => invokers.raw<Schemas.RotateOrganizationOauthClientSecretInput, Schemas.RotateOrganizationOauthClientSecretOutput>(
            "rotateOrganizationOauthClientSecret",
            Sdk.rotateOrganizationOauthClientSecret,
            Schemas.RotateOrganizationOauthClientSecretOutputSchemas,
            input,
            options,
        ),
        /**
         * Rotate a Service Identity M2M client's secret
         *
         * Gives an M2M client a new secret, returned once as `secret`, and keeps its client ID. The current one becomes the previous secret and keeps working for `expirePreviousSecretIn` seconds; a previous secret that still works ends at once. Send an Idempotency-Key and keep it across retries: a retry answers `secret: null`, while a new key or unkeyed retry rotates again and ends the secret it replaced. An API key answers 409. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries.
         */
        rotateServiceIdentityCredentialSecret: (input: Schemas.RotateServiceIdentityCredentialSecretInput, options?: RequestOptions) => invokers.raw<Schemas.RotateServiceIdentityCredentialSecretInput, Schemas.RotateServiceIdentityCredentialSecretOutput>(
            "rotateServiceIdentityCredentialSecret",
            Sdk.rotateServiceIdentityCredentialSecret,
            Schemas.RotateServiceIdentityCredentialSecretOutputSchemas,
            input,
            options,
        ),
        /**
         * Subscribe to organization SSO
         *
         * Starts the organization's SSO subscription, billed monthly in advance and prorated. Send the current quote from getSsoSubscription as expectedAmount, expectedCurrency and expectedCurrentPeriodEnd, because a changed price returns 409; the 202 means the request was accepted, and the charge and its outcome then show in the subscription's state. Only Owners and Admins can call it, with account credentials and an optional Idempotency-Key header. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries.
         */
        subscribeSso: (input: Schemas.SubscribeSsoInput, options?: RequestOptions) => invokers.raw<Schemas.SubscribeSsoInput, Schemas.SubscribeSsoOutput>(
            "subscribeSso",
            Sdk.subscribeSso,
            Schemas.SubscribeSsoOutputSchemas,
            input,
            options,
        ),
        /**
         * Transfer organization ownership to an existing member
         *
         * Makes another active member the Owner and turns the current Owner into a Member. Only the Owner can call it, with account credentials and an optional Idempotency-Key header. Send the organization's current version, not a membership version, as expectedVersion; a stale version or naming yourself returns 409. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries.
         */
        transferOrganizationOwnership: (input: Schemas.TransferOrganizationOwnershipInput, options?: RequestOptions) => invokers.raw<Schemas.TransferOrganizationOwnershipInput, Schemas.TransferOrganizationOwnershipOutput>(
            "transferOrganizationOwnership",
            Sdk.transferOrganizationOwnership,
            Schemas.TransferOrganizationOwnershipOutputSchemas,
            input,
            options,
        ),
        /**
         * Trigger sole-proprietor OTP
         *
         * Requests delivery of a verification code for an organization-owned sole-proprietor brand. A 202 response acknowledges the delivery request and does not mean the brand has been verified. Inspect the OTP status and submit the received code through verifyTenDlcBrandOtp. Requests may be rate limited. Idempotency-Key is optional: a retry with the same key and request within at least 24 hours of completion repeats nothing and answers the outcome of the first, and retries do not extend that window. Supply organizationId for the organization that owns the registration.
         */
        triggerTenDlcBrandOtp: (input: Schemas.TriggerTenDlcBrandOtpInput, options?: RequestOptions) => invokers.raw<Schemas.TriggerTenDlcBrandOtpInput, Schemas.TriggerTenDlcBrandOtpOutput>(
            "triggerTenDlcBrandOtp",
            Sdk.triggerTenDlcBrandOtp,
            Schemas.TriggerTenDlcBrandOtpOutputSchemas,
            input,
            options,
        ),
        /**
         * Change organization name
         *
         * Renames the organization and returns it with its new version. Owners and Admins can call it with account credentials. Send the current version as expectedVersion, because a stale version returns 409.
         */
        updateOrganization: (input: Schemas.UpdateOrganizationInput, options?: RequestOptions) => invokers.raw<Schemas.UpdateOrganizationInput, Schemas.UpdateOrganizationOutput>(
            "updateOrganization",
            Sdk.updateOrganization,
            Schemas.UpdateOrganizationOutputSchemas,
            input,
            options,
        ),
        /**
         * Change an organization member's role across all projects
         *
         * Changes an active member's role to admin, member or viewer. Owners and Admins can call it with account credentials, but only the Owner can make someone an Admin or change an Admin's role, and nobody can change the Owner's role or their own here (409). Send the member's current membership version as expectedVersion, because a stale version returns 409.
         */
        updateOrganizationMemberRole: (input: Schemas.UpdateOrganizationMemberRoleInput, options?: RequestOptions) => invokers.raw<Schemas.UpdateOrganizationMemberRoleInput, Schemas.UpdateOrganizationMemberRoleOutput>(
            "updateOrganizationMemberRole",
            Sdk.updateOrganizationMemberRole,
            Schemas.UpdateOrganizationMemberRoleOutputSchemas,
            input,
            options,
        ),
        /**
         * Update an organization OAuth client
         *
         * Requires If-Match from the latest answer that returned the client. A stale value returns 412; a rotation makes earlier ETags stale too.
         */
        updateOrganizationOauthClient: (input: Schemas.UpdateOrganizationOauthClientInput, options?: RequestOptions) => invokers.raw<Schemas.UpdateOrganizationOauthClientInput, Schemas.UpdateOrganizationOauthClientOutput>(
            "updateOrganizationOauthClient",
            Sdk.updateOrganizationOauthClient,
            Schemas.UpdateOrganizationOauthClientOutputSchemas,
            input,
            options,
        ),
        /**
         * Update a Service Identity
         *
         * Changes a Service Identity's name, its permissions (the list replaces the current one) or its status. Disabling an identity stops its API keys and M2M tokens from authorizing requests without revoking them, and an identity managed by an app installation can't be changed (409). Owners and Admins can call it with account credentials; send the current version as expectedVersion, because a stale version returns 409.
         */
        updateServiceIdentity: (input: Schemas.UpdateServiceIdentityInput, options?: RequestOptions) => invokers.raw<Schemas.UpdateServiceIdentityInput, Schemas.UpdateServiceIdentityOutput>(
            "updateServiceIdentity",
            Sdk.updateServiceIdentity,
            Schemas.UpdateServiceIdentityOutputSchemas,
            input,
            options,
        ),
        /**
         * Correct a brand
         *
         * Updates a brand with a JSON Merge Patch of its profile: the fields the body names change, address merges field by field, and the rest keep their values. A PATCH containing only supportEmail commits synchronously. Registry-facing and mixed changes use a durable correction: the complete revised profile becomes active atomically once the registry applies it, and if registration then fails the brand reports action_required with that profile and its failureReasons. On a brand whose registration was not accepted, the same PATCH fixes and resubmits it; resubmitting unchanged details returns REGISTRATION_DETAILS_UNCHANGED. A brand's profile type is immutable. For a personal brand, omit profile.phone unless capabilities.editableFields lists it. Once the registry has created a record, submitting a phone number returns INVALID_LIFECYCLE_STATE (409), even if registration failed. Idempotency-Key is optional: a retry with the same key and request within at least 24 hours of completion repeats nothing and answers the outcome of the first, and retries do not extend that window.
         */
        updateTenDlcBrand: (input: Schemas.UpdateTenDlcBrandInput, options?: RequestOptions) => invokers.raw<Schemas.UpdateTenDlcBrandInput, Schemas.UpdateTenDlcBrandOutput>(
            "updateTenDlcBrand",
            Sdk.updateTenDlcBrand,
            Schemas.UpdateTenDlcBrandOutputSchemas,
            input,
            options,
        ),
        /**
         * Update a campaign
         *
         * Updates the campaign fields the body names, as a JSON Merge Patch: an omitted field keeps its value, and null removes embeddedLinkSample. If-Match must carry the ETag from your latest read of the campaign. Name changes are local and allowed in every state. Eligible rejected campaigns save content locally until resubmit. Ready campaigns allow asynchronous sample changes. Other states lock campaign content. Idempotency-Key is optional: a retry with the same key and request within at least 24 hours of completion repeats nothing and answers the outcome of the first, and retries do not extend that window.
         */
        updateTenDlcCampaign: (input: Schemas.UpdateTenDlcCampaignInput, options?: RequestOptions) => invokers.raw<Schemas.UpdateTenDlcCampaignInput, Schemas.UpdateTenDlcCampaignOutput>(
            "updateTenDlcCampaign",
            Sdk.updateTenDlcCampaign,
            Schemas.UpdateTenDlcCampaignOutputSchemas,
            input,
            options,
        ),
        /**
         * Verify sole-proprietor OTP
         *
         * Submits otpPin for the selected organization-owned sole-proprietor brand and returns its updated, redacted verification state. A rejected code, a locked verification flow, or rate limiting is reported as an error; read the current OTP status before deciding whether to request another code. Idempotency-Key is optional: a retry with the same key and request within at least 24 hours of completion repeats nothing and answers the outcome of the first, and retries do not extend that window. Supply organizationId for the organization that owns the registration.
         */
        verifyTenDlcBrandOtp: (input: Schemas.VerifyTenDlcBrandOtpInput, options?: RequestOptions) => invokers.raw<Schemas.VerifyTenDlcBrandOtpInput, Schemas.VerifyTenDlcBrandOtpOutput>(
            "verifyTenDlcBrandOtp",
            Sdk.verifyTenDlcBrandOtp,
            Schemas.VerifyTenDlcBrandOtpOutputSchemas,
            input,
            options,
        ),
    },
    projects: {
        agentProfile: {
            /**
             * Commit agent avatar
             *
             * Commits an agent avatar previously uploaded through createAgentProfileAvatarUpload. Call this only after the direct multipart upload succeeds, using the uploadId from the same upload session. The service validates the temporary object's Project ownership, size, content type, image bytes, dimensions, encryption, and age before changing the agent profile.
             */
            commitAvatar: (input: Schemas.CommitAgentProfileAvatarInput, options?: RequestOptions) => invokers.raw<Schemas.CommitAgentProfileAvatarInput, Schemas.CommitAgentProfileAvatarOutput>(
                "commitAgentProfileAvatar",
                Sdk.commitAgentProfileAvatar,
                Schemas.CommitAgentProfileAvatarOutputSchemas,
                input,
                options,
            ),
            /**
             * Create agent avatar upload
             *
             * Creates a ten-minute, Project-bound presigned S3 POST for a JPEG, PNG, or WebP agent avatar up to 5 MiB. Copy every returned formFields entry into a multipart/form-data request to uploadUrl, append the local file as the final form part, and upload it directly without sending Photon credentials. After the upload succeeds, call commitAgentProfileAvatar with the returned uploadId. Do not cache or log the upload URL or form fields.
             */
            createAvatarUpload: (input: Schemas.CreateAgentProfileAvatarUploadInput, options?: RequestOptions) => invokers.raw<Schemas.CreateAgentProfileAvatarUploadInput, Schemas.CreateAgentProfileAvatarUploadOutput>(
                "createAgentProfileAvatarUpload",
                Sdk.createAgentProfileAvatarUpload,
                Schemas.CreateAgentProfileAvatarUploadOutputSchemas,
                input,
                options,
            ),
            /**
             * Get agent profile
             *
             * Returns the agent profile belonging to the identified project. The profile is project-scoped and is distinct from the authenticated account's personal profile. Use the dedicated avatar operations when uploading or removing an agent avatar.
             */
            get: (input: Schemas.GetAgentProfileInput, options?: RequestOptions) => invokers.raw<Schemas.GetAgentProfileInput, Schemas.GetAgentProfileOutput>(
                "getAgentProfile",
                Sdk.getAgentProfile,
                Schemas.GetAgentProfileOutputSchemas,
                input,
                options,
            ),
            /**
             * Reset agent avatar
             *
             * Replaces the selected project's agent avatar with the project's default avatar, a generated planet image derived from the project ID, and returns the updated agent profile. The reset does not restore an earlier avatar: a custom avatar it replaces is discarded and must be uploaded and committed again to use it. When the default avatar is already in use, the profile is returned unchanged. This does not change the account's personal profile picture.
             */
            resetAvatar: (input: Schemas.ResetAgentProfileAvatarInput, options?: RequestOptions) => invokers.raw<Schemas.ResetAgentProfileAvatarInput, Schemas.ResetAgentProfileAvatarOutput>(
                "resetAgentProfileAvatar",
                Sdk.resetAgentProfileAvatar,
                Schemas.ResetAgentProfileAvatarOutputSchemas,
                input,
                options,
            ),
            /**
             * Update agent profile
             *
             * Updates the supplied firstName and lastName fields in the project's agent profile and returns the updated profile. Avatar upload, commit and reset are separate operations. The caller must be authorized to change configuration for the selected project.
             */
            update: (input: Schemas.UpdateAgentProfileInput, options?: RequestOptions) => invokers.raw<Schemas.UpdateAgentProfileInput, Schemas.UpdateAgentProfileOutput>(
                "updateAgentProfile",
                Sdk.updateAgentProfile,
                Schemas.UpdateAgentProfileOutputSchemas,
                input,
                options,
            ),
        },
        billing: {
            /**
             * Change a project subscription's plan
             *
             * Changes the plan one of the project's subscriptions holds, redeeming promotionCode when given. Moving to a higher tier upgrades immediately; moving to a lower tier schedules a downgrade at period end. To leave a paid plan, change to the category's default plan (isDefault: true in listBillingPlans); to cancel a scheduledPlanChange, change to the plan currently held. Returns 202 Accepted with an ADS-0004 operation and a Location header to poll until succeeded or failed; replaying the request returns the same operation. Requires project:manage_billing. An Idempotency-Key header is optional; completed idempotency records are retained for at least 24 hours without sliding on retry. A project another service manages answers 409 PROJECT_MANAGED: change its plan through that service. A plan change refused because a partner manages the organization's billing answers 409 BILLING_PARTNER_MANAGED.
             */
            changeProjectSubscriptionPlan: (input: Schemas.ChangeProjectSubscriptionPlanInput, options?: RequestOptions) => invokers.raw<Schemas.ChangeProjectSubscriptionPlanInput, Schemas.ChangeProjectSubscriptionPlanOutput>(
                "changeProjectSubscriptionPlan",
                Sdk.changeProjectSubscriptionPlan,
                Schemas.ChangeProjectSubscriptionPlanOutputSchemas,
                input,
                options,
            ),
            /**
             * Get a billing plan
             *
             * Returns a single published billing plan by its id. No authentication is required. Reading the catalog does not change billing.
             */
            getBillingPlan: (input: Schemas.GetBillingPlanInput, options?: RequestOptions) => invokers.raw<Schemas.GetBillingPlanInput, Schemas.GetBillingPlanOutput>(
                "getBillingPlan",
                Sdk.getBillingPlan,
                Schemas.GetBillingPlanOutputSchemas,
                input,
                options,
            ),
            /**
             * Get project billing operation
             *
             * Returns the authoritative ADS-0004 state of an asynchronous project billing operation. Poll while status is pending or requires_action (honoring Retry-After) until succeeded or failed.
             */
            getProjectBillingOperation: (input: Schemas.GetProjectBillingOperationInput, options?: RequestOptions) => invokers.raw<Schemas.GetProjectBillingOperationInput, Schemas.GetProjectBillingOperationOutput>(
                "getProjectBillingOperation",
                Sdk.getProjectBillingOperation,
                Schemas.GetProjectBillingOperationOutputSchemas,
                input,
                options,
            ),
            /**
             * Get project billing usage
             *
             * Returns the current billing-period metered usage of each subscription the project holds: its period, accrued cost, and usage per metric. Optionally filter by category. Requires project:read_usage. Does not modify billing.
             */
            getProjectBillingUsage: (input: Schemas.GetProjectBillingUsageInput, options?: RequestOptions) => invokers.raw<Schemas.GetProjectBillingUsageInput, Schemas.GetProjectBillingUsageOutput>(
                "getProjectBillingUsage",
                Sdk.getProjectBillingUsage,
                Schemas.GetProjectBillingUsageOutputSchemas,
                input,
                options,
            ),
            /**
             * Get a project subscription
             *
             * Returns the authoritative live state of one of the project's subscriptions: the summary fields plus active plan terms, overrides, held fixed charges, coupons, billing period, and timeZone. Returns 404 SUBSCRIPTION_NOT_FOUND when the project holds no such subscription. Requires project:read_billing.
             */
            getProjectSubscription: (input: Schemas.GetProjectSubscriptionInput, options?: RequestOptions) => invokers.raw<Schemas.GetProjectSubscriptionInput, Schemas.GetProjectSubscriptionOutput>(
                "getProjectSubscription",
                Sdk.getProjectSubscription,
                Schemas.GetProjectSubscriptionOutputSchemas,
                input,
                options,
            ),
            /**
             * List billing plans
             *
             * Lists published public billing plans. Optionally filter by category. No authentication is required. Reading the catalog does not change billing.
             */
            listBillingPlans: (input: Schemas.ListBillingPlansInput = {}, options?: RequestOptions) => invokers.raw<Schemas.ListBillingPlansInput, Schemas.ListBillingPlansOutput>(
                "listBillingPlans",
                Sdk.listBillingPlans,
                Schemas.ListBillingPlansOutputSchemas,
                input,
                options,
            ),
            /**
             * List project subscriptions
             *
             * Lists a summary of each subscription the project holds, from low-latency snapshots: the plan held, the feature entitlements in effect, the payer's standing, and a scheduled plan change. For pricing, held fixed charges, coupons, and the billing period, read the subscription by id with getProjectSubscription. Requires project:read_usage.
             */
            listProjectSubscriptions: (input: Schemas.ListProjectSubscriptionsInput, options?: RequestOptions) => invokers.raw<Schemas.ListProjectSubscriptionsInput, Schemas.ListProjectSubscriptionsOutput>(
                "listProjectSubscriptions",
                Sdk.listProjectSubscriptions,
                Schemas.ListProjectSubscriptionsOutputSchemas,
                input,
                options,
            ),
            /**
             * Preview a project billing change
             *
             * Previews a plan change (type: plan_change) or fixed-charge quantity change (type: fixed_charge) on one of the project's subscriptions, named by subscriptionId, returning simulated dueNow, dueLater, upcomingInvoices, and nextCharge. Execute plan changes with changeProjectSubscriptionPlan; fixed-charge units (such as dedicated lines and phone numbers) are purchased or released via their owning product APIs. Including promotionCode requires project:manage_billing. Does not modify billing.
             */
            previewProjectBillingChange: (input: Schemas.PreviewProjectBillingChangeInput, options?: RequestOptions) => invokers.raw<Schemas.PreviewProjectBillingChangeInput, Schemas.PreviewProjectBillingChangeOutput>(
                "previewProjectBillingChange",
                Sdk.previewProjectBillingChange,
                Schemas.PreviewProjectBillingChangeOutputSchemas,
                input,
                options,
            ),
        },
        platforms: {
            imessage: {
                assignments: {
                    /**
                     * Create shared line assignment
                     *
                     * Maps an end user's iMessage handle — an E.164 phone number or an email address — onto one of the project's pooled shared iMessage lines, consuming a seat from the project's entitlement. The assigned number is allocated by the server. When an email address is supplied in `email` the user is sent an invite asynchronously to that address; it is never inferred from the handle, and the response never reports whether the send succeeded. Idempotency-Key is optional and retained for a non-sliding 24-hour window from completion. Requires the platforms:write permission bound to the project resource in the path.
                     */
                    create: (input: Schemas.CreateSharedLineAssignmentInput, options?: RequestOptions) => invokers.raw<Schemas.CreateSharedLineAssignmentInput, Schemas.CreateSharedLineAssignmentOutput>(
                        "createSharedLineAssignment",
                        Sdk.createSharedLineAssignment,
                        Schemas.CreateSharedLineAssignmentOutputSchemas,
                        input,
                        options,
                    ),
                    /**
                     * Get shared line assignment
                     *
                     * Reads one shared line assignment. Requires the platforms:read permission bound to the project resource in the path.
                     */
                    get: (input: Schemas.GetSharedLineAssignmentInput, options?: RequestOptions) => invokers.raw<Schemas.GetSharedLineAssignmentInput, Schemas.GetSharedLineAssignmentOutput>(
                        "getSharedLineAssignment",
                        Sdk.getSharedLineAssignment,
                        Schemas.GetSharedLineAssignmentOutputSchemas,
                        input,
                        options,
                    ),
                    /**
                     * List shared line assignments
                     *
                     * Lists the project's shared line assignments, oldest first. Released assignments are excluded unless includeReleased is set. Requires the platforms:read permission bound to the project resource in the path.
                     */
                    list: (input: Schemas.ListSharedLineAssignmentsInput, options?: RequestOptions) => invokers.raw<Schemas.ListSharedLineAssignmentsInput, Schemas.ListSharedLineAssignmentsOutput>(
                        "listSharedLineAssignments",
                        Sdk.listSharedLineAssignments,
                        Schemas.ListSharedLineAssignmentsOutputSchemas,
                        input,
                        options,
                    ),
                    /**
                     * Release shared line assignment
                     *
                     * Releases a shared line assignment, freeing both its seat and its handle for reassignment. The row is retained for audit and returned with releasedAt set, so repeating the call is safe. Requires the platforms:write permission bound to the project resource in the path.
                     */
                    release: (input: Schemas.ReleaseSharedLineAssignmentInput, options?: RequestOptions) => invokers.raw<Schemas.ReleaseSharedLineAssignmentInput, Schemas.ReleaseSharedLineAssignmentOutput>(
                        "releaseSharedLineAssignment",
                        Sdk.releaseSharedLineAssignment,
                        Schemas.ReleaseSharedLineAssignmentOutputSchemas,
                        input,
                        options,
                    ),
                },
            },
            /**
             * Assign or replace SMS line campaign
             *
             * Attach a ready campaign from this project’s organization to its line. Requires platforms:write for the project; human and machine actors retain their authenticated identity. Requires the current assignment version. Provider provisioning runs asynchronously. If the operation fails, its `error` is the problem of one of these codes: `SMS_CAMPAIGN_PROVIDER_REJECTED`, `SMS_CAMPAIGN_RECONCILIATION_REQUIRED`, `SMS_CAMPAIGN_REVOKED`.
             */
            assignSmsLineCampaign: (input: Schemas.AssignSmsLineCampaignInput, options?: RequestOptions) => invokers.raw<Schemas.AssignSmsLineCampaignInput, Schemas.AssignSmsLineCampaignOutput>(
                "assignSmsLineCampaign",
                Sdk.assignSmsLineCampaign,
                Schemas.AssignSmsLineCampaignOutputSchemas,
                input,
                options,
            ),
            /**
             * Assign Voice line profile
             *
             * Assigns or replaces a line's explicit additional-profile override when the resource version matches. The current default cannot be assigned explicitly. The pstn_voice ability remains the admission source of truth. Requires platforms:write bound to the path project.
             */
            assignVoiceLineProfile: (input: Schemas.AssignVoiceLineProfileInput, options?: RequestOptions) => invokers.raw<Schemas.AssignVoiceLineProfileInput, Schemas.AssignVoiceLineProfileOutput>(
                "assignVoiceLineProfile",
                Sdk.assignVoiceLineProfile,
                Schemas.AssignVoiceLineProfileOutputSchemas,
                input,
                options,
            ),
            /**
             * Batch update Voice line assignments
             *
             * Atomically sets additional-profile overrides or switches lines back to the project default for up to 100 Voice-capable lines. A null profileId means use the default. Every expected resource version must match or no line changes. Requires platforms:write bound to the path project.
             */
            batchUpdateVoiceLineProfileAssignments: (input: Schemas.BatchUpdateVoiceLineProfileAssignmentsInput, options?: RequestOptions) => invokers.raw<Schemas.BatchUpdateVoiceLineProfileAssignmentsInput, Schemas.BatchUpdateVoiceLineProfileAssignmentsOutput>(
                "batchUpdateVoiceLineProfileAssignments",
                Sdk.batchUpdateVoiceLineProfileAssignments,
                Schemas.BatchUpdateVoiceLineProfileAssignmentsOutputSchemas,
                input,
                options,
            ),
            /**
             * Cancel operation
             *
             * Withdraws a provision that has not been fulfilled yet. This is an operations action rather than a DELETE, because there is nothing to delete: no resource exists until the work commits. Whether it is accepted depends on the resource type — a dedicated iMessage line may sit waiting on inventory for hours and withdrawing costs nothing, while an SMS number is cancellable during inventory waiting and answers 409 once the workflow commits to its first provider order. Campaign assignment and detachment operations cannot be cancelled in any state. Wait for completion before requesting another change; that new change is not a guaranteed rollback. The output-only `cancellable` field is a snapshot; the cancellation transaction always checks the current phase under a row lock. A cancel that loses the race against the work finishing also answers 409: the resource exists and is billed for, so what you want then is to release it. Nothing is charged for a cancelled provision — billing runs after the work, so there is never anything to refund. Requires the platforms:write permission bound to the project resource in the path.
             */
            cancelOperation: (input: Schemas.CancelOperationInput, options?: RequestOptions) => invokers.raw<Schemas.CancelOperationInput, Schemas.CancelOperationOutput>(
                "cancelOperation",
                Sdk.cancelOperation,
                Schemas.CancelOperationOutputSchemas,
                input,
                options,
            ),
            /**
             * Commit WhatsApp line profile picture
             *
             * Validates an uploaded picture and makes it the custom picture of a line in custom mode. 409 when the line is not in custom mode, before If-Match is compared. If-Match compares the picture's entity-tag; a line with no picture has none, so a first commit with If-Match answers 412. Answers once the line applied it, within about 20 seconds, with the same failures as setting the profile; 502 with reason picture_not_applied when the picture was refused: the line is unchanged, the line's change may be used, and the upload can be committed again. Repeating the commit that made the current picture answers it at once without comparing If-Match, unless another change to the line is pending (409); repeating a commit that is still being applied joins it after the same If-Match comparison, so on a line with no picture a repeat with If-Match answers 412. Requires platforms:write bound to the path project.
             */
            commitWhatsappLineProfilePicture: (input: Schemas.CommitWhatsappLineProfilePictureInput, options?: RequestOptions) => invokers.raw<Schemas.CommitWhatsappLineProfilePictureInput, Schemas.CommitWhatsappLineProfilePictureOutput>(
                "commitWhatsappLineProfilePicture",
                Sdk.commitWhatsappLineProfilePicture,
                Schemas.CommitWhatsappLineProfilePictureOutputSchemas,
                input,
                options,
            ),
            /**
             * Configure Voice outbound credential
             *
             * Configures a SIP credential for outbound calls from a profile when the shared profile version matches. Outbound calls are paid usage, so the organization needs a payment method and no invoices overdue 7 days or more; otherwise this returns 402 ENTITLEMENT_REQUIRED with a reason. authentication.algorithm is required: SHA-256 is recommended, while MD5 is a weaker legacy option supported over UDP, TCP, and TLS; TLS is strongly recommended because UDP and TCP do not encrypt SIP signaling. The profileId may identify the default or an additional profile. The new password is returned once and is never recoverable: an idempotent replay returns null for authentication.password, so if the initial response is lost the client must call POST /v1/projects/{projectId}/platforms/voice/profiles/{profileId}/outbound/rotate to mint a new password. Idempotency-Key is optional and retained permanently per project and operation (exceeding the 24-hour non-sliding minimum). Requires platforms:write bound to the path project.
             */
            configureVoiceProfileOutbound: (input: Schemas.ConfigureVoiceProfileOutboundInput, options?: RequestOptions) => invokers.raw<Schemas.ConfigureVoiceProfileOutboundInput, Schemas.ConfigureVoiceProfileOutboundOutput>(
                "configureVoiceProfileOutbound",
                Sdk.configureVoiceProfileOutbound,
                Schemas.ConfigureVoiceProfileOutboundOutputSchemas,
                input,
                options,
            ),
            /**
             * Connect email domain
             *
             * Reserves a normalized DNS domain and starts its durable email-provider setup. The accepted provision consumes one email-domain entitlement slot until it fails, is cancelled, or becomes a live resource; the plan's email.max_email_domains value sets the project limit. The customer resource does not exist until provider identity and DNS setup reach READY; poll the returned operation for progress. A domain may have only one unfinished provision or live resource globally. Email domains have no additional per-domain charge. Idempotency-Key is optional and permanent when supplied (retained permanently, exceeding the 24-hour non-sliding minimum): replaying the same key and canonical domain returns the original operation forever. Requires the platforms:write permission bound to the project resource in the path. If the operation fails, its `error` is the problem of one of these codes: `EMAIL_DOMAIN_PROVIDER_REJECTED`, `EMAIL_DOMAIN_VERIFICATION_FAILED`, `EMAIL_DOMAIN_VERIFICATION_TIMED_OUT`, `EMAIL_TENANT_SETUP_TIMED_OUT`.
             */
            connectEmailDomain: (input: Schemas.ConnectEmailDomainInput, options?: RequestOptions) => invokers.raw<Schemas.ConnectEmailDomainInput, Schemas.ConnectEmailDomainOutput>(
                "connectEmailDomain",
                Sdk.connectEmailDomain,
                Schemas.ConnectEmailDomainOutputSchemas,
                input,
                options,
            ),
            /**
             * Connect Telegram bot
             *
             * Starts a free managed Telegram bot connection. Each project may own one current bot and have one unfinished Telegram provision, including user interaction and failure cleanup. Idempotency-Key is optional and permanent when supplied (retained permanently, exceeding the 24-hour non-sliding minimum): a matching key replays its original operation before either conflict check, even after completion or while a newer setup is active. Otherwise, an unfinished provision takes precedence over an existing bot and returns 409 TELEGRAM_PROVISION_IN_PROGRESS with its operationId and operationUrl; resume it, cancel it while cancellation is available, or wait for it to finish. Only when no provision is active does an existing non-retired bot return 409 TELEGRAM_BOT_ALREADY_CONNECTED with its resourceId; disconnect it before connecting another, even if messaging is disabled or disconnect is unfinished. Rejected keys remain reusable. Open detail.setupUrl to create a new bot, whose name and username are chosen in Telegram, or to connect an existing managed bot, then poll Location. The link remains usable while the operation is active and never expires. POST, GET and list share the same operation details. The API includes detail.setupUrl only for callers with platforms:write for the project; read-only callers receive the other details unchanged. If the operation fails, its `error` is the problem of one of these codes: `TELEGRAM_BOT_ALREADY_CONNECTED`, `TELEGRAM_CONFIGURATION_FAILED`.
             */
            connectTelegramBot: (input: Schemas.ConnectTelegramBotInput, options?: RequestOptions) => invokers.raw<Schemas.ConnectTelegramBotInput, Schemas.ConnectTelegramBotOutput>(
                "connectTelegramBot",
                Sdk.connectTelegramBot,
                Schemas.ConnectTelegramBotOutputSchemas,
                input,
                options,
            ),
            /**
             * Count filtered verification codes
             *
             * Counts the verification codes Photon kept from this project's dedicated lines, optionally for one `platform`. Without `receivedAfter` and `receivedBefore` the window is the 30 days before the request; a window longer than 366 days is rejected. The response echoes the window it resolved, so the number always says which period it covers. Requires the platforms:read permission bound to the project resource in the path.
             */
            countFilteredVerificationCodes: (input: Schemas.CountFilteredVerificationCodesInput, options?: RequestOptions) => invokers.raw<Schemas.CountFilteredVerificationCodesInput, Schemas.CountFilteredVerificationCodesOutput>(
                "countFilteredVerificationCodes",
                Sdk.countFilteredVerificationCodes,
                Schemas.CountFilteredVerificationCodesOutputSchemas,
                input,
                options,
            ),
            /**
             * Count a line's filtered verification codes
             *
             * Counts the verification codes Photon kept from one dedicated line. Without `receivedAfter` and `receivedBefore` the window is the 30 days before the request; a window longer than 366 days is rejected. The response echoes the window it resolved, so the number always says which period it covers. Answers 404 unless the project holds the resource now. Codes from an earlier tenure stay in the project-wide list. Filter by `platform` — a dedicated line receives both iMessage and WhatsApp. Requires the platforms:read permission bound to the project resource in the path.
             */
            countResourceFilteredVerificationCodes: (input: Schemas.CountResourceFilteredVerificationCodesInput, options?: RequestOptions) => invokers.raw<Schemas.CountResourceFilteredVerificationCodesInput, Schemas.CountResourceFilteredVerificationCodesOutput>(
                "countResourceFilteredVerificationCodes",
                Sdk.countResourceFilteredVerificationCodes,
                Schemas.CountResourceFilteredVerificationCodesOutputSchemas,
                input,
                options,
            ),
            /**
             * Create default Voice profile
             *
             * Creates the project default Voice profile when absent. Repeating the request without a key returns the existing default with 200 when its protocol and mediaEncryption match, without changing its version; a different existing default answers 409 VOICE_DEFAULT_PROFILE_EXISTS. Idempotency-Key is optional and retained for 24 hours from completion: a retry with the same key and body returns the default with 200, and the same key with a different body answers 422 IDEMPOTENCY_KEY_REUSED. Direction configuration is managed separately. Requires platforms:write bound to the path project.
             */
            createDefaultVoiceProfile: (input: Schemas.CreateDefaultVoiceProfileInput, options?: RequestOptions) => invokers.raw<Schemas.CreateDefaultVoiceProfileInput, Schemas.CreateDefaultVoiceProfileOutput>(
                "createDefaultVoiceProfile",
                Sdk.createDefaultVoiceProfile,
                Schemas.CreateDefaultVoiceProfileOutputSchemas,
                input,
                options,
            ),
            /**
             * Create email Inbox
             *
             * Claims the address localPart@domain on a hosted domain, or a random unused address on domain when localPart is omitted. An address in use, reserved by Photon or released earlier returns 409 EMAIL_INBOX_ADDRESS_TAKEN; released addresses are never assigned again. The plan's email.max_email_inboxes value sets the project's Inbox limit, which is separate from its custom-domain limit; creates in progress count toward it. Poll the operation in Location until the Inbox is ready. Read response.resourceId on success, then get the resource to find detail.address. To send from it, create or get the email User for that address and use its id as senderId. An optional Idempotency-Key is scoped to this project and endpoint: a retry with the same key and body returns the operation the first request started, and the same key with a different body returns 422 IDEMPOTENCY_KEY_REUSED. A refused request starts no operation, so a retry with its key is checked again. Requires platforms:write. If the operation fails, its `error` is the problem of one of these codes: `EMAIL_INBOX_PROVISION_FAILED`.
             */
            createEmailInbox: (input: Schemas.CreateEmailInboxInput, options?: RequestOptions) => invokers.raw<Schemas.CreateEmailInboxInput, Schemas.CreateEmailInboxOutput>(
                "createEmailInbox",
                Sdk.createEmailInbox,
                Schemas.CreateEmailInboxOutputSchemas,
                input,
                options,
            ),
            /**
             * Create Voice profile
             *
             * Creates a direction-neutral additional Voice profile. The project default must already exist. Idempotency-Key is optional and retained for 24 hours from completion: a retry with the same key and body returns the profile it created without creating another (404 VOICE_PROFILE_NOT_FOUND once that profile is deleted), and the same key with a different body answers 422 IDEMPOTENCY_KEY_REUSED. Requires platforms:write bound to the path project.
             */
            createVoiceProfile: (input: Schemas.CreateVoiceProfileInput, options?: RequestOptions) => invokers.raw<Schemas.CreateVoiceProfileInput, Schemas.CreateVoiceProfileOutput>(
                "createVoiceProfile",
                Sdk.createVoiceProfile,
                Schemas.CreateVoiceProfileOutputSchemas,
                input,
                options,
            ),
            /**
             * Create WhatsApp line profile picture upload
             *
             * Creates a 10-minute presigned upload for a JPEG, PNG, or WebP picture of at most 5 MiB and 4096 pixels per side. Changes nothing. Send the file as multipart/form-data to uploadUrl with every form field, without Photon credentials, then commit it with commitWhatsappLineProfilePicture. Requires platforms:write bound to the path project.
             */
            createWhatsappLineProfilePictureUpload: (input: Schemas.CreateWhatsappLineProfilePictureUploadInput, options?: RequestOptions) => invokers.raw<Schemas.CreateWhatsappLineProfilePictureUploadInput, Schemas.CreateWhatsappLineProfilePictureUploadOutput>(
                "createWhatsappLineProfilePictureUpload",
                Sdk.createWhatsappLineProfilePictureUpload,
                Schemas.CreateWhatsappLineProfilePictureUploadOutputSchemas,
                input,
                options,
            ),
            /**
             * Create WhatsApp shared line assignment
             *
             * Maps an end user's phone number onto one of the project's pooled shared WhatsApp lines, consuming a seat from the project's WhatsApp entitlement. The assigned number is allocated by the server. When an email address is supplied the user is sent an invite asynchronously; the response never reports whether that succeeded. Idempotency-Key is optional and retained for a non-sliding 24-hour window from completion. Requires the platforms:write permission bound to the project resource in the path.
             */
            createWhatsappSharedLineAssignment: (input: Schemas.CreateWhatsappSharedLineAssignmentInput, options?: RequestOptions) => invokers.raw<Schemas.CreateWhatsappSharedLineAssignmentInput, Schemas.CreateWhatsappSharedLineAssignmentOutput>(
                "createWhatsappSharedLineAssignment",
                Sdk.createWhatsappSharedLineAssignment,
                Schemas.CreateWhatsappSharedLineAssignmentOutputSchemas,
                input,
                options,
            ),
            /**
             * Create WhatsApp VoIP sender
             *
             * Registers an active, SMS-capable Photon VoIP line on this project's connected WhatsApp Business Account. The account is resolved server-side; callers never select a WABA. The platform creates or reuses the Meta number, requests and consumes the SMS ownership code internally, verifies it, and registers the sender. displayName is optional; when omitted the project agent profile name is snapshotted before acceptance. The VoIP line remains a separate resource and never receives the whatsapp_business ability. Idempotency-Key is optional and permanent when supplied (retained permanently, exceeding the 24-hour non-sliding minimum): replaying the same key and request parameters returns the original operation forever. Requires the platforms:write permission bound to the project resource in the path. If the operation fails, its `error` is the problem of one of these codes: `WHATSAPP_AUTHORIZATION_REVOKED`, `WHATSAPP_DISPLAY_NAME_CONFLICT`, `WHATSAPP_NUMBER_ADD_REFUSED`, `WHATSAPP_NUMBER_LOOKUP_FAILED`, `WHATSAPP_REGISTRATION_REFUSED`, `WHATSAPP_VERIFICATION_REFUSED`, `WHATSAPP_VERIFICATION_REQUEST_REFUSED`, `WHATSAPP_VERIFICATION_TIMED_OUT`.
             */
            createWhatsappVoipSender: (input: Schemas.CreateWhatsappVoipSenderInput, options?: RequestOptions) => invokers.raw<Schemas.CreateWhatsappVoipSenderInput, Schemas.CreateWhatsappVoipSenderOutput>(
                "createWhatsappVoipSender",
                Sdk.createWhatsappVoipSender,
                Schemas.CreateWhatsappVoipSenderOutputSchemas,
                input,
                options,
            ),
            /**
             * Delete email Inbox
             *
             * Releases one hosted email Inbox. The address is tombstoned and never assigned again. Answers 202 with Location at the Inbox operation; poll it until the Release finishes. A successful Release means Photon has applied the tombstone; a send that passed its final check may still finish. If the Release fails, delete the Inbox again to start a new Release; the address stays released throughout. Takes no Idempotency-Key: releasing the same Inbox twice is the same request. An Inbox that is already released, or an ID that is not an Inbox of this project, returns 404. Requires platforms:write. If the operation fails, its `error` is the problem of one of these codes: `EMAIL_INBOX_RELEASE_FAILED`.
             */
            deleteEmailInbox: (input: Schemas.DeleteEmailInboxInput, options?: RequestOptions) => invokers.raw<Schemas.DeleteEmailInboxInput, Schemas.DeleteEmailInboxOutput>(
                "deleteEmailInbox",
                Sdk.deleteEmailInbox,
                Schemas.DeleteEmailInboxOutputSchemas,
                input,
                options,
            ),
            /**
             * Delete Voice profile
             *
             * Deletes an additional profile when expectedVersion matches. Assigned profiles require force=true, which atomically removes every stored override so affected lines follow the default. The default can never be deleted. Requires platforms:write bound to the path project.
             */
            deleteVoiceProfile: (input: Schemas.DeleteVoiceProfileInput, options?: RequestOptions) => invokers.raw<Schemas.DeleteVoiceProfileInput, Schemas.DeleteVoiceProfileOutput>(
                "deleteVoiceProfile",
                Sdk.deleteVoiceProfile,
                Schemas.DeleteVoiceProfileOutputSchemas,
                input,
                options,
            ),
            /**
             * Delete Voice inbound configuration
             *
             * Removes a profile's inbound destination when the shared profile version matches. The profileId may identify the default or an additional profile. The profile and its line assignments remain. Removing a destination that is already absent changes nothing and keeps the profile version. Requires platforms:write bound to the path project.
             */
            deleteVoiceProfileInbound: (input: Schemas.DeleteVoiceProfileInboundInput, options?: RequestOptions) => invokers.raw<Schemas.DeleteVoiceProfileInboundInput, Schemas.DeleteVoiceProfileInboundOutput>(
                "deleteVoiceProfileInbound",
                Sdk.deleteVoiceProfileInbound,
                Schemas.DeleteVoiceProfileInboundOutputSchemas,
                input,
                options,
            ),
            /**
             * Revoke Voice outbound credential
             *
             * Revokes outbound calling for a profile when the shared profile version matches. The profileId may identify the default or an additional profile. The profile, inbound destination, and line assignments remain. Requires platforms:write bound to the path project.
             */
            deleteVoiceProfileOutbound: (input: Schemas.DeleteVoiceProfileOutboundInput, options?: RequestOptions) => invokers.raw<Schemas.DeleteVoiceProfileOutboundInput, Schemas.DeleteVoiceProfileOutboundOutput>(
                "deleteVoiceProfileOutbound",
                Sdk.deleteVoiceProfileOutbound,
                Schemas.DeleteVoiceProfileOutboundOutputSchemas,
                input,
                options,
            ),
            /**
             * Disconnect WhatsApp Business account
             *
             * Disconnects every attached WhatsApp sender, then unsubscribes our app and removes the project's business account connection. Photon VoIP lines and the numbers in Meta remain. Poll the returned operation. Meta's answers do not fail it: each sender is released as `DELETE /platforms/resources/:resourceId` does, and our app's unsubscribe is a best effort, tried up to three times, a second or two apart, only while the failure is temporary. New signups are blocked while disconnecting, and existing provisions must finish before this request can be accepted. If the operation fails, its `error` is the problem of one of these codes: `WHATSAPP_ACCOUNT_DISCONNECT_FAILED`.
             */
            disconnectWhatsappBusinessAccount: (input: Schemas.DisconnectWhatsappBusinessAccountInput, options?: RequestOptions) => invokers.raw<Schemas.DisconnectWhatsappBusinessAccountInput, Schemas.DisconnectWhatsappBusinessAccountOutput>(
                "disconnectWhatsappBusinessAccount",
                Sdk.disconnectWhatsappBusinessAccount,
                Schemas.DisconnectWhatsappBusinessAccountOutputSchemas,
                input,
                options,
            ),
            /**
             * Get default Voice profile
             *
             * Gets the profile currently selected as the project default, including its optional inbound delivery state. Requires platforms:read bound to the path project.
             */
            getDefaultVoiceProfile: (input: Schemas.GetDefaultVoiceProfileInput, options?: RequestOptions) => invokers.raw<Schemas.GetDefaultVoiceProfileInput, Schemas.GetDefaultVoiceProfileOutput>(
                "getDefaultVoiceProfile",
                Sdk.getDefaultVoiceProfile,
                Schemas.GetDefaultVoiceProfileOutputSchemas,
                input,
                options,
            ),
            /**
             * Get email delivery metrics
             *
             * Reads cached supplementary email series for the exact Project and rolling day or week. Coverage is eligible single-recipient messages; multi-recipient and simulator traffic is excluded. Observed complaints include reported feedback only. Missing data is distinct from zero. Original timestamps and availability are preserved; freshness describes retrieval, not complete event coverage. These series are not complete recipient totals, billing totals or Photon reputation rates. This read never queries the delivery provider or authorizes sending. Requires platforms:read for the path Project.
             */
            getEmailDeliveryMetrics: (input: Schemas.GetEmailDeliveryMetricsInput, options?: RequestOptions) => invokers.raw<Schemas.GetEmailDeliveryMetricsInput, Schemas.GetEmailDeliveryMetricsOutput>(
                "getEmailDeliveryMetrics",
                Sdk.getEmailDeliveryMetrics,
                Schemas.GetEmailDeliveryMetricsOutputSchemas,
                input,
                options,
            ),
            /**
             * Get email Inbox
             *
             * Reads one hosted email Inbox. This is the same resource GET /v1/projects/{projectId}/platforms/resources/{resourceId} returns, with detail.address. A released Inbox stays readable and reads `retired`. An ID that is not an Inbox of this project returns 404. Requires platforms:read.
             */
            getEmailInbox: (input: Schemas.GetEmailInboxInput, options?: RequestOptions) => invokers.raw<Schemas.GetEmailInboxInput, Schemas.GetEmailInboxOutput>(
                "getEmailInbox",
                Sdk.getEmailInbox,
                Schemas.GetEmailInboxOutputSchemas,
                input,
                options,
            ),
            /**
             * Get email Inbox operation
             *
             * Reads a hosted Inbox creation or release operation. Poll at the Retry-After interval while it is pending or running. A successful release means Photon has applied the tombstone; a send that passed its final check may still finish.
             */
            getEmailInboxOperation: (input: Schemas.GetEmailInboxOperationInput, options?: RequestOptions) => invokers.raw<Schemas.GetEmailInboxOperationInput, Schemas.GetEmailInboxOperationOutput>(
                "getEmailInboxOperation",
                Sdk.getEmailInboxOperation,
                Schemas.GetEmailInboxOperationOutputSchemas,
                input,
                options,
            ),
            /**
             * Get email reputation
             *
             * Reads the Project's email sending reputation as Photon's reputation policy evaluates it: hard bounce and spam complaint counts and rates over the last 24 hours and 7 days, the thresholds that apply to the Project, the current verdict, and whether the policy has paused the Project's sending, with when and why. Rates count recipient deliveries the provider accepted; feedback Photon support reviewed and set aside is excluded. Operator, Organization and billing pauses are returned by the email sending policies. Requires platforms:read for the path Project.
             */
            getEmailReputation: (input: Schemas.GetEmailReputationInput, options?: RequestOptions) => invokers.raw<Schemas.GetEmailReputationInput, Schemas.GetEmailReputationOutput>(
                "getEmailReputation",
                Sdk.getEmailReputation,
                Schemas.GetEmailReputationOutputSchemas,
                input,
                options,
            ),
            /**
             * Get email sending policies
             *
             * Reads Organization email recipient allowances shared across all its Projects, with rolling 60-second and 24-hour windows. Also returns Project and Organization review status and Photon policy pauses. Projects have no separate recipient quota. These limits are independent of subscription allowances. A policy pause blocks sending; an unpaused policy does not guarantee that every domain, suppression or account check permits a send. Requires platforms:read for the path Project.
             */
            getEmailSendingPolicies: (input: Schemas.GetEmailSendingPoliciesInput, options?: RequestOptions) => invokers.raw<Schemas.GetEmailSendingPoliciesInput, Schemas.GetEmailSendingPoliciesOutput>(
                "getEmailSendingPolicies",
                Sdk.getEmailSendingPolicies,
                Schemas.GetEmailSendingPoliciesOutputSchemas,
                input,
                options,
            ),
            /**
             * Get project iMessage platform
             *
             * Reports whether the project is on shared or dedicated iMessage lines, derived from its billing entitlements. Shared mode carries the seat cap. Both say whether a dedicated line requested now would be assigned without waiting. Requires the platforms:read permission bound to the project resource in the path.
             */
            getImessage: (input: Schemas.GetProjectImessagePlatformInput, options?: RequestOptions) => invokers.raw<Schemas.GetProjectImessagePlatformInput, Schemas.GetProjectImessagePlatformOutput>(
                "getProjectImessagePlatform",
                Sdk.getProjectImessagePlatform,
                Schemas.GetProjectImessagePlatformOutputSchemas,
                input,
                options,
            ),
            /**
             * Get iMessage fallback message
             *
             * Reads the project's fallback message: what its dedicated lines reply to people who text them by SMS while the number cannot use iMessage, such as during a number migration, and whether they do. Whatever the setting, a line replies only while its `detail.imessageHealth.imessageOnPhoneNumber.status` is `unavailable`. Shared lines have none. Off with no message until set. The fallback message is offered only to organizations Photon has enabled for it; for any other organization this answers 403 IMESSAGE_FALLBACK_MESSAGE_NOT_AVAILABLE. Requires platforms:read bound to the path project.
             */
            getImessageFallbackMessage: (input: Schemas.GetImessageFallbackMessageInput, options?: RequestOptions) => invokers.raw<Schemas.GetImessageFallbackMessageInput, Schemas.GetImessageFallbackMessageOutput>(
                "getImessageFallbackMessage",
                Sdk.getImessageFallbackMessage,
                Schemas.GetImessageFallbackMessageOutputSchemas,
                input,
                options,
            ),
            /**
             * Get iMessage profile sharing
             *
             * Reads whether the project's dedicated lines share their iMessage contact profile automatically. Off until set. Requires platforms:read bound to the path project.
             */
            getImessageProfileSharing: (input: Schemas.GetImessageProfileSharingInput, options?: RequestOptions) => invokers.raw<Schemas.GetImessageProfileSharingInput, Schemas.GetImessageProfileSharingOutput>(
                "getImessageProfileSharing",
                Sdk.getImessageProfileSharing,
                Schemas.GetImessageProfileSharingOutputSchemas,
                input,
                options,
            ),
            /**
             * Get operation
             *
             * Reads one operation using the same operation representation as creation and list. The API includes detail.setupUrl only with platforms:write for this project. This is the polling endpoint every asynchronous request here points its Location at, and it resolves from the moment that request is accepted — an operation is committed before its work is dispatched, so there is no window in which the URL 404s. Poll until `state` is one of `succeeded`, `failed` or `cancelled`, pacing from the Retry-After the accepting response returned. While an email domain waits for DNS, `detail` always contains the manual records and may additionally contain `automaticSetup` with a signed provider URL to open separately. Once the operation has produced a resource, the response carries that resource too, so the poll that finishes is also the one that tells you what you got. `succeeded` means the work is done; billing runs behind it and is not something the caller waits on. Operations are never purged, so a 404 means the id was never this project's. A hosted email Inbox creation or release is read from GET /v1/projects/{projectId}/platforms/email/operations/{operationId} instead, so its id answers 404 here. Requires the platforms:read permission bound to the project resource in the path.
             */
            getOperation: (input: Schemas.GetOperationInput, options?: RequestOptions) => invokers.raw<Schemas.GetOperationInput, Schemas.GetOperationOutput>(
                "getOperation",
                Sdk.getOperation,
                Schemas.GetOperationOutputSchemas,
                input,
                options,
            ),
            /**
             * Get project Email platform
             *
             * Lists the hosted domains this project can create Inboxes on, the values POST /v1/projects/{projectId}/platforms/email/inboxes accepts as domain. The list differs between Photon environments, so read it instead of hardcoding one. Answered in-process, so it survives an outage of the private service. Requires the platforms:read permission bound to the project resource in the path.
             */
            getProjectEmailPlatform: (input: Schemas.GetProjectEmailPlatformInput, options?: RequestOptions) => invokers.raw<Schemas.GetProjectEmailPlatformInput, Schemas.GetProjectEmailPlatformOutput>(
                "getProjectEmailPlatform",
                Sdk.getProjectEmailPlatform,
                Schemas.GetProjectEmailPlatformOutputSchemas,
                input,
                options,
            ),
            /**
             * Get project WhatsApp platform
             *
             * Reports whether the project is on shared or dedicated WhatsApp lines, derived from its billing entitlements. Shared mode carries the seat cap. Both say whether a dedicated line requested now would be assigned without waiting. Requires the platforms:read permission bound to the project resource in the path.
             */
            getProjectWhatsappPlatform: (input: Schemas.GetProjectWhatsappPlatformInput, options?: RequestOptions) => invokers.raw<Schemas.GetProjectWhatsappPlatformInput, Schemas.GetProjectWhatsappPlatformOutput>(
                "getProjectWhatsappPlatform",
                Sdk.getProjectWhatsappPlatform,
                Schemas.GetProjectWhatsappPlatformOutputSchemas,
                input,
                options,
            ),
            /**
             * Get resource
             *
             * Reads one resource the project holds. A released number stays readable and reads `retired`, because it remains part of this project's history. A dedicated line given back does NOT: returning it to inventory is what makes it claimable by someone else, so it answers 404 and the operation that returned it is the record that this project once held it. Requires the platforms:read permission bound to the project resource in the path.
             */
            getResource: (input: Schemas.GetResourceInput, options?: RequestOptions) => invokers.raw<Schemas.GetResourceInput, Schemas.GetResourceOutput>(
                "getResource",
                Sdk.getResource,
                Schemas.GetResourceOutputSchemas,
                input,
                options,
            ),
            /**
             * Get SMS line campaign assignment
             *
             * Read the last confirmed campaign and current eligibility. Follow changes through their operations. Eligibility is a control-plane assessment, not a delivery or recipient-consent guarantee.
             */
            getSmsLineCampaignAssignment: (input: Schemas.GetSmsLineCampaignAssignmentInput, options?: RequestOptions) => invokers.raw<Schemas.GetSmsLineCampaignAssignmentInput, Schemas.GetSmsLineCampaignAssignmentOutput>(
                "getSmsLineCampaignAssignment",
                Sdk.getSmsLineCampaignAssignment,
                Schemas.GetSmsLineCampaignAssignmentOutputSchemas,
                input,
                options,
            ),
            /**
             * Get Voice line profile assignment
             *
             * Gets the explicit additional-profile override for an owned Voice-capable line. A line following the project default returns 200 without profileId. Requires platforms:read bound to the path project.
             */
            getVoiceLineProfileAssignment: (input: Schemas.GetVoiceLineProfileAssignmentInput, options?: RequestOptions) => invokers.raw<Schemas.GetVoiceLineProfileAssignmentInput, Schemas.GetVoiceLineProfileAssignmentOutput>(
                "getVoiceLineProfileAssignment",
                Sdk.getVoiceLineProfileAssignment,
                Schemas.GetVoiceLineProfileAssignmentOutputSchemas,
                input,
                options,
            ),
            /**
             * Get Voice profile
             *
             * Gets one reusable Voice profile, including its optional inbound delivery state. Requires platforms:read bound to the path project.
             */
            getVoiceProfile: (input: Schemas.GetVoiceProfileInput, options?: RequestOptions) => invokers.raw<Schemas.GetVoiceProfileInput, Schemas.GetVoiceProfileOutput>(
                "getVoiceProfile",
                Sdk.getVoiceProfile,
                Schemas.GetVoiceProfileOutputSchemas,
                input,
                options,
            ),
            /**
             * Get WhatsApp Business account
             *
             * Gets the one WhatsApp Business Account this project has connected, with its number of live senders. Senders are resources and are listed by GET /platforms/resources?ability=whatsapp_business. The account is not a resource and carries no access token. Meta's retained numbers are listed separately by GET /platforms/whatsapp-business/account/phone-numbers. `subscribedAt` is absent until our app is attached to the account's webhooks. Requires the platforms:read permission bound to the project resource in the path.
             */
            getWhatsappBusinessAccount: (input: Schemas.GetWhatsappBusinessAccountInput, options?: RequestOptions) => invokers.raw<Schemas.GetWhatsappBusinessAccountInput, Schemas.GetWhatsappBusinessAccountOutput>(
                "getWhatsappBusinessAccount",
                Sdk.getWhatsappBusinessAccount,
                Schemas.GetWhatsappBusinessAccountOutputSchemas,
                input,
                options,
            ),
            /**
             * Get WhatsApp Business verification code
             *
             * Returns the latest six-digit WhatsApp Business ownership code received by SMS for an active Photon VOIP number, but only when its provider timestamp is strictly newer than the required receivedAfter boundary. receivedAfter must be an RFC 3339 timestamp between this request's arrival time and two minutes before it; once it expires, restart Meta's verification flow with a new boundary. A missing newer code is a retryable 404 with Retry-After: 2. Poll after 2, 4, 8, then 10 seconds, applying ±20% jitter and capping later intervals at 10 seconds. Stop when the original boundary is two minutes old. Responses are never cached. Requires the platforms:write permission bound to the project resource in the path.
             */
            getWhatsappBusinessVerificationCode: (input: Schemas.GetWhatsappBusinessVerificationCodeInput, options?: RequestOptions) => invokers.raw<Schemas.GetWhatsappBusinessVerificationCodeInput, Schemas.GetWhatsappBusinessVerificationCodeOutput>(
                "getWhatsappBusinessVerificationCode",
                Sdk.getWhatsappBusinessVerificationCode,
                Schemas.GetWhatsappBusinessVerificationCodeOutputSchemas,
                input,
                options,
            ),
            /**
             * Get WhatsApp line profile
             *
             * Reads what the dedicated WhatsApp line is set to show people: the project's agent profile, its own name, or nothing of the project, and in resolvedProfile the name and picture that gives it. A line is in project mode until another mode is set, including a line the project just got. A write is stored only once the line applied it. In project mode resolvedProfile is the agent profile as it is now, which the line takes on in the background, usually within minutes and up to 24 hours when the line has used its changes; when the agent profile can't be read, the request answers 503. Requires platforms:read bound to the path project.
             */
            getWhatsappLineProfile: (input: Schemas.GetWhatsappLineProfileInput, options?: RequestOptions) => invokers.raw<Schemas.GetWhatsappLineProfileInput, Schemas.GetWhatsappLineProfileOutput>(
                "getWhatsappLineProfile",
                Sdk.getWhatsappLineProfile,
                Schemas.GetWhatsappLineProfileOutputSchemas,
                input,
                options,
            ),
            /**
             * Get WhatsApp line profile picture
             *
             * Reads the custom picture of a line in custom mode. 404 when the line has none. Requires platforms:read bound to the path project.
             */
            getWhatsappLineProfilePicture: (input: Schemas.GetWhatsappLineProfilePictureInput, options?: RequestOptions) => invokers.raw<Schemas.GetWhatsappLineProfilePictureInput, Schemas.GetWhatsappLineProfilePictureOutput>(
                "getWhatsappLineProfilePicture",
                Sdk.getWhatsappLineProfilePicture,
                Schemas.GetWhatsappLineProfilePictureOutputSchemas,
                input,
                options,
            ),
            /**
             * Get WhatsApp shared line assignment
             *
             * Reads one WhatsApp shared line assignment. Requires the platforms:read permission bound to the project resource in the path.
             */
            getWhatsappSharedLineAssignment: (input: Schemas.GetWhatsappSharedLineAssignmentInput, options?: RequestOptions) => invokers.raw<Schemas.GetWhatsappSharedLineAssignmentInput, Schemas.GetWhatsappSharedLineAssignmentOutput>(
                "getWhatsappSharedLineAssignment",
                Sdk.getWhatsappSharedLineAssignment,
                Schemas.GetWhatsappSharedLineAssignmentOutputSchemas,
                input,
                options,
            ),
            /**
             * List email recommendations
             *
             * Reads Photon guidance from stored sending policies, sending setup and domain checks. Project and Organization restrictions repeat on each page of domain observations. Follow nextPageToken until it is absent; domainObservations describe only the current page. Recommendations are advisory reads, never permission to send or resume. Reputation-rate guidance and supplementary delivery advice are explicitly unavailable until their sources are integrated. An empty list does not indicate healthy reputation or resolved findings. Requires platforms:read for the path Project.
             */
            listEmailRecommendations: (input: Schemas.ListEmailRecommendationsInput, options?: RequestOptions) => invokers.raw<Schemas.ListEmailRecommendationsInput, Schemas.ListEmailRecommendationsOutput>(
                "listEmailRecommendations",
                Sdk.listEmailRecommendations,
                Schemas.ListEmailRecommendationsOutputSchemas,
                input,
                options,
            ),
            /**
             * List filtered verification codes
             *
             * Lists the verification codes Photon kept from this project's dedicated lines. Inbound messages that carry a one-time code are filtered before delivery; this is the record that they arrived, so a quiet line can be told apart from a broken one. It records the receiving line, its platform and when the code arrived — never the code itself. Each entry names the dedicated line (`resourceId`) that received it. Newest first, within an optional inclusive `receivedAfter`/`receivedBefore` window. A page may hold fewer than `pageSize` entries and still return a `nextPageToken`; only its absence means the end. Filter by `platform`; to read one line, use its own filtered-otp path. Requires the platforms:read permission bound to the project resource in the path.
             */
            listFilteredVerificationCodes: (input: Schemas.ListFilteredVerificationCodesInput, options?: RequestOptions) => invokers.raw<Schemas.ListFilteredVerificationCodesInput, Schemas.ListFilteredVerificationCodesOutput>(
                "listFilteredVerificationCodes",
                Sdk.listFilteredVerificationCodes,
                Schemas.ListFilteredVerificationCodesOutputSchemas,
                input,
                options,
            ),
            /**
             * List number area codes
             *
             * Lists current provider coverage for US local numbers, sorted and deduplicated. Coverage does not guarantee inventory carrying every required feature. New area-specific purchases must use a listed code; accepted purchases keep waiting if coverage later changes. Requires platforms:read for the path project.
             */
            listNumberAreaCodes: (input: Schemas.ListNumberAreaCodesInput, options?: RequestOptions) => invokers.raw<Schemas.ListNumberAreaCodesInput, Schemas.ListNumberAreaCodesOutput>(
                "listNumberAreaCodes",
                Sdk.listNumberAreaCodes,
                Schemas.ListNumberAreaCodesOutputSchemas,
                input,
                options,
            ),
            /**
             * List number countries
             *
             * Lists supported purchase countries independently of current provider inventory. Requires platforms:read for the path project.
             */
            listNumberCountries: (input: Schemas.ListNumberCountriesInput, options?: RequestOptions) => invokers.raw<Schemas.ListNumberCountriesInput, Schemas.ListNumberCountriesOutput>(
                "listNumberCountries",
                Sdk.listNumberCountries,
                Schemas.ListNumberCountriesOutputSchemas,
                input,
                options,
            ),
            /**
             * List operations
             *
             * Lists the project's operations using the same operation representation as creation and GET. The API includes detail.setupUrl only with platforms:write for this project. Results are oldest first — every provision and release it has ever asked for, including the ones still running. A resource only appears once it is real, so nothing half-built shows up in the resource list. Hosted email Inbox creations and releases are not listed here: poll each one at the Location its request returned. Filter by `resourceId` to get one resource's whole history, which for a pooled line is every tenure this project has had on it. `state` is comma-separated; `type` accepts one operation type and an absent filter means everything, including failed and cancelled operations. `endedAfter` keeps only operations that finished after that instant, so what failed or was withdrawn recently is one short page. Requires the platforms:read permission bound to the project resource in the path.
             */
            listOperations: (input: Schemas.ListOperationsInput, options?: RequestOptions) => invokers.raw<Schemas.ListOperationsInput, Schemas.ListOperationsOutput>(
                "listOperations",
                Sdk.listOperations,
                Schemas.ListOperationsOutputSchemas,
                input,
                options,
            ),
            /**
             * List project platforms
             *
             * Lists the platform types available to this project. Every project currently sees the same fixed public contract, answered in-process rather than forwarded, so the list survives an outage of the private service. The project binding exists so that answer can narrow per project without moving the route. Requires the platforms:read permission bound to the project resource in the path.
             */
            listProjectPlatforms: (input: Schemas.ListProjectPlatformsInput, options?: RequestOptions) => invokers.raw<Schemas.ListProjectPlatformsInput, Schemas.ListProjectPlatformsOutput>(
                "listProjectPlatforms",
                Sdk.listProjectPlatforms,
                Schemas.ListProjectPlatformsOutputSchemas,
                input,
                options,
            ),
            /**
             * List a line's filtered verification codes
             *
             * Lists the verification codes Photon kept from one dedicated line. Inbound messages that carry a one-time code are filtered before delivery; this is the record that they arrived, so a quiet line can be told apart from a broken one. It records the receiving line, its platform and when the code arrived — never the code itself. Each entry names the dedicated line (`resourceId`) that received it. Newest first, within an optional inclusive `receivedAfter`/`receivedBefore` window. A page may hold fewer than `pageSize` entries and still return a `nextPageToken`; only its absence means the end. Answers 404 unless the project holds the resource now. Codes from an earlier tenure stay in the project-wide list. Filter by `platform` — a dedicated line receives both iMessage and WhatsApp. Requires the platforms:read permission bound to the project resource in the path.
             */
            listResourceFilteredVerificationCodes: (input: Schemas.ListResourceFilteredVerificationCodesInput, options?: RequestOptions) => invokers.raw<Schemas.ListResourceFilteredVerificationCodesInput, Schemas.ListResourceFilteredVerificationCodesOutput>(
                "listResourceFilteredVerificationCodes",
                Sdk.listResourceFilteredVerificationCodes,
                Schemas.ListResourceFilteredVerificationCodesOutputSchemas,
                input,
                options,
            ),
            /**
             * List resources
             *
             * Lists the project's resources, oldest first, including retired ones unless `state` filters them out. Filter by `type`, by enabled `ability` and by comma-separated `state`. Lifecycle states are unallocated, active and retired; active means owned and non-retired, not provider-confirmed readiness. Every VoIP resource includes detail.activationState: activating or active, defaulting to active without owner-matched saved state. state=active includes numbers still activating. Requires the platforms:read permission bound to the project resource in the path.
             */
            listResources: (input: Schemas.ListResourcesInput, options?: RequestOptions) => invokers.raw<Schemas.ListResourcesInput, Schemas.ListResourcesOutput>(
                "listResources",
                Sdk.listResources,
                Schemas.ListResourcesOutputSchemas,
                input,
                options,
            ),
            /**
             * List Voice profiles
             *
             * Lists reusable Voice profiles in this project. Requires platforms:read bound to the path project.
             */
            listVoiceProfiles: (input: Schemas.ListVoiceProfilesInput, options?: RequestOptions) => invokers.raw<Schemas.ListVoiceProfilesInput, Schemas.ListVoiceProfilesOutput>(
                "listVoiceProfiles",
                Sdk.listVoiceProfiles,
                Schemas.ListVoiceProfilesOutputSchemas,
                input,
                options,
            ),
            /**
             * List WhatsApp account phone numbers
             *
             * Lists the connected WABA's phone numbers directly from Meta, including numbers whose Photon sender was disconnected. Ownership is photon for a number in this project's current Photon inventory and meta otherwise. Match a Photon SMS number by its E.164 phoneNumber and reuse its existing displayName when reconnecting. A null name is unavailable, not permission to choose a new name. A failed lookup returns an error rather than an empty list. Numbers are ordered by phoneNumberId and paged: follow nextPageToken until it is absent before concluding a number is not in the WABA. Requires platforms:read on the path project.
             */
            listWhatsappAccountPhoneNumbers: (input: Schemas.ListWhatsappAccountPhoneNumbersInput, options?: RequestOptions) => invokers.raw<Schemas.ListWhatsappAccountPhoneNumbersInput, Schemas.ListWhatsappAccountPhoneNumbersOutput>(
                "listWhatsappAccountPhoneNumbers",
                Sdk.listWhatsappAccountPhoneNumbers,
                Schemas.ListWhatsappAccountPhoneNumbersOutputSchemas,
                input,
                options,
            ),
            /**
             * List WhatsApp shared line assignments
             *
             * Lists the project's WhatsApp shared line assignments, oldest first. Released assignments are excluded unless includeReleased is set. Requires the platforms:read permission bound to the project resource in the path.
             */
            listWhatsappSharedLineAssignments: (input: Schemas.ListWhatsappSharedLineAssignmentsInput, options?: RequestOptions) => invokers.raw<Schemas.ListWhatsappSharedLineAssignmentsInput, Schemas.ListWhatsappSharedLineAssignmentsOutput>(
                "listWhatsappSharedLineAssignments",
                Sdk.listWhatsappSharedLineAssignments,
                Schemas.ListWhatsappSharedLineAssignmentsOutputSchemas,
                input,
                options,
            ),
            /**
             * Provision dedicated iMessage line
             *
             * Claims one dedicated iMessage line for the project and enables iMessage on it. Always answers 202 with an operation: dedicated lines are allocated from available capacity, and unavailable capacity causes a wait rather than a failure — this can legitimately stay `running` for hours, which is exactly why the response is a handle to poll rather than a number. The project's messaging subscription must grant the dedicated iMessage lines entitlement (`imessage_dedicated_lines.can_purchase`), and that is checked before capacity is reserved. The line's own charge starts when a line is claimed; the subscription that grants the entitlement bills on its own terms, which cancelling a request does not change. Waiting requests are served first come, first served. One that is still waiting is cancelled with a `reason` if the project is deleted (`project_deleted`) or its plan stops selling dedicated lines (`entitlement_lost`); while the payer is restricted for overdue payment it keeps waiting. If you no longer want to wait, POST to the operation's cancel endpoint, which charges nothing for the line. Idempotency-Key is optional and permanent when supplied (retained permanently, exceeding the 24-hour non-sliding minimum): repeating it returns the same operation forever, and a further line needs a new key or no key, including while others are still waiting. An optional promotionCode is checked and claimed here, before the request waits for a line: a code that can't be used answers 409 PROMOTION_CODE_REJECTED and starts nothing. Requires the platforms:write permission bound to the project resource in the path. If the operation fails, its `error` is the problem of one of these codes: `CHARGE_REFUSED`, `ENTERPRISE_PLAN_REQUIRED`.
             */
            provisionImessageDedicatedLine: (input: Schemas.ProvisionImessageDedicatedLineInput, options?: RequestOptions) => invokers.raw<Schemas.ProvisionImessageDedicatedLineInput, Schemas.ProvisionImessageDedicatedLineOutput>(
                "provisionImessageDedicatedLine",
                Sdk.provisionImessageDedicatedLine,
                Schemas.ProvisionImessageDedicatedLineOutputSchemas,
                input,
                options,
            ),
            /**
             * Provision dedicated WhatsApp line
             *
             * Provisions one dedicated WhatsApp line with WhatsApp and shared Voice enabled. Dedicated WhatsApp lines are offered only to organizations Photon has enabled for them; for any other organization this answers 403 WHATSAPP_PERSONAL_NOT_AVAILABLE before the plan is checked, and starts nothing. It attaches to an eligible iMessage line the project already owns when possible so both products keep the same number; otherwise it claims healthy, available WhatsApp-capable dedicated-line inventory. Always answers 202, because waiting when no inventory is available is not a failure. The product opens its own charge period after the abilities are enabled; Voice has no separate charge. Waiting requests are served first come, first served, and are cancelled with a `reason` exactly as for a dedicated iMessage line. Cancel the returned operation to stop waiting. An optional promotionCode is checked and claimed here, before the request waits for a line: a code that can't be used answers 409 PROMOTION_CODE_REJECTED and starts nothing. Idempotency-Key is optional and permanent when supplied (retained permanently, exceeding the 24-hour non-sliding minimum): repeating it returns the same operation forever. If the operation fails, its `error` is the problem of one of these codes: `CHARGE_REFUSED`, `ENTERPRISE_PLAN_REQUIRED`.
             */
            provisionWhatsappDedicatedLine: (input: Schemas.ProvisionWhatsappDedicatedLineInput, options?: RequestOptions) => invokers.raw<Schemas.ProvisionWhatsappDedicatedLineInput, Schemas.ProvisionWhatsappDedicatedLineOutput>(
                "provisionWhatsappDedicatedLine",
                Sdk.provisionWhatsappDedicatedLine,
                Schemas.ProvisionWhatsappDedicatedLineOutputSchemas,
                input,
                options,
            ),
            /**
             * Purchase SMS number
             *
             * Buys one US local number from the provider and records it as a resource with SMS enabled. Requires countryCode (US) and accepts an optional three-digit geographic areaCode. The server selects an exact matching number. While inventory is empty the operation keeps searching, and the caller can cancel it until ordering begins; a search still empty one minute after the operation was created fails it with `NUMBER_INVENTORY_UNAVAILABLE`. Always answers 202 with an operation: the work runs behind the response, and the Location points at the operation to poll. New area-specific requests must appear in current provider coverage; discover it with GET /sms/numbers/area-codes?countryCode=US. Coverage and subscription checks run before operation creation. Billing follows delivery. Replays return the original operation without checking current coverage. Idempotency-Key is optional and permanent when supplied (retained permanently, exceeding the 24-hour non-sliding minimum): repeating it returns the same operation forever, never a second number. A further number needs a new key or no key, including while others are still running. An optional promotionCode is redeemed with the number's charge, which follows delivery: a code billing refuses hands the number back, and its release operation carries the refusal (`reason` `charge_refused`, with `detail.chargeRefusal` `{ code: "promotion_code_rejected", detail: <why> }`). Requires the platforms:write permission bound to the project resource in the path. If the operation fails, its `error` is the problem of one of these codes: `ENTITLEMENT_REQUIRED`, `NUMBER_INVENTORY_UNAVAILABLE`, `NUMBER_ORDER_FAILED`, `NUMBER_ORDER_RECONCILIATION_REQUIRED`, `NUMBER_SEARCH_FAILED`.
             */
            purchaseSmsNumber: (input: Schemas.PurchaseSmsNumberInput, options?: RequestOptions) => invokers.raw<Schemas.PurchaseSmsNumberInput, Schemas.PurchaseSmsNumberOutput>(
                "purchaseSmsNumber",
                Sdk.purchaseSmsNumber,
                Schemas.PurchaseSmsNumberOutputSchemas,
                input,
                options,
            ),
            /**
             * Release dedicated iMessage line
             *
             * Removes only iMessage from one dedicated line. Shared Voice is removed only when WhatsApp is absent; if WhatsApp remains, Voice, the resource, ownership, and phone number are preserved. Usually finishes inside this request and answers 200; a slow workflow answers 202 with an operation to poll. Takes no Idempotency-Key because the open iMessage charge period identifies this product tenure. If the operation fails, its `error` is the problem of one of these codes: `RESOURCE_NOT_FOUND`.
             */
            releaseImessageDedicatedLine: (input: Schemas.ReleaseImessageDedicatedLineInput, options?: RequestOptions) => invokers.raw<Schemas.ReleaseImessageDedicatedLineInput, Schemas.ReleaseImessageDedicatedLineOutput>(
                "releaseImessageDedicatedLine",
                Sdk.releaseImessageDedicatedLine,
                Schemas.ReleaseImessageDedicatedLineOutputSchemas,
                input,
                options,
            ),
            /**
             * Release resource
             *
             * Gives one resource back, whatever it is. What that means is the resource's own business: an SMS number goes back to the provider and is retired, a dedicated iMessage line goes back to the shared pool and stays in existence for someone else to claim. Either way the provider is contacted first where there is one, then a single transaction disables every ability, ends the project's hold and closes the charge period — so a provider that refuses leaves the resource exactly as it was, still owned and still billed. A WhatsApp Business sender is the exception: Meta never holds its release. A number on a Photon VoIP line is deregistered as a best effort, tried up to three times, a second or two apart, only while the failure is temporary; a number the customer brought is not sent to Meta at all; the sender is retired either way, and the number stays in the customer's WhatsApp Business Account. Usually finishes inside this request and answers 200; if the provider is slow it answers 202 and the Location points at the operation to poll. The decrement runs behind the answer either way, so the resource is gone when you are told it is. Takes no Idempotency-Key — releasing the same resource twice is the same request. Releasing one that is already gone answers 404. A hosted email Inbox answers 409 EMAIL_INBOX_ROUTE_REQUIRED: delete it with DELETE /v1/projects/{projectId}/platforms/email/inboxes/{inboxId}. Requires the platforms:write permission bound to the project resource in the path. If the operation fails, its `error` is the problem of one of these codes: `EMAIL_DOMAIN_RELEASE_FAILED`, `NUMBER_RELEASE_FAILED`, `RESOURCE_NOT_FOUND`, `TELEGRAM_RELEASE_FAILED`, `WHATSAPP_SENDER_RELEASE_FAILED`.
             */
            releaseResource: (input: Schemas.ReleaseResourceInput, options?: RequestOptions) => invokers.raw<Schemas.ReleaseResourceInput, Schemas.ReleaseResourceOutput>(
                "releaseResource",
                Sdk.releaseResource,
                Schemas.ReleaseResourceOutputSchemas,
                input,
                options,
            ),
            /**
             * Release dedicated WhatsApp line
             *
             * Removes only WhatsApp from one dedicated line. Shared Voice is removed only when iMessage is absent; if iMessage remains, Voice, the resource, ownership, and phone number are preserved. Usually finishes inside this request and answers 200; a slow workflow answers 202 with an operation to poll. Takes no Idempotency-Key because the open WhatsApp charge period identifies this product tenure. If the operation fails, its `error` is the problem of one of these codes: `RESOURCE_NOT_FOUND`.
             */
            releaseWhatsappDedicatedLine: (input: Schemas.ReleaseWhatsappDedicatedLineInput, options?: RequestOptions) => invokers.raw<Schemas.ReleaseWhatsappDedicatedLineInput, Schemas.ReleaseWhatsappDedicatedLineOutput>(
                "releaseWhatsappDedicatedLine",
                Sdk.releaseWhatsappDedicatedLine,
                Schemas.ReleaseWhatsappDedicatedLineOutputSchemas,
                input,
                options,
            ),
            /**
             * Release WhatsApp shared line assignment
             *
             * Releases a WhatsApp shared line assignment, freeing its seat for reassignment. The row is retained for audit and returned with releasedAt set, so repeating the call is safe. Requires the platforms:write permission bound to the project resource in the path.
             */
            releaseWhatsappSharedLineAssignment: (input: Schemas.ReleaseWhatsappSharedLineAssignmentInput, options?: RequestOptions) => invokers.raw<Schemas.ReleaseWhatsappSharedLineAssignmentInput, Schemas.ReleaseWhatsappSharedLineAssignmentOutput>(
                "releaseWhatsappSharedLineAssignment",
                Sdk.releaseWhatsappSharedLineAssignment,
                Schemas.ReleaseWhatsappSharedLineAssignmentOutputSchemas,
                input,
                options,
            ),
            /**
             * Remove WhatsApp line profile picture
             *
             * Removes the custom picture and keeps the name, and answers once the line applied it, within about 20 seconds, with the same failures as setting the profile. If-Match compares the picture's entity-tag; a line with no picture has none, so a removal with If-Match then answers 412, even while another change to the line is pending. Without If-Match a removal succeeds at once when there is no picture, unless another change to the line is pending (409). Requires platforms:write bound to the path project.
             */
            removeWhatsappLineProfilePicture: (input: Schemas.RemoveWhatsappLineProfilePictureInput, options?: RequestOptions) => invokers.raw<Schemas.RemoveWhatsappLineProfilePictureInput, Schemas.RemoveWhatsappLineProfilePictureOutput>(
                "removeWhatsappLineProfilePicture",
                Sdk.removeWhatsappLineProfilePicture,
                Schemas.RemoveWhatsappLineProfilePictureOutputSchemas,
                input,
                options,
            ),
            /**
             * Rotate Voice outbound credential
             *
             * Rotates a SIP profile's outbound credential when expectedVersion matches. The profileId may identify the default or an additional profile. Normal rotation gives the previous credential one hour of grace; emergency rotation gives none. The new password is returned once and is never recoverable: an idempotent replay returns null for password, so if the initial response is lost the client must call this endpoint again with a new Idempotency-Key and the current expectedVersion to mint a new password. Idempotency-Key is optional and retained permanently per project and operation (exceeding the 24-hour non-sliding minimum). Requires platforms:write bound to the path project.
             */
            rotateVoiceProfileOutboundCredential: (input: Schemas.RotateVoiceProfileOutboundCredentialInput, options?: RequestOptions) => invokers.raw<Schemas.RotateVoiceProfileOutboundCredentialInput, Schemas.RotateVoiceProfileOutboundCredentialOutput>(
                "rotateVoiceProfileOutboundCredential",
                Sdk.rotateVoiceProfileOutboundCredential,
                Schemas.RotateVoiceProfileOutboundCredentialOutputSchemas,
                input,
                options,
            ),
            /**
             * Set iMessage fallback message
             *
             * Replaces the project's fallback message, which every dedicated line of the project uses. Turning it on needs a message; turning it off keeps the message you send, and `null` removes it. Each line picks up its setting on its own schedule, so a change takes effect within minutes rather than at once. Writing the current value changes nothing, so a repeated request needs no Idempotency-Key. The fallback message is offered only to organizations Photon has enabled for it; for any other organization this answers 403 IMESSAGE_FALLBACK_MESSAGE_NOT_AVAILABLE. Requires platforms:write bound to the path project.
             */
            setImessageFallbackMessage: (input: Schemas.SetImessageFallbackMessageInput, options?: RequestOptions) => invokers.raw<Schemas.SetImessageFallbackMessageInput, Schemas.SetImessageFallbackMessageOutput>(
                "setImessageFallbackMessage",
                Sdk.setImessageFallbackMessage,
                Schemas.SetImessageFallbackMessageOutputSchemas,
                input,
                options,
            ),
            /**
             * Set iMessage profile sharing
             *
             * Turns automatic sharing of the iMessage contact profile on or off for the project's dedicated lines. Lines in none mode and shared lines never share. Writing the current value changes nothing, so a repeated request needs no Idempotency-Key. The setting does not change any line's resourceVersion. Requires platforms:write bound to the path project.
             */
            setImessageProfileSharing: (input: Schemas.SetImessageProfileSharingInput, options?: RequestOptions) => invokers.raw<Schemas.SetImessageProfileSharingInput, Schemas.SetImessageProfileSharingOutput>(
                "setImessageProfileSharing",
                Sdk.setImessageProfileSharing,
                Schemas.SetImessageProfileSharingOutputSchemas,
                input,
                options,
            ),
            /**
             * Set WhatsApp line profile
             *
             * Sets what the dedicated WhatsApp line shows people, and answers once the line applied it, within about 20 seconds. Project and none remove the custom name and picture. Writing the current setting, such as project to a line that is still in project mode, changes nothing and answers at once, unless another change to the line is pending (409). The line takes at most one change an hour and three in 24 hours, counting changes Photon makes itself, such as an agent profile change reaching a line in project mode: without one left the request answers 429 with Retry-After. 502 when the line refused the change or confirmed only part of it: after a refusal the line is unchanged and the line's change may be used, and after a partial change Photon checks what the line shows and puts it right; either way a repeat starts a new change and can answer 429. 503 when Photon couldn't put the change on the line right now; the line is unchanged. 409 with Retry-After while another change to the line is being applied, even to a write that would change nothing. 504 when the line did not confirm the change in time: nothing is stored until it does, and repeating the request joins the change while it is still being applied; once the change has ended, Photon checks what the line shows and puts it right, and a repeat starts a new change. A write that sets project, or one with If-Match to a line in project mode, reads the agent profile before it compares If-Match; when it can't be read, the request answers 503 and changes nothing. Requires platforms:write bound to the path project.
             */
            setWhatsappLineProfile: (input: Schemas.SetWhatsappLineProfileInput, options?: RequestOptions) => invokers.raw<Schemas.SetWhatsappLineProfileInput, Schemas.SetWhatsappLineProfileOutput>(
                "setWhatsappLineProfile",
                Sdk.setWhatsappLineProfile,
                Schemas.SetWhatsappLineProfileOutputSchemas,
                input,
                options,
            ),
            /**
             * Unassign SMS line campaign
             *
             * Any project writer, including a scoped API key, may detach the campaign. The number and campaign remain owned. Requires expectedVersion. Local eligibility is blocked immediately; provider detachment runs asynchronously. If the operation fails, its `error` is the problem of one of these codes: `SMS_CAMPAIGN_PROVIDER_REJECTED`, `SMS_CAMPAIGN_RECONCILIATION_REQUIRED`, `SMS_CAMPAIGN_REVOKED`.
             */
            unassignSmsLineCampaign: (input: Schemas.UnassignSmsLineCampaignInput, options?: RequestOptions) => invokers.raw<Schemas.UnassignSmsLineCampaignInput, Schemas.UnassignSmsLineCampaignOutput>(
                "unassignSmsLineCampaign",
                Sdk.unassignSmsLineCampaign,
                Schemas.UnassignSmsLineCampaignOutputSchemas,
                input,
                options,
            ),
            /**
             * Unassign Voice line profile
             *
             * Removes a line's explicit override when the resource version matches so the line follows the project default. Profiles and the pstn_voice ability are unchanged. Requires platforms:write bound to the path project.
             */
            unassignVoiceLineProfile: (input: Schemas.UnassignVoiceLineProfileInput, options?: RequestOptions) => invokers.raw<Schemas.UnassignVoiceLineProfileInput, Schemas.UnassignVoiceLineProfileOutput>(
                "unassignVoiceLineProfile",
                Sdk.unassignVoiceLineProfile,
                Schemas.UnassignVoiceLineProfileOutputSchemas,
                input,
                options,
            ),
            /**
             * Update default Voice profile
             *
             * Patches the default profile's protocol or mediaEncryption when expectedVersion matches. Omitted fields are preserved. Its server-assigned name is immutable, and directional configuration addresses the profile by the id this resource returns. Requires platforms:write bound to the path project.
             */
            updateDefaultVoiceProfile: (input: Schemas.UpdateDefaultVoiceProfileInput, options?: RequestOptions) => invokers.raw<Schemas.UpdateDefaultVoiceProfileInput, Schemas.UpdateDefaultVoiceProfileOutput>(
                "updateDefaultVoiceProfile",
                Sdk.updateDefaultVoiceProfile,
                Schemas.UpdateDefaultVoiceProfileOutputSchemas,
                input,
                options,
            ),
            /**
             * Update Voice profile
             *
             * Patches an additional profile's name, protocol, or mediaEncryption when expectedVersion matches. Omitted fields are preserved. The default profile's metadata changes only through PATCH /v1/projects/{projectId}/platforms/voice/profiles/default, so a name, protocol, or mediaEncryption patch addressed to its profileId is refused with 409. Directional configuration is managed through the profile's inbound and outbound endpoints. Requires platforms:write bound to the path project.
             */
            updateVoiceProfile: (input: Schemas.UpdateVoiceProfileInput, options?: RequestOptions) => invokers.raw<Schemas.UpdateVoiceProfileInput, Schemas.UpdateVoiceProfileOutput>(
                "updateVoiceProfile",
                Sdk.updateVoiceProfile,
                Schemas.UpdateVoiceProfileOutputSchemas,
                input,
                options,
            ),
            /**
             * Update Voice inbound configuration
             *
             * Updates selected fields of a profile's inbound destination when the shared profile version matches. The profileId may identify the default or an additional profile. At least one of destinationUri or credentials is required. Credential omission preserves destination authentication, null removes it, and an object replaces it atomically. A request whose fields all match what is stored changes nothing and keeps the profile version. Requires platforms:write bound to the path project.
             */
            updateVoiceProfileInbound: (input: Schemas.UpdateVoiceProfileInboundInput, options?: RequestOptions) => invokers.raw<Schemas.UpdateVoiceProfileInboundInput, Schemas.UpdateVoiceProfileInboundOutput>(
                "updateVoiceProfileInbound",
                Sdk.updateVoiceProfileInbound,
                Schemas.UpdateVoiceProfileInboundOutputSchemas,
                input,
                options,
            ),
            /**
             * Update Voice outbound authentication
             *
             * Changes a SIP profile's outbound Digest algorithm when expectedVersion matches. The profileId may identify the default or an additional profile. This policy-only change preserves the password, username, and any previous-password grace deadline. SHA-256 is recommended; MD5 is a weaker legacy option. Returns non-secret outbound metadata and the profile version. Requires platforms:write bound to the path project.
             */
            updateVoiceProfileOutboundAuthentication: (input: Schemas.UpdateVoiceProfileOutboundAuthenticationInput, options?: RequestOptions) => invokers.raw<Schemas.UpdateVoiceProfileOutboundAuthenticationInput, Schemas.UpdateVoiceProfileOutboundAuthenticationOutput>(
                "updateVoiceProfileOutboundAuthentication",
                Sdk.updateVoiceProfileOutboundAuthentication,
                Schemas.UpdateVoiceProfileOutboundAuthenticationOutputSchemas,
                input,
                options,
            ),
        },
        /**
         * Add a Space participant
         *
         * Adds a Project User to a Space that supports participant management. Returns 204 when the User already participates, or an empty 202 when accepted.
         */
        addSpaceParticipant: (input: Schemas.AddSpaceParticipantInput, options?: RequestOptions) => invokers.raw<Schemas.AddSpaceParticipantInput, Schemas.AddSpaceParticipantOutput>(
            "addSpaceParticipant",
            Sdk.addSpaceParticipant,
            Schemas.AddSpaceParticipantOutputSchemas,
            input,
            options,
        ),
        /**
         * Count Messages
         *
         * Counts matching Messages before pagination. Delivery updates do not add Messages; results are eventually consistent.
         */
        countMessages: (input: Schemas.CountMessagesInput, options?: RequestOptions) => invokers.raw<Schemas.CountMessagesInput, Schemas.CountMessagesOutput>(
            "countMessages",
            Sdk.countMessages,
            Schemas.CountMessagesOutputSchemas,
            input,
            options,
        ),
        /**
         * Count Spaces
         *
         * Counts distinct Spaces matching the list filters; multiple matching Messages count once. Results are eventually consistent.
         */
        countSpaces: (input: Schemas.CountSpacesInput, options?: RequestOptions) => invokers.raw<Schemas.CountSpacesInput, Schemas.CountSpacesOutput>(
            "countSpaces",
            Sdk.countSpaces,
            Schemas.CountSpacesOutputSchemas,
            input,
            options,
        ),
        /**
         * Count Users
         *
         * Counts distinct Users matching the list filters, including incoming senders or outgoing recipients selected by Message filters. Results are eventually consistent.
         */
        countUsers: (input: Schemas.CountUsersInput, options?: RequestOptions) => invokers.raw<Schemas.CountUsersInput, Schemas.CountUsersOutput>(
            "countUsers",
            Sdk.countUsers,
            Schemas.CountUsersOutputSchemas,
            input,
            options,
        ),
        /**
         * Create trace export destination
         *
         * Creates a trace export destination for the project, up to 5 destinations per project with unique names. Supplied headers are write-only and encrypted at rest; responses return only sorted lowercase header names. Supply an optional Idempotency-Key to retry the same request in this project. The original result is retained for 24 hours from completion, without extending the window on replay.
         */
        createDeveloperOtelExportDestination: (input: Schemas.CreateDeveloperOtelExportDestinationInput, options?: RequestOptions) => invokers.raw<Schemas.CreateDeveloperOtelExportDestinationInput, Schemas.CreateDeveloperOtelExportDestinationOutput>(
            "createDeveloperOtelExportDestination",
            Sdk.createDeveloperOtelExportDestination,
            Schemas.CreateDeveloperOtelExportDestinationOutputSchemas,
            input,
            options,
        ),
        /**
         * Create or get a Space
         *
         * Creates or returns a project Space. When supplied, Idempotency-Key binds the project, platform, unordered initial User IDs, explicit actorId (when provided), and initial group name (when provided) for at least 24 hours after workflow completion; omitting it starts an independent request. Concurrent matching requests join the same operation; conflicting reuse returns 422 immediately, including while in flight. A new email key creates a new thread; direct Spaces and SMS groups converge by participants. Every creation and successful replay requires at least one currently project-owned Agent, or for iMessage a shared-line Agent in a direct Space whose peer has an active Assignment of this project on that line. When actorId is omitted, Photon infers the executing Agent line from the Space participants, selecting the earliest-created project line when multiple lines participate. Optional name applies only when creating a new group Space on platforms that declare creation-time naming; direct Spaces and platforms without creation-time naming reject name with OPERATION_UNAVAILABLE. For iMessage, an existing exact match is reused; otherwise the selected dedicated phone Agent creates the native direct chat or group. Multiple matching native groups return SPACE_AMBIGUOUS; incomplete group membership cannot establish an exact match. Replays return 200 and the current stored Space, with Idempotent-Replayed: true. A timeout does not cancel accepted work: retry the same key and input when Idempotency-Key was supplied; retrying without one starts a new request.
         */
        createOrGetSpace: (input: Schemas.CreateOrGetSpaceInput, options?: RequestOptions) => invokers.raw<Schemas.CreateOrGetSpaceInput, Schemas.CreateOrGetSpaceOutput>(
            "createOrGetSpace",
            Sdk.createOrGetSpace,
            Schemas.CreateOrGetSpaceOutputSchemas,
            input,
            options,
        ),
        /**
         * Create or get a User
         *
         * Creates or reconciles a User by normalized handle. WhatsApp and iMessage phone classification uses line allocation and project ownership; New iMessage email handles start as Human without lookup; existing email identities retain their producer-observed classification and ownership. WhatsApp Business uses project ownership. These three platforms perform no provider profile or enrichment fetch. Shared Agents expose type=shared without ownership IDs; dedicated Agents expose resourceId for this project or pairwise managedBy for another project. Dedicated lines without an active owner are unavailable. SMS retains its existing ownership and phone number enrichment behavior. Email retains domain ownership resolution, lowercase ASCII domains and case-preserved local parts. Dependency failures fail before classification writes. The natural identity is the project path ID, platform, and handle. Retrying after a committed creation whose response was lost returns the same User with 200 rather than replaying 201.
         */
        createOrGetUser: (input: Schemas.CreateOrGetUserInput, options?: RequestOptions) => invokers.raw<Schemas.CreateOrGetUserInput, Schemas.CreateOrGetUserOutput>(
            "createOrGetUser",
            Sdk.createOrGetUser,
            Schemas.CreateOrGetUserOutputSchemas,
            input,
            options,
        ),
        /**
         * Create project API key
         *
         * Creates a key bound to the selected project using the supplied name, permissions and optional expiry. The secret is returned only in the initial 201 response; idempotent replays within the non-sliding 24-hour Idempotency-Key retention window return 201 with secret set to null and Idempotent-Replayed: true, and a client that lost the first response must recreate the key because other reads never return it. Store it securely. The key is scoped to this project and does not grant account-level access.
         */
        createProjectApiKey: (input: Schemas.CreateProjectApiKeyInput, options?: RequestOptions) => invokers.raw<Schemas.CreateProjectApiKeyInput, Schemas.CreateProjectApiKeyOutput>(
            "createProjectApiKey",
            Sdk.createProjectApiKey,
            Schemas.CreateProjectApiKeyOutputSchemas,
            input,
            options,
        ),
        /**
         * Create webhook destination
         *
         * Creates a webhook destination for the selected project using its URL, payload API version, event selection and other documented settings. The initial 201 response includes the signing secret once, never in destination reads; store it securely for signature verification. Completed Idempotency-Key outcomes are retained for at least 24 hours from completion without extending expiry on retries: a retry with the same optional Idempotency-Key and request body within that window returns 201 with signingSecret set to null and Idempotent-Replayed: true without creating a second destination, and if the initial response is lost you must rotate the signing secret or recreate the destination. The API version must be selectable and selected event types must belong to that version's catalog.
         */
        createWebhookDestination: (input: Schemas.CreateWebhookDestinationInput, options?: RequestOptions) => invokers.raw<Schemas.CreateWebhookDestinationInput, Schemas.CreateWebhookDestinationOutput>(
            "createWebhookDestination",
            Sdk.createWebhookDestination,
            Schemas.CreateWebhookDestinationOutputSchemas,
            input,
            options,
        ),
        /**
         * Delete project
         *
         * Deletes the identified project using a credential authorized for project management, and returns no body. The project is unavailable as soon as this succeeds, and deleting it again also succeeds. Cleanup of what the project used continues afterwards; use getProjectClosureStatus with the organization and project identifiers to read its progress. A project API key is not an accepted credential for this operation.
         */
        delete: (input: Schemas.DeleteProjectInput, options?: RequestOptions) => invokers.raw<Schemas.DeleteProjectInput, Schemas.DeleteProjectOutput>(
            "deleteProject",
            Sdk.deleteProject,
            Schemas.DeleteProjectOutputSchemas,
            input,
            options,
        ),
        /**
         * Delete trace export destination
         *
         * Permanently deletes a trace export destination owned by the project.
         */
        deleteDeveloperOtelExportDestination: (input: Schemas.DeleteDeveloperOtelExportDestinationInput, options?: RequestOptions) => invokers.raw<Schemas.DeleteDeveloperOtelExportDestinationInput, Schemas.DeleteDeveloperOtelExportDestinationOutput>(
            "deleteDeveloperOtelExportDestination",
            Sdk.deleteDeveloperOtelExportDestination,
            Schemas.DeleteDeveloperOtelExportDestinationOutputSchemas,
            input,
            options,
        ),
        /**
         * Delete a Message
         *
         * Deletes an outbound Message or withdraws an outbound reaction or poll vote sent by a Project Agent line. Returns 204 when already deleted, or an empty 202 when accepted for asynchronous execution.
         */
        deleteMessage: (input: Schemas.DeleteMessageInput, options?: RequestOptions) => invokers.raw<Schemas.DeleteMessageInput, Schemas.DeleteMessageOutput>(
            "deleteMessage",
            Sdk.deleteMessage,
            Schemas.DeleteMessageOutputSchemas,
            input,
            options,
        ),
        /**
         * Delete webhook destination
         *
         * Deletes the selected project's destination and returns its stable tombstone. Repeated deletion returns the deletion representation. This operation removes the destination configuration; it is separate from disabling a destination through an update.
         */
        deleteWebhookDestination: (input: Schemas.DeleteWebhookDestinationInput, options?: RequestOptions) => invokers.raw<Schemas.DeleteWebhookDestinationInput, Schemas.DeleteWebhookDestinationOutput>(
            "deleteWebhookDestination",
            Sdk.deleteWebhookDestination,
            Schemas.DeleteWebhookDestinationOutputSchemas,
            input,
            options,
        ),
        /**
         * Download attachment
         *
         * Downloads an Attachment's bytes. If unavailable after fifteen seconds, returns ATTACHMENT_NOT_READY with Retry-After: 5.
         */
        downloadAttachment: (input: Schemas.DownloadAttachmentInput, options?: RequestOptions) => invokers.raw<Schemas.DownloadAttachmentInput, Schemas.DownloadAttachmentOutput>(
            "downloadAttachment",
            Sdk.downloadAttachment,
            Schemas.DownloadAttachmentOutputSchemas,
            input,
            options,
        ),
        /**
         * Get project
         *
         * Returns the identified project's settings for an authorized caller. The credential must be allowed to access that project; possession of an unrelated project's key does not provide access. Missing and deleted projects are reported through the documented error responses.
         */
        get: (input: Schemas.GetProjectInput, options?: RequestOptions) => invokers.raw<Schemas.GetProjectInput, Schemas.GetProjectOutput>(
            "getProject",
            Sdk.getProject,
            Schemas.GetProjectOutputSchemas,
            input,
            options,
        ),
        /**
         * Get attachment
         *
         * Returns an Attachment's metadata. Use the content endpoint to download its bytes. If its metadata is unavailable after fifteen seconds, returns ATTACHMENT_NOT_READY with Retry-After: 5.
         */
        getAttachment: (input: Schemas.GetAttachmentInput, options?: RequestOptions) => invokers.raw<Schemas.GetAttachmentInput, Schemas.GetAttachmentOutput>(
            "getAttachment",
            Sdk.getAttachment,
            Schemas.GetAttachmentOutputSchemas,
            input,
            options,
        ),
        /**
         * Get trace export destination
         *
         * Returns one trace export destination owned by the project. Header values are never returned.
         */
        getDeveloperOtelExportDestination: (input: Schemas.GetDeveloperOtelExportDestinationInput, options?: RequestOptions) => invokers.raw<Schemas.GetDeveloperOtelExportDestinationInput, Schemas.GetDeveloperOtelExportDestinationOutput>(
            "getDeveloperOtelExportDestination",
            Sdk.getDeveloperOtelExportDestination,
            Schemas.GetDeveloperOtelExportDestinationOutputSchemas,
            input,
            options,
        ),
        /**
         * Get the Developer OTel query schema
         *
         * Returns the logical tables and columns the advanced query endpoint can read, together with the supported SQL capabilities and request limits. Callers, especially agents, should read this schema instead of guessing column names.
         */
        getDeveloperOtelQuerySchema: (input: Schemas.GetDeveloperOtelQuerySchemaInput, options?: RequestOptions) => invokers.raw<Schemas.GetDeveloperOtelQuerySchemaInput, Schemas.GetDeveloperOtelQuerySchemaOutput>(
            "getDeveloperOtelQuerySchema",
            Sdk.getDeveloperOtelQuerySchema,
            Schemas.GetDeveloperOtelQuerySchemaOutputSchemas,
            input,
            options,
        ),
        /**
         * Get a Developer trace
         *
         * Returns the complete Project-visible stored OTLP trace without rewriting Span fields or attributes.
         */
        getDeveloperTrace: (input: Schemas.GetDeveloperTraceInput, options?: RequestOptions) => invokers.raw<Schemas.GetDeveloperTraceInput, Schemas.GetDeveloperTraceOutput>(
            "getDeveloperTrace",
            Sdk.getDeveloperTrace,
            Schemas.GetDeveloperTraceOutputSchemas,
            input,
            options,
        ),
        /**
         * Get the Events SQL schema
         *
         * Returns the SQL schema of the change history tables (message_events, space_events, user_events, call_events), supported queries, and limits for the selected API version.
         */
        getEventQuerySchema: (input: Schemas.GetEventQuerySchemaInput, options?: RequestOptions) => invokers.raw<Schemas.GetEventQuerySchemaInput, Schemas.GetEventQuerySchemaOutput>(
            "getEventQuerySchema",
            Sdk.getEventQuerySchema,
            Schemas.GetEventQuerySchemaOutputSchemas,
            input,
            options,
        ),
        /**
         * Get a Message
         *
         * Returns one stored Message by canonical Photon Message ID on any supported contract platform. The globally unique Message ID is resolved within the authorized Project. Unsupported platform Messages are outside this collection and return MESSAGE_NOT_FOUND.
         */
        getMessage: (input: Schemas.GetMessageInput, options?: RequestOptions) => invokers.raw<Schemas.GetMessageInput, Schemas.GetMessageOutput>(
            "getMessage",
            Sdk.getMessage,
            Schemas.GetMessageOutputSchemas,
            input,
            options,
        ),
        /**
         * Get project API key
         *
         * Returns the identified key on the selected project. Revoked and expired keys are returned too: revokedAt and expiresAt tell them apart from a live key. The response contains key metadata and permissions, never the secret value.
         */
        getProjectApiKey: (input: Schemas.GetProjectApiKeyInput, options?: RequestOptions) => invokers.raw<Schemas.GetProjectApiKeyInput, Schemas.GetProjectApiKeyOutput>(
            "getProjectApiKey",
            Sdk.getProjectApiKey,
            Schemas.GetProjectApiKeyOutputSchemas,
            input,
            options,
        ),
        /**
         * Get a Space
         *
         * Returns one stored Space by canonical Photon Space ID. A Space of a kind its platform does not support returns OPERATION_UNAVAILABLE.
         */
        getSpace: (input: Schemas.GetSpaceInput, options?: RequestOptions) => invokers.raw<Schemas.GetSpaceInput, Schemas.GetSpaceOutput>(
            "getSpace",
            Sdk.getSpace,
            Schemas.GetSpaceOutputSchemas,
            input,
            options,
        ),
        /**
         * Get a Space participant
         *
         * Returns one User participating in the Space. Returns SPACE_NOT_FOUND when the Space does not exist, PARTICIPANT_NOT_FOUND when the User is not a participant in this Space, or USER_NOT_FOUND when the participant's User record cannot be read.
         */
        getSpaceParticipant: (input: Schemas.GetSpaceParticipantInput, options?: RequestOptions) => invokers.raw<Schemas.GetSpaceParticipantInput, Schemas.GetSpaceParticipantOutput>(
            "getSpaceParticipant",
            Sdk.getSpaceParticipant,
            Schemas.GetSpaceParticipantOutputSchemas,
            input,
            options,
        ),
        /**
         * Get an User
         *
         * Returns one User after refreshing its Human or Agent classification and project ownership where supported. iMessage email identities retain their producer-observed classification and ownership because no current email ownership lookup is available. WhatsApp, WhatsApp Business and iMessage perform no provider fetch; only SMS Human classifications perform a phone number lookup. Current-project Agents expose resourceId; external-project Agents expose only pairwise managedBy. Conditional response evaluation uses the post-reconciliation representation. Stored reads use each platform definition; projection requires adapter support.
         */
        getUser: (input: Schemas.GetUserInput, options?: RequestOptions) => invokers.raw<Schemas.GetUserInput, Schemas.GetUserOutput>(
            "getUser",
            Sdk.getUser,
            Schemas.GetUserOutputSchemas,
            input,
            options,
        ),
        /**
         * Get a User's shared location
         *
         * Queries the messaging platform in real time for the location this User is currently sharing with the querying Agent line. Returns null coordinates, address, and locatedAt when the User shares location but has no current fix.
         */
        getUserLocation: (input: Schemas.GetUserLocationInput, options?: RequestOptions) => invokers.raw<Schemas.GetUserLocationInput, Schemas.GetUserLocationOutput>(
            "getUserLocation",
            Sdk.getUserLocation,
            Schemas.GetUserLocationOutputSchemas,
            input,
            options,
        ),
        /**
         * Get a User's notification status
         *
         * Queries the messaging platform in real time to check whether notifications from the querying Agent line are currently silenced for this User, such as when Focus or Do Not Disturb is active.
         */
        getUserNotificationStatus: (input: Schemas.GetUserNotificationStatusInput, options?: RequestOptions) => invokers.raw<Schemas.GetUserNotificationStatusInput, Schemas.GetUserNotificationStatusOutput>(
            "getUserNotificationStatus",
            Sdk.getUserNotificationStatus,
            Schemas.GetUserNotificationStatusOutputSchemas,
            input,
            options,
        ),
        /**
         * Get webhook destination
         *
         * Returns the configuration of one webhook destination belonging to the selected project. Only disabled destinations include `disabledReason`. Missing or deleted destinations are reported as errors. This read never returns the signing secret.
         */
        getWebhookDestination: (input: Schemas.GetWebhookDestinationInput, options?: RequestOptions) => invokers.raw<Schemas.GetWebhookDestinationInput, Schemas.GetWebhookDestinationOutput>(
            "getWebhookDestination",
            Sdk.getWebhookDestination,
            Schemas.GetWebhookDestinationOutputSchemas,
            input,
            options,
        ),
        /**
         * Get webhook event schema
         *
         * Returns the published reader JSON Schema for eventType. The required apiVersion query parameter selects the webhook API version. A missing, malformed or unknown version returns 400 WEBHOOK_API_VERSION_UNSUPPORTED with supportedVersions. Photon-Version selects the HTTP contract independently. The response media type is application/schema+json; an authorized conditional request may return 304 without a body. Unsupported event/version combinations are rejected. [Event types](https://photon.codes/docs/beta/message-delivery/event-types) describes the event types of each apiVersion and the fields every event has.
         */
        getWebhookEventSchema: (input: Schemas.GetWebhookEventSchemaInput, options?: RequestOptions) => invokers.raw<Schemas.GetWebhookEventSchemaInput, Schemas.GetWebhookEventSchemaOutput>(
            "getWebhookEventSchema",
            Sdk.getWebhookEventSchema,
            Schemas.GetWebhookEventSchemaOutputSchemas,
            input,
            options,
        ),
        /**
         * List attachments
         *
         * Lists the Project's Attachment metadata, with optional time filters. An Attachment can be absent until its upload finishes, which advances its updatedAt; follow changes with updatedSince.
         */
        listAttachments: (input: Schemas.ListAttachmentsInput, options?: RequestOptions) => invokers.raw<Schemas.ListAttachmentsInput, Schemas.ListAttachmentsOutput>(
            "listAttachments",
            Sdk.listAttachments,
            Schemas.ListAttachmentsOutputSchemas,
            input,
            options,
        ),
        /**
         * List trace export destinations
         *
         * Lists trace export destinations configured for the project. Header values are never returned; only sorted lowercase header names are included.
         */
        listDeveloperOtelExportDestinations: (input: Schemas.ListDeveloperOtelExportDestinationsInput, options?: RequestOptions) => invokers.raw<Schemas.ListDeveloperOtelExportDestinationsInput, Schemas.ListDeveloperOtelExportDestinationsOutput>(
            "listDeveloperOtelExportDestinations",
            Sdk.listDeveloperOtelExportDestinations,
            Schemas.ListDeveloperOtelExportDestinationsOutputSchemas,
            input,
            options,
        ),
        /**
         * List Developer OTel log records
         *
         * Returns Project-visible Developer LogRecords in Timestamp, TraceId, SpanId descending order; records that tie on all three keep the same order on every call. The from/to range uses RFC 3339 timestamps at millisecond precision. To read the next page, send nextPageToken as pageToken with the same range and filters, until a response has no nextPageToken.
         */
        listDeveloperOtelLogs: (input: Schemas.ListDeveloperOtelLogsInput, options?: RequestOptions) => invokers.raw<Schemas.ListDeveloperOtelLogsInput, Schemas.ListDeveloperOtelLogsOutput>(
            "listDeveloperOtelLogs",
            Sdk.listDeveloperOtelLogs,
            Schemas.ListDeveloperOtelLogsOutputSchemas,
            input,
            options,
        ),
        /**
         * List Developer traces
         *
         * Returns root Span summaries in Timestamp and TraceId descending order. The from/to range uses RFC 3339 timestamps at millisecond precision. To read the next page, send nextPageToken as pageToken with the same range and filters, until a response has no nextPageToken.
         */
        listDeveloperTraces: (input: Schemas.ListDeveloperTracesInput, options?: RequestOptions) => invokers.raw<Schemas.ListDeveloperTracesInput, Schemas.ListDeveloperTracesOutput>(
            "listDeveloperTraces",
            Sdk.listDeveloperTraces,
            Schemas.ListDeveloperTracesOutputSchemas,
            input,
            options,
        ),
        /**
         * List Messages
         *
         * Lists the Project's Messages, with optional resource, conversation, soft-delete, and time filters. Results are eventually consistent.
         */
        listMessages: (input: Schemas.ListMessagesInput, options?: RequestOptions) => invokers.raw<Schemas.ListMessagesInput, Schemas.ListMessagesOutput>(
            "listMessages",
            Sdk.listMessages,
            Schemas.ListMessagesOutputSchemas,
            input,
            options,
        ),
        /**
         * List project API keys
         *
         * Lists the API keys on the selected project, ordered newest first. Revoked keys are not listed; expired keys stay listed until they are revoked. Entries contain key metadata and permissions, never secret values. Use the returned identifiers to manage an existing key; lost secrets cannot be recovered through this operation.
         */
        listProjectApiKeys: (input: Schemas.ListProjectApiKeysInput, options?: RequestOptions) => invokers.raw<Schemas.ListProjectApiKeysInput, Schemas.ListProjectApiKeysOutput>(
            "listProjectApiKeys",
            Sdk.listProjectApiKeys,
            Schemas.ListProjectApiKeysOutputSchemas,
            input,
            options,
        ),
        /**
         * List shared locations in a Space
         *
         * Lists Space participants who currently share their live location with the querying Agent line. Queries the platform in real time rather than stored Photon state. When actorId is omitted, Photon infers the executing Agent line from the Space participants.
         */
        listSpaceLocations: (input: Schemas.ListSpaceLocationsInput, options?: RequestOptions) => invokers.raw<Schemas.ListSpaceLocationsInput, Schemas.ListSpaceLocationsOutput>(
            "listSpaceLocations",
            Sdk.listSpaceLocations,
            Schemas.ListSpaceLocationsOutputSchemas,
            input,
            options,
        ),
        /**
         * List Spaces
         *
         * Lists the Project's stored Spaces, with optional participant and Message filters. Results are eventually consistent.
         */
        listSpaces: (input: Schemas.ListSpacesInput, options?: RequestOptions) => invokers.raw<Schemas.ListSpacesInput, Schemas.ListSpacesOutput>(
            "listSpaces",
            Sdk.listSpaces,
            Schemas.ListSpacesOutputSchemas,
            input,
            options,
        ),
        /**
         * List Users
         *
         * Lists stored Users without refreshing their classification; use Get User for current details. Message filters select incoming senders or outgoing recipients, excluding the Message's own endpoint.
         */
        listUsers: (input: Schemas.ListUsersInput, options?: RequestOptions) => invokers.raw<Schemas.ListUsersInput, Schemas.ListUsersOutput>(
            "listUsers",
            Sdk.listUsers,
            Schemas.ListUsersOutputSchemas,
            input,
            options,
        ),
        /**
         * List webhook API versions
         *
         * Lists the published webhook payload API versions and their lifecycle metadata. The list is the same for every project. Use the selectable indicator when choosing a version for a destination. These payload dates are separate from SDK package versions. An authorized conditional request may return 304 without a response body.
         */
        listWebhookApiVersions: (input: Schemas.ListWebhookApiVersionsInput, options?: RequestOptions) => invokers.raw<Schemas.ListWebhookApiVersionsInput, Schemas.ListWebhookApiVersionsOutput>(
            "listWebhookApiVersions",
            Sdk.listWebhookApiVersions,
            Schemas.ListWebhookApiVersionsOutputSchemas,
            input,
            options,
        ),
        /**
         * List webhook destinations
         *
         * Returns a cursor-paginated page of the project's non-deleted webhook destinations. Disabled destinations include `disabledReason`. Use pageSize and pageToken to navigate the results. The listing never returns signing secrets.
         */
        listWebhookDestinations: (input: Schemas.ListWebhookDestinationsInput, options?: RequestOptions) => invokers.raw<Schemas.ListWebhookDestinationsInput, Schemas.ListWebhookDestinationsOutput>(
            "listWebhookDestinations",
            Sdk.listWebhookDestinations,
            Schemas.ListWebhookDestinationsOutputSchemas,
            input,
            options,
        ),
        /**
         * List webhook egress addresses
         *
         * Returns the public network addresses from which this environment sends webhook deliveries. Use this information when configuring the receiving system's network allowlist. The result is environment-specific and does not describe the API service's ingress addresses.
         */
        listWebhookEgressAddresses: (input: Schemas.ListWebhookEgressAddressesInput, options?: RequestOptions) => invokers.raw<Schemas.ListWebhookEgressAddressesInput, Schemas.ListWebhookEgressAddressesOutput>(
            "listWebhookEgressAddresses",
            Sdk.listWebhookEgressAddresses,
            Schemas.ListWebhookEgressAddressesOutputSchemas,
            input,
            options,
        ),
        /**
         * List webhook event types
         *
         * Lists webhook event types with descriptions, audiences and reader-schema URLs. The required apiVersion query parameter selects the webhook API version. A missing, malformed or unknown version returns 400 WEBHOOK_API_VERSION_UNSUPPORTED with supportedVersions. Photon-Version selects the HTTP contract independently. Use this versioned catalog when selecting a destination's enabledEvents. The response may include version-retirement information; an authorized conditional request can return 304 without a body. [Event types](https://photon.codes/docs/beta/message-delivery/event-types) describes the event types of each apiVersion and the fields every event has.
         */
        listWebhookEventTypes: (input: Schemas.ListWebhookEventTypesInput, options?: RequestOptions) => invokers.raw<Schemas.ListWebhookEventTypesInput, Schemas.ListWebhookEventTypesOutput>(
            "listWebhookEventTypes",
            Sdk.listWebhookEventTypes,
            Schemas.ListWebhookEventTypesOutputSchemas,
            input,
            options,
        ),
        /**
         * Mark a Space as read
         *
         * Marks a Space as read on platforms that support conversation-level read receipts. Returns 204 when no unread change remains, or an empty 202 when accepted; success is reported as space.reads.updated, failure as space.read.failed.
         */
        markSpaceRead: (input: Schemas.MarkSpaceReadInput, options?: RequestOptions) => invokers.raw<Schemas.MarkSpaceReadInput, Schemas.MarkSpaceReadOutput>(
            "markSpaceRead",
            Sdk.markSpaceRead,
            Schemas.MarkSpaceReadOutputSchemas,
            input,
            options,
        ),
        /**
         * Notify recipient of a Message
         *
         * Requests a notify-anyway alert for an outbound Message sent by a Project Agent line when the recipient has silenced notifications. Does not modify the Message or advance updatedAt. Returns an empty 202 when accepted; subscribe to message.notified and message.notify.failed for the asynchronous outcome.
         */
        notifyMessage: (input: Schemas.NotifyMessageInput, options?: RequestOptions) => invokers.raw<Schemas.NotifyMessageInput, Schemas.NotifyMessageOutput>(
            "notifyMessage",
            Sdk.notifyMessage,
            Schemas.NotifyMessageOutputSchemas,
            input,
            options,
        ),
        /**
         * Ping webhook destination
         *
         * Sends one signed webhook.ping event, built for the destination's API version, to an enabled destination that the project created, and waits up to 5 seconds for the endpoint's answer. The response says which HTTP status the endpoint answered with, or why no answer arrived. Redirects are not followed, so any 3xx, 4xx or 5xx status counts as an answer. A ping is sent once and never retried, and no answer, such as 410, changes the destination. A disabled destination answers 409 WEBHOOK_DESTINATION_DISABLED until it is enabled, and a deleted one answers 410 WEBHOOK_DESTINATION_DELETED. A 429 means too many pings are in progress; wait for the Retry-After interval before sending another.
         */
        pingWebhookDestination: (input: Schemas.PingWebhookDestinationInput, options?: RequestOptions) => invokers.raw<Schemas.PingWebhookDestinationInput, Schemas.PingWebhookDestinationOutput>(
            "pingWebhookDestination",
            Sdk.pingWebhookDestination,
            Schemas.PingWebhookDestinationOutputSchemas,
            input,
            options,
        ),
        /**
         * Query Developer OTel data
         *
         * Executes one parameterized, read-only ClickHouse SELECT statement against the current Project's telemetry tables (otel_logs, otel_traces) and hourly rollup views (otel_request_hours, otel_delivery_duration_hours, otel_delivery_count_hours), plus the cluster-wide otel_rollup_hours completion watermark view. Supports non-recursive CTEs, subqueries, JOINs, and UNION; SELECT without FROM remains disabled, as do GLOBAL, ASOF, and PASTE JOIN. Every tenant source is subject to the authorized Project's Row Policies; otel_rollup_hours carries no tenant data. This advanced endpoint supplements the basic resource endpoints.
         */
        queryDeveloperOtel: (input: Schemas.QueryDeveloperOtelInput, options?: RequestOptions) => invokers.raw<Schemas.QueryDeveloperOtelInput, Schemas.QueryDeveloperOtelOutput>(
            "queryDeveloperOtel",
            Sdk.queryDeveloperOtel,
            Schemas.QueryDeveloperOtelOutputSchemas,
            input,
            options,
        ),
        /**
         * Query events
         *
         * Runs one read-only ClickHouse SQL SELECT statement over the Project's message_events, space_events, user_events, call_events tables, at most 65536 UTF-8 bytes. Get the SQL schema for supported columns, capabilities, and limits.
         *
         * parameters holds the values for the {name:Type} placeholders in sql, keyed by name and passed as strings. Placeholders take scalar types only, so pass a list as one delimited string. At most 64 parameters and 32768 UTF-8 bytes in total.
         */
        queryEvents: (input: Schemas.QueryEventsInput, options?: RequestOptions) => invokers.raw<Schemas.QueryEventsInput, Schemas.QueryEventsOutput>(
            "queryEvents",
            Sdk.queryEvents,
            Schemas.QueryEventsOutputSchemas,
            input,
            options,
        ),
        /**
         * Remove a Space participant
         *
         * Removes a participant User from a Space that supports participant management, or leaves the group when userId is the Agent line itself. Returns 204 when the User is already absent, or an empty 202 when accepted.
         */
        removeSpaceParticipant: (input: Schemas.RemoveSpaceParticipantInput, options?: RequestOptions) => invokers.raw<Schemas.RemoveSpaceParticipantInput, Schemas.RemoveSpaceParticipantOutput>(
            "removeSpaceParticipant",
            Sdk.removeSpaceParticipant,
            Schemas.RemoveSpaceParticipantOutputSchemas,
            input,
            options,
        ),
        /**
         * Retry webhook delivery
         *
         * Requests an immediate attempt of the selected delivery if it is still the waiting head for its destination and event type. This overrides the current backoff, including Retry-After, once. It preserves event identity and the retry budget. Delivered, active, disabled and dead-lettered deliveries cannot be retried. A 202 acknowledges the wake-up, not successful delivery.
         */
        retryWebhookDelivery: (input: Schemas.RetryWebhookDeliveryInput, options?: RequestOptions) => invokers.raw<Schemas.RetryWebhookDeliveryInput, Schemas.RetryWebhookDeliveryOutput>(
            "retryWebhookDelivery",
            Sdk.retryWebhookDelivery,
            Schemas.RetryWebhookDeliveryOutputSchemas,
            input,
            options,
        ),
        /**
         * Revoke project API key
         *
         * Revokes the identified key on the selected project and returns its revoked metadata. Repeating the deletion returns the same revokedAt value. This operation does not rotate the key or return a replacement secret. A key whose managedBy is set is revoked only by that service and returns 409 API_KEY_MANAGED.
         */
        revokeProjectApiKey: (input: Schemas.RevokeProjectApiKeyInput, options?: RequestOptions) => invokers.raw<Schemas.RevokeProjectApiKeyInput, Schemas.RevokeProjectApiKeyOutput>(
            "revokeProjectApiKey",
            Sdk.revokeProjectApiKey,
            Schemas.RevokeProjectApiKeyOutputSchemas,
            input,
            options,
        ),
        /**
         * Rotate webhook signing secret
         *
         * Rotates the signing secret for the selected project's webhook destination and returns the new secret once. The optional overlapSeconds controls the requested overlap with the previous secret according to the documented request constraints. Store the new secret securely and update the receiver's signature verification configuration; destination reads never return it. Completed Idempotency-Key outcomes are retained for at least 24 hours from completion without extending expiry on retries: a retry with the same optional Idempotency-Key and request body within that window returns 200 with signingSecret set to null and Idempotent-Replayed: true without rotating again, and if the initial response is lost you must rotate the secret again with a new key.
         */
        rotateWebhookSigningSecret: (input: Schemas.RotateWebhookSigningSecretInput, options?: RequestOptions) => invokers.raw<Schemas.RotateWebhookSigningSecretInput, Schemas.RotateWebhookSigningSecretOutput>(
            "rotateWebhookSigningSecret",
            Sdk.rotateWebhookSigningSecret,
            Schemas.RotateWebhookSigningSecretOutputSchemas,
            input,
            options,
        ),
        /**
         * Send a Message
         *
         * Sends SMS, email, WhatsApp Personal, WhatsApp Business, iMessage, or Telegram text and image messages. A shared iMessage line sends only in direct Spaces, only to a peer with an active Assignment who has messaged it since that Assignment. SMS and MMS require current Platforms authorization for the sender and every recipient; campaign eligibility is required unless every recipient is in-network. Accepts an optional Idempotency-Key scoped to the Project and sendMessage operation, retaining deduplication records for at least 24 hours; omitting it sends a new Message.
         */
        sendMessage: (input: Schemas.SendMessageInput, options?: RequestOptions) => invokers.raw<Schemas.SendMessageInput, Schemas.SendMessageOutput>(
            "sendMessage",
            Sdk.sendMessage,
            Schemas.SendMessageOutputSchemas,
            input,
            options,
        ),
        /**
         * Test trace export destination
         *
         * Sends one synthetic OTLP span to the project's export destination without changing its delivery health or configuration.
         */
        testDeveloperOtelExportDestination: (input: Schemas.TestDeveloperOtelExportDestinationInput, options?: RequestOptions) => invokers.raw<Schemas.TestDeveloperOtelExportDestinationInput, Schemas.TestDeveloperOtelExportDestinationOutput>(
            "testDeveloperOtelExportDestination",
            Sdk.testDeveloperOtelExportDestination,
            Schemas.TestDeveloperOtelExportDestinationOutputSchemas,
            input,
            options,
        ),
        /**
         * Update project
         *
         * Updates the identified project's name, slug, or both, and returns the updated project; an omitted field keeps its value. A slug is checked as createProject checks one: 422 for its shape, 400 INVALID_ARGUMENT when reserved, 409 SLUG_TAKEN when another live project holds it. The old slug is freed at once and does not redirect. Use an authorized account or organization service-identity credential; a project API key is not accepted.
         */
        update: (input: Schemas.UpdateProjectInput, options?: RequestOptions) => invokers.raw<Schemas.UpdateProjectInput, Schemas.UpdateProjectOutput>(
            "updateProject",
            Sdk.updateProject,
            Schemas.UpdateProjectOutputSchemas,
            input,
            options,
        ),
        /**
         * Update trace export destination
         *
         * Updates a trace export destination. Include replacement headers or an empty headers object when moving a destination with stored headers to a different origin. Header values are never returned. Changing the canonical endpoint, replacing headers, or enabling a paused or exporter-disabled destination resets health to active.
         */
        updateDeveloperOtelExportDestination: (input: Schemas.UpdateDeveloperOtelExportDestinationInput, options?: RequestOptions) => invokers.raw<Schemas.UpdateDeveloperOtelExportDestinationInput, Schemas.UpdateDeveloperOtelExportDestinationOutput>(
            "updateDeveloperOtelExportDestination",
            Sdk.updateDeveloperOtelExportDestination,
            Schemas.UpdateDeveloperOtelExportDestinationOutputSchemas,
            input,
            options,
        ),
        /**
         * Update a Message
         *
         * Requests an update to an outbound Message sent by a Project Agent line, or to a received collaborative Message (such as a poll) on platforms that support it. Returns an empty 202 when accepted; subscribe to message.updated and message.update.failed for the asynchronous outcome.
         */
        updateMessage: (input: Schemas.UpdateMessageInput, options?: RequestOptions) => invokers.raw<Schemas.UpdateMessageInput, Schemas.UpdateMessageOutput>(
            "updateMessage",
            Sdk.updateMessage,
            Schemas.UpdateMessageOutputSchemas,
            input,
            options,
        ),
        /**
         * Update project API key
         *
         * Renames the identified project key, replaces its permission list, or both, and returns the updated metadata. A supplied permission list replaces the whole list. Sending the name and permissions the key already has leaves it unchanged. This request does not create a new secret or change the key's expiry or project binding. A key whose managedBy is set is changed only by that service and returns 409 API_KEY_MANAGED.
         */
        updateProjectApiKey: (input: Schemas.UpdateProjectApiKeyInput, options?: RequestOptions) => invokers.raw<Schemas.UpdateProjectApiKeyInput, Schemas.UpdateProjectApiKeyOutput>(
            "updateProjectApiKey",
            Sdk.updateProjectApiKey,
            Schemas.UpdateProjectApiKeyOutputSchemas,
            input,
            options,
        ),
        /**
         * Update a Space
         *
         * Updates Space metadata (name, avatar, or background) on a supported Space kind. Returns an empty 202 when accepted; subscribe to space.updated and space.update.failed for the outcome.
         */
        updateSpace: (input: Schemas.UpdateSpaceInput, options?: RequestOptions) => invokers.raw<Schemas.UpdateSpaceInput, Schemas.UpdateSpaceOutput>(
            "updateSpace",
            Sdk.updateSpace,
            Schemas.UpdateSpaceOutputSchemas,
            input,
            options,
        ),
        /**
         * Update webhook destination
         *
         * Updates the supplied URL, name, description, status, enabledEvents or apiVersion fields on a project's webhook destination and returns its updated configuration. apiVersion changes only when the destination is disabled before or after the request. Event selections are checked against the versioned catalog of the resulting API version; signing-secret rotation is a separate operation.
         */
        updateWebhookDestination: (input: Schemas.UpdateWebhookDestinationInput, options?: RequestOptions) => invokers.raw<Schemas.UpdateWebhookDestinationInput, Schemas.UpdateWebhookDestinationOutput>(
            "updateWebhookDestination",
            Sdk.updateWebhookDestination,
            Schemas.UpdateWebhookDestinationOutputSchemas,
            input,
            options,
        ),
        /**
         * Upload attachment
         *
         * Uploads a file and returns its Attachment once ready to download. When supplied, Idempotency-Key deduplicates uploads within the Project over the declared metadata and file bytes, retaining completed records for at least 24 hours; omitting it starts an independent upload.
         */
        uploadAttachment: (input: Schemas.UploadAttachmentInput, options?: RequestOptions) => invokers.raw<Schemas.UploadAttachmentInput, Schemas.UploadAttachmentOutput>(
            "uploadAttachment",
            Sdk.uploadAttachment,
            Schemas.UploadAttachmentOutputSchemas,
            input,
            options,
        ),
    },
    system: {
        /**
         * Get an event type's reader schema
         *
         * Returns the reader JSON Schema for an event in the selected webhook API version. The required apiVersion query parameter selects the webhook API version. A missing, malformed or unknown version returns 400 WEBHOOK_API_VERSION_UNSUPPORTED with supportedVersions. Photon-Version selects the HTTP contract independently. A matching If-None-Match returns 304 without a body.
         */
        getEventTypeSchema: (input: Schemas.GetEventTypeSchemaInput, options?: RequestOptions) => invokers.raw<Schemas.GetEventTypeSchemaInput, Schemas.GetEventTypeSchemaOutput>(
            "getEventTypeSchema",
            Sdk.getEventTypeSchema,
            Schemas.GetEventTypeSchemaOutputSchemas,
            input,
            options,
        ),
        /**
         * List event types
         *
         * Lists the events for the selected webhook API version; GET /v1/event-types/{eventType}/schema returns each one's reader schema. The required apiVersion query parameter selects the webhook API version. A missing, malformed or unknown version returns 400 WEBHOOK_API_VERSION_UNSUPPORTED with supportedVersions. Photon-Version selects the HTTP contract independently. A matching If-None-Match returns 304 without a body.
         */
        listEventTypes: (input: Schemas.ListEventTypesInput, options?: RequestOptions) => invokers.raw<Schemas.ListEventTypesInput, Schemas.ListEventTypesOutput>(
            "listEventTypes",
            Sdk.listEventTypes,
            Schemas.ListEventTypesOutputSchemas,
            input,
            options,
        ),
    },
  };
  return { data, raw };
}

export type PhotonNamespaces = ReturnType<typeof createRpcNamespaces>["data"];
export type PhotonRawNamespaces = ReturnType<typeof createRpcNamespaces>["raw"];
