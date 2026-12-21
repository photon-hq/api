# Generated from the Python operation and body models. Do not edit.
from typing import Any, Literal, NotRequired

from typing_extensions import TypedDict

from photon_api import UploadFile


class AcceptOrganizationInvitationRequestTypedDict(TypedDict, closed=True):
    token: str


AcceptOrganizationInvitationHeaderTypedDict = TypedDict(
    "AcceptOrganizationInvitationHeaderTypedDict",
    {
        "Idempotency-Key": NotRequired[str],
    },
    closed=True,
)


class AcceptOrganizationInvitationInputTypedDict(TypedDict, closed=True):
    body: AcceptOrganizationInvitationRequestTypedDict
    headers: NotRequired[AcceptOrganizationInvitationHeaderTypedDict | None]


class AddSpaceParticipantRequestTypedDict(TypedDict, closed=True):
    userId: str


class AddSpaceParticipantPathTypedDict(TypedDict, closed=True):
    projectId: str
    spaceId: str


class AddSpaceParticipantQueryTypedDict(TypedDict, closed=True):
    actorId: NotRequired[str]


AddSpaceParticipantHeaderTypedDict = TypedDict(
    "AddSpaceParticipantHeaderTypedDict",
    {
        "Idempotency-Key": NotRequired[str],
    },
    closed=True,
)


class AddSpaceParticipantInputTypedDict(TypedDict, closed=True):
    body: AddSpaceParticipantRequestTypedDict
    path: AddSpaceParticipantPathTypedDict
    query: NotRequired[AddSpaceParticipantQueryTypedDict | None]
    headers: NotRequired[AddSpaceParticipantHeaderTypedDict | None]


class AssignSmsLineCampaignRequestTypedDict(TypedDict, closed=True):
    campaignId: str
    expectedVersion: int


class AssignSmsLineCampaignPathTypedDict(TypedDict, closed=True):
    projectId: str
    resourceId: str


class AssignSmsLineCampaignInputTypedDict(TypedDict, closed=True):
    body: AssignSmsLineCampaignRequestTypedDict
    path: AssignSmsLineCampaignPathTypedDict


class AssignVoiceLineProfileRequestTypedDict(TypedDict, closed=True):
    expectedVersion: int
    profileId: str


class AssignVoiceLineProfilePathTypedDict(TypedDict, closed=True):
    projectId: str
    resourceId: str


class AssignVoiceLineProfileInputTypedDict(TypedDict, closed=True):
    body: AssignVoiceLineProfileRequestTypedDict
    path: AssignVoiceLineProfilePathTypedDict


class VoiceLineProfileAssignmentUpdateTypedDict(TypedDict, closed=True):
    expectedVersion: int
    profileId: str | None
    resourceId: str


class BatchUpdateVoiceLineProfileAssignmentsRequestTypedDict(TypedDict, closed=True):
    updates: list[VoiceLineProfileAssignmentUpdateTypedDict]


class BatchUpdateVoiceLineProfileAssignmentsPathTypedDict(TypedDict, closed=True):
    projectId: str


class BatchUpdateVoiceLineProfileAssignmentsInputTypedDict(TypedDict, closed=True):
    body: BatchUpdateVoiceLineProfileAssignmentsRequestTypedDict
    path: BatchUpdateVoiceLineProfileAssignmentsPathTypedDict


class CancelOperationPathTypedDict(TypedDict, closed=True):
    operationId: str
    projectId: str


class CancelOperationInputTypedDict(TypedDict, closed=True):
    path: CancelOperationPathTypedDict


class CancelSsoSubscriptionPathTypedDict(TypedDict, closed=True):
    organizationId: str


CancelSsoSubscriptionHeaderTypedDict = TypedDict(
    "CancelSsoSubscriptionHeaderTypedDict",
    {
        "Idempotency-Key": NotRequired[str],
    },
    closed=True,
)


class CancelSsoSubscriptionInputTypedDict(TypedDict, closed=True):
    path: CancelSsoSubscriptionPathTypedDict
    headers: NotRequired[CancelSsoSubscriptionHeaderTypedDict | None]


class ChangeProjectSubscriptionPlanRequestTypedDict(TypedDict, closed=True):
    planId: str
    promotionCode: NotRequired[str]


class ChangeProjectSubscriptionPlanPathTypedDict(TypedDict, closed=True):
    projectId: str
    subscriptionId: str


ChangeProjectSubscriptionPlanHeaderTypedDict = TypedDict(
    "ChangeProjectSubscriptionPlanHeaderTypedDict",
    {
        "Idempotency-Key": NotRequired[str],
    },
    closed=True,
)


class ChangeProjectSubscriptionPlanInputTypedDict(TypedDict, closed=True):
    body: ChangeProjectSubscriptionPlanRequestTypedDict
    path: ChangeProjectSubscriptionPlanPathTypedDict
    headers: NotRequired[ChangeProjectSubscriptionPlanHeaderTypedDict | None]


class CheckOrganizationDeletionPathTypedDict(TypedDict, closed=True):
    organizationId: str


class CheckOrganizationDeletionInputTypedDict(TypedDict, closed=True):
    path: CheckOrganizationDeletionPathTypedDict


class CheckProjectSlugAvailabilityPathTypedDict(TypedDict, closed=True):
    organizationId: str


class CheckProjectSlugAvailabilityQueryTypedDict(TypedDict, closed=True):
    slug: str


class CheckProjectSlugAvailabilityInputTypedDict(TypedDict, closed=True):
    path: CheckProjectSlugAvailabilityPathTypedDict
    query: CheckProjectSlugAvailabilityQueryTypedDict


class CloseOrganizationRequestTypedDict(TypedDict, closed=True):
    expectedVersion: str


class CloseOrganizationPathTypedDict(TypedDict, closed=True):
    organizationId: str


class CloseOrganizationInputTypedDict(TypedDict, closed=True):
    body: CloseOrganizationRequestTypedDict
    path: CloseOrganizationPathTypedDict


class CommitAccountProfilePictureRequestTypedDict(TypedDict, closed=True):
    uploadId: str


class CommitAccountProfilePictureInputTypedDict(TypedDict, closed=True):
    body: CommitAccountProfilePictureRequestTypedDict


class CommitAgentProfileAvatarRequestTypedDict(TypedDict, closed=True):
    uploadId: str


class CommitAgentProfileAvatarPathTypedDict(TypedDict, closed=True):
    projectId: str


class CommitAgentProfileAvatarInputTypedDict(TypedDict, closed=True):
    body: CommitAgentProfileAvatarRequestTypedDict
    path: CommitAgentProfileAvatarPathTypedDict


class CommitOrganizationAvatarRequestTypedDict(TypedDict, closed=True):
    expectedVersion: str
    uploadId: str


class CommitOrganizationAvatarPathTypedDict(TypedDict, closed=True):
    organizationId: str


CommitOrganizationAvatarHeaderTypedDict = TypedDict(
    "CommitOrganizationAvatarHeaderTypedDict",
    {
        "Idempotency-Key": NotRequired[str],
    },
    closed=True,
)


class CommitOrganizationAvatarInputTypedDict(TypedDict, closed=True):
    body: CommitOrganizationAvatarRequestTypedDict
    path: CommitOrganizationAvatarPathTypedDict
    headers: NotRequired[CommitOrganizationAvatarHeaderTypedDict | None]


class CommitWhatsappLineProfilePictureRequestTypedDict(TypedDict, closed=True):
    uploadId: str


class CommitWhatsappLineProfilePicturePathTypedDict(TypedDict, closed=True):
    projectId: str
    resourceId: str


CommitWhatsappLineProfilePictureHeaderTypedDict = TypedDict(
    "CommitWhatsappLineProfilePictureHeaderTypedDict",
    {
        "If-Match": NotRequired[str],
    },
    closed=True,
)


class CommitWhatsappLineProfilePictureInputTypedDict(TypedDict, closed=True):
    body: CommitWhatsappLineProfilePictureRequestTypedDict
    path: CommitWhatsappLineProfilePicturePathTypedDict
    headers: NotRequired[CommitWhatsappLineProfilePictureHeaderTypedDict | None]


class SipOutboundAuthenticationPolicyTypedDict(TypedDict, closed=True):
    algorithm: Literal["sha-256", "md5"] | str


class ConfigureVoiceProfileOutboundRequestTypedDict(TypedDict, closed=True):
    authentication: SipOutboundAuthenticationPolicyTypedDict
    expectedVersion: int


class ConfigureVoiceProfileOutboundPathTypedDict(TypedDict, closed=True):
    profileId: str
    projectId: str


ConfigureVoiceProfileOutboundHeaderTypedDict = TypedDict(
    "ConfigureVoiceProfileOutboundHeaderTypedDict",
    {
        "Idempotency-Key": NotRequired[str],
    },
    closed=True,
)


class ConfigureVoiceProfileOutboundInputTypedDict(TypedDict, closed=True):
    body: ConfigureVoiceProfileOutboundRequestTypedDict
    path: ConfigureVoiceProfileOutboundPathTypedDict
    headers: NotRequired[ConfigureVoiceProfileOutboundHeaderTypedDict | None]


class ConnectEmailDomainRequestTypedDict(TypedDict, closed=True):
    domain: str


class ConnectEmailDomainPathTypedDict(TypedDict, closed=True):
    projectId: str


ConnectEmailDomainHeaderTypedDict = TypedDict(
    "ConnectEmailDomainHeaderTypedDict",
    {
        "Idempotency-Key": NotRequired[str],
    },
    closed=True,
)


class ConnectEmailDomainInputTypedDict(TypedDict, closed=True):
    body: ConnectEmailDomainRequestTypedDict
    path: ConnectEmailDomainPathTypedDict
    headers: NotRequired[ConnectEmailDomainHeaderTypedDict | None]


class ConnectTelegramBotRequestTypedDict(TypedDict, closed=True):
    pass


class ConnectTelegramBotPathTypedDict(TypedDict, closed=True):
    projectId: str


ConnectTelegramBotHeaderTypedDict = TypedDict(
    "ConnectTelegramBotHeaderTypedDict",
    {
        "Idempotency-Key": NotRequired[str],
    },
    closed=True,
)


class ConnectTelegramBotInputTypedDict(TypedDict, closed=True):
    body: ConnectTelegramBotRequestTypedDict
    path: ConnectTelegramBotPathTypedDict
    headers: NotRequired[ConnectTelegramBotHeaderTypedDict | None]


class CountFilteredVerificationCodesPathTypedDict(TypedDict, closed=True):
    projectId: str


class CountFilteredVerificationCodesQueryTypedDict(TypedDict, closed=True):
    platform: NotRequired[Literal["imessage", "whatsapp"] | str]
    receivedAfter: NotRequired[str]
    receivedBefore: NotRequired[str]


class CountFilteredVerificationCodesInputTypedDict(TypedDict, closed=True):
    path: CountFilteredVerificationCodesPathTypedDict
    query: NotRequired[CountFilteredVerificationCodesQueryTypedDict | None]


class CountMessagesPathTypedDict(TypedDict, closed=True):
    projectId: str


class CountMessagesQueryTypedDict(TypedDict, closed=True):
    createdBefore: NotRequired[str]
    createdSince: NotRequired[str]
    direction: NotRequired[Literal["received", "sent"] | str]
    excludeContentTypes: NotRequired[str]
    includeDeleted: NotRequired[bool]
    perspectiveUserId: NotRequired[str]
    platform: NotRequired[
        Literal["sms", "email", "whatsapp", "whatsapp_business", "imessage", "telegram"] | str
    ]
    resourceId: NotRequired[str]
    spaceId: NotRequired[str]
    updatedBefore: NotRequired[str]
    updatedSince: NotRequired[str]
    interval: NotRequired[Literal["day"]]
    timeZone: NotRequired[str]


class CountMessagesInputTypedDict(TypedDict, closed=True):
    path: CountMessagesPathTypedDict
    query: NotRequired[CountMessagesQueryTypedDict | None]


class CountProjectsPathTypedDict(TypedDict, closed=True):
    organizationId: str


class CountProjectsQueryTypedDict(TypedDict, closed=True):
    createdAfter: NotRequired[str]
    createdBefore: NotRequired[str]
    query: NotRequired[str]


class CountProjectsInputTypedDict(TypedDict, closed=True):
    path: CountProjectsPathTypedDict
    query: NotRequired[CountProjectsQueryTypedDict | None]


class CountResourceFilteredVerificationCodesPathTypedDict(TypedDict, closed=True):
    projectId: str
    resourceId: str


class CountResourceFilteredVerificationCodesQueryTypedDict(TypedDict, closed=True):
    platform: NotRequired[Literal["imessage", "whatsapp"] | str]
    receivedAfter: NotRequired[str]
    receivedBefore: NotRequired[str]


class CountResourceFilteredVerificationCodesInputTypedDict(TypedDict, closed=True):
    path: CountResourceFilteredVerificationCodesPathTypedDict
    query: NotRequired[CountResourceFilteredVerificationCodesQueryTypedDict | None]


class CountSpacesPathTypedDict(TypedDict, closed=True):
    projectId: str


class CountSpacesQueryTypedDict(TypedDict, closed=True):
    messageCreatedBefore: NotRequired[str]
    messageCreatedSince: NotRequired[str]
    messageDirection: NotRequired[Literal["received", "sent"] | str]
    messageExcludeContentTypes: NotRequired[str]
    messageResourceId: NotRequired[str]
    createdBefore: NotRequired[str]
    createdSince: NotRequired[str]
    participantHandle: NotRequired[str]
    participantId: NotRequired[str]
    platform: NotRequired[
        Literal["sms", "email", "whatsapp", "whatsapp_business", "imessage", "telegram"] | str
    ]
    updatedBefore: NotRequired[str]
    updatedSince: NotRequired[str]


class CountSpacesInputTypedDict(TypedDict, closed=True):
    path: CountSpacesPathTypedDict
    query: NotRequired[CountSpacesQueryTypedDict | None]


class CountUsersPathTypedDict(TypedDict, closed=True):
    projectId: str


class CountUsersQueryTypedDict(TypedDict, closed=True):
    messageCreatedBefore: NotRequired[str]
    messageCreatedSince: NotRequired[str]
    messageDirection: NotRequired[Literal["received", "sent"] | str]
    messageExcludeContentTypes: NotRequired[str]
    messageResourceId: NotRequired[str]
    createdBefore: NotRequired[str]
    createdSince: NotRequired[str]
    platform: NotRequired[
        Literal["sms", "email", "whatsapp", "whatsapp_business", "imessage", "telegram"] | str
    ]
    updatedBefore: NotRequired[str]
    updatedSince: NotRequired[str]


class CountUsersInputTypedDict(TypedDict, closed=True):
    path: CountUsersPathTypedDict
    query: NotRequired[CountUsersQueryTypedDict | None]


class ProfilePictureUploadRequestTypedDict(TypedDict, closed=True):
    contentType: Literal["image/jpeg", "image/png", "image/webp"] | str


class CreateAccountProfilePictureUploadInputTypedDict(TypedDict, closed=True):
    body: ProfilePictureUploadRequestTypedDict


class CreateAccountServiceKeyRequestTypedDict(TypedDict, closed=True):
    expiresAt: NotRequired[str]
    name: str


CreateAccountServiceKeyHeaderTypedDict = TypedDict(
    "CreateAccountServiceKeyHeaderTypedDict",
    {
        "Idempotency-Key": NotRequired[str],
    },
    closed=True,
)


class CreateAccountServiceKeyInputTypedDict(TypedDict, closed=True):
    body: CreateAccountServiceKeyRequestTypedDict
    headers: NotRequired[CreateAccountServiceKeyHeaderTypedDict | None]


class CreateAgentProfileAvatarUploadRequestTypedDict(TypedDict, closed=True):
    contentType: Literal["image/jpeg", "image/png", "image/webp"] | str


class CreateAgentProfileAvatarUploadPathTypedDict(TypedDict, closed=True):
    projectId: str


class CreateAgentProfileAvatarUploadInputTypedDict(TypedDict, closed=True):
    body: CreateAgentProfileAvatarUploadRequestTypedDict
    path: CreateAgentProfileAvatarUploadPathTypedDict


class CreateDefaultVoiceProfileRequestTypedDict(TypedDict, closed=True):
    mediaEncryption: NotRequired[Literal["auto", "srtp"] | str]
    protocol: Literal["sip"]


class CreateDefaultVoiceProfilePathTypedDict(TypedDict, closed=True):
    projectId: str


CreateDefaultVoiceProfileHeaderTypedDict = TypedDict(
    "CreateDefaultVoiceProfileHeaderTypedDict",
    {
        "Idempotency-Key": NotRequired[str],
    },
    closed=True,
)


