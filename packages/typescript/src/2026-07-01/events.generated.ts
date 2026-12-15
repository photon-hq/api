// Generated from the dated Contracts reader. Do not edit.
import type { ZodType } from "zod";
import type { EventEnvelope } from "../event-envelope.js";
import { readDatedEvent, type Reader, type UnknownEvent } from "../event-reader.js";
import { verifyWebhook, type VerifyWebhookOptions, type WebhookHeaders } from "../webhooks.js";
import { API_VERSION } from "./config.generated.js";
import type * as Models from "./event-models/types.gen.js";
import * as Schema from "./event-models/zod.gen.js";

export interface SmsMessageReceivedEvent extends Models.SmsMessageReceivedEvent { readonly unknown: false }
export interface WhatsappMessageReceivedEvent extends Models.WhatsappMessageReceivedEvent { readonly unknown: false }
export interface WhatsappBusinessMessageReceivedEvent extends Models.WhatsappBusinessMessageReceivedEvent { readonly unknown: false }
export interface EmailMessageReceivedEvent extends Models.EmailMessageReceivedEvent { readonly unknown: false }
export interface ImessageMessageReceivedEvent extends Models.ImessageMessageReceivedEvent { readonly unknown: false }
export interface TelegramMessageReceivedEvent extends Models.TelegramMessageReceivedEvent { readonly unknown: false }
export interface SmsMessageDispatchedEvent extends Models.SmsMessageDispatchedEvent { readonly unknown: false }
export interface WhatsappMessageDispatchedEvent extends Models.WhatsappMessageDispatchedEvent { readonly unknown: false }
export interface WhatsappBusinessMessageDispatchedEvent extends Models.WhatsappBusinessMessageDispatchedEvent { readonly unknown: false }
export interface EmailMessageDispatchedEvent extends Models.EmailMessageDispatchedEvent { readonly unknown: false }
export interface ImessageMessageDispatchedEvent extends Models.ImessageMessageDispatchedEvent { readonly unknown: false }
export interface TelegramMessageDispatchedEvent extends Models.TelegramMessageDispatchedEvent { readonly unknown: false }
export interface SmsMessageAcceptedEvent extends Models.SmsMessageAcceptedEvent { readonly unknown: false }
export interface WhatsappMessageAcceptedEvent extends Models.WhatsappMessageAcceptedEvent { readonly unknown: false }
export interface WhatsappBusinessMessageAcceptedEvent extends Models.WhatsappBusinessMessageAcceptedEvent { readonly unknown: false }
export interface EmailMessageAcceptedEvent extends Models.EmailMessageAcceptedEvent { readonly unknown: false }
export interface ImessageMessageAcceptedEvent extends Models.ImessageMessageAcceptedEvent { readonly unknown: false }
export interface TelegramMessageAcceptedEvent extends Models.TelegramMessageAcceptedEvent { readonly unknown: false }
export interface SmsMessageDeliveredEvent extends Models.SmsMessageDeliveredEvent { readonly unknown: false }
export interface WhatsappMessageDeliveredEvent extends Models.WhatsappMessageDeliveredEvent { readonly unknown: false }
export interface WhatsappBusinessMessageDeliveredEvent extends Models.WhatsappBusinessMessageDeliveredEvent { readonly unknown: false }
export interface EmailMessageDeliveredEvent extends Models.EmailMessageDeliveredEvent { readonly unknown: false }
export interface ImessageMessageDeliveredEvent extends Models.ImessageMessageDeliveredEvent { readonly unknown: false }
export interface TelegramMessageDeliveredEvent extends Models.TelegramMessageDeliveredEvent { readonly unknown: false }
export interface SmsMessageFailedEvent extends Models.SmsMessageFailedEvent { readonly unknown: false }
export interface WhatsappMessageFailedEvent extends Models.WhatsappMessageFailedEvent { readonly unknown: false }
export interface WhatsappBusinessMessageFailedEvent extends Models.WhatsappBusinessMessageFailedEvent { readonly unknown: false }
export interface EmailMessageFailedEvent extends Models.EmailMessageFailedEvent { readonly unknown: false }
export interface ImessageMessageFailedEvent extends Models.ImessageMessageFailedEvent { readonly unknown: false }
export interface TelegramMessageFailedEvent extends Models.TelegramMessageFailedEvent { readonly unknown: false }
export interface SmsMessageUpdatedEvent extends Models.SmsMessageUpdatedEvent { readonly unknown: false }
export interface WhatsappMessageUpdatedEvent extends Models.WhatsappMessageUpdatedEvent { readonly unknown: false }
export interface WhatsappBusinessMessageUpdatedEvent extends Models.WhatsappBusinessMessageUpdatedEvent { readonly unknown: false }
export interface EmailMessageUpdatedEvent extends Models.EmailMessageUpdatedEvent { readonly unknown: false }
export interface ImessageMessageUpdatedEvent extends Models.ImessageMessageUpdatedEvent { readonly unknown: false }
export interface TelegramMessageUpdatedEvent extends Models.TelegramMessageUpdatedEvent { readonly unknown: false }
export interface SmsMessageDeletedEvent extends Models.SmsMessageDeletedEvent { readonly unknown: false }
export interface WhatsappMessageDeletedEvent extends Models.WhatsappMessageDeletedEvent { readonly unknown: false }
export interface WhatsappBusinessMessageDeletedEvent extends Models.WhatsappBusinessMessageDeletedEvent { readonly unknown: false }
export interface EmailMessageDeletedEvent extends Models.EmailMessageDeletedEvent { readonly unknown: false }
export interface ImessageMessageDeletedEvent extends Models.ImessageMessageDeletedEvent { readonly unknown: false }
export interface TelegramMessageDeletedEvent extends Models.TelegramMessageDeletedEvent { readonly unknown: false }
export interface SmsMessageNotifiedEvent extends Models.SmsMessageNotifiedEvent { readonly unknown: false }
export interface WhatsappMessageNotifiedEvent extends Models.WhatsappMessageNotifiedEvent { readonly unknown: false }
export interface WhatsappBusinessMessageNotifiedEvent extends Models.WhatsappBusinessMessageNotifiedEvent { readonly unknown: false }
export interface EmailMessageNotifiedEvent extends Models.EmailMessageNotifiedEvent { readonly unknown: false }
export interface ImessageMessageNotifiedEvent extends Models.ImessageMessageNotifiedEvent { readonly unknown: false }
export interface TelegramMessageNotifiedEvent extends Models.TelegramMessageNotifiedEvent { readonly unknown: false }
export interface EmailEmailComplaintReceivedEvent extends Models.EmailEmailComplaintReceivedEvent { readonly unknown: false }
export interface EmailPlatformSendingPausedEvent extends Models.EmailPlatformSendingPausedEvent { readonly unknown: false }
export interface EmailPlatformSendingResumedEvent extends Models.EmailPlatformSendingResumedEvent { readonly unknown: false }
export interface SmsPlatformConnectionStatusChangedEvent extends Models.SmsPlatformConnectionStatusChangedEvent { readonly unknown: false }
export interface WhatsappPlatformConnectionStatusChangedEvent extends Models.WhatsappPlatformConnectionStatusChangedEvent { readonly unknown: false }
export interface WhatsappBusinessPlatformConnectionStatusChangedEvent extends Models.WhatsappBusinessPlatformConnectionStatusChangedEvent { readonly unknown: false }
export interface EmailPlatformConnectionStatusChangedEvent extends Models.EmailPlatformConnectionStatusChangedEvent { readonly unknown: false }
export interface VoicePlatformConnectionStatusChangedEvent extends Models.VoicePlatformConnectionStatusChangedEvent { readonly unknown: false }
export interface ImessagePlatformConnectionStatusChangedEvent extends Models.ImessagePlatformConnectionStatusChangedEvent { readonly unknown: false }
export interface TelegramPlatformConnectionStatusChangedEvent extends Models.TelegramPlatformConnectionStatusChangedEvent { readonly unknown: false }
export interface SmsSpaceCreatedEvent extends Models.SmsSpaceCreatedEvent { readonly unknown: false }
export interface WhatsappSpaceCreatedEvent extends Models.WhatsappSpaceCreatedEvent { readonly unknown: false }
export interface WhatsappBusinessSpaceCreatedEvent extends Models.WhatsappBusinessSpaceCreatedEvent { readonly unknown: false }
export interface EmailSpaceCreatedEvent extends Models.EmailSpaceCreatedEvent { readonly unknown: false }
export interface VoiceSpaceCreatedEvent extends Models.VoiceSpaceCreatedEvent { readonly unknown: false }
export interface ImessageSpaceCreatedEvent extends Models.ImessageSpaceCreatedEvent { readonly unknown: false }
export interface TelegramSpaceCreatedEvent extends Models.TelegramSpaceCreatedEvent { readonly unknown: false }
export interface SmsSpaceUpdatedEvent extends Models.SmsSpaceUpdatedEvent { readonly unknown: false }
export interface WhatsappSpaceUpdatedEvent extends Models.WhatsappSpaceUpdatedEvent { readonly unknown: false }
export interface WhatsappBusinessSpaceUpdatedEvent extends Models.WhatsappBusinessSpaceUpdatedEvent { readonly unknown: false }
export interface EmailSpaceUpdatedEvent extends Models.EmailSpaceUpdatedEvent { readonly unknown: false }
export interface VoiceSpaceUpdatedEvent extends Models.VoiceSpaceUpdatedEvent { readonly unknown: false }
export interface ImessageSpaceUpdatedEvent extends Models.ImessageSpaceUpdatedEvent { readonly unknown: false }
export interface TelegramSpaceUpdatedEvent extends Models.TelegramSpaceUpdatedEvent { readonly unknown: false }
export interface SmsSpaceReadsUpdatedEvent extends Models.SmsSpaceReadsUpdatedEvent { readonly unknown: false }
export interface WhatsappSpaceReadsUpdatedEvent extends Models.WhatsappSpaceReadsUpdatedEvent { readonly unknown: false }
export interface WhatsappBusinessSpaceReadsUpdatedEvent extends Models.WhatsappBusinessSpaceReadsUpdatedEvent { readonly unknown: false }
export interface EmailSpaceReadsUpdatedEvent extends Models.EmailSpaceReadsUpdatedEvent { readonly unknown: false }
export interface ImessageSpaceReadsUpdatedEvent extends Models.ImessageSpaceReadsUpdatedEvent { readonly unknown: false }
export interface TelegramSpaceReadsUpdatedEvent extends Models.TelegramSpaceReadsUpdatedEvent { readonly unknown: false }
export interface SmsMessageUpdateFailedEvent extends Models.SmsMessageUpdateFailedEvent { readonly unknown: false }
export interface WhatsappMessageUpdateFailedEvent extends Models.WhatsappMessageUpdateFailedEvent { readonly unknown: false }
export interface WhatsappBusinessMessageUpdateFailedEvent extends Models.WhatsappBusinessMessageUpdateFailedEvent { readonly unknown: false }
export interface EmailMessageUpdateFailedEvent extends Models.EmailMessageUpdateFailedEvent { readonly unknown: false }
export interface ImessageMessageUpdateFailedEvent extends Models.ImessageMessageUpdateFailedEvent { readonly unknown: false }
export interface TelegramMessageUpdateFailedEvent extends Models.TelegramMessageUpdateFailedEvent { readonly unknown: false }
export interface SmsMessageDeleteFailedEvent extends Models.SmsMessageDeleteFailedEvent { readonly unknown: false }
export interface WhatsappMessageDeleteFailedEvent extends Models.WhatsappMessageDeleteFailedEvent { readonly unknown: false }
export interface WhatsappBusinessMessageDeleteFailedEvent extends Models.WhatsappBusinessMessageDeleteFailedEvent { readonly unknown: false }
export interface EmailMessageDeleteFailedEvent extends Models.EmailMessageDeleteFailedEvent { readonly unknown: false }
export interface ImessageMessageDeleteFailedEvent extends Models.ImessageMessageDeleteFailedEvent { readonly unknown: false }
export interface TelegramMessageDeleteFailedEvent extends Models.TelegramMessageDeleteFailedEvent { readonly unknown: false }
export interface SmsMessageNotifyFailedEvent extends Models.SmsMessageNotifyFailedEvent { readonly unknown: false }
export interface WhatsappMessageNotifyFailedEvent extends Models.WhatsappMessageNotifyFailedEvent { readonly unknown: false }
export interface WhatsappBusinessMessageNotifyFailedEvent extends Models.WhatsappBusinessMessageNotifyFailedEvent { readonly unknown: false }
export interface EmailMessageNotifyFailedEvent extends Models.EmailMessageNotifyFailedEvent { readonly unknown: false }
export interface ImessageMessageNotifyFailedEvent extends Models.ImessageMessageNotifyFailedEvent { readonly unknown: false }
export interface TelegramMessageNotifyFailedEvent extends Models.TelegramMessageNotifyFailedEvent { readonly unknown: false }
export interface SmsSpaceCreateFailedEvent extends Models.SmsSpaceCreateFailedEvent { readonly unknown: false }
export interface WhatsappSpaceCreateFailedEvent extends Models.WhatsappSpaceCreateFailedEvent { readonly unknown: false }
export interface WhatsappBusinessSpaceCreateFailedEvent extends Models.WhatsappBusinessSpaceCreateFailedEvent { readonly unknown: false }
export interface EmailSpaceCreateFailedEvent extends Models.EmailSpaceCreateFailedEvent { readonly unknown: false }
export interface VoiceSpaceCreateFailedEvent extends Models.VoiceSpaceCreateFailedEvent { readonly unknown: false }
export interface ImessageSpaceCreateFailedEvent extends Models.ImessageSpaceCreateFailedEvent { readonly unknown: false }
export interface TelegramSpaceCreateFailedEvent extends Models.TelegramSpaceCreateFailedEvent { readonly unknown: false }
export interface SmsSpaceUpdateFailedEvent extends Models.SmsSpaceUpdateFailedEvent { readonly unknown: false }
export interface WhatsappSpaceUpdateFailedEvent extends Models.WhatsappSpaceUpdateFailedEvent { readonly unknown: false }
export interface WhatsappBusinessSpaceUpdateFailedEvent extends Models.WhatsappBusinessSpaceUpdateFailedEvent { readonly unknown: false }
export interface EmailSpaceUpdateFailedEvent extends Models.EmailSpaceUpdateFailedEvent { readonly unknown: false }
export interface VoiceSpaceUpdateFailedEvent extends Models.VoiceSpaceUpdateFailedEvent { readonly unknown: false }
export interface ImessageSpaceUpdateFailedEvent extends Models.ImessageSpaceUpdateFailedEvent { readonly unknown: false }
export interface TelegramSpaceUpdateFailedEvent extends Models.TelegramSpaceUpdateFailedEvent { readonly unknown: false }
export interface SmsSpaceParticipantsAddFailedEvent extends Models.SmsSpaceParticipantsAddFailedEvent { readonly unknown: false }
export interface WhatsappSpaceParticipantsAddFailedEvent extends Models.WhatsappSpaceParticipantsAddFailedEvent { readonly unknown: false }
export interface WhatsappBusinessSpaceParticipantsAddFailedEvent extends Models.WhatsappBusinessSpaceParticipantsAddFailedEvent { readonly unknown: false }
export interface EmailSpaceParticipantsAddFailedEvent extends Models.EmailSpaceParticipantsAddFailedEvent { readonly unknown: false }
export interface VoiceSpaceParticipantsAddFailedEvent extends Models.VoiceSpaceParticipantsAddFailedEvent { readonly unknown: false }
export interface ImessageSpaceParticipantsAddFailedEvent extends Models.ImessageSpaceParticipantsAddFailedEvent { readonly unknown: false }
export interface TelegramSpaceParticipantsAddFailedEvent extends Models.TelegramSpaceParticipantsAddFailedEvent { readonly unknown: false }
export interface SmsSpaceParticipantsRemoveFailedEvent extends Models.SmsSpaceParticipantsRemoveFailedEvent { readonly unknown: false }
export interface WhatsappSpaceParticipantsRemoveFailedEvent extends Models.WhatsappSpaceParticipantsRemoveFailedEvent { readonly unknown: false }
export interface WhatsappBusinessSpaceParticipantsRemoveFailedEvent extends Models.WhatsappBusinessSpaceParticipantsRemoveFailedEvent { readonly unknown: false }
export interface EmailSpaceParticipantsRemoveFailedEvent extends Models.EmailSpaceParticipantsRemoveFailedEvent { readonly unknown: false }
export interface VoiceSpaceParticipantsRemoveFailedEvent extends Models.VoiceSpaceParticipantsRemoveFailedEvent { readonly unknown: false }
export interface ImessageSpaceParticipantsRemoveFailedEvent extends Models.ImessageSpaceParticipantsRemoveFailedEvent { readonly unknown: false }
export interface TelegramSpaceParticipantsRemoveFailedEvent extends Models.TelegramSpaceParticipantsRemoveFailedEvent { readonly unknown: false }
export interface SmsSpaceReadFailedEvent extends Models.SmsSpaceReadFailedEvent { readonly unknown: false }
export interface WhatsappSpaceReadFailedEvent extends Models.WhatsappSpaceReadFailedEvent { readonly unknown: false }
export interface WhatsappBusinessSpaceReadFailedEvent extends Models.WhatsappBusinessSpaceReadFailedEvent { readonly unknown: false }
export interface EmailSpaceReadFailedEvent extends Models.EmailSpaceReadFailedEvent { readonly unknown: false }
export interface ImessageSpaceReadFailedEvent extends Models.ImessageSpaceReadFailedEvent { readonly unknown: false }
export interface TelegramSpaceReadFailedEvent extends Models.TelegramSpaceReadFailedEvent { readonly unknown: false }
export interface VoiceCallStartedEvent extends Models.VoiceCallStartedEvent { readonly unknown: false }
export interface VoiceCallRingingEvent extends Models.VoiceCallRingingEvent { readonly unknown: false }
export interface VoiceCallAnsweredEvent extends Models.VoiceCallAnsweredEvent { readonly unknown: false }
export interface VoiceCallConnectedEvent extends Models.VoiceCallConnectedEvent { readonly unknown: false }
export interface VoiceCallEndedEvent extends Models.VoiceCallEndedEvent { readonly unknown: false }
export interface VoiceCallDtmfReceivedEvent extends Models.VoiceCallDtmfReceivedEvent { readonly unknown: false }
export interface AnyExternalWebhookReceivedEvent extends Models.AnyExternalWebhookReceivedEvent { readonly unknown: false }
export interface WebhooksWebhookPingEvent extends Models.WebhooksWebhookPingEvent { readonly unknown: false }

