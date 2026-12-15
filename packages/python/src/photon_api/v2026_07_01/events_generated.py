# Generated from the dated Contracts reader. Do not edit.
from collections.abc import Mapping
from typing import TypeAlias

from .._event_envelope import EventEnvelope
from .._event_reader import UnknownEvent, read_dated_event
from ..webhooks import verify_webhook
from . import event_models_generated as models
from .config_generated import API_VERSION

KnownEvent: TypeAlias = (
    models.SmsMessageReceivedEvent
    | models.WhatsappMessageReceivedEvent
    | models.WhatsappBusinessMessageReceivedEvent
    | models.EmailMessageReceivedEvent
    | models.ImessageMessageReceivedEvent
    | models.TelegramMessageReceivedEvent
    | models.SmsMessageDispatchedEvent
    | models.WhatsappMessageDispatchedEvent
    | models.WhatsappBusinessMessageDispatchedEvent
    | models.EmailMessageDispatchedEvent
    | models.ImessageMessageDispatchedEvent
    | models.TelegramMessageDispatchedEvent
    | models.SmsMessageAcceptedEvent
    | models.WhatsappMessageAcceptedEvent
    | models.WhatsappBusinessMessageAcceptedEvent
    | models.EmailMessageAcceptedEvent
    | models.ImessageMessageAcceptedEvent
    | models.TelegramMessageAcceptedEvent
    | models.SmsMessageDeliveredEvent
    | models.WhatsappMessageDeliveredEvent
    | models.WhatsappBusinessMessageDeliveredEvent
    | models.EmailMessageDeliveredEvent
    | models.ImessageMessageDeliveredEvent
    | models.TelegramMessageDeliveredEvent
    | models.SmsMessageFailedEvent
    | models.WhatsappMessageFailedEvent
    | models.WhatsappBusinessMessageFailedEvent
    | models.EmailMessageFailedEvent
    | models.ImessageMessageFailedEvent
    | models.TelegramMessageFailedEvent
    | models.SmsMessageUpdatedEvent
    | models.WhatsappMessageUpdatedEvent
    | models.WhatsappBusinessMessageUpdatedEvent
    | models.EmailMessageUpdatedEvent
    | models.ImessageMessageUpdatedEvent
    | models.TelegramMessageUpdatedEvent
    | models.SmsMessageDeletedEvent
    | models.WhatsappMessageDeletedEvent
    | models.WhatsappBusinessMessageDeletedEvent
    | models.EmailMessageDeletedEvent
    | models.ImessageMessageDeletedEvent
    | models.TelegramMessageDeletedEvent
    | models.SmsMessageNotifiedEvent
    | models.WhatsappMessageNotifiedEvent
    | models.WhatsappBusinessMessageNotifiedEvent
    | models.EmailMessageNotifiedEvent
    | models.ImessageMessageNotifiedEvent
    | models.TelegramMessageNotifiedEvent
    | models.EmailEmailComplaintReceivedEvent
    | models.EmailPlatformSendingPausedEvent
    | models.EmailPlatformSendingResumedEvent
    | models.SmsPlatformConnectionStatusChangedEvent
    | models.WhatsappPlatformConnectionStatusChangedEvent
    | models.WhatsappBusinessPlatformConnectionStatusChangedEvent
    | models.EmailPlatformConnectionStatusChangedEvent
    | models.VoicePlatformConnectionStatusChangedEvent
    | models.ImessagePlatformConnectionStatusChangedEvent
    | models.TelegramPlatformConnectionStatusChangedEvent
    | models.SmsSpaceCreatedEvent
    | models.WhatsappSpaceCreatedEvent
    | models.WhatsappBusinessSpaceCreatedEvent
    | models.EmailSpaceCreatedEvent
    | models.VoiceSpaceCreatedEvent
    | models.ImessageSpaceCreatedEvent
    | models.TelegramSpaceCreatedEvent
    | models.SmsSpaceUpdatedEvent
    | models.WhatsappSpaceUpdatedEvent
    | models.WhatsappBusinessSpaceUpdatedEvent
    | models.EmailSpaceUpdatedEvent
    | models.VoiceSpaceUpdatedEvent
    | models.ImessageSpaceUpdatedEvent
    | models.TelegramSpaceUpdatedEvent
    | models.SmsSpaceReadsUpdatedEvent
    | models.WhatsappSpaceReadsUpdatedEvent
    | models.WhatsappBusinessSpaceReadsUpdatedEvent
    | models.EmailSpaceReadsUpdatedEvent
    | models.ImessageSpaceReadsUpdatedEvent
    | models.TelegramSpaceReadsUpdatedEvent
    | models.SmsMessageUpdateFailedEvent
    | models.WhatsappMessageUpdateFailedEvent
    | models.WhatsappBusinessMessageUpdateFailedEvent
    | models.EmailMessageUpdateFailedEvent
    | models.ImessageMessageUpdateFailedEvent
    | models.TelegramMessageUpdateFailedEvent
    | models.SmsMessageDeleteFailedEvent
    | models.WhatsappMessageDeleteFailedEvent
    | models.WhatsappBusinessMessageDeleteFailedEvent
    | models.EmailMessageDeleteFailedEvent
    | models.ImessageMessageDeleteFailedEvent
    | models.TelegramMessageDeleteFailedEvent
    | models.SmsMessageNotifyFailedEvent
    | models.WhatsappMessageNotifyFailedEvent
    | models.WhatsappBusinessMessageNotifyFailedEvent
    | models.EmailMessageNotifyFailedEvent
    | models.ImessageMessageNotifyFailedEvent
    | models.TelegramMessageNotifyFailedEvent
    | models.SmsSpaceCreateFailedEvent
    | models.WhatsappSpaceCreateFailedEvent
    | models.WhatsappBusinessSpaceCreateFailedEvent
    | models.EmailSpaceCreateFailedEvent
    | models.VoiceSpaceCreateFailedEvent
    | models.ImessageSpaceCreateFailedEvent
    | models.TelegramSpaceCreateFailedEvent
    | models.SmsSpaceUpdateFailedEvent
    | models.WhatsappSpaceUpdateFailedEvent
    | models.WhatsappBusinessSpaceUpdateFailedEvent
    | models.EmailSpaceUpdateFailedEvent
    | models.VoiceSpaceUpdateFailedEvent
    | models.ImessageSpaceUpdateFailedEvent
    | models.TelegramSpaceUpdateFailedEvent
    | models.SmsSpaceParticipantsAddFailedEvent
    | models.WhatsappSpaceParticipantsAddFailedEvent
    | models.WhatsappBusinessSpaceParticipantsAddFailedEvent
    | models.EmailSpaceParticipantsAddFailedEvent
    | models.VoiceSpaceParticipantsAddFailedEvent
    | models.ImessageSpaceParticipantsAddFailedEvent
    | models.TelegramSpaceParticipantsAddFailedEvent
    | models.SmsSpaceParticipantsRemoveFailedEvent
    | models.WhatsappSpaceParticipantsRemoveFailedEvent
    | models.WhatsappBusinessSpaceParticipantsRemoveFailedEvent
    | models.EmailSpaceParticipantsRemoveFailedEvent
    | models.VoiceSpaceParticipantsRemoveFailedEvent
    | models.ImessageSpaceParticipantsRemoveFailedEvent
    | models.TelegramSpaceParticipantsRemoveFailedEvent
    | models.SmsSpaceReadFailedEvent
    | models.WhatsappSpaceReadFailedEvent
    | models.WhatsappBusinessSpaceReadFailedEvent
    | models.EmailSpaceReadFailedEvent
    | models.ImessageSpaceReadFailedEvent
    | models.TelegramSpaceReadFailedEvent
    | models.VoiceCallStartedEvent
    | models.VoiceCallRingingEvent
    | models.VoiceCallAnsweredEvent
    | models.VoiceCallConnectedEvent
    | models.VoiceCallEndedEvent
    | models.VoiceCallDtmfReceivedEvent
    | models.AnyExternalWebhookReceivedEvent
    | models.WebhooksWebhookPingEvent
)
Event: TypeAlias = KnownEvent | UnknownEvent