class CreateDefaultVoiceProfileInputTypedDict(TypedDict, closed=True):
    body: CreateDefaultVoiceProfileRequestTypedDict
    path: CreateDefaultVoiceProfilePathTypedDict
    headers: NotRequired[CreateDefaultVoiceProfileHeaderTypedDict | None]


class CreateDeveloperOtelExportDestinationRequestTypedDict(TypedDict, closed=True):
    contentMode: NotRequired[Literal["metadata_only", "content"] | str]
    enabled: NotRequired[bool]
    endpoint: str
    headers: NotRequired[dict[str, str]]
    name: str


class CreateDeveloperOtelExportDestinationPathTypedDict(TypedDict, closed=True):
    projectId: str


CreateDeveloperOtelExportDestinationHeaderTypedDict = TypedDict(
    "CreateDeveloperOtelExportDestinationHeaderTypedDict",
    {
        "Idempotency-Key": NotRequired[str],
    },
    closed=True,
)


class CreateDeveloperOtelExportDestinationInputTypedDict(TypedDict, closed=True):
    body: CreateDeveloperOtelExportDestinationRequestTypedDict
    path: CreateDeveloperOtelExportDestinationPathTypedDict
    headers: NotRequired[CreateDeveloperOtelExportDestinationHeaderTypedDict | None]


class CreateEmailInboxRequestTypedDict(TypedDict, closed=True):
    domain: str
    localPart: NotRequired[str]


class CreateEmailInboxPathTypedDict(TypedDict, closed=True):
    projectId: str


CreateEmailInboxHeaderTypedDict = TypedDict(
    "CreateEmailInboxHeaderTypedDict",
    {
        "Idempotency-Key": NotRequired[str],
    },
    closed=True,
)


class CreateEmailInboxInputTypedDict(TypedDict, closed=True):
    body: CreateEmailInboxRequestTypedDict
    path: CreateEmailInboxPathTypedDict
    headers: NotRequired[CreateEmailInboxHeaderTypedDict | None]


class CreateOrganizationRequestTypedDict(TypedDict, closed=True):
    name: str


CreateOrganizationHeaderTypedDict = TypedDict(
    "CreateOrganizationHeaderTypedDict",
    {
        "Idempotency-Key": NotRequired[str],
    },
    closed=True,
)


class CreateOrganizationInputTypedDict(TypedDict, closed=True):
    body: CreateOrganizationRequestTypedDict
    headers: NotRequired[CreateOrganizationHeaderTypedDict | None]


class CreateOrganizationAvatarUploadRequestTypedDict(TypedDict, closed=True):
    contentType: Literal["image/jpeg", "image/png", "image/webp"] | str


class CreateOrganizationAvatarUploadPathTypedDict(TypedDict, closed=True):
    organizationId: str


class CreateOrganizationAvatarUploadInputTypedDict(TypedDict, closed=True):
    body: CreateOrganizationAvatarUploadRequestTypedDict
    path: CreateOrganizationAvatarUploadPathTypedDict


class CreateOrganizationInvitationRequestTypedDict(TypedDict, closed=True):
    email: str
    role: Literal["member", "viewer"] | str


class CreateOrganizationInvitationPathTypedDict(TypedDict, closed=True):
    organizationId: str


CreateOrganizationInvitationHeaderTypedDict = TypedDict(
    "CreateOrganizationInvitationHeaderTypedDict",
    {
        "Idempotency-Key": NotRequired[str],
    },
    closed=True,
)


class CreateOrganizationInvitationInputTypedDict(TypedDict, closed=True):
    body: CreateOrganizationInvitationRequestTypedDict
    path: CreateOrganizationInvitationPathTypedDict
    headers: NotRequired[CreateOrganizationInvitationHeaderTypedDict | None]


class BillingInvoicePaymentSessionRequestTypedDict(TypedDict, closed=True):
    returnUrl: NotRequired[str]


class CreateOrganizationInvoicePaymentSessionPathTypedDict(TypedDict, closed=True):
    organizationId: str
    invoiceId: str


class CreateOrganizationInvoicePaymentSessionInputTypedDict(TypedDict, closed=True):
    body: NotRequired[BillingInvoicePaymentSessionRequestTypedDict | None]
    path: CreateOrganizationInvoicePaymentSessionPathTypedDict


class CreateOrganizationOauthClientRequestTypedDict(TypedDict, closed=True):
    description: NotRequired[str | None]
    name: str
    redirectUris: list[str]
    scopes: list[str]


class CreateOrganizationOauthClientPathTypedDict(TypedDict, closed=True):
    organizationId: str


CreateOrganizationOauthClientHeaderTypedDict = TypedDict(
    "CreateOrganizationOauthClientHeaderTypedDict",
    {
        "Idempotency-Key": NotRequired[str],
    },
    closed=True,
)


class CreateOrganizationOauthClientInputTypedDict(TypedDict, closed=True):
    body: CreateOrganizationOauthClientRequestTypedDict
    path: CreateOrganizationOauthClientPathTypedDict
    headers: NotRequired[CreateOrganizationOauthClientHeaderTypedDict | None]


class CreateOrganizationPaymentMethodSessionPathTypedDict(TypedDict, closed=True):
    organizationId: str


CreateOrganizationPaymentMethodSessionHeaderTypedDict = TypedDict(
    "CreateOrganizationPaymentMethodSessionHeaderTypedDict",
    {
        "Idempotency-Key": NotRequired[str],
    },
    closed=True,
)


class CreateOrganizationPaymentMethodSessionInputTypedDict(TypedDict, closed=True):
    path: CreateOrganizationPaymentMethodSessionPathTypedDict
    headers: NotRequired[CreateOrganizationPaymentMethodSessionHeaderTypedDict | None]


class CreateOrganizationSsoPortalLinkRequestTypedDict(TypedDict, closed=True):
    intent: NotRequired[Literal["sso", "domain_verification"] | str]
    returnTo: str


class CreateOrganizationSsoPortalLinkPathTypedDict(TypedDict, closed=True):
    organizationId: str


class CreateOrganizationSsoPortalLinkInputTypedDict(TypedDict, closed=True):
    body: CreateOrganizationSsoPortalLinkRequestTypedDict
    path: CreateOrganizationSsoPortalLinkPathTypedDict


class CreateOrGetSpaceRequestTypedDict(TypedDict, closed=True):
    name: NotRequired[str]
    participantIds: list[str]
    platform: Literal["sms", "email", "whatsapp", "whatsapp_business", "imessage", "telegram"] | str


class CreateOrGetSpacePathTypedDict(TypedDict, closed=True):
    projectId: str


class CreateOrGetSpaceQueryTypedDict(TypedDict, closed=True):
    actorId: NotRequired[str]


CreateOrGetSpaceHeaderTypedDict = TypedDict(
    "CreateOrGetSpaceHeaderTypedDict",
    {
        "Idempotency-Key": NotRequired[str],
    },
    closed=True,
)


class CreateOrGetSpaceInputTypedDict(TypedDict, closed=True):
    body: CreateOrGetSpaceRequestTypedDict
    path: CreateOrGetSpacePathTypedDict
    query: NotRequired[CreateOrGetSpaceQueryTypedDict | None]
    headers: NotRequired[CreateOrGetSpaceHeaderTypedDict | None]


class CreateOrGetUserRequestTypedDict(TypedDict, closed=True):
    handle: str
    platform: Literal["sms", "email", "whatsapp", "whatsapp_business", "imessage", "telegram"] | str


class CreateOrGetUserPathTypedDict(TypedDict, closed=True):
    projectId: str


class CreateOrGetUserInputTypedDict(TypedDict, closed=True):
    body: CreateOrGetUserRequestTypedDict
    path: CreateOrGetUserPathTypedDict


class CreateProjectRequestTypedDict(TypedDict, closed=True):
    name: str
    slug: NotRequired[str]


class CreateProjectPathTypedDict(TypedDict, closed=True):
    organizationId: str


CreateProjectHeaderTypedDict = TypedDict(
    "CreateProjectHeaderTypedDict",
    {
        "Idempotency-Key": NotRequired[str],
    },
    closed=True,
)


class CreateProjectInputTypedDict(TypedDict, closed=True):
    body: CreateProjectRequestTypedDict
    path: CreateProjectPathTypedDict
    headers: NotRequired[CreateProjectHeaderTypedDict | None]


class CreateProjectApiKeyRequestTypedDict(TypedDict, closed=True):
    expiresAt: NotRequired[str]
    name: str
    permissions: list[
        Literal[
            "calls:read",
            "insights:read",
            "insights:write",
            "messages:read",
            "models:use",
            "platforms:read",
            "platforms:write",
            "project:read",
            "project:read_billing",
            "project:read_usage",
            "project:write",
        ]
        | str
    ]


class CreateProjectApiKeyPathTypedDict(TypedDict, closed=True):
    projectId: str


CreateProjectApiKeyHeaderTypedDict = TypedDict(
    "CreateProjectApiKeyHeaderTypedDict",
    {
        "Idempotency-Key": NotRequired[str],
    },
    closed=True,
)


class CreateProjectApiKeyInputTypedDict(TypedDict, closed=True):
    body: CreateProjectApiKeyRequestTypedDict
    path: CreateProjectApiKeyPathTypedDict
    headers: NotRequired[CreateProjectApiKeyHeaderTypedDict | None]


class CreateServiceIdentityRequestTypedDict(TypedDict, closed=True):
    name: str
    permissions: list[str]


class CreateServiceIdentityPathTypedDict(TypedDict, closed=True):
    organizationId: str


CreateServiceIdentityHeaderTypedDict = TypedDict(
    "CreateServiceIdentityHeaderTypedDict",
    {
        "Idempotency-Key": NotRequired[str],
    },
    closed=True,
)


class CreateServiceIdentityInputTypedDict(TypedDict, closed=True):
    body: CreateServiceIdentityRequestTypedDict
    path: CreateServiceIdentityPathTypedDict
    headers: NotRequired[CreateServiceIdentityHeaderTypedDict | None]


class CreateServiceIdentityApiKeyRequestTypedDict(TypedDict, closed=True):
    expectedIdentityVersion: str
    label: str


class CreateServiceIdentityApiKeyPathTypedDict(TypedDict, closed=True):
    organizationId: str
    serviceIdentityId: str


CreateServiceIdentityApiKeyHeaderTypedDict = TypedDict(
    "CreateServiceIdentityApiKeyHeaderTypedDict",
    {
        "Idempotency-Key": NotRequired[str],
    },
    closed=True,
)


class CreateServiceIdentityApiKeyInputTypedDict(TypedDict, closed=True):
    body: CreateServiceIdentityApiKeyRequestTypedDict
    path: CreateServiceIdentityApiKeyPathTypedDict
    headers: NotRequired[CreateServiceIdentityApiKeyHeaderTypedDict | None]


class CreateServiceIdentityM2MClientRequestTypedDict(TypedDict, closed=True):
    expectedIdentityVersion: str
    label: str


class CreateServiceIdentityM2MClientPathTypedDict(TypedDict, closed=True):
    organizationId: str
    serviceIdentityId: str


CreateServiceIdentityM2MClientHeaderTypedDict = TypedDict(
    "CreateServiceIdentityM2MClientHeaderTypedDict",
    {
        "Idempotency-Key": NotRequired[str],
    },
    closed=True,
)


class CreateServiceIdentityM2MClientInputTypedDict(TypedDict, closed=True):
    body: CreateServiceIdentityM2MClientRequestTypedDict
    path: CreateServiceIdentityM2MClientPathTypedDict
    headers: NotRequired[CreateServiceIdentityM2MClientHeaderTypedDict | None]


class CreateSharedLineAssignmentRequestTypedDict(TypedDict, closed=True):
    email: NotRequired[str]
    firstName: NotRequired[str]
    handle: str
    lastName: NotRequired[str]


class CreateSharedLineAssignmentPathTypedDict(TypedDict, closed=True):
    projectId: str


CreateSharedLineAssignmentHeaderTypedDict = TypedDict(
    "CreateSharedLineAssignmentHeaderTypedDict",
    {
        "Idempotency-Key": NotRequired[str],
    },
    closed=True,
)


class CreateSharedLineAssignmentInputTypedDict(TypedDict, closed=True):
    body: CreateSharedLineAssignmentRequestTypedDict
    path: CreateSharedLineAssignmentPathTypedDict
    headers: NotRequired[CreateSharedLineAssignmentHeaderTypedDict | None]


class TenDlcBrandAddressTypedDict(TypedDict, closed=True):
    city: str
    postalCode: str
    state: str
    street: str


class OrganizationProfileInputTypedDict(TypedDict, closed=True):
    address: TenDlcBrandAddressTypedDict
    companyName: str
    displayName: str
    ein: str
    email: str
    entityType: Literal["private_profit", "non_profit"] | str
    firstName: str
    lastName: str
    phone: str
    supportEmail: str
    type: Literal["organization"]
    vertical: (
        Literal[
            "agriculture",
            "communication",
            "construction",
            "education",
            "energy",
            "entertainment",
            "financial",
            "gambling",
            "government",
            "healthcare",
            "hospitality",
            "human_resources",
            "insurance",
            "legal",
            "manufacturing",
            "ngo",
            "political",
            "postal",
            "professional",
            "real_estate",
            "retail",
            "technology",
            "transportation",
        ]
        | str
    )
    website: str


class SoleProprietorProfileInputTypedDict(TypedDict, closed=True):
    address: TenDlcBrandAddressTypedDict
    displayName: str
    email: str
    firstName: str
    lastName: str
    phone: str
    supportEmail: str
    type: Literal["sole_proprietor"]
    vertical: (
        Literal[
            "agriculture",
            "communication",
            "construction",
            "education",
            "energy",
            "entertainment",
            "financial",
            "gambling",
            "government",
            "healthcare",
            "hospitality",
            "human_resources",
            "insurance",
            "legal",
            "manufacturing",
            "ngo",
            "political",
            "postal",
            "professional",
            "real_estate",
            "retail",
            "technology",
            "transportation",
        ]
        | str
    )


class CreateTenDlcBrandRequestTypedDict(TypedDict, closed=True):
    profile: OrganizationProfileInputTypedDict | SoleProprietorProfileInputTypedDict


class CreateTenDlcBrandPathTypedDict(TypedDict, closed=True):
    organizationId: str


CreateTenDlcBrandHeaderTypedDict = TypedDict(
    "CreateTenDlcBrandHeaderTypedDict",
    {
        "Idempotency-Key": NotRequired[str],
    },
    closed=True,
)


class CreateTenDlcBrandInputTypedDict(TypedDict, closed=True):
    body: CreateTenDlcBrandRequestTypedDict
    path: CreateTenDlcBrandPathTypedDict
    headers: NotRequired[CreateTenDlcBrandHeaderTypedDict | None]


class CreateTenDlcCampaignRequestTypedDict(TypedDict, closed=True):
    description: str
    embeddedLinkSample: NotRequired[str]
    embeddedLinks: bool
    embeddedPhoneNumbers: bool
    helpKeywords: NotRequired[list[str]]
    helpMessage: NotRequired[str]
    messageFlow: str
    name: str
    optInKeywords: NotRequired[list[str]]
    optInMessage: NotRequired[str]
    optOutKeywords: NotRequired[list[str]]
    optOutMessage: NotRequired[str]
    privacyPolicyUrl: str
    promotionCode: NotRequired[str]
    sampleMessages: list[str]
    subscriberHelp: Literal[True]
    subscriberOptIn: Literal[True]
    subscriberOptOut: Literal[True]
    termsAndConditionsAccepted: Literal[True]
    termsAndConditionsUrl: str
    useCases: list[
        Literal[
            "2FA",
            "ACCOUNT_NOTIFICATION",
            "CUSTOMER_CARE",
            "DELIVERY_NOTIFICATION",
            "FRAUD_ALERT",
            "HIGHER_EDUCATION",
            "MARKETING",
            "POLLING_VOTING",
            "PUBLIC_SERVICE_ANNOUNCEMENT",
            "SECURITY_ALERT",
        ]
        | str
    ]


class CreateTenDlcCampaignPathTypedDict(TypedDict, closed=True):
    brandId: str
    organizationId: str


CreateTenDlcCampaignHeaderTypedDict = TypedDict(
    "CreateTenDlcCampaignHeaderTypedDict",
    {
        "Idempotency-Key": NotRequired[str],
    },
    closed=True,
)


class CreateTenDlcCampaignInputTypedDict(TypedDict, closed=True):
    body: CreateTenDlcCampaignRequestTypedDict
    path: CreateTenDlcCampaignPathTypedDict
    headers: NotRequired[CreateTenDlcCampaignHeaderTypedDict | None]


class CreateVoiceProfileRequestTypedDict(TypedDict, closed=True):
    mediaEncryption: NotRequired[Literal["auto", "srtp"] | str]
    name: str
    protocol: Literal["sip"]


class CreateVoiceProfilePathTypedDict(TypedDict, closed=True):
    projectId: str