export type KnownEvent = SmsMessageReceivedEvent
  | WhatsappMessageReceivedEvent
  | WhatsappBusinessMessageReceivedEvent
  | EmailMessageReceivedEvent
  | ImessageMessageReceivedEvent
  | TelegramMessageReceivedEvent
  | SmsMessageDispatchedEvent
  | WhatsappMessageDispatchedEvent
  | WhatsappBusinessMessageDispatchedEvent
  | EmailMessageDispatchedEvent
  | ImessageMessageDispatchedEvent
  | TelegramMessageDispatchedEvent
  | SmsMessageAcceptedEvent
  | WhatsappMessageAcceptedEvent
  | WhatsappBusinessMessageAcceptedEvent
  | EmailMessageAcceptedEvent
  | ImessageMessageAcceptedEvent
  | TelegramMessageAcceptedEvent
  | SmsMessageDeliveredEvent
  | WhatsappMessageDeliveredEvent
  | WhatsappBusinessMessageDeliveredEvent
  | EmailMessageDeliveredEvent
  | ImessageMessageDeliveredEvent
  | TelegramMessageDeliveredEvent
  | SmsMessageFailedEvent
  | WhatsappMessageFailedEvent
  | WhatsappBusinessMessageFailedEvent
  | EmailMessageFailedEvent
  | ImessageMessageFailedEvent
  | TelegramMessageFailedEvent
  | SmsMessageUpdatedEvent
  | WhatsappMessageUpdatedEvent
  | WhatsappBusinessMessageUpdatedEvent
  | EmailMessageUpdatedEvent
  | ImessageMessageUpdatedEvent
  | TelegramMessageUpdatedEvent
  | SmsMessageDeletedEvent
  | WhatsappMessageDeletedEvent
  | WhatsappBusinessMessageDeletedEvent
  | EmailMessageDeletedEvent
  | ImessageMessageDeletedEvent
  | TelegramMessageDeletedEvent
  | SmsMessageNotifiedEvent
  | WhatsappMessageNotifiedEvent
  | WhatsappBusinessMessageNotifiedEvent
  | EmailMessageNotifiedEvent
  | ImessageMessageNotifiedEvent
  | TelegramMessageNotifiedEvent
  | EmailEmailComplaintReceivedEvent
  | EmailPlatformSendingPausedEvent
  | EmailPlatformSendingResumedEvent
  | SmsPlatformConnectionStatusChangedEvent
  | WhatsappPlatformConnectionStatusChangedEvent
  | WhatsappBusinessPlatformConnectionStatusChangedEvent
  | EmailPlatformConnectionStatusChangedEvent
  | VoicePlatformConnectionStatusChangedEvent
  | ImessagePlatformConnectionStatusChangedEvent
  | TelegramPlatformConnectionStatusChangedEvent
  | SmsSpaceCreatedEvent
  | WhatsappSpaceCreatedEvent
  | WhatsappBusinessSpaceCreatedEvent
  | EmailSpaceCreatedEvent
  | VoiceSpaceCreatedEvent
  | ImessageSpaceCreatedEvent
  | TelegramSpaceCreatedEvent
  | SmsSpaceUpdatedEvent
  | WhatsappSpaceUpdatedEvent
  | WhatsappBusinessSpaceUpdatedEvent
  | EmailSpaceUpdatedEvent
  | VoiceSpaceUpdatedEvent
  | ImessageSpaceUpdatedEvent
  | TelegramSpaceUpdatedEvent
  | SmsSpaceReadsUpdatedEvent
  | WhatsappSpaceReadsUpdatedEvent
  | WhatsappBusinessSpaceReadsUpdatedEvent
  | EmailSpaceReadsUpdatedEvent
  | ImessageSpaceReadsUpdatedEvent
  | TelegramSpaceReadsUpdatedEvent
  | SmsMessageUpdateFailedEvent
  | WhatsappMessageUpdateFailedEvent
  | WhatsappBusinessMessageUpdateFailedEvent
  | EmailMessageUpdateFailedEvent
  | ImessageMessageUpdateFailedEvent
  | TelegramMessageUpdateFailedEvent
  | SmsMessageDeleteFailedEvent
  | WhatsappMessageDeleteFailedEvent
  | WhatsappBusinessMessageDeleteFailedEvent
  | EmailMessageDeleteFailedEvent
  | ImessageMessageDeleteFailedEvent
  | TelegramMessageDeleteFailedEvent
  | SmsMessageNotifyFailedEvent
  | WhatsappMessageNotifyFailedEvent
  | WhatsappBusinessMessageNotifyFailedEvent
  | EmailMessageNotifyFailedEvent
  | ImessageMessageNotifyFailedEvent
  | TelegramMessageNotifyFailedEvent
  | SmsSpaceCreateFailedEvent
  | WhatsappSpaceCreateFailedEvent
  | WhatsappBusinessSpaceCreateFailedEvent
  | EmailSpaceCreateFailedEvent
  | VoiceSpaceCreateFailedEvent
  | ImessageSpaceCreateFailedEvent
  | TelegramSpaceCreateFailedEvent
  | SmsSpaceUpdateFailedEvent
  | WhatsappSpaceUpdateFailedEvent
  | WhatsappBusinessSpaceUpdateFailedEvent
  | EmailSpaceUpdateFailedEvent
  | VoiceSpaceUpdateFailedEvent
  | ImessageSpaceUpdateFailedEvent
  | TelegramSpaceUpdateFailedEvent
  | SmsSpaceParticipantsAddFailedEvent
  | WhatsappSpaceParticipantsAddFailedEvent
  | WhatsappBusinessSpaceParticipantsAddFailedEvent
  | EmailSpaceParticipantsAddFailedEvent
  | VoiceSpaceParticipantsAddFailedEvent
  | ImessageSpaceParticipantsAddFailedEvent
  | TelegramSpaceParticipantsAddFailedEvent
  | SmsSpaceParticipantsRemoveFailedEvent
  | WhatsappSpaceParticipantsRemoveFailedEvent
  | WhatsappBusinessSpaceParticipantsRemoveFailedEvent
  | EmailSpaceParticipantsRemoveFailedEvent
  | VoiceSpaceParticipantsRemoveFailedEvent
  | ImessageSpaceParticipantsRemoveFailedEvent
  | TelegramSpaceParticipantsRemoveFailedEvent
  | SmsSpaceReadFailedEvent
  | WhatsappSpaceReadFailedEvent
  | WhatsappBusinessSpaceReadFailedEvent
  | EmailSpaceReadFailedEvent
  | ImessageSpaceReadFailedEvent
  | TelegramSpaceReadFailedEvent
  | VoiceCallStartedEvent
  | VoiceCallRingingEvent
  | VoiceCallAnsweredEvent
  | VoiceCallConnectedEvent
  | VoiceCallEndedEvent
  | VoiceCallDtmfReceivedEvent
  | AnyExternalWebhookReceivedEvent
  | WebhooksWebhookPingEvent;
