// This file is generated from openapi/rpc-manifest.json. Do not edit.

import { RpcInvoker, type PhotonOptions } from "../client.js";
import { DEFAULT_BASE_URL } from "../config.generated.js";
import { createPhotonFetch } from "../transport.js";
import { subscribe, type EventSubscriptions } from "../event-subscription.js";
import { parseWebhookEnvelope, type Event } from "./events.generated.js";
import { createClient } from "./generated/client/index.js";
import { createRpcNamespaces, operationMediaTypes, sendMessageOperations, type PhotonNamespaces, type PhotonRawNamespaces } from "./rpc.generated.js";

export type { PhotonOptions, RawResponse, RequestOptions } from "../client.js";
export type { PhotonNamespaces, PhotonRawNamespaces } from "./rpc.generated.js";
export type * from "./generated/types.gen.js";
export * from "./schemas.js";

import { API_VERSION } from "./config.generated.js";
export { API_VERSION };

/**
 * Preview API date: this entry point may have breaking changes in a minor release.
 * @beta
 */
export interface Photon extends Readonly<PhotonNamespaces> {}

/**
 * Preview API date: this entry point may have breaking changes in a minor release.
 * @beta
 */
export class Photon {
  readonly raw: PhotonRawNamespaces;
  readonly events: EventSubscriptions<Event>;