CreateVoiceProfileHeaderTypedDict = TypedDict(
    "CreateVoiceProfileHeaderTypedDict",
    {
        "Idempotency-Key": NotRequired[str],
    },
    closed=True,
)


class CreateVoiceProfileInputTypedDict(TypedDict, closed=True):
    body: CreateVoiceProfileRequestTypedDict
    path: CreateVoiceProfilePathTypedDict
    headers: NotRequired[CreateVoiceProfileHeaderTypedDict | None]


class CreateWebhookDestinationRequestTypedDict(TypedDict, closed=True):
    apiVersion: str
    description: NotRequired[str]
    enabledEvents: tuple[Literal["*"]] | list[str]
    name: str
    status: NotRequired[Literal["enabled", "disabled"] | str]
    url: str


class CreateWebhookDestinationPathTypedDict(TypedDict, closed=True):
    projectId: str


CreateWebhookDestinationHeaderTypedDict = TypedDict(
    "CreateWebhookDestinationHeaderTypedDict",
    {
        "Idempotency-Key": NotRequired[str],
    },
    closed=True,
)


class CreateWebhookDestinationInputTypedDict(TypedDict, closed=True):
    body: CreateWebhookDestinationRequestTypedDict
    path: CreateWebhookDestinationPathTypedDict
    headers: NotRequired[CreateWebhookDestinationHeaderTypedDict | None]


class CreateWhatsappLineProfilePictureUploadRequestTypedDict(TypedDict, closed=True):
    contentType: Literal["image/jpeg", "image/png", "image/webp"] | str


class CreateWhatsappLineProfilePictureUploadPathTypedDict(TypedDict, closed=True):
    projectId: str
    resourceId: str


class CreateWhatsappLineProfilePictureUploadInputTypedDict(TypedDict, closed=True):
    body: CreateWhatsappLineProfilePictureUploadRequestTypedDict
    path: CreateWhatsappLineProfilePictureUploadPathTypedDict


class CreateWhatsappSharedLineAssignmentRequestTypedDict(TypedDict, closed=True):
    email: NotRequired[str]
    firstName: NotRequired[str]
    handle: str
    lastName: NotRequired[str]


class CreateWhatsappSharedLineAssignmentPathTypedDict(TypedDict, closed=True):
    projectId: str


CreateWhatsappSharedLineAssignmentHeaderTypedDict = TypedDict(
    "CreateWhatsappSharedLineAssignmentHeaderTypedDict",
    {
        "Idempotency-Key": NotRequired[str],
    },
    closed=True,
)


class CreateWhatsappSharedLineAssignmentInputTypedDict(TypedDict, closed=True):
    body: CreateWhatsappSharedLineAssignmentRequestTypedDict
    path: CreateWhatsappSharedLineAssignmentPathTypedDict
    headers: NotRequired[CreateWhatsappSharedLineAssignmentHeaderTypedDict | None]


class CreateWhatsappVoipSenderRequestTypedDict(TypedDict, closed=True):
    displayName: NotRequired[str]
    voipResourceId: str


class CreateWhatsappVoipSenderPathTypedDict(TypedDict, closed=True):
    projectId: str


CreateWhatsappVoipSenderHeaderTypedDict = TypedDict(
    "CreateWhatsappVoipSenderHeaderTypedDict",
    {
        "Idempotency-Key": NotRequired[str],
    },
    closed=True,
)


class CreateWhatsappVoipSenderInputTypedDict(TypedDict, closed=True):
    body: CreateWhatsappVoipSenderRequestTypedDict
    path: CreateWhatsappVoipSenderPathTypedDict
    headers: NotRequired[CreateWhatsappVoipSenderHeaderTypedDict | None]


class DeleteAccountInputTypedDict(TypedDict, closed=True):
    pass


class DeleteDeveloperOtelExportDestinationPathTypedDict(TypedDict, closed=True):
    projectId: str
    exportDestinationId: str


class DeleteDeveloperOtelExportDestinationInputTypedDict(TypedDict, closed=True):
    path: DeleteDeveloperOtelExportDestinationPathTypedDict


class DeleteEmailInboxPathTypedDict(TypedDict, closed=True):
    inboxId: str
    projectId: str


class DeleteEmailInboxInputTypedDict(TypedDict, closed=True):
    path: DeleteEmailInboxPathTypedDict


class DeleteMessagePathTypedDict(TypedDict, closed=True):
    messageId: str
    projectId: str


class DeleteMessageInputTypedDict(TypedDict, closed=True):
    path: DeleteMessagePathTypedDict


class DeleteOrganizationOauthClientPathTypedDict(TypedDict, closed=True):
    organizationId: str
    clientId: str


DeleteOrganizationOauthClientHeaderTypedDict = TypedDict(
    "DeleteOrganizationOauthClientHeaderTypedDict",
    {
        "if-match": NotRequired[str],
    },
    closed=True,
)


class DeleteOrganizationOauthClientInputTypedDict(TypedDict, closed=True):
    path: DeleteOrganizationOauthClientPathTypedDict
    headers: NotRequired[DeleteOrganizationOauthClientHeaderTypedDict | None]


class DeleteProjectPathTypedDict(TypedDict, closed=True):
    projectId: str


class DeleteProjectInputTypedDict(TypedDict, closed=True):
    path: DeleteProjectPathTypedDict


class DeleteServiceIdentityCredentialPathTypedDict(TypedDict, closed=True):
    organizationId: str
    serviceIdentityId: str
    credentialId: str


DeleteServiceIdentityCredentialHeaderTypedDict = TypedDict(
    "DeleteServiceIdentityCredentialHeaderTypedDict",
    {
        "if-match": NotRequired[str],
    },
    closed=True,
)


class DeleteServiceIdentityCredentialInputTypedDict(TypedDict, closed=True):
    path: DeleteServiceIdentityCredentialPathTypedDict
    headers: NotRequired[DeleteServiceIdentityCredentialHeaderTypedDict | None]


class DeleteTenDlcBrandPathTypedDict(TypedDict, closed=True):
    brandId: str
    organizationId: str


class DeleteTenDlcBrandInputTypedDict(TypedDict, closed=True):
    path: DeleteTenDlcBrandPathTypedDict


class DeleteVoiceProfilePathTypedDict(TypedDict, closed=True):
    profileId: str
    projectId: str


class DeleteVoiceProfileQueryTypedDict(TypedDict, closed=True):
    expectedVersion: int
    force: NotRequired[Literal["true", "false"] | str]


class DeleteVoiceProfileInputTypedDict(TypedDict, closed=True):
    path: DeleteVoiceProfilePathTypedDict
    query: DeleteVoiceProfileQueryTypedDict


class DeleteVoiceProfileInboundPathTypedDict(TypedDict, closed=True):
    profileId: str
    projectId: str


class DeleteVoiceProfileInboundQueryTypedDict(TypedDict, closed=True):
    expectedVersion: int


class DeleteVoiceProfileInboundInputTypedDict(TypedDict, closed=True):
    path: DeleteVoiceProfileInboundPathTypedDict
    query: DeleteVoiceProfileInboundQueryTypedDict


class DeleteVoiceProfileOutboundPathTypedDict(TypedDict, closed=True):
    profileId: str
    projectId: str


class DeleteVoiceProfileOutboundQueryTypedDict(TypedDict, closed=True):
    expectedVersion: int


class DeleteVoiceProfileOutboundInputTypedDict(TypedDict, closed=True):
    path: DeleteVoiceProfileOutboundPathTypedDict
    query: DeleteVoiceProfileOutboundQueryTypedDict


class DeleteWebhookDestinationPathTypedDict(TypedDict, closed=True):
    destinationId: str
    projectId: str


class DeleteWebhookDestinationInputTypedDict(TypedDict, closed=True):
    path: DeleteWebhookDestinationPathTypedDict


class DeviceAuthorizeInputTypedDict(TypedDict, closed=True):
    pass


class DeviceCodeGrantRequestTypedDict(TypedDict, extra_items=object):
    device_code: str
    grant_type: Literal["urn:ietf:params:oauth:grant-type:device_code"]


class RefreshTokenGrantRequestTypedDict(TypedDict, extra_items=object):
    grant_type: Literal["refresh_token"]
    refresh_token: str


class DeviceTokenInputTypedDict(TypedDict, closed=True):
    body: DeviceCodeGrantRequestTypedDict | RefreshTokenGrantRequestTypedDict


class DisableOrganizationSsoRequestTypedDict(TypedDict, closed=True):
    domains: NotRequired[list[str]]
    expectedVersion: str


class DisableOrganizationSsoPathTypedDict(TypedDict, closed=True):
    organizationId: str


DisableOrganizationSsoHeaderTypedDict = TypedDict(
    "DisableOrganizationSsoHeaderTypedDict",
    {
        "Idempotency-Key": NotRequired[str],
    },
    closed=True,
)


class DisableOrganizationSsoInputTypedDict(TypedDict, closed=True):
    body: DisableOrganizationSsoRequestTypedDict
    path: DisableOrganizationSsoPathTypedDict
    headers: NotRequired[DisableOrganizationSsoHeaderTypedDict | None]


class DisconnectWhatsappBusinessAccountPathTypedDict(TypedDict, closed=True):
    projectId: str


class DisconnectWhatsappBusinessAccountInputTypedDict(TypedDict, closed=True):
    path: DisconnectWhatsappBusinessAccountPathTypedDict


class DownloadAttachmentPathTypedDict(TypedDict, closed=True):
    attachmentId: str
    projectId: str


class DownloadAttachmentInputTypedDict(TypedDict, closed=True):
    path: DownloadAttachmentPathTypedDict


class GetAccountInputTypedDict(TypedDict, closed=True):
    pass


class GetAgentProfilePathTypedDict(TypedDict, closed=True):
    projectId: str


class GetAgentProfileInputTypedDict(TypedDict, closed=True):
    path: GetAgentProfilePathTypedDict


class GetAttachmentPathTypedDict(TypedDict, closed=True):
    attachmentId: str
    projectId: str


class GetAttachmentInputTypedDict(TypedDict, closed=True):
    path: GetAttachmentPathTypedDict


class GetBillingPlanPathTypedDict(TypedDict, closed=True):
    planId: str


class GetBillingPlanInputTypedDict(TypedDict, closed=True):
    path: GetBillingPlanPathTypedDict


class GetCurrentOrganizationInputTypedDict(TypedDict, closed=True):
    pass


class GetDefaultVoiceProfilePathTypedDict(TypedDict, closed=True):
    projectId: str


class GetDefaultVoiceProfileInputTypedDict(TypedDict, closed=True):
    path: GetDefaultVoiceProfilePathTypedDict


class GetDeveloperOtelExportDestinationPathTypedDict(TypedDict, closed=True):
    projectId: str
    exportDestinationId: str


class GetDeveloperOtelExportDestinationInputTypedDict(TypedDict, closed=True):
    path: GetDeveloperOtelExportDestinationPathTypedDict


class GetDeveloperOtelQuerySchemaPathTypedDict(TypedDict, closed=True):
    projectId: str


class GetDeveloperOtelQuerySchemaInputTypedDict(TypedDict, closed=True):
    path: GetDeveloperOtelQuerySchemaPathTypedDict


class GetDeveloperTracePathTypedDict(TypedDict, closed=True):
    projectId: str
    traceId: str


class GetDeveloperTraceInputTypedDict(TypedDict, closed=True):
    path: GetDeveloperTracePathTypedDict


class GetEmailDeliveryMetricsPathTypedDict(TypedDict, closed=True):
    projectId: str


class GetEmailDeliveryMetricsQueryTypedDict(TypedDict, closed=True):
    period: NotRequired[Literal["day", "week"] | str]


class GetEmailDeliveryMetricsInputTypedDict(TypedDict, closed=True):
    path: GetEmailDeliveryMetricsPathTypedDict
    query: NotRequired[GetEmailDeliveryMetricsQueryTypedDict | None]


class GetEmailInboxPathTypedDict(TypedDict, closed=True):
    inboxId: str
    projectId: str


class GetEmailInboxInputTypedDict(TypedDict, closed=True):
    path: GetEmailInboxPathTypedDict


class GetEmailInboxOperationPathTypedDict(TypedDict, closed=True):
    operationId: str
    projectId: str


class GetEmailInboxOperationInputTypedDict(TypedDict, closed=True):
    path: GetEmailInboxOperationPathTypedDict


class GetEmailReputationPathTypedDict(TypedDict, closed=True):
    projectId: str


class GetEmailReputationInputTypedDict(TypedDict, closed=True):
    path: GetEmailReputationPathTypedDict


class GetEmailSendingPoliciesPathTypedDict(TypedDict, closed=True):
    projectId: str


class GetEmailSendingPoliciesInputTypedDict(TypedDict, closed=True):
    path: GetEmailSendingPoliciesPathTypedDict


class GetEventQuerySchemaPathTypedDict(TypedDict, closed=True):
    projectId: str


class GetEventQuerySchemaInputTypedDict(TypedDict, closed=True):
    path: GetEventQuerySchemaPathTypedDict


class GetEventTypeSchemaPathTypedDict(TypedDict, closed=True):
    eventType: str


class GetEventTypeSchemaQueryTypedDict(TypedDict, closed=True):
    apiVersion: str


class GetEventTypeSchemaInputTypedDict(TypedDict, closed=True):
    path: GetEventTypeSchemaPathTypedDict
    query: GetEventTypeSchemaQueryTypedDict


class GetImessageFallbackMessagePathTypedDict(TypedDict, closed=True):
    projectId: str


class GetImessageFallbackMessageInputTypedDict(TypedDict, closed=True):
    path: GetImessageFallbackMessagePathTypedDict


class GetImessageProfileSharingPathTypedDict(TypedDict, closed=True):
    projectId: str


class GetImessageProfileSharingInputTypedDict(TypedDict, closed=True):
    path: GetImessageProfileSharingPathTypedDict


class GetMessagePathTypedDict(TypedDict, closed=True):
    messageId: str
    projectId: str


GetMessageHeaderTypedDict = TypedDict(
    "GetMessageHeaderTypedDict",
    {
        "if-none-match": NotRequired[str],
    },
    closed=True,
)


class GetMessageInputTypedDict(TypedDict, closed=True):
    path: GetMessagePathTypedDict
    headers: NotRequired[GetMessageHeaderTypedDict | None]


class GetOAuthGrantPathTypedDict(TypedDict, closed=True):
    grantId: str


class GetOAuthGrantInputTypedDict(TypedDict, closed=True):
    path: GetOAuthGrantPathTypedDict


class GetOperationPathTypedDict(TypedDict, closed=True):
    operationId: str
    projectId: str


class GetOperationInputTypedDict(TypedDict, closed=True):
    path: GetOperationPathTypedDict


class GetOrganizationPathTypedDict(TypedDict, closed=True):
    organizationId: str


class GetOrganizationInputTypedDict(TypedDict, closed=True):
    path: GetOrganizationPathTypedDict


class GetOrganizationBillingAccountPathTypedDict(TypedDict, closed=True):
    organizationId: str


class GetOrganizationBillingAccountInputTypedDict(TypedDict, closed=True):
    path: GetOrganizationBillingAccountPathTypedDict


class GetOrganizationBillingContactPathTypedDict(TypedDict, closed=True):
    organizationId: str


class GetOrganizationBillingContactInputTypedDict(TypedDict, closed=True):
    path: GetOrganizationBillingContactPathTypedDict


class GetOrganizationBillingCurrentPeriodPathTypedDict(TypedDict, closed=True):
    organizationId: str


class GetOrganizationBillingCurrentPeriodInputTypedDict(TypedDict, closed=True):
    path: GetOrganizationBillingCurrentPeriodPathTypedDict


class GetOrganizationBillingDetailsPathTypedDict(TypedDict, closed=True):
    organizationId: str


class GetOrganizationBillingDetailsInputTypedDict(TypedDict, closed=True):
    path: GetOrganizationBillingDetailsPathTypedDict


class GetOrganizationBillingOperationPathTypedDict(TypedDict, closed=True):
    organizationId: str
    operationId: str


class GetOrganizationBillingOperationInputTypedDict(TypedDict, closed=True):
    path: GetOrganizationBillingOperationPathTypedDict


class GetOrganizationConnectionStatusPathTypedDict(TypedDict, closed=True):
    organizationId: str


class GetOrganizationConnectionStatusInputTypedDict(TypedDict, closed=True):
    path: GetOrganizationConnectionStatusPathTypedDict


class GetOrganizationCreditPathTypedDict(TypedDict, closed=True):
    organizationId: str


class GetOrganizationCreditInputTypedDict(TypedDict, closed=True):
    path: GetOrganizationCreditPathTypedDict


class GetOrganizationInvoicePathTypedDict(TypedDict, closed=True):
    organizationId: str
    invoiceId: str


class GetOrganizationInvoiceInputTypedDict(TypedDict, closed=True):
    path: GetOrganizationInvoicePathTypedDict