export type Event = KnownEvent | UnknownEvent<typeof API_VERSION>;

const readers: ReadonlyMap<string, Reader<KnownEvent>> = new Map([
  ["message.received", { openSource: true, variants: new Map<string | null, ZodType<KnownEvent>>([["sms.photon", Schema.zSmsMessageReceivedEvent.transform((event): SmsMessageReceivedEvent => ({ ...event, unknown: false }))], ["whatsapp.photon", Schema.zWhatsappMessageReceivedEvent.transform((event): WhatsappMessageReceivedEvent => ({ ...event, unknown: false }))], ["whatsapp_business.photon", Schema.zWhatsappBusinessMessageReceivedEvent.transform((event): WhatsappBusinessMessageReceivedEvent => ({ ...event, unknown: false }))], ["email.photon", Schema.zEmailMessageReceivedEvent.transform((event): EmailMessageReceivedEvent => ({ ...event, unknown: false }))], ["imessage.photon", Schema.zImessageMessageReceivedEvent.transform((event): ImessageMessageReceivedEvent => ({ ...event, unknown: false }))], ["telegram.photon", Schema.zTelegramMessageReceivedEvent.transform((event): TelegramMessageReceivedEvent => ({ ...event, unknown: false }))]]) }],
  ["message.dispatched", { openSource: true, variants: new Map<string | null, ZodType<KnownEvent>>([["sms.photon", Schema.zSmsMessageDispatchedEvent.transform((event): SmsMessageDispatchedEvent => ({ ...event, unknown: false }))], ["whatsapp.photon", Schema.zWhatsappMessageDispatchedEvent.transform((event): WhatsappMessageDispatchedEvent => ({ ...event, unknown: false }))], ["whatsapp_business.photon", Schema.zWhatsappBusinessMessageDispatchedEvent.transform((event): WhatsappBusinessMessageDispatchedEvent => ({ ...event, unknown: false }))], ["email.photon", Schema.zEmailMessageDispatchedEvent.transform((event): EmailMessageDispatchedEvent => ({ ...event, unknown: false }))], ["imessage.photon", Schema.zImessageMessageDispatchedEvent.transform((event): ImessageMessageDispatchedEvent => ({ ...event, unknown: false }))], ["telegram.photon", Schema.zTelegramMessageDispatchedEvent.transform((event): TelegramMessageDispatchedEvent => ({ ...event, unknown: false }))]]) }],
  ["message.accepted", { openSource: true, variants: new Map<string | null, ZodType<KnownEvent>>([["sms.photon", Schema.zSmsMessageAcceptedEvent.transform((event): SmsMessageAcceptedEvent => ({ ...event, unknown: false }))], ["whatsapp.photon", Schema.zWhatsappMessageAcceptedEvent.transform((event): WhatsappMessageAcceptedEvent => ({ ...event, unknown: false }))], ["whatsapp_business.photon", Schema.zWhatsappBusinessMessageAcceptedEvent.transform((event): WhatsappBusinessMessageAcceptedEvent => ({ ...event, unknown: false }))], ["email.photon", Schema.zEmailMessageAcceptedEvent.transform((event): EmailMessageAcceptedEvent => ({ ...event, unknown: false }))], ["imessage.photon", Schema.zImessageMessageAcceptedEvent.transform((event): ImessageMessageAcceptedEvent => ({ ...event, unknown: false }))], ["telegram.photon", Schema.zTelegramMessageAcceptedEvent.transform((event): TelegramMessageAcceptedEvent => ({ ...event, unknown: false }))]]) }],
  ["message.delivered", { openSource: true, variants: new Map<string | null, ZodType<KnownEvent>>([["sms.photon", Schema.zSmsMessageDeliveredEvent.transform((event): SmsMessageDeliveredEvent => ({ ...event, unknown: false }))], ["whatsapp.photon", Schema.zWhatsappMessageDeliveredEvent.transform((event): WhatsappMessageDeliveredEvent => ({ ...event, unknown: false }))], ["whatsapp_business.photon", Schema.zWhatsappBusinessMessageDeliveredEvent.transform((event): WhatsappBusinessMessageDeliveredEvent => ({ ...event, unknown: false }))], ["email.photon", Schema.zEmailMessageDeliveredEvent.transform((event): EmailMessageDeliveredEvent => ({ ...event, unknown: false }))], ["imessage.photon", Schema.zImessageMessageDeliveredEvent.transform((event): ImessageMessageDeliveredEvent => ({ ...event, unknown: false }))], ["telegram.photon", Schema.zTelegramMessageDeliveredEvent.transform((event): TelegramMessageDeliveredEvent => ({ ...event, unknown: false }))]]) }],
  ["message.failed", { openSource: true, variants: new Map<string | null, ZodType<KnownEvent>>([["sms.photon", Schema.zSmsMessageFailedEvent.transform((event): SmsMessageFailedEvent => ({ ...event, unknown: false }))], ["whatsapp.photon", Schema.zWhatsappMessageFailedEvent.transform((event): WhatsappMessageFailedEvent => ({ ...event, unknown: false }))], ["whatsapp_business.photon", Schema.zWhatsappBusinessMessageFailedEvent.transform((event): WhatsappBusinessMessageFailedEvent => ({ ...event, unknown: false }))], ["email.photon", Schema.zEmailMessageFailedEvent.transform((event): EmailMessageFailedEvent => ({ ...event, unknown: false }))], ["imessage.photon", Schema.zImessageMessageFailedEvent.transform((event): ImessageMessageFailedEvent => ({ ...event, unknown: false }))], ["telegram.photon", Schema.zTelegramMessageFailedEvent.transform((event): TelegramMessageFailedEvent => ({ ...event, unknown: false }))]]) }],
  ["message.updated", { openSource: true, variants: new Map<string | null, ZodType<KnownEvent>>([["sms.photon", Schema.zSmsMessageUpdatedEvent.transform((event): SmsMessageUpdatedEvent => ({ ...event, unknown: false }))], ["whatsapp.photon", Schema.zWhatsappMessageUpdatedEvent.transform((event): WhatsappMessageUpdatedEvent => ({ ...event, unknown: false }))], ["whatsapp_business.photon", Schema.zWhatsappBusinessMessageUpdatedEvent.transform((event): WhatsappBusinessMessageUpdatedEvent => ({ ...event, unknown: false }))], ["email.photon", Schema.zEmailMessageUpdatedEvent.transform((event): EmailMessageUpdatedEvent => ({ ...event, unknown: false }))], ["imessage.photon", Schema.zImessageMessageUpdatedEvent.transform((event): ImessageMessageUpdatedEvent => ({ ...event, unknown: false }))], ["telegram.photon", Schema.zTelegramMessageUpdatedEvent.transform((event): TelegramMessageUpdatedEvent => ({ ...event, unknown: false }))]]) }],
  ["message.deleted", { openSource: true, variants: new Map<string | null, ZodType<KnownEvent>>([["sms.photon", Schema.zSmsMessageDeletedEvent.transform((event): SmsMessageDeletedEvent => ({ ...event, unknown: false }))], ["whatsapp.photon", Schema.zWhatsappMessageDeletedEvent.transform((event): WhatsappMessageDeletedEvent => ({ ...event, unknown: false }))], ["whatsapp_business.photon", Schema.zWhatsappBusinessMessageDeletedEvent.transform((event): WhatsappBusinessMessageDeletedEvent => ({ ...event, unknown: false }))], ["email.photon", Schema.zEmailMessageDeletedEvent.transform((event): EmailMessageDeletedEvent => ({ ...event, unknown: false }))], ["imessage.photon", Schema.zImessageMessageDeletedEvent.transform((event): ImessageMessageDeletedEvent => ({ ...event, unknown: false }))], ["telegram.photon", Schema.zTelegramMessageDeletedEvent.transform((event): TelegramMessageDeletedEvent => ({ ...event, unknown: false }))]]) }],
  ["message.notified", { openSource: true, variants: new Map<string | null, ZodType<KnownEvent>>([["sms.photon", Schema.zSmsMessageNotifiedEvent.transform((event): SmsMessageNotifiedEvent => ({ ...event, unknown: false }))], ["whatsapp.photon", Schema.zWhatsappMessageNotifiedEvent.transform((event): WhatsappMessageNotifiedEvent => ({ ...event, unknown: false }))], ["whatsapp_business.photon", Schema.zWhatsappBusinessMessageNotifiedEvent.transform((event): WhatsappBusinessMessageNotifiedEvent => ({ ...event, unknown: false }))], ["email.photon", Schema.zEmailMessageNotifiedEvent.transform((event): EmailMessageNotifiedEvent => ({ ...event, unknown: false }))], ["imessage.photon", Schema.zImessageMessageNotifiedEvent.transform((event): ImessageMessageNotifiedEvent => ({ ...event, unknown: false }))], ["telegram.photon", Schema.zTelegramMessageNotifiedEvent.transform((event): TelegramMessageNotifiedEvent => ({ ...event, unknown: false }))]]) }],
  ["email.complaint.received", { openSource: true, variants: new Map<string | null, ZodType<KnownEvent>>([["email.photon", Schema.zEmailEmailComplaintReceivedEvent.transform((event): EmailEmailComplaintReceivedEvent => ({ ...event, unknown: false }))]]) }],
  ["platform.sending.paused", { openSource: true, variants: new Map<string | null, ZodType<KnownEvent>>([["email.photon", Schema.zEmailPlatformSendingPausedEvent.transform((event): EmailPlatformSendingPausedEvent => ({ ...event, unknown: false }))]]) }],
  ["platform.sending.resumed", { openSource: true, variants: new Map<string | null, ZodType<KnownEvent>>([["email.photon", Schema.zEmailPlatformSendingResumedEvent.transform((event): EmailPlatformSendingResumedEvent => ({ ...event, unknown: false }))]]) }],
  ["platform.connection.status.changed", { openSource: true, variants: new Map<string | null, ZodType<KnownEvent>>([["sms.photon", Schema.zSmsPlatformConnectionStatusChangedEvent.transform((event): SmsPlatformConnectionStatusChangedEvent => ({ ...event, unknown: false }))], ["whatsapp.photon", Schema.zWhatsappPlatformConnectionStatusChangedEvent.transform((event): WhatsappPlatformConnectionStatusChangedEvent => ({ ...event, unknown: false }))], ["whatsapp_business.photon", Schema.zWhatsappBusinessPlatformConnectionStatusChangedEvent.transform((event): WhatsappBusinessPlatformConnectionStatusChangedEvent => ({ ...event, unknown: false }))], ["email.photon", Schema.zEmailPlatformConnectionStatusChangedEvent.transform((event): EmailPlatformConnectionStatusChangedEvent => ({ ...event, unknown: false }))], ["voice.photon", Schema.zVoicePlatformConnectionStatusChangedEvent.transform((event): VoicePlatformConnectionStatusChangedEvent => ({ ...event, unknown: false }))], ["imessage.photon", Schema.zImessagePlatformConnectionStatusChangedEvent.transform((event): ImessagePlatformConnectionStatusChangedEvent => ({ ...event, unknown: false }))], ["telegram.photon", Schema.zTelegramPlatformConnectionStatusChangedEvent.transform((event): TelegramPlatformConnectionStatusChangedEvent => ({ ...event, unknown: false }))]]) }],
  ["space.created", { openSource: true, variants: new Map<string | null, ZodType<KnownEvent>>([["sms.photon", Schema.zSmsSpaceCreatedEvent.transform((event): SmsSpaceCreatedEvent => ({ ...event, unknown: false }))], ["whatsapp.photon", Schema.zWhatsappSpaceCreatedEvent.transform((event): WhatsappSpaceCreatedEvent => ({ ...event, unknown: false }))], ["whatsapp_business.photon", Schema.zWhatsappBusinessSpaceCreatedEvent.transform((event): WhatsappBusinessSpaceCreatedEvent => ({ ...event, unknown: false }))], ["email.photon", Schema.zEmailSpaceCreatedEvent.transform((event): EmailSpaceCreatedEvent => ({ ...event, unknown: false }))], ["voice.photon", Schema.zVoiceSpaceCreatedEvent.transform((event): VoiceSpaceCreatedEvent => ({ ...event, unknown: false }))], ["imessage.photon", Schema.zImessageSpaceCreatedEvent.transform((event): ImessageSpaceCreatedEvent => ({ ...event, unknown: false }))], ["telegram.photon", Schema.zTelegramSpaceCreatedEvent.transform((event): TelegramSpaceCreatedEvent => ({ ...event, unknown: false }))]]) }],
  ["space.updated", { openSource: true, variants: new Map<string | null, ZodType<KnownEvent>>([["sms.photon", Schema.zSmsSpaceUpdatedEvent.transform((event): SmsSpaceUpdatedEvent => ({ ...event, unknown: false }))], ["whatsapp.photon", Schema.zWhatsappSpaceUpdatedEvent.transform((event): WhatsappSpaceUpdatedEvent => ({ ...event, unknown: false }))], ["whatsapp_business.photon", Schema.zWhatsappBusinessSpaceUpdatedEvent.transform((event): WhatsappBusinessSpaceUpdatedEvent => ({ ...event, unknown: false }))], ["email.photon", Schema.zEmailSpaceUpdatedEvent.transform((event): EmailSpaceUpdatedEvent => ({ ...event, unknown: false }))], ["voice.photon", Schema.zVoiceSpaceUpdatedEvent.transform((event): VoiceSpaceUpdatedEvent => ({ ...event, unknown: false }))], ["imessage.photon", Schema.zImessageSpaceUpdatedEvent.transform((event): ImessageSpaceUpdatedEvent => ({ ...event, unknown: false }))], ["telegram.photon", Schema.zTelegramSpaceUpdatedEvent.transform((event): TelegramSpaceUpdatedEvent => ({ ...event, unknown: false }))]]) }],
  ["space.reads.updated", { openSource: true, variants: new Map<string | null, ZodType<KnownEvent>>([["sms.photon", Schema.zSmsSpaceReadsUpdatedEvent.transform((event): SmsSpaceReadsUpdatedEvent => ({ ...event, unknown: false }))], ["whatsapp.photon", Schema.zWhatsappSpaceReadsUpdatedEvent.transform((event): WhatsappSpaceReadsUpdatedEvent => ({ ...event, unknown: false }))], ["whatsapp_business.photon", Schema.zWhatsappBusinessSpaceReadsUpdatedEvent.transform((event): WhatsappBusinessSpaceReadsUpdatedEvent => ({ ...event, unknown: false }))], ["email.photon", Schema.zEmailSpaceReadsUpdatedEvent.transform((event): EmailSpaceReadsUpdatedEvent => ({ ...event, unknown: false }))], ["imessage.photon", Schema.zImessageSpaceReadsUpdatedEvent.transform((event): ImessageSpaceReadsUpdatedEvent => ({ ...event, unknown: false }))], ["telegram.photon", Schema.zTelegramSpaceReadsUpdatedEvent.transform((event): TelegramSpaceReadsUpdatedEvent => ({ ...event, unknown: false }))]]) }],
  ["message.update.failed", { openSource: true, variants: new Map<string | null, ZodType<KnownEvent>>([["sms.photon", Schema.zSmsMessageUpdateFailedEvent.transform((event): SmsMessageUpdateFailedEvent => ({ ...event, unknown: false }))], ["whatsapp.photon", Schema.zWhatsappMessageUpdateFailedEvent.transform((event): WhatsappMessageUpdateFailedEvent => ({ ...event, unknown: false }))], ["whatsapp_business.photon", Schema.zWhatsappBusinessMessageUpdateFailedEvent.transform((event): WhatsappBusinessMessageUpdateFailedEvent => ({ ...event, unknown: false }))], ["email.photon", Schema.zEmailMessageUpdateFailedEvent.transform((event): EmailMessageUpdateFailedEvent => ({ ...event, unknown: false }))], ["imessage.photon", Schema.zImessageMessageUpdateFailedEvent.transform((event): ImessageMessageUpdateFailedEvent => ({ ...event, unknown: false }))], ["telegram.photon", Schema.zTelegramMessageUpdateFailedEvent.transform((event): TelegramMessageUpdateFailedEvent => ({ ...event, unknown: false }))]]) }],
  ["message.delete.failed", { openSource: true, variants: new Map<string | null, ZodType<KnownEvent>>([["sms.photon", Schema.zSmsMessageDeleteFailedEvent.transform((event): SmsMessageDeleteFailedEvent => ({ ...event, unknown: false }))], ["whatsapp.photon", Schema.zWhatsappMessageDeleteFailedEvent.transform((event): WhatsappMessageDeleteFailedEvent => ({ ...event, unknown: false }))], ["whatsapp_business.photon", Schema.zWhatsappBusinessMessageDeleteFailedEvent.transform((event): WhatsappBusinessMessageDeleteFailedEvent => ({ ...event, unknown: false }))], ["email.photon", Schema.zEmailMessageDeleteFailedEvent.transform((event): EmailMessageDeleteFailedEvent => ({ ...event, unknown: false }))], ["imessage.photon", Schema.zImessageMessageDeleteFailedEvent.transform((event): ImessageMessageDeleteFailedEvent => ({ ...event, unknown: false }))], ["telegram.photon", Schema.zTelegramMessageDeleteFailedEvent.transform((event): TelegramMessageDeleteFailedEvent => ({ ...event, unknown: false }))]]) }],
  ["message.notify.failed", { openSource: true, variants: new Map<string | null, ZodType<KnownEvent>>([["sms.photon", Schema.zSmsMessageNotifyFailedEvent.transform((event): SmsMessageNotifyFailedEvent => ({ ...event, unknown: false }))], ["whatsapp.photon", Schema.zWhatsappMessageNotifyFailedEvent.transform((event): WhatsappMessageNotifyFailedEvent => ({ ...event, unknown: false }))], ["whatsapp_business.photon", Schema.zWhatsappBusinessMessageNotifyFailedEvent.transform((event): WhatsappBusinessMessageNotifyFailedEvent => ({ ...event, unknown: false }))], ["email.photon", Schema.zEmailMessageNotifyFailedEvent.transform((event): EmailMessageNotifyFailedEvent => ({ ...event, unknown: false }))], ["imessage.photon", Schema.zImessageMessageNotifyFailedEvent.transform((event): ImessageMessageNotifyFailedEvent => ({ ...event, unknown: false }))], ["telegram.photon", Schema.zTelegramMessageNotifyFailedEvent.transform((event): TelegramMessageNotifyFailedEvent => ({ ...event, unknown: false }))]]) }],
  ["space.create.failed", { openSource: true, variants: new Map<string | null, ZodType<KnownEvent>>([["sms.photon", Schema.zSmsSpaceCreateFailedEvent.transform((event): SmsSpaceCreateFailedEvent => ({ ...event, unknown: false }))], ["whatsapp.photon", Schema.zWhatsappSpaceCreateFailedEvent.transform((event): WhatsappSpaceCreateFailedEvent => ({ ...event, unknown: false }))], ["whatsapp_business.photon", Schema.zWhatsappBusinessSpaceCreateFailedEvent.transform((event): WhatsappBusinessSpaceCreateFailedEvent => ({ ...event, unknown: false }))], ["email.photon", Schema.zEmailSpaceCreateFailedEvent.transform((event): EmailSpaceCreateFailedEvent => ({ ...event, unknown: false }))], ["voice.photon", Schema.zVoiceSpaceCreateFailedEvent.transform((event): VoiceSpaceCreateFailedEvent => ({ ...event, unknown: false }))], ["imessage.photon", Schema.zImessageSpaceCreateFailedEvent.transform((event): ImessageSpaceCreateFailedEvent => ({ ...event, unknown: false }))], ["telegram.photon", Schema.zTelegramSpaceCreateFailedEvent.transform((event): TelegramSpaceCreateFailedEvent => ({ ...event, unknown: false }))]]) }],
  ["space.update.failed", { openSource: true, variants: new Map<string | null, ZodType<KnownEvent>>([["sms.photon", Schema.zSmsSpaceUpdateFailedEvent.transform((event): SmsSpaceUpdateFailedEvent => ({ ...event, unknown: false }))], ["whatsapp.photon", Schema.zWhatsappSpaceUpdateFailedEvent.transform((event): WhatsappSpaceUpdateFailedEvent => ({ ...event, unknown: false }))], ["whatsapp_business.photon", Schema.zWhatsappBusinessSpaceUpdateFailedEvent.transform((event): WhatsappBusinessSpaceUpdateFailedEvent => ({ ...event, unknown: false }))], ["email.photon", Schema.zEmailSpaceUpdateFailedEvent.transform((event): EmailSpaceUpdateFailedEvent => ({ ...event, unknown: false }))], ["voice.photon", Schema.zVoiceSpaceUpdateFailedEvent.transform((event): VoiceSpaceUpdateFailedEvent => ({ ...event, unknown: false }))], ["imessage.photon", Schema.zImessageSpaceUpdateFailedEvent.transform((event): ImessageSpaceUpdateFailedEvent => ({ ...event, unknown: false }))], ["telegram.photon", Schema.zTelegramSpaceUpdateFailedEvent.transform((event): TelegramSpaceUpdateFailedEvent => ({ ...event, unknown: false }))]]) }],
  ["space.participants.add.failed", { openSource: true, variants: new Map<string | null, ZodType<KnownEvent>>([["sms.photon", Schema.zSmsSpaceParticipantsAddFailedEvent.transform((event): SmsSpaceParticipantsAddFailedEvent => ({ ...event, unknown: false }))], ["whatsapp.photon", Schema.zWhatsappSpaceParticipantsAddFailedEvent.transform((event): WhatsappSpaceParticipantsAddFailedEvent => ({ ...event, unknown: false }))], ["whatsapp_business.photon", Schema.zWhatsappBusinessSpaceParticipantsAddFailedEvent.transform((event): WhatsappBusinessSpaceParticipantsAddFailedEvent => ({ ...event, unknown: false }))], ["email.photon", Schema.zEmailSpaceParticipantsAddFailedEvent.transform((event): EmailSpaceParticipantsAddFailedEvent => ({ ...event, unknown: false }))], ["voice.photon", Schema.zVoiceSpaceParticipantsAddFailedEvent.transform((event): VoiceSpaceParticipantsAddFailedEvent => ({ ...event, unknown: false }))], ["imessage.photon", Schema.zImessageSpaceParticipantsAddFailedEvent.transform((event): ImessageSpaceParticipantsAddFailedEvent => ({ ...event, unknown: false }))], ["telegram.photon", Schema.zTelegramSpaceParticipantsAddFailedEvent.transform((event): TelegramSpaceParticipantsAddFailedEvent => ({ ...event, unknown: false }))]]) }],
  ["space.participants.remove.failed", { openSource: true, variants: new Map<string | null, ZodType<KnownEvent>>([["sms.photon", Schema.zSmsSpaceParticipantsRemoveFailedEvent.transform((event): SmsSpaceParticipantsRemoveFailedEvent => ({ ...event, unknown: false }))], ["whatsapp.photon", Schema.zWhatsappSpaceParticipantsRemoveFailedEvent.transform((event): WhatsappSpaceParticipantsRemoveFailedEvent => ({ ...event, unknown: false }))], ["whatsapp_business.photon", Schema.zWhatsappBusinessSpaceParticipantsRemoveFailedEvent.transform((event): WhatsappBusinessSpaceParticipantsRemoveFailedEvent => ({ ...event, unknown: false }))], ["email.photon", Schema.zEmailSpaceParticipantsRemoveFailedEvent.transform((event): EmailSpaceParticipantsRemoveFailedEvent => ({ ...event, unknown: false }))], ["voice.photon", Schema.zVoiceSpaceParticipantsRemoveFailedEvent.transform((event): VoiceSpaceParticipantsRemoveFailedEvent => ({ ...event, unknown: false }))], ["imessage.photon", Schema.zImessageSpaceParticipantsRemoveFailedEvent.transform((event): ImessageSpaceParticipantsRemoveFailedEvent => ({ ...event, unknown: false }))], ["telegram.photon", Schema.zTelegramSpaceParticipantsRemoveFailedEvent.transform((event): TelegramSpaceParticipantsRemoveFailedEvent => ({ ...event, unknown: false }))]]) }],
  ["space.read.failed", { openSource: true, variants: new Map<string | null, ZodType<KnownEvent>>([["sms.photon", Schema.zSmsSpaceReadFailedEvent.transform((event): SmsSpaceReadFailedEvent => ({ ...event, unknown: false }))], ["whatsapp.photon", Schema.zWhatsappSpaceReadFailedEvent.transform((event): WhatsappSpaceReadFailedEvent => ({ ...event, unknown: false }))], ["whatsapp_business.photon", Schema.zWhatsappBusinessSpaceReadFailedEvent.transform((event): WhatsappBusinessSpaceReadFailedEvent => ({ ...event, unknown: false }))], ["email.photon", Schema.zEmailSpaceReadFailedEvent.transform((event): EmailSpaceReadFailedEvent => ({ ...event, unknown: false }))], ["imessage.photon", Schema.zImessageSpaceReadFailedEvent.transform((event): ImessageSpaceReadFailedEvent => ({ ...event, unknown: false }))], ["telegram.photon", Schema.zTelegramSpaceReadFailedEvent.transform((event): TelegramSpaceReadFailedEvent => ({ ...event, unknown: false }))]]) }],
  ["call.started", { openSource: true, variants: new Map<string | null, ZodType<KnownEvent>>([["voice.photon", Schema.zVoiceCallStartedEvent.transform((event): VoiceCallStartedEvent => ({ ...event, unknown: false }))]]) }],
  ["call.ringing", { openSource: true, variants: new Map<string | null, ZodType<KnownEvent>>([["voice.photon", Schema.zVoiceCallRingingEvent.transform((event): VoiceCallRingingEvent => ({ ...event, unknown: false }))]]) }],
  ["call.answered", { openSource: true, variants: new Map<string | null, ZodType<KnownEvent>>([["voice.photon", Schema.zVoiceCallAnsweredEvent.transform((event): VoiceCallAnsweredEvent => ({ ...event, unknown: false }))]]) }],
  ["call.connected", { openSource: true, variants: new Map<string | null, ZodType<KnownEvent>>([["voice.photon", Schema.zVoiceCallConnectedEvent.transform((event): VoiceCallConnectedEvent => ({ ...event, unknown: false }))]]) }],
  ["call.ended", { openSource: true, variants: new Map<string | null, ZodType<KnownEvent>>([["voice.photon", Schema.zVoiceCallEndedEvent.transform((event): VoiceCallEndedEvent => ({ ...event, unknown: false }))]]) }],
  ["call.dtmf.received", { openSource: true, variants: new Map<string | null, ZodType<KnownEvent>>([["voice.photon", Schema.zVoiceCallDtmfReceivedEvent.transform((event): VoiceCallDtmfReceivedEvent => ({ ...event, unknown: false }))]]) }],
  ["external-webhook.received", { openSource: false, variants: new Map<string | null, ZodType<KnownEvent>>([[null, Schema.zAnyExternalWebhookReceivedEvent.transform((event): AnyExternalWebhookReceivedEvent => ({ ...event, unknown: false }))]]) }],
  ["webhook.ping", { openSource: true, variants: new Map<string | null, ZodType<KnownEvent>>([["webhooks.photon", Schema.zWebhooksWebhookPingEvent.transform((event): WebhooksWebhookPingEvent => ({ ...event, unknown: false }))]]) }],
]);

export function parseWebhookEnvelope(envelope: EventEnvelope): Event {
  return readDatedEvent(envelope, API_VERSION, readers);
}

export function parseWebhook(body: string | Uint8Array, headers: WebhookHeaders, options: VerifyWebhookOptions): Event {
  return parseWebhookEnvelope(verifyWebhook(body, headers, options));
}