READERS: dict[str, tuple[bool, dict[str | None, type[KnownEvent]]]] = {
    "message.received": (
        True,
        {
            "sms.photon": models.SmsMessageReceivedEvent,
            "whatsapp.photon": models.WhatsappMessageReceivedEvent,
            "whatsapp_business.photon": models.WhatsappBusinessMessageReceivedEvent,
            "email.photon": models.EmailMessageReceivedEvent,
            "imessage.photon": models.ImessageMessageReceivedEvent,
            "telegram.photon": models.TelegramMessageReceivedEvent,
        },
    ),
    "message.dispatched": (
        True,
        {
            "sms.photon": models.SmsMessageDispatchedEvent,
            "whatsapp.photon": models.WhatsappMessageDispatchedEvent,
            "whatsapp_business.photon": models.WhatsappBusinessMessageDispatchedEvent,
            "email.photon": models.EmailMessageDispatchedEvent,
            "imessage.photon": models.ImessageMessageDispatchedEvent,
            "telegram.photon": models.TelegramMessageDispatchedEvent,
        },
    ),
    "message.accepted": (
        True,
        {
            "sms.photon": models.SmsMessageAcceptedEvent,
            "whatsapp.photon": models.WhatsappMessageAcceptedEvent,
            "whatsapp_business.photon": models.WhatsappBusinessMessageAcceptedEvent,
            "email.photon": models.EmailMessageAcceptedEvent,
            "imessage.photon": models.ImessageMessageAcceptedEvent,
            "telegram.photon": models.TelegramMessageAcceptedEvent,
        },
    ),
    "message.delivered": (
        True,
        {
            "sms.photon": models.SmsMessageDeliveredEvent,
            "whatsapp.photon": models.WhatsappMessageDeliveredEvent,
            "whatsapp_business.photon": models.WhatsappBusinessMessageDeliveredEvent,
            "email.photon": models.EmailMessageDeliveredEvent,
            "imessage.photon": models.ImessageMessageDeliveredEvent,
            "telegram.photon": models.TelegramMessageDeliveredEvent,
        },
    ),
    "message.failed": (
        True,
        {
            "sms.photon": models.SmsMessageFailedEvent,
            "whatsapp.photon": models.WhatsappMessageFailedEvent,
            "whatsapp_business.photon": models.WhatsappBusinessMessageFailedEvent,
            "email.photon": models.EmailMessageFailedEvent,
            "imessage.photon": models.ImessageMessageFailedEvent,
            "telegram.photon": models.TelegramMessageFailedEvent,
        },
    ),
    "message.updated": (
        True,
        {
            "sms.photon": models.SmsMessageUpdatedEvent,
            "whatsapp.photon": models.WhatsappMessageUpdatedEvent,
            "whatsapp_business.photon": models.WhatsappBusinessMessageUpdatedEvent,
            "email.photon": models.EmailMessageUpdatedEvent,
            "imessage.photon": models.ImessageMessageUpdatedEvent,
            "telegram.photon": models.TelegramMessageUpdatedEvent,
        },
    ),
    "message.deleted": (
        True,
        {
            "sms.photon": models.SmsMessageDeletedEvent,
            "whatsapp.photon": models.WhatsappMessageDeletedEvent,
            "whatsapp_business.photon": models.WhatsappBusinessMessageDeletedEvent,
            "email.photon": models.EmailMessageDeletedEvent,
            "imessage.photon": models.ImessageMessageDeletedEvent,
            "telegram.photon": models.TelegramMessageDeletedEvent,
        },
    ),
    "message.notified": (
        True,
        {
            "sms.photon": models.SmsMessageNotifiedEvent,
            "whatsapp.photon": models.WhatsappMessageNotifiedEvent,
            "whatsapp_business.photon": models.WhatsappBusinessMessageNotifiedEvent,
            "email.photon": models.EmailMessageNotifiedEvent,
            "imessage.photon": models.ImessageMessageNotifiedEvent,
            "telegram.photon": models.TelegramMessageNotifiedEvent,
        },
    ),
    "email.complaint.received": (True, {"email.photon": models.EmailEmailComplaintReceivedEvent}),
    "platform.sending.paused": (True, {"email.photon": models.EmailPlatformSendingPausedEvent}),
    "platform.sending.resumed": (True, {"email.photon": models.EmailPlatformSendingResumedEvent}),
    "platform.connection.status.changed": (
        True,
        {
            "sms.photon": models.SmsPlatformConnectionStatusChangedEvent,
            "whatsapp.photon": models.WhatsappPlatformConnectionStatusChangedEvent,
            "whatsapp_business.photon": models.WhatsappBusinessPlatformConnectionStatusChangedEvent,
            "email.photon": models.EmailPlatformConnectionStatusChangedEvent,
            "voice.photon": models.VoicePlatformConnectionStatusChangedEvent,
            "imessage.photon": models.ImessagePlatformConnectionStatusChangedEvent,
            "telegram.photon": models.TelegramPlatformConnectionStatusChangedEvent,
        },
    ),
    "space.created": (
        True,
        {
            "sms.photon": models.SmsSpaceCreatedEvent,
            "whatsapp.photon": models.WhatsappSpaceCreatedEvent,
            "whatsapp_business.photon": models.WhatsappBusinessSpaceCreatedEvent,
            "email.photon": models.EmailSpaceCreatedEvent,
            "voice.photon": models.VoiceSpaceCreatedEvent,
            "imessage.photon": models.ImessageSpaceCreatedEvent,
            "telegram.photon": models.TelegramSpaceCreatedEvent,
        },
    ),
    "space.updated": (
        True,
        {
            "sms.photon": models.SmsSpaceUpdatedEvent,
            "whatsapp.photon": models.WhatsappSpaceUpdatedEvent,
            "whatsapp_business.photon": models.WhatsappBusinessSpaceUpdatedEvent,
            "email.photon": models.EmailSpaceUpdatedEvent,
            "voice.photon": models.VoiceSpaceUpdatedEvent,
            "imessage.photon": models.ImessageSpaceUpdatedEvent,
            "telegram.photon": models.TelegramSpaceUpdatedEvent,
        },
    ),
    "space.reads.updated": (
        True,
        {
            "sms.photon": models.SmsSpaceReadsUpdatedEvent,
            "whatsapp.photon": models.WhatsappSpaceReadsUpdatedEvent,
            "whatsapp_business.photon": models.WhatsappBusinessSpaceReadsUpdatedEvent,
            "email.photon": models.EmailSpaceReadsUpdatedEvent,
            "imessage.photon": models.ImessageSpaceReadsUpdatedEvent,
            "telegram.photon": models.TelegramSpaceReadsUpdatedEvent,
        },
    ),
    "message.update.failed": (
        True,
        {
            "sms.photon": models.SmsMessageUpdateFailedEvent,
            "whatsapp.photon": models.WhatsappMessageUpdateFailedEvent,
            "whatsapp_business.photon": models.WhatsappBusinessMessageUpdateFailedEvent,
            "email.photon": models.EmailMessageUpdateFailedEvent,
            "imessage.photon": models.ImessageMessageUpdateFailedEvent,
            "telegram.photon": models.TelegramMessageUpdateFailedEvent,
        },
    ),
    "message.delete.failed": (
        True,
        {
            "sms.photon": models.SmsMessageDeleteFailedEvent,
            "whatsapp.photon": models.WhatsappMessageDeleteFailedEvent,
            "whatsapp_business.photon": models.WhatsappBusinessMessageDeleteFailedEvent,
            "email.photon": models.EmailMessageDeleteFailedEvent,
            "imessage.photon": models.ImessageMessageDeleteFailedEvent,
            "telegram.photon": models.TelegramMessageDeleteFailedEvent,
        },
    ),
    "message.notify.failed": (
        True,
        {
            "sms.photon": models.SmsMessageNotifyFailedEvent,
            "whatsapp.photon": models.WhatsappMessageNotifyFailedEvent,
            "whatsapp_business.photon": models.WhatsappBusinessMessageNotifyFailedEvent,
            "email.photon": models.EmailMessageNotifyFailedEvent,
            "imessage.photon": models.ImessageMessageNotifyFailedEvent,
            "telegram.photon": models.TelegramMessageNotifyFailedEvent,
        },
    ),
    "space.create.failed": (
        True,
        {
            "sms.photon": models.SmsSpaceCreateFailedEvent,
            "whatsapp.photon": models.WhatsappSpaceCreateFailedEvent,
            "whatsapp_business.photon": models.WhatsappBusinessSpaceCreateFailedEvent,
            "email.photon": models.EmailSpaceCreateFailedEvent,
            "voice.photon": models.VoiceSpaceCreateFailedEvent,
            "imessage.photon": models.ImessageSpaceCreateFailedEvent,
            "telegram.photon": models.TelegramSpaceCreateFailedEvent,
        },
    ),
    "space.update.failed": (
        True,
        {
            "sms.photon": models.SmsSpaceUpdateFailedEvent,
            "whatsapp.photon": models.WhatsappSpaceUpdateFailedEvent,
            "whatsapp_business.photon": models.WhatsappBusinessSpaceUpdateFailedEvent,
            "email.photon": models.EmailSpaceUpdateFailedEvent,
            "voice.photon": models.VoiceSpaceUpdateFailedEvent,
            "imessage.photon": models.ImessageSpaceUpdateFailedEvent,
            "telegram.photon": models.TelegramSpaceUpdateFailedEvent,
        },
    ),
    "space.participants.add.failed": (
        True,
        {
            "sms.photon": models.SmsSpaceParticipantsAddFailedEvent,
            "whatsapp.photon": models.WhatsappSpaceParticipantsAddFailedEvent,
            "whatsapp_business.photon": models.WhatsappBusinessSpaceParticipantsAddFailedEvent,
            "email.photon": models.EmailSpaceParticipantsAddFailedEvent,
            "voice.photon": models.VoiceSpaceParticipantsAddFailedEvent,
            "imessage.photon": models.ImessageSpaceParticipantsAddFailedEvent,
            "telegram.photon": models.TelegramSpaceParticipantsAddFailedEvent,
        },
    ),
    "space.participants.remove.failed": (
        True,
        {
            "sms.photon": models.SmsSpaceParticipantsRemoveFailedEvent,
            "whatsapp.photon": models.WhatsappSpaceParticipantsRemoveFailedEvent,
            "whatsapp_business.photon": models.WhatsappBusinessSpaceParticipantsRemoveFailedEvent,
            "email.photon": models.EmailSpaceParticipantsRemoveFailedEvent,
            "voice.photon": models.VoiceSpaceParticipantsRemoveFailedEvent,
            "imessage.photon": models.ImessageSpaceParticipantsRemoveFailedEvent,
            "telegram.photon": models.TelegramSpaceParticipantsRemoveFailedEvent,
        },
    ),
    "space.read.failed": (
        True,
        {
            "sms.photon": models.SmsSpaceReadFailedEvent,
            "whatsapp.photon": models.WhatsappSpaceReadFailedEvent,
            "whatsapp_business.photon": models.WhatsappBusinessSpaceReadFailedEvent,
            "email.photon": models.EmailSpaceReadFailedEvent,
            "imessage.photon": models.ImessageSpaceReadFailedEvent,
            "telegram.photon": models.TelegramSpaceReadFailedEvent,
        },
    ),
    "call.started": (True, {"voice.photon": models.VoiceCallStartedEvent}),
    "call.ringing": (True, {"voice.photon": models.VoiceCallRingingEvent}),
    "call.answered": (True, {"voice.photon": models.VoiceCallAnsweredEvent}),
    "call.connected": (True, {"voice.photon": models.VoiceCallConnectedEvent}),
    "call.ended": (True, {"voice.photon": models.VoiceCallEndedEvent}),
    "call.dtmf.received": (True, {"voice.photon": models.VoiceCallDtmfReceivedEvent}),
    "external-webhook.received": (False, {None: models.AnyExternalWebhookReceivedEvent}),
    "webhook.ping": (True, {"webhooks.photon": models.WebhooksWebhookPingEvent}),
}


def parse_webhook_envelope(envelope: EventEnvelope) -> Event:
    return read_dated_event(envelope, API_VERSION, READERS)


def parse_webhook(body: bytes | str, headers: Mapping[str, str], *, secret: str) -> Event:
    return parse_webhook_envelope(verify_webhook(body, headers, secret=secret))