class GetOrganizationOauthClientPathTypedDict(TypedDict, closed=True):
    organizationId: str
    clientId: str


class GetOrganizationOauthClientInputTypedDict(TypedDict, closed=True):
    path: GetOrganizationOauthClientPathTypedDict


class GetOrganizationPaymentMethodPathTypedDict(TypedDict, closed=True):
    organizationId: str


class GetOrganizationPaymentMethodInputTypedDict(TypedDict, closed=True):
    path: GetOrganizationPaymentMethodPathTypedDict


class GetOrganizationSsoConfigurationPathTypedDict(TypedDict, closed=True):
    organizationId: str


class GetOrganizationSsoConfigurationInputTypedDict(TypedDict, closed=True):
    path: GetOrganizationSsoConfigurationPathTypedDict


class GetOrganizationSubscriptionPathTypedDict(TypedDict, closed=True):
    organizationId: str


class GetOrganizationSubscriptionInputTypedDict(TypedDict, closed=True):
    path: GetOrganizationSubscriptionPathTypedDict


class GetProjectPathTypedDict(TypedDict, closed=True):
    projectId: str


class GetProjectInputTypedDict(TypedDict, closed=True):
    path: GetProjectPathTypedDict


class GetProjectApiKeyPathTypedDict(TypedDict, closed=True):
    apiKeyId: str
    projectId: str


class GetProjectApiKeyInputTypedDict(TypedDict, closed=True):
    path: GetProjectApiKeyPathTypedDict


class GetProjectBillingOperationPathTypedDict(TypedDict, closed=True):
    projectId: str
    operationId: str


class GetProjectBillingOperationInputTypedDict(TypedDict, closed=True):
    path: GetProjectBillingOperationPathTypedDict


class GetProjectBillingUsagePathTypedDict(TypedDict, closed=True):
    projectId: str


class GetProjectBillingUsageQueryTypedDict(TypedDict, closed=True):
    category: NotRequired[str]


class GetProjectBillingUsageInputTypedDict(TypedDict, closed=True):
    path: GetProjectBillingUsagePathTypedDict
    query: NotRequired[GetProjectBillingUsageQueryTypedDict | None]


class GetProjectClosureStatusPathTypedDict(TypedDict, closed=True):
    organizationId: str


class GetProjectClosureStatusQueryTypedDict(TypedDict, closed=True):
    projectId: str


class GetProjectClosureStatusInputTypedDict(TypedDict, closed=True):
    path: GetProjectClosureStatusPathTypedDict
    query: GetProjectClosureStatusQueryTypedDict


class GetProjectEmailPlatformPathTypedDict(TypedDict, closed=True):
    projectId: str


class GetProjectEmailPlatformInputTypedDict(TypedDict, closed=True):
    path: GetProjectEmailPlatformPathTypedDict


class GetProjectImessagePlatformPathTypedDict(TypedDict, closed=True):
    projectId: str


class GetProjectImessagePlatformInputTypedDict(TypedDict, closed=True):
    path: GetProjectImessagePlatformPathTypedDict


class GetProjectSubscriptionPathTypedDict(TypedDict, closed=True):
    projectId: str
    subscriptionId: str


class GetProjectSubscriptionInputTypedDict(TypedDict, closed=True):
    path: GetProjectSubscriptionPathTypedDict


class GetProjectWhatsappPlatformPathTypedDict(TypedDict, closed=True):
    projectId: str


class GetProjectWhatsappPlatformInputTypedDict(TypedDict, closed=True):
    path: GetProjectWhatsappPlatformPathTypedDict


class GetResourcePathTypedDict(TypedDict, closed=True):
    projectId: str
    resourceId: str


class GetResourceInputTypedDict(TypedDict, closed=True):
    path: GetResourcePathTypedDict


class GetServiceIdentityPathTypedDict(TypedDict, closed=True):
    organizationId: str
    serviceIdentityId: str


class GetServiceIdentityInputTypedDict(TypedDict, closed=True):
    path: GetServiceIdentityPathTypedDict


class GetServiceIdentityCredentialPathTypedDict(TypedDict, closed=True):
    organizationId: str
    serviceIdentityId: str
    credentialId: str


class GetServiceIdentityCredentialInputTypedDict(TypedDict, closed=True):
    path: GetServiceIdentityCredentialPathTypedDict


class GetSharedLineAssignmentPathTypedDict(TypedDict, closed=True):
    assignmentId: str
    projectId: str


class GetSharedLineAssignmentInputTypedDict(TypedDict, closed=True):
    path: GetSharedLineAssignmentPathTypedDict


class GetSmsLineCampaignAssignmentPathTypedDict(TypedDict, closed=True):
    projectId: str
    resourceId: str


class GetSmsLineCampaignAssignmentInputTypedDict(TypedDict, closed=True):
    path: GetSmsLineCampaignAssignmentPathTypedDict


class GetSpacePathTypedDict(TypedDict, closed=True):
    projectId: str
    spaceId: str


GetSpaceHeaderTypedDict = TypedDict(
    "GetSpaceHeaderTypedDict",
    {
        "if-none-match": NotRequired[str],
    },
    closed=True,
)


class GetSpaceInputTypedDict(TypedDict, closed=True):
    path: GetSpacePathTypedDict
    headers: NotRequired[GetSpaceHeaderTypedDict | None]


class GetSpaceParticipantPathTypedDict(TypedDict, closed=True):
    projectId: str
    spaceId: str
    userId: str


GetSpaceParticipantHeaderTypedDict = TypedDict(
    "GetSpaceParticipantHeaderTypedDict",
    {
        "if-none-match": NotRequired[str],
    },
    closed=True,
)


class GetSpaceParticipantInputTypedDict(TypedDict, closed=True):
    path: GetSpaceParticipantPathTypedDict
    headers: NotRequired[GetSpaceParticipantHeaderTypedDict | None]


class GetSsoSubscriptionPathTypedDict(TypedDict, closed=True):
    organizationId: str


class GetSsoSubscriptionInputTypedDict(TypedDict, closed=True):
    path: GetSsoSubscriptionPathTypedDict


class GetTenDlcBrandPathTypedDict(TypedDict, closed=True):
    brandId: str
    organizationId: str


class GetTenDlcBrandInputTypedDict(TypedDict, closed=True):
    path: GetTenDlcBrandPathTypedDict


class GetTenDlcBrandOtpPathTypedDict(TypedDict, closed=True):
    brandId: str
    organizationId: str


class GetTenDlcBrandOtpInputTypedDict(TypedDict, closed=True):
    path: GetTenDlcBrandOtpPathTypedDict


class GetTenDlcCampaignPathTypedDict(TypedDict, closed=True):
    campaignId: str
    organizationId: str


class GetTenDlcCampaignInputTypedDict(TypedDict, closed=True):
    path: GetTenDlcCampaignPathTypedDict


class GetTenDlcCampaignFeesPathTypedDict(TypedDict, closed=True):
    organizationId: str


class GetTenDlcCampaignFeesInputTypedDict(TypedDict, closed=True):
    path: GetTenDlcCampaignFeesPathTypedDict


class GetUserPathTypedDict(TypedDict, closed=True):
    projectId: str
    userId: str


GetUserHeaderTypedDict = TypedDict(
    "GetUserHeaderTypedDict",
    {
        "if-none-match": NotRequired[str],
    },
    closed=True,
)


class GetUserInputTypedDict(TypedDict, closed=True):
    path: GetUserPathTypedDict
    headers: NotRequired[GetUserHeaderTypedDict | None]


class GetUserLocationPathTypedDict(TypedDict, closed=True):
    projectId: str
    userId: str


class GetUserLocationQueryTypedDict(TypedDict, closed=True):
    actorId: str


class GetUserLocationInputTypedDict(TypedDict, closed=True):
    path: GetUserLocationPathTypedDict
    query: GetUserLocationQueryTypedDict


class GetUserNotificationStatusPathTypedDict(TypedDict, closed=True):
    projectId: str
    userId: str


class GetUserNotificationStatusQueryTypedDict(TypedDict, closed=True):
    actorId: str


class GetUserNotificationStatusInputTypedDict(TypedDict, closed=True):
    path: GetUserNotificationStatusPathTypedDict
    query: GetUserNotificationStatusQueryTypedDict


class GetVoiceLineProfileAssignmentPathTypedDict(TypedDict, closed=True):
    projectId: str
    resourceId: str


class GetVoiceLineProfileAssignmentInputTypedDict(TypedDict, closed=True):
    path: GetVoiceLineProfileAssignmentPathTypedDict


class GetVoiceProfilePathTypedDict(TypedDict, closed=True):
    profileId: str
    projectId: str


class GetVoiceProfileInputTypedDict(TypedDict, closed=True):
    path: GetVoiceProfilePathTypedDict


class GetWebhookDestinationPathTypedDict(TypedDict, closed=True):
    destinationId: str
    projectId: str


class GetWebhookDestinationInputTypedDict(TypedDict, closed=True):
    path: GetWebhookDestinationPathTypedDict


class GetWebhookEventSchemaPathTypedDict(TypedDict, closed=True):
    projectId: str
    eventType: str


class GetWebhookEventSchemaQueryTypedDict(TypedDict, closed=True):
    apiVersion: str


class GetWebhookEventSchemaInputTypedDict(TypedDict, closed=True):
    path: GetWebhookEventSchemaPathTypedDict
    query: GetWebhookEventSchemaQueryTypedDict


class GetWhatsappBusinessAccountPathTypedDict(TypedDict, closed=True):
    projectId: str


class GetWhatsappBusinessAccountInputTypedDict(TypedDict, closed=True):
    path: GetWhatsappBusinessAccountPathTypedDict


class GetWhatsappBusinessVerificationCodePathTypedDict(TypedDict, closed=True):
    projectId: str
    resourceId: str


class GetWhatsappBusinessVerificationCodeQueryTypedDict(TypedDict, closed=True):
    receivedAfter: str


class GetWhatsappBusinessVerificationCodeInputTypedDict(TypedDict, closed=True):
    path: GetWhatsappBusinessVerificationCodePathTypedDict
    query: GetWhatsappBusinessVerificationCodeQueryTypedDict


class GetWhatsappLineProfilePathTypedDict(TypedDict, closed=True):
    projectId: str
    resourceId: str


class GetWhatsappLineProfileInputTypedDict(TypedDict, closed=True):
    path: GetWhatsappLineProfilePathTypedDict


class GetWhatsappLineProfilePicturePathTypedDict(TypedDict, closed=True):
    projectId: str
    resourceId: str


class GetWhatsappLineProfilePictureInputTypedDict(TypedDict, closed=True):
    path: GetWhatsappLineProfilePicturePathTypedDict


class GetWhatsappSharedLineAssignmentPathTypedDict(TypedDict, closed=True):
    assignmentId: str
    projectId: str


class GetWhatsappSharedLineAssignmentInputTypedDict(TypedDict, closed=True):
    path: GetWhatsappSharedLineAssignmentPathTypedDict


class LeaveOrganizationRequestTypedDict(TypedDict, closed=True):
    expectedVersion: str


class LeaveOrganizationPathTypedDict(TypedDict, closed=True):
    organizationId: str


LeaveOrganizationHeaderTypedDict = TypedDict(
    "LeaveOrganizationHeaderTypedDict",
    {
        "Idempotency-Key": NotRequired[str],
    },
    closed=True,
)


class LeaveOrganizationInputTypedDict(TypedDict, closed=True):
    body: LeaveOrganizationRequestTypedDict
    path: LeaveOrganizationPathTypedDict
    headers: NotRequired[LeaveOrganizationHeaderTypedDict | None]


class ListAccountServiceKeysInputTypedDict(TypedDict, closed=True):
    pass


class ListAttachmentsPathTypedDict(TypedDict, closed=True):
    projectId: str


class ListAttachmentsQueryTypedDict(TypedDict, closed=True):
    createdBefore: NotRequired[str]
    createdSince: NotRequired[str]
    order: NotRequired[Literal["asc", "desc"] | str]
    orderBy: NotRequired[Literal["created_at", "updated_at"] | str]
    pageSize: NotRequired[int]
    pageToken: NotRequired[str]
    updatedBefore: NotRequired[str]
    updatedSince: NotRequired[str]


class ListAttachmentsInputTypedDict(TypedDict, closed=True):
    path: ListAttachmentsPathTypedDict
    query: NotRequired[ListAttachmentsQueryTypedDict | None]


class ListBillingPlansQueryTypedDict(TypedDict, closed=True):
    category: NotRequired[str]


class ListBillingPlansInputTypedDict(TypedDict, closed=True):
    query: NotRequired[ListBillingPlansQueryTypedDict | None]


class ListDeveloperOtelExportDestinationsPathTypedDict(TypedDict, closed=True):
    projectId: str


class ListDeveloperOtelExportDestinationsInputTypedDict(TypedDict, closed=True):
    path: ListDeveloperOtelExportDestinationsPathTypedDict


class ListDeveloperOtelLogsPathTypedDict(TypedDict, closed=True):
    projectId: str


ListDeveloperOtelLogsQueryTypedDict = TypedDict(
    "ListDeveloperOtelLogsQueryTypedDict",
    {
        "from": str,
        "to": str,
        "severityText": NotRequired[str],
        "minimumSeverityNumber": NotRequired[int],
        "bodyContains": NotRequired[str],
        "traceId": NotRequired[str],
        "spanId": NotRequired[str],
        "pageSize": NotRequired[int],
        "pageToken": NotRequired[str],
    },
    closed=True,
)


class ListDeveloperOtelLogsInputTypedDict(TypedDict, closed=True):
    path: ListDeveloperOtelLogsPathTypedDict
    query: ListDeveloperOtelLogsQueryTypedDict


class ListDeveloperTracesPathTypedDict(TypedDict, closed=True):
    projectId: str


ListDeveloperTracesQueryTypedDict = TypedDict(
    "ListDeveloperTracesQueryTypedDict",
    {
        "from": str,
        "to": str,
        "requestId": NotRequired[str],
        "apiKeyId": NotRequired[str],
        "route": NotRequired[str],
        "httpMethod": NotRequired[str],
        "httpStatusCode": NotRequired[int],
        "httpStatusClass": NotRequired[Literal["1xx", "2xx", "3xx", "4xx", "5xx"] | str],
        "status": NotRequired[Literal["Ok", "Error", "Unset"] | str],
        "type": NotRequired[Literal["request", "delivery"] | str],
        "minimumDurationMs": NotRequired[int],
        "pageSize": NotRequired[int],
        "pageToken": NotRequired[str],
    },
    closed=True,
)


class ListDeveloperTracesInputTypedDict(TypedDict, closed=True):
    path: ListDeveloperTracesPathTypedDict
    query: ListDeveloperTracesQueryTypedDict


class ListEmailRecommendationsPathTypedDict(TypedDict, closed=True):
    projectId: str


class ListEmailRecommendationsQueryTypedDict(TypedDict, closed=True):
    pageSize: NotRequired[int]
    pageToken: NotRequired[str]


class ListEmailRecommendationsInputTypedDict(TypedDict, closed=True):
    path: ListEmailRecommendationsPathTypedDict
    query: NotRequired[ListEmailRecommendationsQueryTypedDict | None]


class ListEventTypesQueryTypedDict(TypedDict, closed=True):
    apiVersion: str


class ListEventTypesInputTypedDict(TypedDict, closed=True):
    query: ListEventTypesQueryTypedDict


class ListFilteredVerificationCodesPathTypedDict(TypedDict, closed=True):
    projectId: str


class ListFilteredVerificationCodesQueryTypedDict(TypedDict, closed=True):
    platform: NotRequired[Literal["imessage", "whatsapp"] | str]
    receivedAfter: NotRequired[str]
    receivedBefore: NotRequired[str]
    pageSize: NotRequired[int]
    pageToken: NotRequired[str]


class ListFilteredVerificationCodesInputTypedDict(TypedDict, closed=True):
    path: ListFilteredVerificationCodesPathTypedDict
    query: NotRequired[ListFilteredVerificationCodesQueryTypedDict | None]


class ListMessagesPathTypedDict(TypedDict, closed=True):
    projectId: str


class ListMessagesQueryTypedDict(TypedDict, closed=True):
    createdBefore: NotRequired[str]
    createdSince: NotRequired[str]
    direction: NotRequired[Literal["received", "sent"] | str]
    excludeContentTypes: NotRequired[str]
    includeDeleted: NotRequired[bool]
    order: NotRequired[Literal["asc", "desc"] | str]
    orderBy: NotRequired[Literal["created_at", "updated_at"] | str]
    pageSize: NotRequired[int]
    pageToken: NotRequired[str]
    perspectiveUserId: NotRequired[str]
    platform: NotRequired[
        Literal["sms", "email", "whatsapp", "whatsapp_business", "imessage", "telegram"] | str
    ]
    resourceId: NotRequired[str]
    spaceId: NotRequired[str]
    updatedBefore: NotRequired[str]
    updatedSince: NotRequired[str]