  constructor(options: PhotonOptions = {}) {
    const baseUrl = options.baseUrl ?? DEFAULT_BASE_URL;
    const client = createClient({
      baseUrl,
      fetch: createPhotonFetch(API_VERSION, options),
      responseStyle: "fields",
      throwOnError: false,
    });
    const namespaces = createRpcNamespaces(new RpcInvoker(client, operationMediaTypes, sendMessageOperations, { ...options, apiVersion: API_VERSION }));
    Object.assign(this, namespaces.data);
    this.raw = namespaces.raw;
    this.events = { subscribe: (subscription) => subscribe(
      { baseUrl, headers: options.headers, userAgent: options.userAgent, version: API_VERSION }, subscription, parseWebhookEnvelope,
    ) };
  }
}
export { parseWebhook, parseWebhookEnvelope } from "./events.generated.js";
export type {
  Event,
  KnownEvent,
  SmsMessageReceivedEvent,
  WhatsappMessageReceivedEvent,
  WhatsappBusinessMessageReceivedEvent,
  EmailMessageReceivedEvent,
  ImessageMessageReceivedEvent,
  TelegramMessageReceivedEvent,
  SmsMessageDispatchedEvent,
  WhatsappMessageDispatchedEvent,
  WhatsappBusinessMessageDispatchedEvent,
  EmailMessageDispatchedEvent,
  ImessageMessageDispatchedEvent,
  TelegramMessageDispatchedEvent,
  SmsMessageAcceptedEvent,
  WhatsappMessageAcceptedEvent,
  WhatsappBusinessMessageAcceptedEvent,
  EmailMessageAcceptedEvent,
  ImessageMessageAcceptedEvent,
  TelegramMessageAcceptedEvent,
  SmsMessageDeliveredEvent,
  WhatsappMessageDeliveredEvent,
  WhatsappBusinessMessageDeliveredEvent,
  EmailMessageDeliveredEvent,
  ImessageMessageDeliveredEvent,
  TelegramMessageDeliveredEvent,
  SmsMessageFailedEvent,
  WhatsappMessageFailedEvent,
  WhatsappBusinessMessageFailedEvent,
  EmailMessageFailedEvent,
  ImessageMessageFailedEvent,
  TelegramMessageFailedEvent,
  SmsMessageUpdatedEvent,
  WhatsappMessageUpdatedEvent,
  WhatsappBusinessMessageUpdatedEvent,
  EmailMessageUpdatedEvent,
  ImessageMessageUpdatedEvent,
  TelegramMessageUpdatedEvent,
  SmsMessageDeletedEvent,
  WhatsappMessageDeletedEvent,
  WhatsappBusinessMessageDeletedEvent,
  EmailMessageDeletedEvent,
  ImessageMessageDeletedEvent,
  TelegramMessageDeletedEvent,
  SmsMessageNotifiedEvent,
  WhatsappMessageNotifiedEvent,
  WhatsappBusinessMessageNotifiedEvent,
  EmailMessageNotifiedEvent,
  ImessageMessageNotifiedEvent,
  TelegramMessageNotifiedEvent,
  EmailEmailComplaintReceivedEvent,
  EmailPlatformSendingPausedEvent,
  EmailPlatformSendingResumedEvent,
  SmsPlatformConnectionStatusChangedEvent,
  WhatsappPlatformConnectionStatusChangedEvent,
  WhatsappBusinessPlatformConnectionStatusChangedEvent,
  EmailPlatformConnectionStatusChangedEvent,
  VoicePlatformConnectionStatusChangedEvent,
  ImessagePlatformConnectionStatusChangedEvent,
  TelegramPlatformConnectionStatusChangedEvent,
  SmsSpaceCreatedEvent,
  WhatsappSpaceCreatedEvent,
  WhatsappBusinessSpaceCreatedEvent,
  EmailSpaceCreatedEvent,
  VoiceSpaceCreatedEvent,
  ImessageSpaceCreatedEvent,
  TelegramSpaceCreatedEvent,
  SmsSpaceUpdatedEvent,
  WhatsappSpaceUpdatedEvent,
  WhatsappBusinessSpaceUpdatedEvent,
  EmailSpaceUpdatedEvent,
  VoiceSpaceUpdatedEvent,
  ImessageSpaceUpdatedEvent,
  TelegramSpaceUpdatedEvent,
  SmsSpaceReadsUpdatedEvent,
  WhatsappSpaceReadsUpdatedEvent,
  WhatsappBusinessSpaceReadsUpdatedEvent,
  EmailSpaceReadsUpdatedEvent,
  ImessageSpaceReadsUpdatedEvent,
  TelegramSpaceReadsUpdatedEvent,
  SmsMessageUpdateFailedEvent,
  WhatsappMessageUpdateFailedEvent,
  WhatsappBusinessMessageUpdateFailedEvent,
  EmailMessageUpdateFailedEvent,
  ImessageMessageUpdateFailedEvent,
  TelegramMessageUpdateFailedEvent,
  SmsMessageDeleteFailedEvent,
  WhatsappMessageDeleteFailedEvent,
  WhatsappBusinessMessageDeleteFailedEvent,
  EmailMessageDeleteFailedEvent,
  ImessageMessageDeleteFailedEvent,
  TelegramMessageDeleteFailedEvent,
  SmsMessageNotifyFailedEvent,
  WhatsappMessageNotifyFailedEvent,
  WhatsappBusinessMessageNotifyFailedEvent,
  EmailMessageNotifyFailedEvent,
  ImessageMessageNotifyFailedEvent,
  TelegramMessageNotifyFailedEvent,
  SmsSpaceCreateFailedEvent,
  WhatsappSpaceCreateFailedEvent,
  WhatsappBusinessSpaceCreateFailedEvent,
  EmailSpaceCreateFailedEvent,
  VoiceSpaceCreateFailedEvent,
  ImessageSpaceCreateFailedEvent,
  TelegramSpaceCreateFailedEvent,
  SmsSpaceUpdateFailedEvent,
  WhatsappSpaceUpdateFailedEvent,
  WhatsappBusinessSpaceUpdateFailedEvent,
  EmailSpaceUpdateFailedEvent,
  VoiceSpaceUpdateFailedEvent,
  ImessageSpaceUpdateFailedEvent,
  TelegramSpaceUpdateFailedEvent,
  SmsSpaceParticipantsAddFailedEvent,
  WhatsappSpaceParticipantsAddFailedEvent,
  WhatsappBusinessSpaceParticipantsAddFailedEvent,
  EmailSpaceParticipantsAddFailedEvent,
  VoiceSpaceParticipantsAddFailedEvent,
  ImessageSpaceParticipantsAddFailedEvent,
  TelegramSpaceParticipantsAddFailedEvent,
  SmsSpaceParticipantsRemoveFailedEvent,
  WhatsappSpaceParticipantsRemoveFailedEvent,
  WhatsappBusinessSpaceParticipantsRemoveFailedEvent,
  EmailSpaceParticipantsRemoveFailedEvent,
  VoiceSpaceParticipantsRemoveFailedEvent,
  ImessageSpaceParticipantsRemoveFailedEvent,
  TelegramSpaceParticipantsRemoveFailedEvent,
  SmsSpaceReadFailedEvent,
  WhatsappSpaceReadFailedEvent,
  WhatsappBusinessSpaceReadFailedEvent,
  EmailSpaceReadFailedEvent,
  ImessageSpaceReadFailedEvent,
  TelegramSpaceReadFailedEvent,
  VoiceCallStartedEvent,
  VoiceCallRingingEvent,
  VoiceCallAnsweredEvent,
  VoiceCallConnectedEvent,
  VoiceCallEndedEvent,
  VoiceCallDtmfReceivedEvent,
  AnyExternalWebhookReceivedEvent,
  WebhooksWebhookPingEvent,
} from "./events.generated.js";
import type { Event as DatedEvent } from "./events.generated.js";
import type { EventStreamItem as SubscriptionItem } from "../event-subscription.js";
export type { SubscribeOptions } from "../event-subscription.js";
export type EventStreamItem = SubscriptionItem<DatedEvent>;