class ListMessagesInputTypedDict(TypedDict, closed=True):
    path: ListMessagesPathTypedDict
    query: NotRequired[ListMessagesQueryTypedDict | None]


class ListNumberAreaCodesPathTypedDict(TypedDict, closed=True):
    projectId: str


class ListNumberAreaCodesQueryTypedDict(TypedDict, closed=True):
    countryCode: Literal["US"]


class ListNumberAreaCodesInputTypedDict(TypedDict, closed=True):
    path: ListNumberAreaCodesPathTypedDict
    query: ListNumberAreaCodesQueryTypedDict


class ListNumberCountriesPathTypedDict(TypedDict, closed=True):
    projectId: str


class ListNumberCountriesInputTypedDict(TypedDict, closed=True):
    path: ListNumberCountriesPathTypedDict


class ListOAuthGrantsQueryTypedDict(TypedDict, closed=True):
    pageSize: NotRequired[int]
    pageToken: NotRequired[str]


class ListOAuthGrantsInputTypedDict(TypedDict, closed=True):
    query: NotRequired[ListOAuthGrantsQueryTypedDict | None]


class ListOAuthScopesInputTypedDict(TypedDict, closed=True):
    pass


class ListOperationsPathTypedDict(TypedDict, closed=True):
    projectId: str


class ListOperationsQueryTypedDict(TypedDict, closed=True):
    endedAfter: NotRequired[str]
    pageSize: NotRequired[int]
    pageToken: NotRequired[str]
    resourceId: NotRequired[str]
    state: NotRequired[str]
    type: NotRequired[
        Literal[
            "resource.provision",
            "resource.release",
            "whatsapp.account.disconnect",
            "sms.campaign.assign",
            "sms.campaign.unassign",
        ]
        | str
    ]


class ListOperationsInputTypedDict(TypedDict, closed=True):
    path: ListOperationsPathTypedDict
    query: NotRequired[ListOperationsQueryTypedDict | None]


class ListOrganizationCreditTransactionsPathTypedDict(TypedDict, closed=True):
    organizationId: str


class ListOrganizationCreditTransactionsQueryTypedDict(TypedDict, closed=True):
    pageSize: NotRequired[int]
    pageToken: NotRequired[str]


class ListOrganizationCreditTransactionsInputTypedDict(TypedDict, closed=True):
    path: ListOrganizationCreditTransactionsPathTypedDict
    query: NotRequired[ListOrganizationCreditTransactionsQueryTypedDict | None]


class ListOrganizationInvitationsPathTypedDict(TypedDict, closed=True):
    organizationId: str


class ListOrganizationInvitationsQueryTypedDict(TypedDict, closed=True):
    pageSize: NotRequired[int]
    pageToken: NotRequired[str]


class ListOrganizationInvitationsInputTypedDict(TypedDict, closed=True):
    path: ListOrganizationInvitationsPathTypedDict
    query: NotRequired[ListOrganizationInvitationsQueryTypedDict | None]


class ListOrganizationInvoicesPathTypedDict(TypedDict, closed=True):
    organizationId: str


class ListOrganizationInvoicesQueryTypedDict(TypedDict, closed=True):
    pageSize: NotRequired[int]
    pageToken: NotRequired[str]
    subject: NotRequired[str]


class ListOrganizationInvoicesInputTypedDict(TypedDict, closed=True):
    path: ListOrganizationInvoicesPathTypedDict
    query: NotRequired[ListOrganizationInvoicesQueryTypedDict | None]


class ListOrganizationMembersPathTypedDict(TypedDict, closed=True):
    organizationId: str


class ListOrganizationMembersQueryTypedDict(TypedDict, closed=True):
    pageSize: NotRequired[int]
    pageToken: NotRequired[str]


class ListOrganizationMembersInputTypedDict(TypedDict, closed=True):
    path: ListOrganizationMembersPathTypedDict
    query: NotRequired[ListOrganizationMembersQueryTypedDict | None]


class ListOrganizationOauthClientsPathTypedDict(TypedDict, closed=True):
    organizationId: str


class ListOrganizationOauthClientsInputTypedDict(TypedDict, closed=True):
    path: ListOrganizationOauthClientsPathTypedDict


class ListOrganizationPaymentActionsPathTypedDict(TypedDict, closed=True):
    organizationId: str


class ListOrganizationPaymentActionsQueryTypedDict(TypedDict, closed=True):
    pageSize: NotRequired[int]
    pageToken: NotRequired[str]
    subject: NotRequired[str]


class ListOrganizationPaymentActionsInputTypedDict(TypedDict, closed=True):
    path: ListOrganizationPaymentActionsPathTypedDict
    query: NotRequired[ListOrganizationPaymentActionsQueryTypedDict | None]


class ListOrganizationsQueryTypedDict(TypedDict, closed=True):
    pageSize: NotRequired[int]
    pageToken: NotRequired[str]


class ListOrganizationsInputTypedDict(TypedDict, closed=True):
    query: NotRequired[ListOrganizationsQueryTypedDict | None]


class ListProjectApiKeysPathTypedDict(TypedDict, closed=True):
    projectId: str


class ListProjectApiKeysInputTypedDict(TypedDict, closed=True):
    path: ListProjectApiKeysPathTypedDict


class ListProjectPlatformsPathTypedDict(TypedDict, closed=True):
    projectId: str


class ListProjectPlatformsInputTypedDict(TypedDict, closed=True):
    path: ListProjectPlatformsPathTypedDict


class ListProjectsPathTypedDict(TypedDict, closed=True):
    organizationId: str


class ListProjectsQueryTypedDict(TypedDict, closed=True):
    createdAfter: NotRequired[str]
    createdBefore: NotRequired[str]
    query: NotRequired[str]
    pageSize: NotRequired[int]
    pageToken: NotRequired[str]


class ListProjectsInputTypedDict(TypedDict, closed=True):
    path: ListProjectsPathTypedDict
    query: NotRequired[ListProjectsQueryTypedDict | None]


class ListProjectSubscriptionsPathTypedDict(TypedDict, closed=True):
    projectId: str


class ListProjectSubscriptionsInputTypedDict(TypedDict, closed=True):
    path: ListProjectSubscriptionsPathTypedDict


class ListResourceFilteredVerificationCodesPathTypedDict(TypedDict, closed=True):
    projectId: str
    resourceId: str


class ListResourceFilteredVerificationCodesQueryTypedDict(TypedDict, closed=True):
    platform: NotRequired[Literal["imessage", "whatsapp"] | str]
    receivedAfter: NotRequired[str]
    receivedBefore: NotRequired[str]
    pageSize: NotRequired[int]
    pageToken: NotRequired[str]


class ListResourceFilteredVerificationCodesInputTypedDict(TypedDict, closed=True):
    path: ListResourceFilteredVerificationCodesPathTypedDict
    query: NotRequired[ListResourceFilteredVerificationCodesQueryTypedDict | None]


class ListResourcesPathTypedDict(TypedDict, closed=True):
    projectId: str


class ListResourcesQueryTypedDict(TypedDict, closed=True):
    ability: NotRequired[
        Literal[
            "email",
            "imessage",
            "pstn_voice",
            "sms",
            "telegram",
            "whatsapp_business",
            "whatsapp_personal",
        ]
        | str
    ]
    pageSize: NotRequired[int]
    pageToken: NotRequired[str]
    state: NotRequired[str]
    type: NotRequired[
        Literal[
            "cosmos_line",
            "email_domain",
            "email_inbox",
            "telegram_bot",
            "voip_line",
            "whatsapp_sender",
        ]
        | str
    ]


class ListResourcesInputTypedDict(TypedDict, closed=True):
    path: ListResourcesPathTypedDict
    query: NotRequired[ListResourcesQueryTypedDict | None]


class ListServiceIdentitiesPathTypedDict(TypedDict, closed=True):
    organizationId: str


class ListServiceIdentitiesQueryTypedDict(TypedDict, closed=True):
    pageSize: NotRequired[int]
    pageToken: NotRequired[str]


class ListServiceIdentitiesInputTypedDict(TypedDict, closed=True):
    path: ListServiceIdentitiesPathTypedDict
    query: NotRequired[ListServiceIdentitiesQueryTypedDict | None]


class ListServiceIdentityCredentialsPathTypedDict(TypedDict, closed=True):
    organizationId: str
    serviceIdentityId: str


class ListServiceIdentityCredentialsInputTypedDict(TypedDict, closed=True):
    path: ListServiceIdentityCredentialsPathTypedDict


class ListServiceIdentityPermissionsPathTypedDict(TypedDict, closed=True):
    organizationId: str


class ListServiceIdentityPermissionsInputTypedDict(TypedDict, closed=True):
    path: ListServiceIdentityPermissionsPathTypedDict


class ListSharedLineAssignmentsPathTypedDict(TypedDict, closed=True):
    projectId: str


class ListSharedLineAssignmentsQueryTypedDict(TypedDict, closed=True):
    includeReleased: NotRequired[str]
    pageSize: NotRequired[int]
    pageToken: NotRequired[str]


class ListSharedLineAssignmentsInputTypedDict(TypedDict, closed=True):
    path: ListSharedLineAssignmentsPathTypedDict
    query: NotRequired[ListSharedLineAssignmentsQueryTypedDict | None]


class ListSpaceLocationsPathTypedDict(TypedDict, closed=True):
    projectId: str
    spaceId: str


class ListSpaceLocationsQueryTypedDict(TypedDict, closed=True):
    actorId: NotRequired[str]


class ListSpaceLocationsInputTypedDict(TypedDict, closed=True):
    path: ListSpaceLocationsPathTypedDict
    query: NotRequired[ListSpaceLocationsQueryTypedDict | None]


class ListSpacesPathTypedDict(TypedDict, closed=True):
    projectId: str


class ListSpacesQueryTypedDict(TypedDict, closed=True):
    messageCreatedBefore: NotRequired[str]
    messageCreatedSince: NotRequired[str]
    messageDirection: NotRequired[Literal["received", "sent"] | str]
    messageExcludeContentTypes: NotRequired[str]
    messageResourceId: NotRequired[str]
    createdBefore: NotRequired[str]
    createdSince: NotRequired[str]
    order: NotRequired[Literal["asc", "desc"] | str]
    orderBy: NotRequired[Literal["created_at", "updated_at", "last_message_created_at"] | str]
    pageSize: NotRequired[int]
    pageToken: NotRequired[str]
    participantHandle: NotRequired[str]
    participantId: NotRequired[str]
    platform: NotRequired[
        Literal["sms", "email", "whatsapp", "whatsapp_business", "imessage", "telegram"] | str
    ]
    updatedBefore: NotRequired[str]
    updatedSince: NotRequired[str]


class ListSpacesInputTypedDict(TypedDict, closed=True):
    path: ListSpacesPathTypedDict
    query: NotRequired[ListSpacesQueryTypedDict | None]


class ListTenDlcBrandsPathTypedDict(TypedDict, closed=True):
    organizationId: str


class ListTenDlcBrandsQueryTypedDict(TypedDict, closed=True):
    pageSize: NotRequired[int]
    pageToken: NotRequired[str]
    status: NotRequired[str]


class ListTenDlcBrandsInputTypedDict(TypedDict, closed=True):
    path: ListTenDlcBrandsPathTypedDict
    query: NotRequired[ListTenDlcBrandsQueryTypedDict | None]


class ListTenDlcCampaignReviewHistoryPathTypedDict(TypedDict, closed=True):
    campaignId: str
    organizationId: str


class ListTenDlcCampaignReviewHistoryQueryTypedDict(TypedDict, closed=True):
    pageSize: NotRequired[int]
    pageToken: NotRequired[str]


class ListTenDlcCampaignReviewHistoryInputTypedDict(TypedDict, closed=True):
    path: ListTenDlcCampaignReviewHistoryPathTypedDict
    query: NotRequired[ListTenDlcCampaignReviewHistoryQueryTypedDict | None]


class ListTenDlcCampaignsPathTypedDict(TypedDict, closed=True):
    organizationId: str


class ListTenDlcCampaignsQueryTypedDict(TypedDict, closed=True):
    brandId: NotRequired[str]
    pageSize: NotRequired[int]
    pageToken: NotRequired[str]
    status: NotRequired[
        Literal[
            "awaiting_brand_verification",
            "awaiting_brand_qualification",
            "submitting",
            "reviewing",
            "activating",
            "ready",
            "action_required",
            "support_required",
            "suspended",
            "expired",
        ]
        | str
    ]
    useCases: NotRequired[str]


class ListTenDlcCampaignsInputTypedDict(TypedDict, closed=True):
    path: ListTenDlcCampaignsPathTypedDict
    query: NotRequired[ListTenDlcCampaignsQueryTypedDict | None]


class ListTenDlcCampaignUseCasesPathTypedDict(TypedDict, closed=True):
    organizationId: str


class ListTenDlcCampaignUseCasesInputTypedDict(TypedDict, closed=True):
    path: ListTenDlcCampaignUseCasesPathTypedDict


class ListUsersPathTypedDict(TypedDict, closed=True):
    projectId: str


class ListUsersQueryTypedDict(TypedDict, closed=True):
    messageCreatedBefore: NotRequired[str]
    messageCreatedSince: NotRequired[str]
    messageDirection: NotRequired[Literal["received", "sent"] | str]
    messageExcludeContentTypes: NotRequired[str]
    messageResourceId: NotRequired[str]
    createdBefore: NotRequired[str]
    createdSince: NotRequired[str]
    order: NotRequired[Literal["asc", "desc"] | str]
    orderBy: NotRequired[Literal["created_at", "updated_at"] | str]
    pageSize: NotRequired[int]
    pageToken: NotRequired[str]
    platform: NotRequired[
        Literal["sms", "email", "whatsapp", "whatsapp_business", "imessage", "telegram"] | str
    ]
    updatedBefore: NotRequired[str]
    updatedSince: NotRequired[str]


class ListUsersInputTypedDict(TypedDict, closed=True):
    path: ListUsersPathTypedDict
    query: NotRequired[ListUsersQueryTypedDict | None]


class ListVoiceProfilesPathTypedDict(TypedDict, closed=True):
    projectId: str


class ListVoiceProfilesQueryTypedDict(TypedDict, closed=True):
    default: NotRequired[Literal["true", "false"] | str]
    pageSize: NotRequired[int]
    pageToken: NotRequired[str]


class ListVoiceProfilesInputTypedDict(TypedDict, closed=True):
    path: ListVoiceProfilesPathTypedDict
    query: NotRequired[ListVoiceProfilesQueryTypedDict | None]


class ListWebhookApiVersionsPathTypedDict(TypedDict, closed=True):
    projectId: str


class ListWebhookApiVersionsInputTypedDict(TypedDict, closed=True):
    path: ListWebhookApiVersionsPathTypedDict


class ListWebhookDestinationsPathTypedDict(TypedDict, closed=True):
    projectId: str


class ListWebhookDestinationsQueryTypedDict(TypedDict, closed=True):
    pageSize: NotRequired[int]
    pageToken: NotRequired[str]


class ListWebhookDestinationsInputTypedDict(TypedDict, closed=True):
    path: ListWebhookDestinationsPathTypedDict
    query: NotRequired[ListWebhookDestinationsQueryTypedDict | None]


class ListWebhookEgressAddressesPathTypedDict(TypedDict, closed=True):
    projectId: str


class ListWebhookEgressAddressesInputTypedDict(TypedDict, closed=True):
    path: ListWebhookEgressAddressesPathTypedDict


class ListWebhookEventTypesPathTypedDict(TypedDict, closed=True):
    projectId: str


class ListWebhookEventTypesQueryTypedDict(TypedDict, closed=True):
    apiVersion: str


class ListWebhookEventTypesInputTypedDict(TypedDict, closed=True):
    path: ListWebhookEventTypesPathTypedDict
    query: ListWebhookEventTypesQueryTypedDict


class ListWhatsappAccountPhoneNumbersPathTypedDict(TypedDict, closed=True):
    projectId: str


class ListWhatsappAccountPhoneNumbersQueryTypedDict(TypedDict, closed=True):
    pageSize: NotRequired[int]
    pageToken: NotRequired[str]


class ListWhatsappAccountPhoneNumbersInputTypedDict(TypedDict, closed=True):
    path: ListWhatsappAccountPhoneNumbersPathTypedDict
    query: NotRequired[ListWhatsappAccountPhoneNumbersQueryTypedDict | None]


class ListWhatsappSharedLineAssignmentsPathTypedDict(TypedDict, closed=True):
    projectId: str


class ListWhatsappSharedLineAssignmentsQueryTypedDict(TypedDict, closed=True):
    includeReleased: NotRequired[str]
    pageSize: NotRequired[int]
    pageToken: NotRequired[str]


class ListWhatsappSharedLineAssignmentsInputTypedDict(TypedDict, closed=True):
    path: ListWhatsappSharedLineAssignmentsPathTypedDict
    query: NotRequired[ListWhatsappSharedLineAssignmentsQueryTypedDict | None]


class MarkSpaceReadPathTypedDict(TypedDict, closed=True):
    projectId: str
    spaceId: str


class MarkSpaceReadQueryTypedDict(TypedDict, closed=True):
    actorId: NotRequired[str]


MarkSpaceReadHeaderTypedDict = TypedDict(
    "MarkSpaceReadHeaderTypedDict",
    {
        "Idempotency-Key": NotRequired[str],
    },
    closed=True,
)


class MarkSpaceReadInputTypedDict(TypedDict, closed=True):
    path: MarkSpaceReadPathTypedDict
    query: NotRequired[MarkSpaceReadQueryTypedDict | None]
    headers: NotRequired[MarkSpaceReadHeaderTypedDict | None]


class NotifyMessagePathTypedDict(TypedDict, closed=True):
    messageId: str
    projectId: str


NotifyMessageHeaderTypedDict = TypedDict(
    "NotifyMessageHeaderTypedDict",
    {
        "Idempotency-Key": NotRequired[str],
    },
    closed=True,
)


class NotifyMessageInputTypedDict(TypedDict, closed=True):
    path: NotifyMessagePathTypedDict
    headers: NotRequired[NotifyMessageHeaderTypedDict | None]


class PingWebhookDestinationPathTypedDict(TypedDict, closed=True):
    destinationId: str
    projectId: str


class PingWebhookDestinationInputTypedDict(TypedDict, closed=True):
    path: PingWebhookDestinationPathTypedDict


class BillingFixedChargeChangeTypedDict(TypedDict, closed=True):
    fixedChargeCode: str
    increment: int


class BillingOrganizationPreviewFixedChargeChangeTypedDict(TypedDict, closed=True):
    fixedCharge: BillingFixedChargeChangeTypedDict
    promotionCode: NotRequired[str]
    type: Literal["fixed_charge"]


class PreviewOrganizationBillingChangePathTypedDict(TypedDict, closed=True):
    organizationId: str


class PreviewOrganizationBillingChangeInputTypedDict(TypedDict, closed=True):
    body: BillingOrganizationPreviewFixedChargeChangeTypedDict
    path: PreviewOrganizationBillingChangePathTypedDict


class PreviewOrganizationInvitationRequestTypedDict(TypedDict, closed=True):
    token: str


class PreviewOrganizationInvitationInputTypedDict(TypedDict, closed=True):
    body: PreviewOrganizationInvitationRequestTypedDict


class BillingProjectPreviewFixedChargeChangeTypedDict(TypedDict, closed=True):
    fixedCharge: BillingFixedChargeChangeTypedDict
    promotionCode: NotRequired[str]
    subscriptionId: str
    type: Literal["fixed_charge"]


class BillingFixedChargeAdditionTypedDict(TypedDict, closed=True):
    fixedChargeCode: str
    increment: int


class BillingProjectPreviewPlanChangeTypedDict(TypedDict, closed=True):
    additions: NotRequired[list[BillingFixedChargeAdditionTypedDict]]
    planId: str
    promotionCode: NotRequired[str]
    subscriptionId: str
    type: Literal["plan_change"]


class PreviewProjectBillingChangePathTypedDict(TypedDict, closed=True):
    projectId: str


class PreviewProjectBillingChangeInputTypedDict(TypedDict, closed=True):
    body: BillingProjectPreviewFixedChargeChangeTypedDict | BillingProjectPreviewPlanChangeTypedDict
    path: PreviewProjectBillingChangePathTypedDict


class ProvisionImessageDedicatedLineRequestTypedDict(TypedDict, extra_items=object):
    promotionCode: NotRequired[str]


class ProvisionImessageDedicatedLinePathTypedDict(TypedDict, closed=True):
    projectId: str


ProvisionImessageDedicatedLineHeaderTypedDict = TypedDict(
    "ProvisionImessageDedicatedLineHeaderTypedDict",
    {
        "Idempotency-Key": NotRequired[str],
    },
    closed=True,
)


class ProvisionImessageDedicatedLineInputTypedDict(TypedDict, closed=True):
    body: ProvisionImessageDedicatedLineRequestTypedDict
    path: ProvisionImessageDedicatedLinePathTypedDict
    headers: NotRequired[ProvisionImessageDedicatedLineHeaderTypedDict | None]


class ProvisionWhatsappDedicatedLineRequestTypedDict(TypedDict, extra_items=object):
    promotionCode: NotRequired[str]


class ProvisionWhatsappDedicatedLinePathTypedDict(TypedDict, closed=True):
    projectId: str


ProvisionWhatsappDedicatedLineHeaderTypedDict = TypedDict(
    "ProvisionWhatsappDedicatedLineHeaderTypedDict",
    {
        "Idempotency-Key": NotRequired[str],
    },
    closed=True,
)


class ProvisionWhatsappDedicatedLineInputTypedDict(TypedDict, closed=True):
    body: ProvisionWhatsappDedicatedLineRequestTypedDict
    path: ProvisionWhatsappDedicatedLinePathTypedDict
    headers: NotRequired[ProvisionWhatsappDedicatedLineHeaderTypedDict | None]


class PurchaseSmsNumberRequestTypedDict(TypedDict, closed=True):
    areaCode: NotRequired[str]
    countryCode: Literal["US"]
    promotionCode: NotRequired[str]


class PurchaseSmsNumberPathTypedDict(TypedDict, closed=True):
    projectId: str


PurchaseSmsNumberHeaderTypedDict = TypedDict(
    "PurchaseSmsNumberHeaderTypedDict",
    {
        "Idempotency-Key": NotRequired[str],
    },
    closed=True,
)


class PurchaseSmsNumberInputTypedDict(TypedDict, closed=True):
    body: PurchaseSmsNumberRequestTypedDict
    path: PurchaseSmsNumberPathTypedDict
    headers: NotRequired[PurchaseSmsNumberHeaderTypedDict | None]


class ClickHouseSqlQueryRequestTypedDict(TypedDict, closed=True):
    parameters: NotRequired[dict[str, str]]
    sql: str


class QueryDeveloperOtelPathTypedDict(TypedDict, closed=True):
    projectId: str


class QueryDeveloperOtelInputTypedDict(TypedDict, closed=True):
    body: ClickHouseSqlQueryRequestTypedDict
    path: QueryDeveloperOtelPathTypedDict


class QueryEventsPathTypedDict(TypedDict, closed=True):
    projectId: str


class QueryEventsInputTypedDict(TypedDict, closed=True):
    body: ClickHouseSqlQueryRequestTypedDict
    path: QueryEventsPathTypedDict


class RefreshOrganizationSsoConnectionPathTypedDict(TypedDict, closed=True):
    organizationId: str


class RefreshOrganizationSsoConnectionInputTypedDict(TypedDict, closed=True):
    path: RefreshOrganizationSsoConnectionPathTypedDict


class ReleaseImessageDedicatedLinePathTypedDict(TypedDict, closed=True):
    projectId: str
    resourceId: str


class ReleaseImessageDedicatedLineInputTypedDict(TypedDict, closed=True):
    path: ReleaseImessageDedicatedLinePathTypedDict


class ReleaseResourcePathTypedDict(TypedDict, closed=True):
    projectId: str
    resourceId: str


class ReleaseResourceInputTypedDict(TypedDict, closed=True):
    path: ReleaseResourcePathTypedDict


class ReleaseSharedLineAssignmentPathTypedDict(TypedDict, closed=True):
    assignmentId: str
    projectId: str


class ReleaseSharedLineAssignmentInputTypedDict(TypedDict, closed=True):
    path: ReleaseSharedLineAssignmentPathTypedDict


class ReleaseWhatsappDedicatedLinePathTypedDict(TypedDict, closed=True):
    projectId: str
    resourceId: str


class ReleaseWhatsappDedicatedLineInputTypedDict(TypedDict, closed=True):
    path: ReleaseWhatsappDedicatedLinePathTypedDict


class ReleaseWhatsappSharedLineAssignmentPathTypedDict(TypedDict, closed=True):
    assignmentId: str
    projectId: str


class ReleaseWhatsappSharedLineAssignmentInputTypedDict(TypedDict, closed=True):
    path: ReleaseWhatsappSharedLineAssignmentPathTypedDict


class RemoveOrganizationAvatarRequestTypedDict(TypedDict, closed=True):
    expectedVersion: str


class RemoveOrganizationAvatarPathTypedDict(TypedDict, closed=True):
    organizationId: str


class RemoveOrganizationAvatarInputTypedDict(TypedDict, closed=True):
    body: RemoveOrganizationAvatarRequestTypedDict
    path: RemoveOrganizationAvatarPathTypedDict


class RemoveOrganizationMemberRequestTypedDict(TypedDict, closed=True):
    expectedVersion: str


class RemoveOrganizationMemberPathTypedDict(TypedDict, closed=True):
    organizationId: str
    memberAccountId: str


class RemoveOrganizationMemberInputTypedDict(TypedDict, closed=True):
    body: RemoveOrganizationMemberRequestTypedDict
    path: RemoveOrganizationMemberPathTypedDict


class RemoveSpaceParticipantPathTypedDict(TypedDict, closed=True):
    projectId: str
    spaceId: str
    userId: str


class RemoveSpaceParticipantQueryTypedDict(TypedDict, closed=True):
    actorId: NotRequired[str]


class RemoveSpaceParticipantInputTypedDict(TypedDict, closed=True):
    path: RemoveSpaceParticipantPathTypedDict
    query: NotRequired[RemoveSpaceParticipantQueryTypedDict | None]


class RemoveWhatsappLineProfilePicturePathTypedDict(TypedDict, closed=True):
    projectId: str
    resourceId: str


RemoveWhatsappLineProfilePictureHeaderTypedDict = TypedDict(
    "RemoveWhatsappLineProfilePictureHeaderTypedDict",
    {
        "If-Match": NotRequired[str],
    },
    closed=True,
)


class RemoveWhatsappLineProfilePictureInputTypedDict(TypedDict, closed=True):
    path: RemoveWhatsappLineProfilePicturePathTypedDict
    headers: NotRequired[RemoveWhatsappLineProfilePictureHeaderTypedDict | None]


class ResendOrganizationInvitationPathTypedDict(TypedDict, closed=True):
    organizationId: str
    invitationId: str


ResendOrganizationInvitationHeaderTypedDict = TypedDict(
    "ResendOrganizationInvitationHeaderTypedDict",
    {
        "Idempotency-Key": NotRequired[str],
    },
    closed=True,
)


class ResendOrganizationInvitationInputTypedDict(TypedDict, closed=True):
    path: ResendOrganizationInvitationPathTypedDict
    headers: NotRequired[ResendOrganizationInvitationHeaderTypedDict | None]


class ResetAccountProfilePictureInputTypedDict(TypedDict, closed=True):
    pass


class ResetAgentProfileAvatarPathTypedDict(TypedDict, closed=True):
    projectId: str


class ResetAgentProfileAvatarInputTypedDict(TypedDict, closed=True):
    path: ResetAgentProfileAvatarPathTypedDict


class ResubmitTenDlcCampaignRequestTypedDict(TypedDict, closed=True):
    appealReason: NotRequired[str]


class ResubmitTenDlcCampaignPathTypedDict(TypedDict, closed=True):
    campaignId: str
    organizationId: str


ResubmitTenDlcCampaignHeaderTypedDict = TypedDict(
    "ResubmitTenDlcCampaignHeaderTypedDict",
    {
        "Idempotency-Key": NotRequired[str],
        "If-Match": str,
    },
    closed=True,
)


class ResubmitTenDlcCampaignInputTypedDict(TypedDict, closed=True):
    body: ResubmitTenDlcCampaignRequestTypedDict
    path: ResubmitTenDlcCampaignPathTypedDict
    headers: ResubmitTenDlcCampaignHeaderTypedDict


class RetryOrganizationConnectionSyncPathTypedDict(TypedDict, closed=True):
    organizationId: str


class RetryOrganizationConnectionSyncInputTypedDict(TypedDict, closed=True):
    path: RetryOrganizationConnectionSyncPathTypedDict


class RetryWebhookDeliveryRequestTypedDict(TypedDict, closed=True):
    eventId: str


class RetryWebhookDeliveryPathTypedDict(TypedDict, closed=True):
    destinationId: str
    projectId: str


class RetryWebhookDeliveryInputTypedDict(TypedDict, closed=True):
    body: RetryWebhookDeliveryRequestTypedDict
    path: RetryWebhookDeliveryPathTypedDict


class RevokeAccountServiceKeyPathTypedDict(TypedDict, closed=True):
    serviceKeyId: str


class RevokeAccountServiceKeyInputTypedDict(TypedDict, closed=True):
    path: RevokeAccountServiceKeyPathTypedDict


class RevokeOAuthGrantPathTypedDict(TypedDict, closed=True):
    grantId: str


class RevokeOAuthGrantInputTypedDict(TypedDict, closed=True):
    path: RevokeOAuthGrantPathTypedDict


class RevokeOrganizationInvitationPathTypedDict(TypedDict, closed=True):
    organizationId: str
    invitationId: str


RevokeOrganizationInvitationHeaderTypedDict = TypedDict(
    "RevokeOrganizationInvitationHeaderTypedDict",
    {
        "Idempotency-Key": NotRequired[str],
    },
    closed=True,
)


class RevokeOrganizationInvitationInputTypedDict(TypedDict, closed=True):
    path: RevokeOrganizationInvitationPathTypedDict
    headers: NotRequired[RevokeOrganizationInvitationHeaderTypedDict | None]


class RevokeOrganizationOauthClientPreviousSecretPathTypedDict(TypedDict, closed=True):
    organizationId: str
    clientId: str


RevokeOrganizationOauthClientPreviousSecretHeaderTypedDict = TypedDict(
    "RevokeOrganizationOauthClientPreviousSecretHeaderTypedDict",
    {
        "if-match": NotRequired[str],
    },
    closed=True,
)


class RevokeOrganizationOauthClientPreviousSecretInputTypedDict(TypedDict, closed=True):
    path: RevokeOrganizationOauthClientPreviousSecretPathTypedDict
    headers: NotRequired[RevokeOrganizationOauthClientPreviousSecretHeaderTypedDict | None]


class RevokeProjectApiKeyPathTypedDict(TypedDict, closed=True):
    apiKeyId: str
    projectId: str


class RevokeProjectApiKeyInputTypedDict(TypedDict, closed=True):
    path: RevokeProjectApiKeyPathTypedDict


class RevokeServiceIdentityCredentialPreviousSecretPathTypedDict(TypedDict, closed=True):
    organizationId: str
    serviceIdentityId: str
    credentialId: str


RevokeServiceIdentityCredentialPreviousSecretHeaderTypedDict = TypedDict(
    "RevokeServiceIdentityCredentialPreviousSecretHeaderTypedDict",
    {
        "if-match": NotRequired[str],
    },
    closed=True,
)


class RevokeServiceIdentityCredentialPreviousSecretInputTypedDict(TypedDict, closed=True):
    path: RevokeServiceIdentityCredentialPreviousSecretPathTypedDict
    headers: NotRequired[RevokeServiceIdentityCredentialPreviousSecretHeaderTypedDict | None]


class RotateOrganizationOauthClientSecretRequestTypedDict(TypedDict, closed=True):
    expirePreviousSecretIn: int


class RotateOrganizationOauthClientSecretPathTypedDict(TypedDict, closed=True):
    organizationId: str
    clientId: str


RotateOrganizationOauthClientSecretHeaderTypedDict = TypedDict(
    "RotateOrganizationOauthClientSecretHeaderTypedDict",
    {
        "Idempotency-Key": NotRequired[str],
        "if-match": NotRequired[str],
    },
    closed=True,
)


class RotateOrganizationOauthClientSecretInputTypedDict(TypedDict, closed=True):
    body: RotateOrganizationOauthClientSecretRequestTypedDict
    path: RotateOrganizationOauthClientSecretPathTypedDict
    headers: NotRequired[RotateOrganizationOauthClientSecretHeaderTypedDict | None]


class RotateServiceIdentityCredentialSecretRequestTypedDict(TypedDict, closed=True):
    expirePreviousSecretIn: int


class RotateServiceIdentityCredentialSecretPathTypedDict(TypedDict, closed=True):
    organizationId: str
    serviceIdentityId: str
    credentialId: str


RotateServiceIdentityCredentialSecretHeaderTypedDict = TypedDict(
    "RotateServiceIdentityCredentialSecretHeaderTypedDict",
    {
        "Idempotency-Key": NotRequired[str],
        "if-match": NotRequired[str],
    },
    closed=True,
)


class RotateServiceIdentityCredentialSecretInputTypedDict(TypedDict, closed=True):
    body: RotateServiceIdentityCredentialSecretRequestTypedDict
    path: RotateServiceIdentityCredentialSecretPathTypedDict
    headers: NotRequired[RotateServiceIdentityCredentialSecretHeaderTypedDict | None]


class RotateVoiceProfileOutboundCredentialRequestTypedDict(TypedDict, closed=True):
    expectedVersion: int
    mode: Literal["normal", "emergency"] | str


class RotateVoiceProfileOutboundCredentialPathTypedDict(TypedDict, closed=True):
    profileId: str
    projectId: str


RotateVoiceProfileOutboundCredentialHeaderTypedDict = TypedDict(
    "RotateVoiceProfileOutboundCredentialHeaderTypedDict",
    {
        "Idempotency-Key": NotRequired[str],
    },
    closed=True,
)


class RotateVoiceProfileOutboundCredentialInputTypedDict(TypedDict, closed=True):
    body: RotateVoiceProfileOutboundCredentialRequestTypedDict
    path: RotateVoiceProfileOutboundCredentialPathTypedDict
    headers: NotRequired[RotateVoiceProfileOutboundCredentialHeaderTypedDict | None]


class RotateWebhookSigningSecretRequestTypedDict(TypedDict, closed=True):
    overlapSeconds: NotRequired[int]


class RotateWebhookSigningSecretPathTypedDict(TypedDict, closed=True):
    destinationId: str
    projectId: str


RotateWebhookSigningSecretHeaderTypedDict = TypedDict(
    "RotateWebhookSigningSecretHeaderTypedDict",
    {
        "Idempotency-Key": NotRequired[str],
    },
    closed=True,
)


class RotateWebhookSigningSecretInputTypedDict(TypedDict, closed=True):
    body: RotateWebhookSigningSecretRequestTypedDict
    path: RotateWebhookSigningSecretPathTypedDict
    headers: NotRequired[RotateWebhookSigningSecretHeaderTypedDict | None]


class SendTextContentTypedDict(TypedDict, closed=True):
    format: str
    text: str
    type: Literal["text"]


class SendAttachmentCaptionTypedDict(TypedDict, closed=True):
    format: str
    text: str


class SendAttachmentMetadataTypedDict(TypedDict, closed=True):
    caption: NotRequired[SendAttachmentCaptionTypedDict]


class SendAttachmentContentTypedDict(TypedDict, closed=True):
    attachmentId: str
    metadata: NotRequired[SendAttachmentMetadataTypedDict]
    type: Literal["attachment"]


class SendVoiceContentTypedDict(TypedDict, closed=True):
    attachmentId: str
    type: Literal["voice"]


class SendStickerContentTypedDict(TypedDict, closed=True):
    attachmentId: str
    type: Literal["sticker"]


class AppContentLayoutTypedDict(TypedDict, closed=True):
    imageAttachmentId: NotRequired[str]
    imageSubtitle: NotRequired[str]
    imageTitle: NotRequired[str]
    subtitle: NotRequired[str]
    title: NotRequired[str]
    trailingSubtitle: NotRequired[str]
    trailingTitle: NotRequired[str]


class SendAppContentTypedDict(TypedDict, closed=True):
    fallbackText: NotRequired[str]
    layout: AppContentLayoutTypedDict
    type: Literal["app"]
    url: NotRequired[str]


class SendLocationRequestContentTypedDict(TypedDict, closed=True):
    text: NotRequired[str]
    type: Literal["location.request"]


class SendMessageReadContentTypedDict(TypedDict, closed=True):
    type: Literal["message.read"]


class SendMessageDeleteContentTypedDict(TypedDict, closed=True):
    reason: NotRequired[str]
    scope: NotRequired[str]
    type: Literal["message.delete"]


class SendPollOptionTypedDict(TypedDict, closed=True):
    text: str


class SendPollContentTypedDict(TypedDict, closed=True):
    options: list[SendPollOptionTypedDict]
    question: NotRequired[str]
    selectionMode: NotRequired[Literal["single", "multiple"] | str]
    type: Literal["poll"]


class SendPollVoteContentTypedDict(TypedDict, closed=True):
    optionIds: list[str]
    type: Literal["poll.vote"]


class SendTypingContentTypedDict(TypedDict, closed=True):
    active: bool
    type: Literal["typing"]


class SendProfileContentTypedDict(TypedDict, closed=True):
    type: Literal["profile"]


class SendNamedReactionContentTypedDict(TypedDict, closed=True):
    kind: NotRequired[Literal["emoji", "native"] | str]
    reaction: str
    type: Literal["reaction"]


class SendImageReactionContentTypedDict(TypedDict, closed=True):
    attachmentId: str
    kind: Literal["image"]
    type: Literal["reaction"]


class SendGroupContentTypedDict(TypedDict, closed=True):
    parts: list[
        SendTextContentTypedDict
        | SendAttachmentContentTypedDict
        | SendVoiceContentTypedDict
        | SendStickerContentTypedDict
        | SendAppContentTypedDict
        | SendLocationRequestContentTypedDict
        | SendMessageReadContentTypedDict
        | SendMessageDeleteContentTypedDict
        | SendPollContentTypedDict
        | SendPollVoteContentTypedDict
        | SendTypingContentTypedDict
        | SendProfileContentTypedDict
        | SendNamedReactionContentTypedDict
        | SendImageReactionContentTypedDict
    ]
    type: Literal["group"]


class SendEmailMailboxTypedDict(TypedDict, closed=True):
    address: str
    name: NotRequired[str]


class SendEmailOptionsTypedDict(TypedDict, closed=True):
    bcc: NotRequired[list[SendEmailMailboxTypedDict]]
    cc: NotRequired[list[SendEmailMailboxTypedDict]]
    replyTo: NotRequired[list[SendEmailMailboxTypedDict]]
    subject: NotRequired[str]
    to: NotRequired[list[SendEmailMailboxTypedDict]]


class ImessageAppExtensionTypedDict(TypedDict, closed=True):
    appStoreId: NotRequired[int]
    bundleId: str
    name: str
    teamId: str


class SendImessageOptionsTypedDict(TypedDict, closed=True):
    app: NotRequired[ImessageAppExtensionTypedDict]
    sendEffect: NotRequired[
        Literal[
            "balloons",
            "celebration",
            "confetti",
            "echo",
            "fireworks",
            "gentle",
            "invisibleInk",
            "lasers",
            "loud",
            "love",
            "shootingStar",
            "slam",
            "spotlight",
        ]
        | str
    ]


class SendTelegramOptionsTypedDict(TypedDict, closed=True):
    richMessage: NotRequired[bool]
    sendAs: NotRequired[Literal["file"]]


class SendMessageRequestTypedDict(TypedDict, closed=True):
    content: (
        SendTextContentTypedDict
        | SendAttachmentContentTypedDict
        | SendVoiceContentTypedDict
        | SendStickerContentTypedDict
        | SendAppContentTypedDict
        | SendLocationRequestContentTypedDict
        | SendMessageReadContentTypedDict
        | SendMessageDeleteContentTypedDict
        | SendPollContentTypedDict
        | SendPollVoteContentTypedDict
        | SendTypingContentTypedDict
        | SendProfileContentTypedDict
        | SendGroupContentTypedDict
        | SendNamedReactionContentTypedDict
        | SendImageReactionContentTypedDict
    )
    email: NotRequired[SendEmailOptionsTypedDict]
    imessage: NotRequired[SendImessageOptionsTypedDict]
    parentMessageId: NotRequired[str]
    senderId: str
    spaceId: str
    telegram: NotRequired[SendTelegramOptionsTypedDict]


class SendMessagePathTypedDict(TypedDict, closed=True):
    projectId: str


SendMessageHeaderTypedDict = TypedDict(
    "SendMessageHeaderTypedDict",
    {
        "Idempotency-Key": NotRequired[str],
    },
    closed=True,
)


class SendMessageInputTypedDict(TypedDict, closed=True):
    body: SendMessageRequestTypedDict
    path: SendMessagePathTypedDict
    headers: NotRequired[SendMessageHeaderTypedDict | None]


class SetImessageFallbackMessageRequestTypedDict(TypedDict, closed=True):
    enabled: bool
    message: str | None


class SetImessageFallbackMessagePathTypedDict(TypedDict, closed=True):
    projectId: str


class SetImessageFallbackMessageInputTypedDict(TypedDict, closed=True):
    body: SetImessageFallbackMessageRequestTypedDict
    path: SetImessageFallbackMessagePathTypedDict


class ImessageProfileSharingTypedDict(TypedDict, closed=True):
    automatic: bool


class SetImessageProfileSharingPathTypedDict(TypedDict, closed=True):
    projectId: str


class SetImessageProfileSharingInputTypedDict(TypedDict, closed=True):
    body: ImessageProfileSharingTypedDict
    path: SetImessageProfileSharingPathTypedDict


class BillingContactAccountRecipientInputTypedDict(TypedDict, closed=True):
    accountId: str
    type: Literal["account"]


class BillingContactEmailRecipientInputTypedDict(TypedDict, closed=True):
    email: str
    type: Literal["email"]


class SetOrganizationBillingContactRequestTypedDict(TypedDict, closed=True):
    recipients: list[
        BillingContactAccountRecipientInputTypedDict | BillingContactEmailRecipientInputTypedDict
    ]


class SetOrganizationBillingContactPathTypedDict(TypedDict, closed=True):
    organizationId: str


class SetOrganizationBillingContactInputTypedDict(TypedDict, closed=True):
    body: SetOrganizationBillingContactRequestTypedDict
    path: SetOrganizationBillingContactPathTypedDict


class SetWhatsappLineProfileProjectRequestTypedDict(TypedDict, closed=True):
    mode: Literal["project"]


class SetWhatsappLineProfileNoneRequestTypedDict(TypedDict, closed=True):
    mode: Literal["none"]


class SetWhatsappLineProfileCustomRequestTypedDict(TypedDict, closed=True):
    mode: Literal["custom"]
    name: str


class SetWhatsappLineProfilePathTypedDict(TypedDict, closed=True):
    projectId: str
    resourceId: str


SetWhatsappLineProfileHeaderTypedDict = TypedDict(
    "SetWhatsappLineProfileHeaderTypedDict",
    {
        "If-Match": NotRequired[str],
    },
    closed=True,
)


class SetWhatsappLineProfileInputTypedDict(TypedDict, closed=True):
    body: (
        SetWhatsappLineProfileProjectRequestTypedDict
        | SetWhatsappLineProfileNoneRequestTypedDict
        | SetWhatsappLineProfileCustomRequestTypedDict
    )
    path: SetWhatsappLineProfilePathTypedDict
    headers: NotRequired[SetWhatsappLineProfileHeaderTypedDict | None]


class SubscribeSsoRequestTypedDict(TypedDict, closed=True):
    expectedAmount: str
    expectedCurrency: str
    expectedCurrentPeriodEnd: str
    promotionCode: NotRequired[str]


class SubscribeSsoPathTypedDict(TypedDict, closed=True):
    organizationId: str


SubscribeSsoHeaderTypedDict = TypedDict(
    "SubscribeSsoHeaderTypedDict",
    {
        "Idempotency-Key": NotRequired[str],
    },
    closed=True,
)


class SubscribeSsoInputTypedDict(TypedDict, closed=True):
    body: SubscribeSsoRequestTypedDict
    path: SubscribeSsoPathTypedDict
    headers: NotRequired[SubscribeSsoHeaderTypedDict | None]


class TestDeveloperOtelExportDestinationPathTypedDict(TypedDict, closed=True):
    projectId: str
    exportDestinationId: str


class TestDeveloperOtelExportDestinationInputTypedDict(TypedDict, closed=True):
    path: TestDeveloperOtelExportDestinationPathTypedDict


class TransferOrganizationOwnershipRequestTypedDict(TypedDict, closed=True):
    expectedVersion: str
    newOwnerAccountId: str


class TransferOrganizationOwnershipPathTypedDict(TypedDict, closed=True):
    organizationId: str


TransferOrganizationOwnershipHeaderTypedDict = TypedDict(
    "TransferOrganizationOwnershipHeaderTypedDict",
    {
        "Idempotency-Key": NotRequired[str],
    },
    closed=True,
)


class TransferOrganizationOwnershipInputTypedDict(TypedDict, closed=True):
    body: TransferOrganizationOwnershipRequestTypedDict
    path: TransferOrganizationOwnershipPathTypedDict
    headers: NotRequired[TransferOrganizationOwnershipHeaderTypedDict | None]


class TriggerTenDlcBrandOtpPathTypedDict(TypedDict, closed=True):
    brandId: str
    organizationId: str


TriggerTenDlcBrandOtpHeaderTypedDict = TypedDict(
    "TriggerTenDlcBrandOtpHeaderTypedDict",
    {
        "Idempotency-Key": NotRequired[str],
    },
    closed=True,
)


class TriggerTenDlcBrandOtpInputTypedDict(TypedDict, closed=True):
    path: TriggerTenDlcBrandOtpPathTypedDict
    headers: NotRequired[TriggerTenDlcBrandOtpHeaderTypedDict | None]


class UnassignSmsLineCampaignPathTypedDict(TypedDict, closed=True):
    projectId: str
    resourceId: str


class UnassignSmsLineCampaignQueryTypedDict(TypedDict, closed=True):
    expectedVersion: float


class UnassignSmsLineCampaignInputTypedDict(TypedDict, closed=True):
    path: UnassignSmsLineCampaignPathTypedDict
    query: UnassignSmsLineCampaignQueryTypedDict


class UnassignVoiceLineProfilePathTypedDict(TypedDict, closed=True):
    projectId: str
    resourceId: str


class UnassignVoiceLineProfileQueryTypedDict(TypedDict, closed=True):
    expectedVersion: int


class UnassignVoiceLineProfileInputTypedDict(TypedDict, closed=True):
    path: UnassignVoiceLineProfilePathTypedDict
    query: UnassignVoiceLineProfileQueryTypedDict


class UpdateAccountRequestTypedDict(TypedDict, closed=True):
    firstName: NotRequired[str]
    lastName: NotRequired[str | None]


class UpdateAccountInputTypedDict(TypedDict, closed=True):
    body: UpdateAccountRequestTypedDict


class UpdateAgentProfileRequestTypedDict(TypedDict, closed=True):
    firstName: NotRequired[str]
    lastName: NotRequired[str | None]


class UpdateAgentProfilePathTypedDict(TypedDict, closed=True):
    projectId: str


class UpdateAgentProfileInputTypedDict(TypedDict, closed=True):
    body: UpdateAgentProfileRequestTypedDict
    path: UpdateAgentProfilePathTypedDict


class UpdateDefaultVoiceProfileRequestTypedDict(TypedDict, closed=True):
    expectedVersion: int
    mediaEncryption: NotRequired[Literal["auto", "srtp"] | str]
    protocol: NotRequired[Literal["sip"]]


class UpdateDefaultVoiceProfilePathTypedDict(TypedDict, closed=True):
    projectId: str


class UpdateDefaultVoiceProfileInputTypedDict(TypedDict, closed=True):
    body: UpdateDefaultVoiceProfileRequestTypedDict
    path: UpdateDefaultVoiceProfilePathTypedDict


class UpdateDeveloperOtelExportDestinationRequestTypedDict(TypedDict, closed=True):
    contentMode: NotRequired[Literal["metadata_only", "content"] | str]
    enabled: NotRequired[bool]
    endpoint: NotRequired[str]
    headers: NotRequired[dict[str, str]]
    name: NotRequired[str]


class UpdateDeveloperOtelExportDestinationPathTypedDict(TypedDict, closed=True):
    projectId: str
    exportDestinationId: str


UpdateDeveloperOtelExportDestinationHeaderTypedDict = TypedDict(
    "UpdateDeveloperOtelExportDestinationHeaderTypedDict",
    {
        "If-Match": NotRequired[str],
    },
    closed=True,
)


class UpdateDeveloperOtelExportDestinationInputTypedDict(TypedDict, closed=True):
    body: UpdateDeveloperOtelExportDestinationRequestTypedDict
    path: UpdateDeveloperOtelExportDestinationPathTypedDict
    headers: NotRequired[UpdateDeveloperOtelExportDestinationHeaderTypedDict | None]


class UpdateTextContentTypedDict(TypedDict, closed=True):
    format: NotRequired[str]
    text: str
    type: Literal["text"]


class UpdateCaptionTypedDict(TypedDict, closed=True):
    format: str
    text: str


class UpdateAttachmentContentMetadataTypedDict(TypedDict, closed=True):
    caption: NotRequired[UpdateCaptionTypedDict]


class UpdateAttachmentContentTypedDict(TypedDict, closed=True):
    attachmentId: str
    metadata: NotRequired[UpdateAttachmentContentMetadataTypedDict]
    type: Literal["attachment"]


class UpdateVoiceContentMetadataTypedDict(TypedDict, closed=True):
    caption: NotRequired[UpdateCaptionTypedDict]


class UpdateVoiceContentTypedDict(TypedDict, closed=True):
    attachmentId: str
    metadata: NotRequired[UpdateVoiceContentMetadataTypedDict]
    type: Literal["voice"]


class PollOptionTypedDict(TypedDict, closed=True):
    id: NotRequired[str]
    text: str


class UpdatePollContentTypedDict(TypedDict, closed=True):
    options: list[PollOptionTypedDict]
    question: NotRequired[str]
    selectionMode: NotRequired[Literal["single", "multiple"] | str]
    type: Literal["poll"]


class UpdateMessageRequestTypedDict(TypedDict, closed=True):
    content: NotRequired[
        UpdateTextContentTypedDict
        | UpdateAttachmentContentTypedDict
        | UpdateVoiceContentTypedDict
        | SendAppContentTypedDict
        | UpdatePollContentTypedDict
        | SendPollVoteContentTypedDict
    ]


class UpdateMessagePathTypedDict(TypedDict, closed=True):
    messageId: str
    projectId: str


UpdateMessageHeaderTypedDict = TypedDict(
    "UpdateMessageHeaderTypedDict",
    {
        "Idempotency-Key": NotRequired[str],
    },
    closed=True,
)


class UpdateMessageInputTypedDict(TypedDict, closed=True):
    body: UpdateMessageRequestTypedDict
    path: UpdateMessagePathTypedDict
    headers: NotRequired[UpdateMessageHeaderTypedDict | None]


class AllOAuthGrantProjectScopeTypedDict(TypedDict, closed=True):
    mode: Literal["all"]


class SelectedOAuthGrantProjectScopeTypedDict(TypedDict, closed=True):
    mode: Literal["selected"]
    projectIds: list[str]


class UpdateOAuthGrantRequestTypedDict(TypedDict, closed=True):
    projectScope: AllOAuthGrantProjectScopeTypedDict | SelectedOAuthGrantProjectScopeTypedDict


class UpdateOAuthGrantPathTypedDict(TypedDict, closed=True):
    grantId: str


class UpdateOAuthGrantInputTypedDict(TypedDict, closed=True):
    body: UpdateOAuthGrantRequestTypedDict
    path: UpdateOAuthGrantPathTypedDict


class UpdateOrganizationRequestTypedDict(TypedDict, closed=True):
    expectedVersion: str
    name: str


class UpdateOrganizationPathTypedDict(TypedDict, closed=True):
    organizationId: str


class UpdateOrganizationInputTypedDict(TypedDict, closed=True):
    body: UpdateOrganizationRequestTypedDict
    path: UpdateOrganizationPathTypedDict


class UpdateOrganizationBillingDetailsRequestTypedDict(TypedDict, closed=True):
    addressLine1: NotRequired[str | None]
    addressLine2: NotRequired[str | None]
    city: NotRequired[str | None]
    contactName: NotRequired[str | None]
    country: NotRequired[str | None]
    legalName: NotRequired[str | None]
    legalNumber: NotRequired[str | None]
    state: NotRequired[str | None]
    taxIdentificationNumber: NotRequired[str | None]
    zipcode: NotRequired[str | None]


class UpdateOrganizationBillingDetailsPathTypedDict(TypedDict, closed=True):
    organizationId: str


class UpdateOrganizationBillingDetailsInputTypedDict(TypedDict, closed=True):
    body: UpdateOrganizationBillingDetailsRequestTypedDict
    path: UpdateOrganizationBillingDetailsPathTypedDict


class UpdateOrganizationMemberRoleRequestTypedDict(TypedDict, closed=True):
    expectedVersion: str
    role: Literal["admin", "member", "viewer"] | str


class UpdateOrganizationMemberRolePathTypedDict(TypedDict, closed=True):
    organizationId: str
    memberAccountId: str


class UpdateOrganizationMemberRoleInputTypedDict(TypedDict, closed=True):
    body: UpdateOrganizationMemberRoleRequestTypedDict
    path: UpdateOrganizationMemberRolePathTypedDict


class UpdateOrganizationOauthClientRequestTypedDict(TypedDict, closed=True):
    description: NotRequired[str | None]
    name: NotRequired[str]
    redirectUris: NotRequired[list[str]]
    scopes: NotRequired[list[str]]


class UpdateOrganizationOauthClientPathTypedDict(TypedDict, closed=True):
    organizationId: str
    clientId: str


UpdateOrganizationOauthClientHeaderTypedDict = TypedDict(
    "UpdateOrganizationOauthClientHeaderTypedDict",
    {
        "if-match": str,
    },
    closed=True,
)


class UpdateOrganizationOauthClientInputTypedDict(TypedDict, closed=True):
    body: UpdateOrganizationOauthClientRequestTypedDict
    path: UpdateOrganizationOauthClientPathTypedDict
    headers: UpdateOrganizationOauthClientHeaderTypedDict


class UpdateOrganizationSsoPolicyRequestTypedDict(TypedDict, closed=True):
    expectedVersion: str
    ssoJitEnabled: bool


class UpdateOrganizationSsoPolicyPathTypedDict(TypedDict, closed=True):
    organizationId: str


class UpdateOrganizationSsoPolicyInputTypedDict(TypedDict, closed=True):
    body: UpdateOrganizationSsoPolicyRequestTypedDict
    path: UpdateOrganizationSsoPolicyPathTypedDict


class UpdateProjectRequestTypedDict(TypedDict, closed=True):
    name: NotRequired[str]
    slug: NotRequired[str]


class UpdateProjectPathTypedDict(TypedDict, closed=True):
    projectId: str


class UpdateProjectInputTypedDict(TypedDict, closed=True):
    body: UpdateProjectRequestTypedDict
    path: UpdateProjectPathTypedDict


class UpdateProjectApiKeyRequestTypedDict(TypedDict, closed=True):
    name: NotRequired[str]
    permissions: NotRequired[
        list[
            Literal[
                "calls:read",
                "insights:read",
                "insights:write",
                "messages:read",
                "models:use",
                "platforms:read",
                "platforms:write",
                "project:read",
                "project:read_billing",
                "project:read_usage",
                "project:write",
            ]
            | str
        ]
    ]


class UpdateProjectApiKeyPathTypedDict(TypedDict, closed=True):
    apiKeyId: str
    projectId: str


class UpdateProjectApiKeyInputTypedDict(TypedDict, closed=True):
    body: UpdateProjectApiKeyRequestTypedDict
    path: UpdateProjectApiKeyPathTypedDict


class UpdateServiceIdentityRequestTypedDict(TypedDict, closed=True):
    expectedVersion: str
    name: NotRequired[str]
    permissions: NotRequired[list[str]]
    status: NotRequired[Literal["active", "disabled"] | str]


class UpdateServiceIdentityPathTypedDict(TypedDict, closed=True):
    organizationId: str
    serviceIdentityId: str


class UpdateServiceIdentityInputTypedDict(TypedDict, closed=True):
    body: UpdateServiceIdentityRequestTypedDict
    path: UpdateServiceIdentityPathTypedDict


class SpaceAvatarInputTypedDict(TypedDict, closed=True):
    attachmentId: str


class SpaceBackgroundPresetTypedDict(TypedDict, closed=True):
    preset: str
    type: Literal["preset"]


class SpaceBackgroundImageInputTypedDict(TypedDict, closed=True):
    attachmentId: str
    type: Literal["image"]


class UpdateSpaceRequestTypedDict(TypedDict, closed=True):
    avatar: NotRequired[SpaceAvatarInputTypedDict | None]
    background: NotRequired[
        SpaceBackgroundPresetTypedDict | SpaceBackgroundImageInputTypedDict | None
    ]
    name: NotRequired[str | None]


class UpdateSpacePathTypedDict(TypedDict, closed=True):
    projectId: str
    spaceId: str


class UpdateSpaceQueryTypedDict(TypedDict, closed=True):
    actorId: NotRequired[str]


UpdateSpaceHeaderTypedDict = TypedDict(
    "UpdateSpaceHeaderTypedDict",
    {
        "Idempotency-Key": NotRequired[str],
    },
    closed=True,
)


class UpdateSpaceInputTypedDict(TypedDict, closed=True):
    body: UpdateSpaceRequestTypedDict
    path: UpdateSpacePathTypedDict
    query: NotRequired[UpdateSpaceQueryTypedDict | None]
    headers: NotRequired[UpdateSpaceHeaderTypedDict | None]


class UpdateTenDlcBrandRequestAddressTypedDict(TypedDict, closed=True):
    city: NotRequired[str]
    postalCode: NotRequired[str]
    state: NotRequired[str]
    street: NotRequired[str]


class UpdateTenDlcBrandRequestProfileOrganizationInputTypedDict(TypedDict, closed=True):
    address: NotRequired[UpdateTenDlcBrandRequestAddressTypedDict]
    companyName: NotRequired[str]
    displayName: NotRequired[str]
    ein: NotRequired[str]
    email: NotRequired[str]
    entityType: NotRequired[Literal["private_profit", "non_profit"] | str]
    firstName: NotRequired[str]
    lastName: NotRequired[str]
    phone: NotRequired[str]
    supportEmail: NotRequired[str]
    type: Literal["organization"]
    vertical: NotRequired[
        Literal[
            "agriculture",
            "communication",
            "construction",
            "education",
            "energy",
            "entertainment",
            "financial",
            "gambling",
            "government",
            "healthcare",
            "hospitality",
            "human_resources",
            "insurance",
            "legal",
            "manufacturing",
            "ngo",
            "political",
            "postal",
            "professional",
            "real_estate",
            "retail",
            "technology",
            "transportation",
        ]
        | str
    ]
    website: NotRequired[str]


class UpdateTenDlcBrandRequestProfileSoleProprietorInputTypedDict(TypedDict, closed=True):
    address: NotRequired[UpdateTenDlcBrandRequestAddressTypedDict]
    displayName: NotRequired[str]
    email: NotRequired[str]
    firstName: NotRequired[str]
    lastName: NotRequired[str]
    phone: NotRequired[str]
    supportEmail: NotRequired[str]
    type: Literal["sole_proprietor"]
    vertical: NotRequired[
        Literal[
            "agriculture",
            "communication",
            "construction",
            "education",
            "energy",
            "entertainment",
            "financial",
            "gambling",
            "government",
            "healthcare",
            "hospitality",
            "human_resources",
            "insurance",
            "legal",
            "manufacturing",
            "ngo",
            "political",
            "postal",
            "professional",
            "real_estate",
            "retail",
            "technology",
            "transportation",
        ]
        | str
    ]


class UpdateTenDlcBrandRequestTypedDict(TypedDict, closed=True):
    profile: NotRequired[
        UpdateTenDlcBrandRequestProfileOrganizationInputTypedDict
        | UpdateTenDlcBrandRequestProfileSoleProprietorInputTypedDict
    ]


class UpdateTenDlcBrandPathTypedDict(TypedDict, closed=True):
    brandId: str
    organizationId: str


UpdateTenDlcBrandHeaderTypedDict = TypedDict(
    "UpdateTenDlcBrandHeaderTypedDict",
    {
        "Idempotency-Key": NotRequired[str],
    },
    closed=True,
)


class UpdateTenDlcBrandInputTypedDict(TypedDict, closed=True):
    body: UpdateTenDlcBrandRequestTypedDict
    path: UpdateTenDlcBrandPathTypedDict
    headers: NotRequired[UpdateTenDlcBrandHeaderTypedDict | None]


class UpdateTenDlcCampaignRequestTypedDict(TypedDict, closed=True):
    description: NotRequired[str]
    embeddedLinkSample: NotRequired[str | None]
    embeddedLinks: NotRequired[bool]
    embeddedPhoneNumbers: NotRequired[bool]
    helpKeywords: NotRequired[list[str]]
    helpMessage: NotRequired[str]
    messageFlow: NotRequired[str]
    name: NotRequired[str]
    optInKeywords: NotRequired[list[str]]
    optInMessage: NotRequired[str]
    optOutKeywords: NotRequired[list[str]]
    optOutMessage: NotRequired[str]
    privacyPolicyUrl: NotRequired[str]
    sampleMessages: NotRequired[list[str]]
    termsAndConditionsUrl: NotRequired[str]


class UpdateTenDlcCampaignPathTypedDict(TypedDict, closed=True):
    campaignId: str
    organizationId: str


UpdateTenDlcCampaignHeaderTypedDict = TypedDict(
    "UpdateTenDlcCampaignHeaderTypedDict",
    {
        "Idempotency-Key": NotRequired[str],
        "If-Match": str,
    },
    closed=True,
)


class UpdateTenDlcCampaignInputTypedDict(TypedDict, closed=True):
    body: UpdateTenDlcCampaignRequestTypedDict
    path: UpdateTenDlcCampaignPathTypedDict
    headers: UpdateTenDlcCampaignHeaderTypedDict


class UpdateVoiceProfileRequestTypedDict(TypedDict, closed=True):
    expectedVersion: int
    mediaEncryption: NotRequired[Literal["auto", "srtp"] | str]
    name: NotRequired[str]
    protocol: NotRequired[Literal["sip"]]


class UpdateVoiceProfilePathTypedDict(TypedDict, closed=True):
    profileId: str
    projectId: str


class UpdateVoiceProfileInputTypedDict(TypedDict, closed=True):
    body: UpdateVoiceProfileRequestTypedDict
    path: UpdateVoiceProfilePathTypedDict


class SipInboundCredentialsWithPasswordTypedDict(TypedDict, closed=True):
    password: str
    username: str


class UpdateVoiceProfileInboundRequestTypedDict(TypedDict, closed=True):
    credentials: NotRequired[SipInboundCredentialsWithPasswordTypedDict | None]
    destinationUri: NotRequired[str]
    expectedVersion: int


class UpdateVoiceProfileInboundPathTypedDict(TypedDict, closed=True):
    profileId: str
    projectId: str


class UpdateVoiceProfileInboundInputTypedDict(TypedDict, closed=True):
    body: UpdateVoiceProfileInboundRequestTypedDict
    path: UpdateVoiceProfileInboundPathTypedDict


class UpdateVoiceProfileOutboundAuthenticationRequestTypedDict(TypedDict, closed=True):
    authentication: SipOutboundAuthenticationPolicyTypedDict
    expectedVersion: int


class UpdateVoiceProfileOutboundAuthenticationPathTypedDict(TypedDict, closed=True):
    profileId: str
    projectId: str


class UpdateVoiceProfileOutboundAuthenticationInputTypedDict(TypedDict, closed=True):
    body: UpdateVoiceProfileOutboundAuthenticationRequestTypedDict
    path: UpdateVoiceProfileOutboundAuthenticationPathTypedDict


class UpdateWebhookDestinationRequestTypedDict(TypedDict, closed=True):
    apiVersion: NotRequired[str]
    description: NotRequired[str | None]
    enabledEvents: NotRequired[tuple[Literal["*"]] | list[str]]
    name: NotRequired[str]
    status: NotRequired[Literal["enabled", "disabled"] | str]
    url: NotRequired[str]


class UpdateWebhookDestinationPathTypedDict(TypedDict, closed=True):
    destinationId: str
    projectId: str


class UpdateWebhookDestinationInputTypedDict(TypedDict, closed=True):
    body: UpdateWebhookDestinationRequestTypedDict
    path: UpdateWebhookDestinationPathTypedDict


class UploadAttachmentPathTypedDict(TypedDict, closed=True):
    projectId: str


UploadAttachmentHeaderTypedDict = TypedDict(
    "UploadAttachmentHeaderTypedDict",
    {
        "Idempotency-Key": NotRequired[str],
    },
    closed=True,
)


class UploadAttachmentInputTypedDict(TypedDict, closed=True):
    body: UploadFile
    metadata: NotRequired[dict[str, Any] | None]
    path: UploadAttachmentPathTypedDict
    headers: NotRequired[UploadAttachmentHeaderTypedDict | None]


class VerifyTenDlcBrandOtpRequestTypedDict(TypedDict, closed=True):
    otpPin: str


class VerifyTenDlcBrandOtpPathTypedDict(TypedDict, closed=True):
    brandId: str
    organizationId: str


VerifyTenDlcBrandOtpHeaderTypedDict = TypedDict(
    "VerifyTenDlcBrandOtpHeaderTypedDict",
    {
        "Idempotency-Key": NotRequired[str],
    },
    closed=True,
)


class VerifyTenDlcBrandOtpInputTypedDict(TypedDict, closed=True):
    body: VerifyTenDlcBrandOtpRequestTypedDict
    path: VerifyTenDlcBrandOtpPathTypedDict
    headers: NotRequired[VerifyTenDlcBrandOtpHeaderTypedDict | None]
