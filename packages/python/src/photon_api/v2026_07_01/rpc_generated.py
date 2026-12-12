# Generated from the dated RPC manifest. Do not edit.
from __future__ import annotations

from typing import Any, Literal

from pydantic import ConfigDict, Field, TypeAdapter
from pydantic.experimental.missing_sentinel import MISSING

from photon_api import RawResponse, RequestOptions, UploadFile
from photon_api._model_base import BaseModel
from photon_api.transport import AsyncTransport, OperationSpec, SyncTransport

from .generated import models


class AcceptOrganizationInvitationHeader(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    idempotency_key: str | MISSING = Field(default=MISSING, alias="Idempotency-Key")


class AcceptOrganizationInvitationInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.AcceptOrganizationInvitationRequest
    headers: AcceptOrganizationInvitationHeader | None = None


class AddSpaceParticipantPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    id: str = Field(alias="id")
    space_id: str = Field(alias="spaceId")


class AddSpaceParticipantQuery(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    actor_id: str | MISSING = Field(default=MISSING, alias="actorId")


class AddSpaceParticipantHeader(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    idempotency_key: str | MISSING = Field(default=MISSING, alias="Idempotency-Key")


class AddSpaceParticipantInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.AddSpaceParticipantRequest
    path: AddSpaceParticipantPath
    query: AddSpaceParticipantQuery | None = None
    headers: AddSpaceParticipantHeader | None = None


class AssignSmsLineCampaignPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")
    resource_id: str = Field(alias="resourceId")


class AssignSmsLineCampaignInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.AssignSmsLineCampaignRequest
    path: AssignSmsLineCampaignPath


class AssignVoiceLineProfilePath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")
    resource_id: str = Field(alias="resourceId")


class AssignVoiceLineProfileInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.AssignVoiceLineProfileRequest
    path: AssignVoiceLineProfilePath


class BatchUpdateVoiceLineProfileAssignmentsPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")


class BatchUpdateVoiceLineProfileAssignmentsInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.BatchUpdateVoiceLineProfileAssignmentsRequest
    path: BatchUpdateVoiceLineProfileAssignmentsPath


class CancelOperationPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    operation_id: str = Field(alias="operationId")
    project_id: str = Field(alias="projectId")


class CancelOperationInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: CancelOperationPath


class CancelSsoSubscriptionPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")


class CancelSsoSubscriptionHeader(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    idempotency_key: str | MISSING = Field(default=MISSING, alias="Idempotency-Key")


class CancelSsoSubscriptionInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: CancelSsoSubscriptionPath
    headers: CancelSsoSubscriptionHeader | None = None


class ChangeProjectSubscriptionPlanPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")
    subscription_id: str = Field(alias="subscriptionId")


class ChangeProjectSubscriptionPlanHeader(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    idempotency_key: str | MISSING = Field(default=MISSING, alias="Idempotency-Key")


class ChangeProjectSubscriptionPlanInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.ChangeProjectSubscriptionPlanRequest
    path: ChangeProjectSubscriptionPlanPath
    headers: ChangeProjectSubscriptionPlanHeader | None = None


class CheckOrganizationDeletionPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")


class CheckOrganizationDeletionInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: CheckOrganizationDeletionPath


class CheckProjectSlugAvailabilityPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")


class CheckProjectSlugAvailabilityQuery(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    slug: str = Field(alias="slug")


class CheckProjectSlugAvailabilityInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: CheckProjectSlugAvailabilityPath
    query: CheckProjectSlugAvailabilityQuery


class CloseOrganizationPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")


class CloseOrganizationInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.CloseOrganizationRequest
    path: CloseOrganizationPath


class CommitAccountProfilePictureInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.CommitAccountProfilePictureRequest


class CommitAgentProfileAvatarPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")


class CommitAgentProfileAvatarInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.CommitAgentProfileAvatarRequest
    path: CommitAgentProfileAvatarPath


class CommitOrganizationAvatarPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")


class CommitOrganizationAvatarHeader(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    idempotency_key: str | MISSING = Field(default=MISSING, alias="Idempotency-Key")


class CommitOrganizationAvatarInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.CommitOrganizationAvatarRequest
    path: CommitOrganizationAvatarPath
    headers: CommitOrganizationAvatarHeader | None = None


class ConfigureVoiceProfileOutboundPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    profile_id: str = Field(alias="profileId")
    project_id: str = Field(alias="projectId")


class ConfigureVoiceProfileOutboundHeader(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    idempotency_key: str | MISSING = Field(default=MISSING, alias="Idempotency-Key")


class ConfigureVoiceProfileOutboundInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.ConfigureVoiceProfileOutboundRequest
    path: ConfigureVoiceProfileOutboundPath
    headers: ConfigureVoiceProfileOutboundHeader | None = None


class ConnectEmailDomainPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")


class ConnectEmailDomainHeader(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    idempotency_key: str | MISSING = Field(default=MISSING, alias="Idempotency-Key")


class ConnectEmailDomainInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.ConnectEmailDomainRequest
    path: ConnectEmailDomainPath
    headers: ConnectEmailDomainHeader | None = None


class ConnectTelegramBotPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")


class ConnectTelegramBotHeader(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    idempotency_key: str | MISSING = Field(default=MISSING, alias="Idempotency-Key")


class ConnectTelegramBotInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.ConnectTelegramBotRequest
    path: ConnectTelegramBotPath
    headers: ConnectTelegramBotHeader | None = None


class CountFilteredVerificationCodesPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")


class CountFilteredVerificationCodesQuery(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    platform: models.FilteredVerificationCodePlatform | MISSING = Field(
        default=MISSING, alias="platform"
    )
    received_after: str | MISSING = Field(default=MISSING, alias="receivedAfter")
    received_before: str | MISSING = Field(default=MISSING, alias="receivedBefore")


class CountFilteredVerificationCodesInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: CountFilteredVerificationCodesPath
    query: CountFilteredVerificationCodesQuery | None = None


class CountMessagesPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    id: str = Field(alias="id")


class CountMessagesQuery(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    created_before: str | MISSING = Field(default=MISSING, alias="createdBefore")
    created_since: str | MISSING = Field(default=MISSING, alias="createdSince")
    direction: models.MessageDirection | MISSING = Field(default=MISSING, alias="direction")
    exclude_content_types: str | MISSING = Field(default=MISSING, alias="excludeContentTypes")
    include_deleted: bool | MISSING = Field(default=MISSING, alias="includeDeleted")
    perspective_user_id: str | MISSING = Field(default=MISSING, alias="perspectiveUserId")
    platform: models.Platform | MISSING = Field(default=MISSING, alias="platform")
    resource_id: str | MISSING = Field(default=MISSING, alias="resourceId")
    space_id: str | MISSING = Field(default=MISSING, alias="spaceId")
    updated_before: str | MISSING = Field(default=MISSING, alias="updatedBefore")
    updated_since: str | MISSING = Field(default=MISSING, alias="updatedSince")
    interval: Literal["day"] | MISSING = Field(default=MISSING, alias="interval")
    time_zone: str | MISSING = Field(default=MISSING, alias="timeZone")


class CountMessagesInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: CountMessagesPath
    query: CountMessagesQuery | None = None


class CountProjectsPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")


class CountProjectsQuery(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    created_after: str | MISSING = Field(default=MISSING, alias="createdAfter")
    created_before: str | MISSING = Field(default=MISSING, alias="createdBefore")
    query: str | MISSING = Field(default=MISSING, alias="query")


class CountProjectsInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: CountProjectsPath
    query: CountProjectsQuery | None = None


class CountResourceFilteredVerificationCodesPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")
    resource_id: str = Field(alias="resourceId")


class CountResourceFilteredVerificationCodesQuery(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    platform: models.FilteredVerificationCodePlatform | MISSING = Field(
        default=MISSING, alias="platform"
    )
    received_after: str | MISSING = Field(default=MISSING, alias="receivedAfter")
    received_before: str | MISSING = Field(default=MISSING, alias="receivedBefore")


class CountResourceFilteredVerificationCodesInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: CountResourceFilteredVerificationCodesPath
    query: CountResourceFilteredVerificationCodesQuery | None = None


class CountSpacesPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    id: str = Field(alias="id")


class CountSpacesQuery(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    message_created_before: str | MISSING = Field(default=MISSING, alias="messageCreatedBefore")
    message_created_since: str | MISSING = Field(default=MISSING, alias="messageCreatedSince")
    message_direction: models.MessageDirection | MISSING = Field(
        default=MISSING, alias="messageDirection"
    )
    message_exclude_content_types: str | MISSING = Field(
        default=MISSING, alias="messageExcludeContentTypes"
    )
    message_resource_id: str | MISSING = Field(default=MISSING, alias="messageResourceId")
    created_before: str | MISSING = Field(default=MISSING, alias="createdBefore")
    created_since: str | MISSING = Field(default=MISSING, alias="createdSince")
    participant_handle: str | MISSING = Field(default=MISSING, alias="participantHandle")
    participant_id: str | MISSING = Field(default=MISSING, alias="participantId")
    platform: models.Platform | MISSING = Field(default=MISSING, alias="platform")
    updated_before: str | MISSING = Field(default=MISSING, alias="updatedBefore")
    updated_since: str | MISSING = Field(default=MISSING, alias="updatedSince")


class CountSpacesInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: CountSpacesPath
    query: CountSpacesQuery | None = None


class CountUsersPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    id: str = Field(alias="id")


class CountUsersQuery(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    message_created_before: str | MISSING = Field(default=MISSING, alias="messageCreatedBefore")
    message_created_since: str | MISSING = Field(default=MISSING, alias="messageCreatedSince")
    message_direction: models.MessageDirection | MISSING = Field(
        default=MISSING, alias="messageDirection"
    )
    message_exclude_content_types: str | MISSING = Field(
        default=MISSING, alias="messageExcludeContentTypes"
    )
    message_resource_id: str | MISSING = Field(default=MISSING, alias="messageResourceId")
    created_before: str | MISSING = Field(default=MISSING, alias="createdBefore")
    created_since: str | MISSING = Field(default=MISSING, alias="createdSince")
    platform: models.Platform | MISSING = Field(default=MISSING, alias="platform")
    updated_before: str | MISSING = Field(default=MISSING, alias="updatedBefore")
    updated_since: str | MISSING = Field(default=MISSING, alias="updatedSince")


class CountUsersInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: CountUsersPath
    query: CountUsersQuery | None = None


class CreateAccountProfilePictureUploadInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.ProfilePictureUploadRequest


class CreateAccountServiceKeyHeader(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    idempotency_key: str | MISSING = Field(default=MISSING, alias="Idempotency-Key")


class CreateAccountServiceKeyInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.CreateAccountServiceKeyRequest
    headers: CreateAccountServiceKeyHeader | None = None


class CreateAgentProfileAvatarUploadPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")


class CreateAgentProfileAvatarUploadInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.CreateAgentProfileAvatarUploadRequest
    path: CreateAgentProfileAvatarUploadPath


class CreateDefaultVoiceProfilePath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")


class CreateDefaultVoiceProfileInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.CreateDefaultVoiceProfileRequest
    path: CreateDefaultVoiceProfilePath


class CreateOrganizationHeader(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    idempotency_key: str | MISSING = Field(default=MISSING, alias="Idempotency-Key")


class CreateOrganizationInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.CreateOrganizationRequest
    headers: CreateOrganizationHeader | None = None


class CreateOrganizationAvatarUploadPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")


class CreateOrganizationAvatarUploadInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.CreateOrganizationAvatarUploadRequest
    path: CreateOrganizationAvatarUploadPath


class CreateOrganizationInvitationPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")


class CreateOrganizationInvitationHeader(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    idempotency_key: str | MISSING = Field(default=MISSING, alias="Idempotency-Key")


class CreateOrganizationInvitationInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.CreateOrganizationInvitationRequest
    path: CreateOrganizationInvitationPath
    headers: CreateOrganizationInvitationHeader | None = None


class CreateOrganizationInvoicePaymentSessionPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")
    invoice_id: str = Field(alias="invoiceId")


class CreateOrganizationInvoicePaymentSessionInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.BillingInvoicePaymentSessionRequest | None = None
    path: CreateOrganizationInvoicePaymentSessionPath


class CreateOrganizationOauthClientPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")


class CreateOrganizationOauthClientHeader(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    idempotency_key: str | MISSING = Field(default=MISSING, alias="Idempotency-Key")


class CreateOrganizationOauthClientInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.CreateOrganizationOauthClientRequest
    path: CreateOrganizationOauthClientPath
    headers: CreateOrganizationOauthClientHeader | None = None


class CreateOrganizationPaymentMethodSessionPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")


class CreateOrganizationPaymentMethodSessionHeader(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    idempotency_key: str | MISSING = Field(default=MISSING, alias="Idempotency-Key")


class CreateOrganizationPaymentMethodSessionInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: CreateOrganizationPaymentMethodSessionPath
    headers: CreateOrganizationPaymentMethodSessionHeader | None = None


class CreateOrganizationSsoPortalLinkPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")


class CreateOrganizationSsoPortalLinkInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.CreateOrganizationSsoPortalLinkRequest
    path: CreateOrganizationSsoPortalLinkPath


class CreateOrGetSpacePath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    id: str = Field(alias="id")


class CreateOrGetSpaceQuery(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    actor_id: str | MISSING = Field(default=MISSING, alias="actorId")


class CreateOrGetSpaceHeader(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    idempotency_key: str | MISSING = Field(default=MISSING, alias="Idempotency-Key")


class CreateOrGetSpaceInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.CreateOrGetSpaceRequest
    path: CreateOrGetSpacePath
    query: CreateOrGetSpaceQuery | None = None
    headers: CreateOrGetSpaceHeader | None = None


class CreateOrGetUserPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    id: str = Field(alias="id")


class CreateOrGetUserInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.CreateOrGetUserRequest
    path: CreateOrGetUserPath


class CreateProjectPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")


class CreateProjectHeader(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    idempotency_key: str | MISSING = Field(default=MISSING, alias="Idempotency-Key")


class CreateProjectInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.CreateProjectRequest
    path: CreateProjectPath
    headers: CreateProjectHeader | None = None


class CreateProjectApiKeyPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")


class CreateProjectApiKeyHeader(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    idempotency_key: str | MISSING = Field(default=MISSING, alias="Idempotency-Key")


class CreateProjectApiKeyInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.CreateProjectApiKeyRequest
    path: CreateProjectApiKeyPath
    headers: CreateProjectApiKeyHeader | None = None


class CreateServiceIdentityPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")


class CreateServiceIdentityHeader(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    idempotency_key: str | MISSING = Field(default=MISSING, alias="Idempotency-Key")


class CreateServiceIdentityInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.CreateServiceIdentityRequest
    path: CreateServiceIdentityPath
    headers: CreateServiceIdentityHeader | None = None


class CreateServiceIdentityApiKeyPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")
    service_identity_id: str = Field(alias="serviceIdentityId")


class CreateServiceIdentityApiKeyHeader(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    idempotency_key: str | MISSING = Field(default=MISSING, alias="Idempotency-Key")


class CreateServiceIdentityApiKeyInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.CreateServiceIdentityApiKeyRequest
    path: CreateServiceIdentityApiKeyPath
    headers: CreateServiceIdentityApiKeyHeader | None = None


class CreateServiceIdentityM2MClientPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")
    service_identity_id: str = Field(alias="serviceIdentityId")


class CreateServiceIdentityM2MClientHeader(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    idempotency_key: str | MISSING = Field(default=MISSING, alias="Idempotency-Key")


class CreateServiceIdentityM2MClientInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.CreateServiceIdentityM2MClientRequest
    path: CreateServiceIdentityM2MClientPath
    headers: CreateServiceIdentityM2MClientHeader | None = None


class CreateSharedLineAssignmentPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")


class CreateSharedLineAssignmentHeader(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    idempotency_key: str | MISSING = Field(default=MISSING, alias="Idempotency-Key")


class CreateSharedLineAssignmentInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.CreateSharedLineAssignmentRequest
    path: CreateSharedLineAssignmentPath
    headers: CreateSharedLineAssignmentHeader | None = None


class CreateTenDlcBrandPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")


class CreateTenDlcBrandHeader(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    idempotency_key: str | MISSING = Field(default=MISSING, alias="Idempotency-Key")


class CreateTenDlcBrandInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.CreateTenDlcBrandRequest
    path: CreateTenDlcBrandPath
    headers: CreateTenDlcBrandHeader | None = None


class CreateTenDlcCampaignPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    brand_id: str = Field(alias="brandId")
    organization_id: str = Field(alias="organizationId")


class CreateTenDlcCampaignHeader(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    idempotency_key: str | MISSING = Field(default=MISSING, alias="Idempotency-Key")


class CreateTenDlcCampaignInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.CreateTenDlcCampaignRequest
    path: CreateTenDlcCampaignPath
    headers: CreateTenDlcCampaignHeader | None = None


class CreateVoiceProfilePath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")


class CreateVoiceProfileInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.CreateVoiceProfileRequest
    path: CreateVoiceProfilePath


class CreateWebhookDestinationPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")


class CreateWebhookDestinationHeader(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    idempotency_key: str | MISSING = Field(default=MISSING, alias="Idempotency-Key")


class CreateWebhookDestinationInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.CreateWebhookDestinationRequest
    path: CreateWebhookDestinationPath
    headers: CreateWebhookDestinationHeader | None = None


class CreateWhatsappSharedLineAssignmentPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")


class CreateWhatsappSharedLineAssignmentHeader(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    idempotency_key: str | MISSING = Field(default=MISSING, alias="Idempotency-Key")


class CreateWhatsappSharedLineAssignmentInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.CreateWhatsappSharedLineAssignmentRequest
    path: CreateWhatsappSharedLineAssignmentPath
    headers: CreateWhatsappSharedLineAssignmentHeader | None = None


class CreateWhatsappVoipSenderPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")


class CreateWhatsappVoipSenderHeader(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    idempotency_key: str | MISSING = Field(default=MISSING, alias="Idempotency-Key")


class CreateWhatsappVoipSenderInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.CreateWhatsappVoipSenderRequest
    path: CreateWhatsappVoipSenderPath
    headers: CreateWhatsappVoipSenderHeader | None = None


class DeleteAccountInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)


class DeleteMessagePath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    id: str = Field(alias="id")
    message_id: str = Field(alias="messageId")


class DeleteMessageInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: DeleteMessagePath


class DeleteOrganizationOauthClientPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")
    client_id: str = Field(alias="clientId")


class DeleteOrganizationOauthClientHeader(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    if_match: str | MISSING = Field(default=MISSING, alias="if-match")


class DeleteOrganizationOauthClientInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: DeleteOrganizationOauthClientPath
    headers: DeleteOrganizationOauthClientHeader | None = None


class DeleteProjectPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")


class DeleteProjectInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: DeleteProjectPath


class DeleteServiceIdentityCredentialPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")
    service_identity_id: str = Field(alias="serviceIdentityId")
    credential_id: str = Field(alias="credentialId")


class DeleteServiceIdentityCredentialHeader(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    if_match: str | MISSING = Field(default=MISSING, alias="if-match")


class DeleteServiceIdentityCredentialInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: DeleteServiceIdentityCredentialPath
    headers: DeleteServiceIdentityCredentialHeader | None = None


class DeleteTenDlcBrandPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    brand_id: str = Field(alias="brandId")
    organization_id: str = Field(alias="organizationId")


class DeleteTenDlcBrandInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: DeleteTenDlcBrandPath


class DeleteVoiceProfilePath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    profile_id: str = Field(alias="profileId")
    project_id: str = Field(alias="projectId")


class DeleteVoiceProfileQuery(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    expected_version: int = Field(alias="expectedVersion")
    force: models.DeleteVoiceProfileForceInput | MISSING = Field(default=MISSING, alias="force")


class DeleteVoiceProfileInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: DeleteVoiceProfilePath
    query: DeleteVoiceProfileQuery


class DeleteVoiceProfileInboundPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    profile_id: str = Field(alias="profileId")
    project_id: str = Field(alias="projectId")


class DeleteVoiceProfileInboundQuery(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    expected_version: int = Field(alias="expectedVersion")


class DeleteVoiceProfileInboundInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: DeleteVoiceProfileInboundPath
    query: DeleteVoiceProfileInboundQuery


class DeleteVoiceProfileOutboundPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    profile_id: str = Field(alias="profileId")
    project_id: str = Field(alias="projectId")


class DeleteVoiceProfileOutboundQuery(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    expected_version: int = Field(alias="expectedVersion")


class DeleteVoiceProfileOutboundInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: DeleteVoiceProfileOutboundPath
    query: DeleteVoiceProfileOutboundQuery


class DeleteWebhookDestinationPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    destination_id: str = Field(alias="destinationId")
    project_id: str = Field(alias="projectId")


class DeleteWebhookDestinationInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: DeleteWebhookDestinationPath


class DeviceAuthorizeInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)


class DeviceTokenInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.DeviceTokenRequest


class DisableOrganizationSsoPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")


class DisableOrganizationSsoHeader(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    idempotency_key: str | MISSING = Field(default=MISSING, alias="Idempotency-Key")


class DisableOrganizationSsoInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.DisableOrganizationSsoRequest
    path: DisableOrganizationSsoPath
    headers: DisableOrganizationSsoHeader | None = None


class DisconnectWhatsappBusinessAccountPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")


class DisconnectWhatsappBusinessAccountInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: DisconnectWhatsappBusinessAccountPath


class DownloadAttachmentPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    attachment_id: str = Field(alias="attachmentId")
    id: str = Field(alias="id")


class DownloadAttachmentInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: DownloadAttachmentPath


class GetAccountInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)


class GetAgentProfilePath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")


class GetAgentProfileInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: GetAgentProfilePath


class GetAttachmentPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    attachment_id: str = Field(alias="attachmentId")
    id: str = Field(alias="id")


class GetAttachmentInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: GetAttachmentPath


class GetBillingPlanPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    plan_id: str = Field(alias="planId")


class GetBillingPlanInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: GetBillingPlanPath


class GetCurrentOrganizationInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)


class GetDefaultVoiceProfilePath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")


class GetDefaultVoiceProfileInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: GetDefaultVoiceProfilePath


class GetDeveloperOtelQuerySchemaPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")


class GetDeveloperOtelQuerySchemaInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: GetDeveloperOtelQuerySchemaPath


class GetDeveloperTracePath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")
    trace_id: str = Field(alias="traceId")


class GetDeveloperTraceInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: GetDeveloperTracePath


class GetEmailDeliveryMetricsPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")


class GetEmailDeliveryMetricsQuery(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    period: models.EmailDeliveryMetricsPeriodParameter | MISSING = Field(
        default=MISSING, alias="period"
    )


class GetEmailDeliveryMetricsInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: GetEmailDeliveryMetricsPath
    query: GetEmailDeliveryMetricsQuery | None = None


class GetEmailSendingPoliciesPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")


class GetEmailSendingPoliciesInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: GetEmailSendingPoliciesPath


class GetEventQuerySchemaPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")


class GetEventQuerySchemaInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: GetEventQuerySchemaPath


class GetEventTypeSchemaPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    event_type: str = Field(alias="eventType")


class GetEventTypeSchemaQuery(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    api_version: str | MISSING = Field(default=MISSING, alias="apiVersion")


class GetEventTypeSchemaInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: GetEventTypeSchemaPath
    query: GetEventTypeSchemaQuery | None = None


class GetImessageProfileSharingPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")


class GetImessageProfileSharingInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: GetImessageProfileSharingPath


class GetMessagePath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    id: str = Field(alias="id")
    message_id: str = Field(alias="messageId")


class GetMessageHeader(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    if_none_match: str | MISSING = Field(default=MISSING, alias="if-none-match")


class GetMessageInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: GetMessagePath
    headers: GetMessageHeader | None = None


class GetOAuthGrantPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    grant_id: str = Field(alias="grantId")


class GetOAuthGrantInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: GetOAuthGrantPath


class GetOperationPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    operation_id: str = Field(alias="operationId")
    project_id: str = Field(alias="projectId")


class GetOperationInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: GetOperationPath


class GetOrganizationPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")


class GetOrganizationInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: GetOrganizationPath


class GetOrganizationBillingAccountPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")


class GetOrganizationBillingAccountInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: GetOrganizationBillingAccountPath


class GetOrganizationBillingContactPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")


class GetOrganizationBillingContactInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: GetOrganizationBillingContactPath


class GetOrganizationBillingCurrentPeriodPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")


class GetOrganizationBillingCurrentPeriodInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: GetOrganizationBillingCurrentPeriodPath


class GetOrganizationBillingDetailsPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")


class GetOrganizationBillingDetailsInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: GetOrganizationBillingDetailsPath


class GetOrganizationBillingOperationPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")
    operation_id: str = Field(alias="operationId")


class GetOrganizationBillingOperationInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: GetOrganizationBillingOperationPath


class GetOrganizationConnectionStatusPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")


class GetOrganizationConnectionStatusInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: GetOrganizationConnectionStatusPath


class GetOrganizationCreditPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")


class GetOrganizationCreditInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: GetOrganizationCreditPath


class GetOrganizationInvoicePath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")
    invoice_id: str = Field(alias="invoiceId")


class GetOrganizationInvoiceInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: GetOrganizationInvoicePath


class GetOrganizationOauthClientPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")
    client_id: str = Field(alias="clientId")


class GetOrganizationOauthClientInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: GetOrganizationOauthClientPath


class GetOrganizationPaymentMethodPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")


class GetOrganizationPaymentMethodInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: GetOrganizationPaymentMethodPath


class GetOrganizationSsoConfigurationPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")


class GetOrganizationSsoConfigurationInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: GetOrganizationSsoConfigurationPath


class GetOrganizationSubscriptionPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")


class GetOrganizationSubscriptionInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: GetOrganizationSubscriptionPath


class GetProjectPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")


class GetProjectInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: GetProjectPath


class GetProjectApiKeyPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    api_key_id: str = Field(alias="apiKeyId")
    project_id: str = Field(alias="projectId")


class GetProjectApiKeyInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: GetProjectApiKeyPath


class GetProjectBillingOperationPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")
    operation_id: str = Field(alias="operationId")


class GetProjectBillingOperationInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: GetProjectBillingOperationPath


class GetProjectBillingUsagePath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")


class GetProjectBillingUsageQuery(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    category: str | MISSING = Field(default=MISSING, alias="category")


class GetProjectBillingUsageInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: GetProjectBillingUsagePath
    query: GetProjectBillingUsageQuery | None = None


class GetProjectClosureStatusPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")


class GetProjectClosureStatusQuery(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")


class GetProjectClosureStatusInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: GetProjectClosureStatusPath
    query: GetProjectClosureStatusQuery


class GetProjectImessagePlatformPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")


class GetProjectImessagePlatformInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: GetProjectImessagePlatformPath


class GetProjectSubscriptionPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")
    subscription_id: str = Field(alias="subscriptionId")


class GetProjectSubscriptionInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: GetProjectSubscriptionPath


class GetProjectWhatsappPlatformPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")


class GetProjectWhatsappPlatformInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: GetProjectWhatsappPlatformPath


class GetResourcePath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")
    resource_id: str = Field(alias="resourceId")


class GetResourceInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: GetResourcePath


class GetServiceIdentityPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")
    service_identity_id: str = Field(alias="serviceIdentityId")


class GetServiceIdentityInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: GetServiceIdentityPath


class GetServiceIdentityCredentialPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")
    service_identity_id: str = Field(alias="serviceIdentityId")
    credential_id: str = Field(alias="credentialId")


class GetServiceIdentityCredentialInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: GetServiceIdentityCredentialPath


class GetSharedLineAssignmentPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    assignment_id: str = Field(alias="assignmentId")
    project_id: str = Field(alias="projectId")


class GetSharedLineAssignmentInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: GetSharedLineAssignmentPath


class GetSmsLineCampaignAssignmentPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")
    resource_id: str = Field(alias="resourceId")


class GetSmsLineCampaignAssignmentInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: GetSmsLineCampaignAssignmentPath


class GetSpacePath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    id: str = Field(alias="id")
    space_id: str = Field(alias="spaceId")


class GetSpaceHeader(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    if_none_match: str | MISSING = Field(default=MISSING, alias="if-none-match")


class GetSpaceInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: GetSpacePath
    headers: GetSpaceHeader | None = None


class GetSpaceParticipantPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    id: str = Field(alias="id")
    space_id: str = Field(alias="spaceId")
    user_id: str = Field(alias="userId")


class GetSpaceParticipantHeader(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    if_none_match: str | MISSING = Field(default=MISSING, alias="if-none-match")


class GetSpaceParticipantInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: GetSpaceParticipantPath
    headers: GetSpaceParticipantHeader | None = None


class GetSsoSubscriptionPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")


class GetSsoSubscriptionInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: GetSsoSubscriptionPath


class GetTenDlcBrandPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    brand_id: str = Field(alias="brandId")
    organization_id: str = Field(alias="organizationId")


class GetTenDlcBrandInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: GetTenDlcBrandPath


class GetTenDlcBrandOtpPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    brand_id: str = Field(alias="brandId")
    organization_id: str = Field(alias="organizationId")


class GetTenDlcBrandOtpInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: GetTenDlcBrandOtpPath


class GetTenDlcCampaignPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    campaign_id: str = Field(alias="campaignId")
    organization_id: str = Field(alias="organizationId")


class GetTenDlcCampaignInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: GetTenDlcCampaignPath


class GetTenDlcCampaignFeesPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")


class GetTenDlcCampaignFeesInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: GetTenDlcCampaignFeesPath


class GetUserPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    id: str = Field(alias="id")
    user_id: str = Field(alias="userId")


class GetUserHeader(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    if_none_match: str | MISSING = Field(default=MISSING, alias="if-none-match")


class GetUserInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: GetUserPath
    headers: GetUserHeader | None = None


class GetVoiceLineProfileAssignmentPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")
    resource_id: str = Field(alias="resourceId")


class GetVoiceLineProfileAssignmentInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: GetVoiceLineProfileAssignmentPath


class GetVoiceProfilePath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    profile_id: str = Field(alias="profileId")
    project_id: str = Field(alias="projectId")


class GetVoiceProfileInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: GetVoiceProfilePath


class GetWebhookDestinationPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    destination_id: str = Field(alias="destinationId")
    project_id: str = Field(alias="projectId")


class GetWebhookDestinationInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: GetWebhookDestinationPath


class GetWebhookEventSchemaPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")
    event_type: str = Field(alias="eventType")


class GetWebhookEventSchemaQuery(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    api_version: str = Field(alias="apiVersion")


class GetWebhookEventSchemaInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: GetWebhookEventSchemaPath
    query: GetWebhookEventSchemaQuery


class GetWhatsappBusinessAccountPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")


class GetWhatsappBusinessAccountInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: GetWhatsappBusinessAccountPath


class GetWhatsappBusinessVerificationCodePath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")
    resource_id: str = Field(alias="resourceId")


class GetWhatsappBusinessVerificationCodeQuery(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    received_after: str = Field(alias="receivedAfter")


class GetWhatsappBusinessVerificationCodeInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: GetWhatsappBusinessVerificationCodePath
    query: GetWhatsappBusinessVerificationCodeQuery


class GetWhatsappSharedLineAssignmentPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    assignment_id: str = Field(alias="assignmentId")
    project_id: str = Field(alias="projectId")


class GetWhatsappSharedLineAssignmentInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: GetWhatsappSharedLineAssignmentPath


class LeaveOrganizationPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")


class LeaveOrganizationHeader(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    idempotency_key: str | MISSING = Field(default=MISSING, alias="Idempotency-Key")


class LeaveOrganizationInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.LeaveOrganizationRequest
    path: LeaveOrganizationPath
    headers: LeaveOrganizationHeader | None = None


class ListAccountServiceKeysInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)


class ListAttachmentsPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    id: str = Field(alias="id")


class ListAttachmentsQuery(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    created_before: str | MISSING = Field(default=MISSING, alias="createdBefore")
    created_since: str | MISSING = Field(default=MISSING, alias="createdSince")
    order: models.SortOrder | MISSING = Field(default=MISSING, alias="order")
    order_by: models.TimestampOrderBy | MISSING = Field(default=MISSING, alias="orderBy")
    page_size: int | MISSING = Field(default=MISSING, alias="pageSize")
    page_token: str | MISSING = Field(default=MISSING, alias="pageToken")
    updated_before: str | MISSING = Field(default=MISSING, alias="updatedBefore")
    updated_since: str | MISSING = Field(default=MISSING, alias="updatedSince")


class ListAttachmentsInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: ListAttachmentsPath
    query: ListAttachmentsQuery | None = None


class ListBillingPlansQuery(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    category: str | MISSING = Field(default=MISSING, alias="category")


class ListBillingPlansInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    query: ListBillingPlansQuery | None = None


class ListDeveloperOtelLogsPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")


class ListDeveloperOtelLogsQuery(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    from_: str = Field(alias="from")
    to: str = Field(alias="to")
    severity_text: str | MISSING = Field(default=MISSING, alias="severityText")
    minimum_severity_number: int | MISSING = Field(default=MISSING, alias="minimumSeverityNumber")
    body_contains: str | MISSING = Field(default=MISSING, alias="bodyContains")
    trace_id: str | MISSING = Field(default=MISSING, alias="traceId")
    span_id: str | MISSING = Field(default=MISSING, alias="spanId")
    page_size: int | MISSING = Field(default=MISSING, alias="pageSize")
    page_token: str | MISSING = Field(default=MISSING, alias="pageToken")


class ListDeveloperOtelLogsInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: ListDeveloperOtelLogsPath
    query: ListDeveloperOtelLogsQuery


class ListDeveloperTracesPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")


class ListDeveloperTracesQuery(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    from_: str = Field(alias="from")
    to: str = Field(alias="to")
    request_id: str | MISSING = Field(default=MISSING, alias="requestId")
    api_key_id: str | MISSING = Field(default=MISSING, alias="apiKeyId")
    route: str | MISSING = Field(default=MISSING, alias="route")
    http_method: str | MISSING = Field(default=MISSING, alias="httpMethod")
    http_status_code: int | MISSING = Field(default=MISSING, alias="httpStatusCode")
    http_status_class: models.ListDeveloperTracesHttpStatusClassParam | MISSING = Field(
        default=MISSING, alias="httpStatusClass"
    )
    status: models.ListDeveloperTracesStatusParam | MISSING = Field(default=MISSING, alias="status")
    type: models.ListDeveloperTracesTypeParam | MISSING = Field(default=MISSING, alias="type")
    minimum_duration_ms: int | MISSING = Field(default=MISSING, alias="minimumDurationMs")
    page_size: int | MISSING = Field(default=MISSING, alias="pageSize")
    page_token: str | MISSING = Field(default=MISSING, alias="pageToken")


class ListDeveloperTracesInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: ListDeveloperTracesPath
    query: ListDeveloperTracesQuery


class ListEmailRecommendationsPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")


class ListEmailRecommendationsQuery(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    page_size: int | MISSING = Field(default=MISSING, alias="pageSize")
    page_token: str | MISSING = Field(default=MISSING, alias="pageToken")


class ListEmailRecommendationsInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: ListEmailRecommendationsPath
    query: ListEmailRecommendationsQuery | None = None


class ListEventTypesQuery(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    api_version: str | MISSING = Field(default=MISSING, alias="apiVersion")


class ListEventTypesInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    query: ListEventTypesQuery | None = None


class ListFilteredVerificationCodesPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")


class ListFilteredVerificationCodesQuery(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    platform: models.FilteredVerificationCodePlatform | MISSING = Field(
        default=MISSING, alias="platform"
    )
    received_after: str | MISSING = Field(default=MISSING, alias="receivedAfter")
    received_before: str | MISSING = Field(default=MISSING, alias="receivedBefore")
    page_size: int | MISSING = Field(default=MISSING, alias="pageSize")
    page_token: str | MISSING = Field(default=MISSING, alias="pageToken")


class ListFilteredVerificationCodesInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: ListFilteredVerificationCodesPath
    query: ListFilteredVerificationCodesQuery | None = None


class ListMessagesPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    id: str = Field(alias="id")


class ListMessagesQuery(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    created_before: str | MISSING = Field(default=MISSING, alias="createdBefore")
    created_since: str | MISSING = Field(default=MISSING, alias="createdSince")
    direction: models.MessageDirection | MISSING = Field(default=MISSING, alias="direction")
    exclude_content_types: str | MISSING = Field(default=MISSING, alias="excludeContentTypes")
    include_deleted: bool | MISSING = Field(default=MISSING, alias="includeDeleted")
    order: models.SortOrder | MISSING = Field(default=MISSING, alias="order")
    order_by: models.TimestampOrderBy | MISSING = Field(default=MISSING, alias="orderBy")
    page_size: int | MISSING = Field(default=MISSING, alias="pageSize")
    page_token: str | MISSING = Field(default=MISSING, alias="pageToken")
    perspective_user_id: str | MISSING = Field(default=MISSING, alias="perspectiveUserId")
    platform: models.Platform | MISSING = Field(default=MISSING, alias="platform")
    resource_id: str | MISSING = Field(default=MISSING, alias="resourceId")
    space_id: str | MISSING = Field(default=MISSING, alias="spaceId")
    updated_before: str | MISSING = Field(default=MISSING, alias="updatedBefore")
    updated_since: str | MISSING = Field(default=MISSING, alias="updatedSince")


class ListMessagesInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: ListMessagesPath
    query: ListMessagesQuery | None = None


class ListNumberAreaCodesPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")


class ListNumberAreaCodesQuery(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    country_code: Literal["US"] = Field(alias="countryCode")


class ListNumberAreaCodesInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: ListNumberAreaCodesPath
    query: ListNumberAreaCodesQuery


class ListNumberCountriesPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")


class ListNumberCountriesInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: ListNumberCountriesPath


class ListOAuthGrantsQuery(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    page_size: int | MISSING = Field(default=MISSING, alias="pageSize")
    page_token: str | MISSING = Field(default=MISSING, alias="pageToken")


class ListOAuthGrantsInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    query: ListOAuthGrantsQuery | None = None


class ListOAuthScopesInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)


class ListOperationsPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")


class ListOperationsQuery(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    ended_after: str | MISSING = Field(default=MISSING, alias="endedAfter")
    page_size: int | MISSING = Field(default=MISSING, alias="pageSize")
    page_token: str | MISSING = Field(default=MISSING, alias="pageToken")
    resource_id: str | MISSING = Field(default=MISSING, alias="resourceId")
    state: str | MISSING = Field(default=MISSING, alias="state")
    type: models.OperationType | MISSING = Field(default=MISSING, alias="type")


class ListOperationsInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: ListOperationsPath
    query: ListOperationsQuery | None = None


class ListOrganizationCreditTransactionsPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")


class ListOrganizationCreditTransactionsQuery(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    page_size: int | MISSING = Field(default=MISSING, alias="pageSize")
    page_token: str | MISSING = Field(default=MISSING, alias="pageToken")


class ListOrganizationCreditTransactionsInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: ListOrganizationCreditTransactionsPath
    query: ListOrganizationCreditTransactionsQuery | None = None


class ListOrganizationInvitationsPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")


class ListOrganizationInvitationsQuery(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    page_size: int | MISSING = Field(default=MISSING, alias="pageSize")
    page_token: str | MISSING = Field(default=MISSING, alias="pageToken")


class ListOrganizationInvitationsInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: ListOrganizationInvitationsPath
    query: ListOrganizationInvitationsQuery | None = None


class ListOrganizationInvoicesPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")


class ListOrganizationInvoicesQuery(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    page_size: int | MISSING = Field(default=MISSING, alias="pageSize")
    page_token: str | MISSING = Field(default=MISSING, alias="pageToken")
    subject: models.ListInvoicesSubjectParam | MISSING = Field(default=MISSING, alias="subject")


class ListOrganizationInvoicesInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: ListOrganizationInvoicesPath
    query: ListOrganizationInvoicesQuery | None = None


class ListOrganizationMembersPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")


class ListOrganizationMembersQuery(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    page_size: int | MISSING = Field(default=MISSING, alias="pageSize")
    page_token: str | MISSING = Field(default=MISSING, alias="pageToken")


class ListOrganizationMembersInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: ListOrganizationMembersPath
    query: ListOrganizationMembersQuery | None = None


class ListOrganizationOauthClientsPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")


class ListOrganizationOauthClientsInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: ListOrganizationOauthClientsPath


class ListOrganizationPaymentActionsPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")


class ListOrganizationPaymentActionsQuery(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    page_size: int | MISSING = Field(default=MISSING, alias="pageSize")
    page_token: str | MISSING = Field(default=MISSING, alias="pageToken")
    subject: str | MISSING = Field(default=MISSING, alias="subject")


class ListOrganizationPaymentActionsInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: ListOrganizationPaymentActionsPath
    query: ListOrganizationPaymentActionsQuery | None = None


class ListOrganizationsQuery(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    page_size: int | MISSING = Field(default=MISSING, alias="pageSize")
    page_token: str | MISSING = Field(default=MISSING, alias="pageToken")


class ListOrganizationsInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    query: ListOrganizationsQuery | None = None


class ListProjectApiKeysPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")


class ListProjectApiKeysInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: ListProjectApiKeysPath


class ListProjectPlatformsPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")


class ListProjectPlatformsInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: ListProjectPlatformsPath


class ListProjectsPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")


class ListProjectsQuery(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    created_after: str | MISSING = Field(default=MISSING, alias="createdAfter")
    created_before: str | MISSING = Field(default=MISSING, alias="createdBefore")
    query: str | MISSING = Field(default=MISSING, alias="query")
    page_size: int | MISSING = Field(default=MISSING, alias="pageSize")
    page_token: str | MISSING = Field(default=MISSING, alias="pageToken")


class ListProjectsInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: ListProjectsPath
    query: ListProjectsQuery | None = None


class ListProjectSubscriptionsPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")


class ListProjectSubscriptionsInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: ListProjectSubscriptionsPath


class ListResourceFilteredVerificationCodesPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")
    resource_id: str = Field(alias="resourceId")


class ListResourceFilteredVerificationCodesQuery(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    platform: models.FilteredVerificationCodePlatform | MISSING = Field(
        default=MISSING, alias="platform"
    )
    received_after: str | MISSING = Field(default=MISSING, alias="receivedAfter")
    received_before: str | MISSING = Field(default=MISSING, alias="receivedBefore")
    page_size: int | MISSING = Field(default=MISSING, alias="pageSize")
    page_token: str | MISSING = Field(default=MISSING, alias="pageToken")


class ListResourceFilteredVerificationCodesInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: ListResourceFilteredVerificationCodesPath
    query: ListResourceFilteredVerificationCodesQuery | None = None


class ListResourcesPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")


class ListResourcesQuery(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    ability: models.ListResourcesAbility | MISSING = Field(default=MISSING, alias="ability")
    page_size: int | MISSING = Field(default=MISSING, alias="pageSize")
    page_token: str | MISSING = Field(default=MISSING, alias="pageToken")
    state: str | MISSING = Field(default=MISSING, alias="state")
    type: models.ListResourcesType | MISSING = Field(default=MISSING, alias="type")


class ListResourcesInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: ListResourcesPath
    query: ListResourcesQuery | None = None


class ListServiceIdentitiesPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")


class ListServiceIdentitiesQuery(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    page_size: int | MISSING = Field(default=MISSING, alias="pageSize")
    page_token: str | MISSING = Field(default=MISSING, alias="pageToken")


class ListServiceIdentitiesInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: ListServiceIdentitiesPath
    query: ListServiceIdentitiesQuery | None = None


class ListServiceIdentityCredentialsPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")
    service_identity_id: str = Field(alias="serviceIdentityId")


class ListServiceIdentityCredentialsInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: ListServiceIdentityCredentialsPath


class ListServiceIdentityPermissionsPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")


class ListServiceIdentityPermissionsInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: ListServiceIdentityPermissionsPath


class ListSharedLineAssignmentsPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")


class ListSharedLineAssignmentsQuery(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    include_released: str | MISSING = Field(default=MISSING, alias="includeReleased")
    page_size: int | MISSING = Field(default=MISSING, alias="pageSize")
    page_token: str | MISSING = Field(default=MISSING, alias="pageToken")


class ListSharedLineAssignmentsInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: ListSharedLineAssignmentsPath
    query: ListSharedLineAssignmentsQuery | None = None


class ListSpacesPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    id: str = Field(alias="id")


class ListSpacesQuery(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    message_created_before: str | MISSING = Field(default=MISSING, alias="messageCreatedBefore")
    message_created_since: str | MISSING = Field(default=MISSING, alias="messageCreatedSince")
    message_direction: models.MessageDirection | MISSING = Field(
        default=MISSING, alias="messageDirection"
    )
    message_exclude_content_types: str | MISSING = Field(
        default=MISSING, alias="messageExcludeContentTypes"
    )
    message_resource_id: str | MISSING = Field(default=MISSING, alias="messageResourceId")
    created_before: str | MISSING = Field(default=MISSING, alias="createdBefore")
    created_since: str | MISSING = Field(default=MISSING, alias="createdSince")
    order: models.SortOrder | MISSING = Field(default=MISSING, alias="order")
    order_by: models.SpaceOrderBy | MISSING = Field(default=MISSING, alias="orderBy")
    page_size: int | MISSING = Field(default=MISSING, alias="pageSize")
    page_token: str | MISSING = Field(default=MISSING, alias="pageToken")
    participant_handle: str | MISSING = Field(default=MISSING, alias="participantHandle")
    participant_id: str | MISSING = Field(default=MISSING, alias="participantId")
    platform: models.Platform | MISSING = Field(default=MISSING, alias="platform")
    updated_before: str | MISSING = Field(default=MISSING, alias="updatedBefore")
    updated_since: str | MISSING = Field(default=MISSING, alias="updatedSince")


class ListSpacesInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: ListSpacesPath
    query: ListSpacesQuery | None = None


class ListTenDlcBrandsPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")


class ListTenDlcBrandsQuery(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    page_size: int | MISSING = Field(default=MISSING, alias="pageSize")
    page_token: str | MISSING = Field(default=MISSING, alias="pageToken")
    status: str | MISSING = Field(default=MISSING, alias="status")


class ListTenDlcBrandsInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: ListTenDlcBrandsPath
    query: ListTenDlcBrandsQuery | None = None


class ListTenDlcCampaignReviewHistoryPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    campaign_id: str = Field(alias="campaignId")
    organization_id: str = Field(alias="organizationId")


class ListTenDlcCampaignReviewHistoryQuery(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    page_size: int | MISSING = Field(default=MISSING, alias="pageSize")
    page_token: str | MISSING = Field(default=MISSING, alias="pageToken")


class ListTenDlcCampaignReviewHistoryInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: ListTenDlcCampaignReviewHistoryPath
    query: ListTenDlcCampaignReviewHistoryQuery | None = None


class ListTenDlcCampaignsPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")


class ListTenDlcCampaignsQuery(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    brand_id: str | MISSING = Field(default=MISSING, alias="brandId")
    page_size: int | MISSING = Field(default=MISSING, alias="pageSize")
    page_token: str | MISSING = Field(default=MISSING, alias="pageToken")
    status: models.ListTenDlcCampaignsStatusParam | MISSING = Field(default=MISSING, alias="status")
    use_cases: str | MISSING = Field(default=MISSING, alias="useCases")


class ListTenDlcCampaignsInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: ListTenDlcCampaignsPath
    query: ListTenDlcCampaignsQuery | None = None


class ListTenDlcCampaignUseCasesPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")


class ListTenDlcCampaignUseCasesInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: ListTenDlcCampaignUseCasesPath


class ListUsersPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    id: str = Field(alias="id")


class ListUsersQuery(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    message_created_before: str | MISSING = Field(default=MISSING, alias="messageCreatedBefore")
    message_created_since: str | MISSING = Field(default=MISSING, alias="messageCreatedSince")
    message_direction: models.MessageDirection | MISSING = Field(
        default=MISSING, alias="messageDirection"
    )
    message_exclude_content_types: str | MISSING = Field(
        default=MISSING, alias="messageExcludeContentTypes"
    )
    message_resource_id: str | MISSING = Field(default=MISSING, alias="messageResourceId")
    created_before: str | MISSING = Field(default=MISSING, alias="createdBefore")
    created_since: str | MISSING = Field(default=MISSING, alias="createdSince")
    order: models.SortOrder | MISSING = Field(default=MISSING, alias="order")
    order_by: models.TimestampOrderBy | MISSING = Field(default=MISSING, alias="orderBy")
    page_size: int | MISSING = Field(default=MISSING, alias="pageSize")
    page_token: str | MISSING = Field(default=MISSING, alias="pageToken")
    platform: models.Platform | MISSING = Field(default=MISSING, alias="platform")
    updated_before: str | MISSING = Field(default=MISSING, alias="updatedBefore")
    updated_since: str | MISSING = Field(default=MISSING, alias="updatedSince")


class ListUsersInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: ListUsersPath
    query: ListUsersQuery | None = None


class ListVoiceProfilesPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")


class ListVoiceProfilesQuery(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    default: models.ListVoiceProfilesDefaultInput | MISSING = Field(
        default=MISSING, alias="default"
    )
    page_size: int | MISSING = Field(default=MISSING, alias="pageSize")
    page_token: str | MISSING = Field(default=MISSING, alias="pageToken")


class ListVoiceProfilesInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: ListVoiceProfilesPath
    query: ListVoiceProfilesQuery | None = None


class ListWebhookApiVersionsPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")


class ListWebhookApiVersionsInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: ListWebhookApiVersionsPath


class ListWebhookDestinationsPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")


class ListWebhookDestinationsQuery(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    page_size: int | MISSING = Field(default=MISSING, alias="pageSize")
    page_token: str | MISSING = Field(default=MISSING, alias="pageToken")


class ListWebhookDestinationsInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: ListWebhookDestinationsPath
    query: ListWebhookDestinationsQuery | None = None


class ListWebhookEgressAddressesPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")


class ListWebhookEgressAddressesInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: ListWebhookEgressAddressesPath


class ListWebhookEventTypesPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")


class ListWebhookEventTypesQuery(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    api_version: str = Field(alias="apiVersion")


class ListWebhookEventTypesInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: ListWebhookEventTypesPath
    query: ListWebhookEventTypesQuery


class ListWhatsappAccountPhoneNumbersPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")


class ListWhatsappAccountPhoneNumbersQuery(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    page_size: int | MISSING = Field(default=MISSING, alias="pageSize")
    page_token: str | MISSING = Field(default=MISSING, alias="pageToken")


class ListWhatsappAccountPhoneNumbersInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: ListWhatsappAccountPhoneNumbersPath
    query: ListWhatsappAccountPhoneNumbersQuery | None = None


class ListWhatsappSharedLineAssignmentsPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")


class ListWhatsappSharedLineAssignmentsQuery(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    include_released: str | MISSING = Field(default=MISSING, alias="includeReleased")
    page_size: int | MISSING = Field(default=MISSING, alias="pageSize")
    page_token: str | MISSING = Field(default=MISSING, alias="pageToken")


class ListWhatsappSharedLineAssignmentsInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: ListWhatsappSharedLineAssignmentsPath
    query: ListWhatsappSharedLineAssignmentsQuery | None = None


class MarkSpaceReadPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    id: str = Field(alias="id")
    space_id: str = Field(alias="spaceId")


class MarkSpaceReadQuery(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    actor_id: str | MISSING = Field(default=MISSING, alias="actorId")


class MarkSpaceReadHeader(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    idempotency_key: str | MISSING = Field(default=MISSING, alias="Idempotency-Key")


class MarkSpaceReadInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: MarkSpaceReadPath
    query: MarkSpaceReadQuery | None = None
    headers: MarkSpaceReadHeader | None = None


class PreviewOrganizationBillingChangePath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")


class PreviewOrganizationBillingChangeInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.OrganizationBillingPreviewRequest
    path: PreviewOrganizationBillingChangePath


class PreviewOrganizationInvitationInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.PreviewOrganizationInvitationRequest


class PreviewProjectBillingChangePath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")


class PreviewProjectBillingChangeInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.ProjectBillingPreviewRequest
    path: PreviewProjectBillingChangePath


class ProvisionImessageDedicatedLinePath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")


class ProvisionImessageDedicatedLineHeader(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    idempotency_key: str | MISSING = Field(default=MISSING, alias="Idempotency-Key")


class ProvisionImessageDedicatedLineInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.ProvisionImessageDedicatedLineRequest
    path: ProvisionImessageDedicatedLinePath
    headers: ProvisionImessageDedicatedLineHeader | None = None


class ProvisionWhatsappDedicatedLinePath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")


class ProvisionWhatsappDedicatedLineHeader(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    idempotency_key: str | MISSING = Field(default=MISSING, alias="Idempotency-Key")


class ProvisionWhatsappDedicatedLineInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.ProvisionWhatsappDedicatedLineRequest
    path: ProvisionWhatsappDedicatedLinePath
    headers: ProvisionWhatsappDedicatedLineHeader | None = None


class PurchaseSmsNumberPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")


class PurchaseSmsNumberHeader(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    idempotency_key: str | MISSING = Field(default=MISSING, alias="Idempotency-Key")


class PurchaseSmsNumberInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.PurchaseSmsNumberRequest
    path: PurchaseSmsNumberPath
    headers: PurchaseSmsNumberHeader | None = None


class QueryDeveloperOtelPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")


class QueryDeveloperOtelInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.ClickHouseSqlQueryRequest
    path: QueryDeveloperOtelPath


class QueryEventsPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")


class QueryEventsInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.ClickHouseSqlQueryRequest
    path: QueryEventsPath


class RefreshOrganizationSsoConnectionPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")


class RefreshOrganizationSsoConnectionInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: RefreshOrganizationSsoConnectionPath


class ReleaseImessageDedicatedLinePath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")
    resource_id: str = Field(alias="resourceId")


class ReleaseImessageDedicatedLineInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: ReleaseImessageDedicatedLinePath


class ReleaseResourcePath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")
    resource_id: str = Field(alias="resourceId")


class ReleaseResourceInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: ReleaseResourcePath


class ReleaseSharedLineAssignmentPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    assignment_id: str = Field(alias="assignmentId")
    project_id: str = Field(alias="projectId")


class ReleaseSharedLineAssignmentInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: ReleaseSharedLineAssignmentPath


class ReleaseWhatsappDedicatedLinePath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")
    resource_id: str = Field(alias="resourceId")


class ReleaseWhatsappDedicatedLineInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: ReleaseWhatsappDedicatedLinePath


class ReleaseWhatsappSharedLineAssignmentPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    assignment_id: str = Field(alias="assignmentId")
    project_id: str = Field(alias="projectId")


class ReleaseWhatsappSharedLineAssignmentInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: ReleaseWhatsappSharedLineAssignmentPath


class RemoveOrganizationAvatarPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")


class RemoveOrganizationAvatarInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.RemoveOrganizationAvatarRequest
    path: RemoveOrganizationAvatarPath


class RemoveOrganizationMemberPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")
    member_account_id: str = Field(alias="memberAccountId")


class RemoveOrganizationMemberInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.RemoveOrganizationMemberRequest
    path: RemoveOrganizationMemberPath


class RemoveSpaceParticipantPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    id: str = Field(alias="id")
    space_id: str = Field(alias="spaceId")
    user_id: str = Field(alias="userId")


class RemoveSpaceParticipantQuery(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    actor_id: str | MISSING = Field(default=MISSING, alias="actorId")


class RemoveSpaceParticipantInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: RemoveSpaceParticipantPath
    query: RemoveSpaceParticipantQuery | None = None


class ReplaceVoiceProfileInboundPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    profile_id: str = Field(alias="profileId")
    project_id: str = Field(alias="projectId")


class ReplaceVoiceProfileInboundInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.ReplaceVoiceProfileInboundRequest
    path: ReplaceVoiceProfileInboundPath


class ResendOrganizationInvitationPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")
    invitation_id: str = Field(alias="invitationId")


class ResendOrganizationInvitationHeader(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    idempotency_key: str | MISSING = Field(default=MISSING, alias="Idempotency-Key")


class ResendOrganizationInvitationInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: ResendOrganizationInvitationPath
    headers: ResendOrganizationInvitationHeader | None = None


class ResetAccountProfilePictureInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)


class ResetAgentProfileAvatarPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")


class ResetAgentProfileAvatarInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: ResetAgentProfileAvatarPath


class ResubmitTenDlcCampaignPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    campaign_id: str = Field(alias="campaignId")
    organization_id: str = Field(alias="organizationId")


class ResubmitTenDlcCampaignHeader(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    idempotency_key: str | MISSING = Field(default=MISSING, alias="Idempotency-Key")
    if_match: str = Field(alias="If-Match")


class ResubmitTenDlcCampaignInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.ResubmitTenDlcCampaignRequest
    path: ResubmitTenDlcCampaignPath
    headers: ResubmitTenDlcCampaignHeader


class RetryOrganizationConnectionSyncPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")


class RetryOrganizationConnectionSyncInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: RetryOrganizationConnectionSyncPath


class RetryWebhookDeliveryPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    destination_id: str = Field(alias="destinationId")
    project_id: str = Field(alias="projectId")


class RetryWebhookDeliveryInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.RetryWebhookDeliveryRequest
    path: RetryWebhookDeliveryPath


class RevokeAccountServiceKeyPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    service_key_id: str = Field(alias="serviceKeyId")


class RevokeAccountServiceKeyInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: RevokeAccountServiceKeyPath


class RevokeOAuthGrantPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    grant_id: str = Field(alias="grantId")


class RevokeOAuthGrantInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: RevokeOAuthGrantPath


class RevokeOrganizationInvitationPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")
    invitation_id: str = Field(alias="invitationId")


class RevokeOrganizationInvitationHeader(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    idempotency_key: str | MISSING = Field(default=MISSING, alias="Idempotency-Key")


class RevokeOrganizationInvitationInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: RevokeOrganizationInvitationPath
    headers: RevokeOrganizationInvitationHeader | None = None


class RevokeOrganizationOauthClientPreviousSecretPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")
    client_id: str = Field(alias="clientId")


class RevokeOrganizationOauthClientPreviousSecretHeader(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    if_match: str | MISSING = Field(default=MISSING, alias="if-match")


class RevokeOrganizationOauthClientPreviousSecretInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: RevokeOrganizationOauthClientPreviousSecretPath
    headers: RevokeOrganizationOauthClientPreviousSecretHeader | None = None


class RevokeProjectApiKeyPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    api_key_id: str = Field(alias="apiKeyId")
    project_id: str = Field(alias="projectId")


class RevokeProjectApiKeyInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: RevokeProjectApiKeyPath


class RevokeServiceIdentityCredentialPreviousSecretPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")
    service_identity_id: str = Field(alias="serviceIdentityId")
    credential_id: str = Field(alias="credentialId")


class RevokeServiceIdentityCredentialPreviousSecretHeader(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    if_match: str | MISSING = Field(default=MISSING, alias="if-match")


class RevokeServiceIdentityCredentialPreviousSecretInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: RevokeServiceIdentityCredentialPreviousSecretPath
    headers: RevokeServiceIdentityCredentialPreviousSecretHeader | None = None


class RotateOrganizationOauthClientSecretPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")
    client_id: str = Field(alias="clientId")


class RotateOrganizationOauthClientSecretHeader(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    idempotency_key: str | MISSING = Field(default=MISSING, alias="Idempotency-Key")
    if_match: str | MISSING = Field(default=MISSING, alias="if-match")


class RotateOrganizationOauthClientSecretInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.RotateOrganizationOauthClientSecretRequest
    path: RotateOrganizationOauthClientSecretPath
    headers: RotateOrganizationOauthClientSecretHeader | None = None


class RotateServiceIdentityCredentialSecretPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")
    service_identity_id: str = Field(alias="serviceIdentityId")
    credential_id: str = Field(alias="credentialId")


class RotateServiceIdentityCredentialSecretHeader(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    idempotency_key: str | MISSING = Field(default=MISSING, alias="Idempotency-Key")
    if_match: str | MISSING = Field(default=MISSING, alias="if-match")


class RotateServiceIdentityCredentialSecretInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.RotateServiceIdentityCredentialSecretRequest
    path: RotateServiceIdentityCredentialSecretPath
    headers: RotateServiceIdentityCredentialSecretHeader | None = None


class RotateVoiceProfileOutboundCredentialPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    profile_id: str = Field(alias="profileId")
    project_id: str = Field(alias="projectId")


class RotateVoiceProfileOutboundCredentialHeader(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    idempotency_key: str | MISSING = Field(default=MISSING, alias="Idempotency-Key")


class RotateVoiceProfileOutboundCredentialInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.RotateVoiceProfileOutboundCredentialRequest
    path: RotateVoiceProfileOutboundCredentialPath
    headers: RotateVoiceProfileOutboundCredentialHeader | None = None


class RotateWebhookSigningSecretPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    destination_id: str = Field(alias="destinationId")
    project_id: str = Field(alias="projectId")


class RotateWebhookSigningSecretHeader(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    idempotency_key: str | MISSING = Field(default=MISSING, alias="Idempotency-Key")


class RotateWebhookSigningSecretInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.RotateWebhookSigningSecretRequest
    path: RotateWebhookSigningSecretPath
    headers: RotateWebhookSigningSecretHeader | None = None


class SendMessagePath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    id: str = Field(alias="id")


class SendMessageHeader(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    idempotency_key: str | MISSING = Field(default=MISSING, alias="Idempotency-Key")


class SendMessageInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.SendMessageRequest
    path: SendMessagePath
    headers: SendMessageHeader | None = None


class SetImessageProfileSharingPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")


class SetImessageProfileSharingInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.ImessageProfileSharing
    path: SetImessageProfileSharingPath


class SetOrganizationBillingContactPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")


class SetOrganizationBillingContactInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.SetOrganizationBillingContactRequest
    path: SetOrganizationBillingContactPath


class SubscribeSsoPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")


class SubscribeSsoHeader(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    idempotency_key: str | MISSING = Field(default=MISSING, alias="Idempotency-Key")


class SubscribeSsoInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.SubscribeSsoRequest
    path: SubscribeSsoPath
    headers: SubscribeSsoHeader | None = None


class TransferOrganizationOwnershipPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")


class TransferOrganizationOwnershipHeader(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    idempotency_key: str | MISSING = Field(default=MISSING, alias="Idempotency-Key")


class TransferOrganizationOwnershipInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.TransferOrganizationOwnershipRequest
    path: TransferOrganizationOwnershipPath
    headers: TransferOrganizationOwnershipHeader | None = None


class TriggerTenDlcBrandOtpPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    brand_id: str = Field(alias="brandId")
    organization_id: str = Field(alias="organizationId")


class TriggerTenDlcBrandOtpHeader(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    idempotency_key: str | MISSING = Field(default=MISSING, alias="Idempotency-Key")


class TriggerTenDlcBrandOtpInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: TriggerTenDlcBrandOtpPath
    headers: TriggerTenDlcBrandOtpHeader | None = None


class UnassignSmsLineCampaignPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")
    resource_id: str = Field(alias="resourceId")


class UnassignSmsLineCampaignQuery(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    expected_version: float = Field(alias="expectedVersion")


class UnassignSmsLineCampaignInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: UnassignSmsLineCampaignPath
    query: UnassignSmsLineCampaignQuery


class UnassignVoiceLineProfilePath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")
    resource_id: str = Field(alias="resourceId")


class UnassignVoiceLineProfileQuery(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    expected_version: int = Field(alias="expectedVersion")


class UnassignVoiceLineProfileInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    path: UnassignVoiceLineProfilePath
    query: UnassignVoiceLineProfileQuery


class UpdateAccountInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.UpdateAccountRequest


class UpdateAgentProfilePath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")


class UpdateAgentProfileInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.UpdateAgentProfileRequest
    path: UpdateAgentProfilePath


class UpdateDefaultVoiceProfilePath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")


class UpdateDefaultVoiceProfileInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.UpdateDefaultVoiceProfileRequest
    path: UpdateDefaultVoiceProfilePath


class UpdateOAuthGrantPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    grant_id: str = Field(alias="grantId")


class UpdateOAuthGrantInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.UpdateOAuthGrantRequest
    path: UpdateOAuthGrantPath


class UpdateOrganizationPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")


class UpdateOrganizationInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.UpdateOrganizationRequest
    path: UpdateOrganizationPath


class UpdateOrganizationBillingDetailsPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")


class UpdateOrganizationBillingDetailsInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.UpdateOrganizationBillingDetailsRequest
    path: UpdateOrganizationBillingDetailsPath


class UpdateOrganizationMemberRolePath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")
    member_account_id: str = Field(alias="memberAccountId")


class UpdateOrganizationMemberRoleInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.UpdateOrganizationMemberRoleRequest
    path: UpdateOrganizationMemberRolePath


class UpdateOrganizationOauthClientPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")
    client_id: str = Field(alias="clientId")


class UpdateOrganizationOauthClientHeader(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    if_match: str = Field(alias="if-match")


class UpdateOrganizationOauthClientInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.UpdateOrganizationOauthClientRequest
    path: UpdateOrganizationOauthClientPath
    headers: UpdateOrganizationOauthClientHeader


class UpdateOrganizationSsoPolicyPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")


class UpdateOrganizationSsoPolicyInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.UpdateOrganizationSsoPolicyRequest
    path: UpdateOrganizationSsoPolicyPath


class UpdateProjectPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    project_id: str = Field(alias="projectId")


class UpdateProjectInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.UpdateProjectRequest
    path: UpdateProjectPath


class UpdateProjectApiKeyPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    api_key_id: str = Field(alias="apiKeyId")
    project_id: str = Field(alias="projectId")


class UpdateProjectApiKeyInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.UpdateProjectApiKeyRequest
    path: UpdateProjectApiKeyPath


class UpdateServiceIdentityPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    organization_id: str = Field(alias="organizationId")
    service_identity_id: str = Field(alias="serviceIdentityId")


class UpdateServiceIdentityInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.UpdateServiceIdentityRequest
    path: UpdateServiceIdentityPath


class UpdateSpacePath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    id: str = Field(alias="id")
    space_id: str = Field(alias="spaceId")


class UpdateSpaceQuery(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    actor_id: str | MISSING = Field(default=MISSING, alias="actorId")


class UpdateSpaceHeader(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    idempotency_key: str | MISSING = Field(default=MISSING, alias="Idempotency-Key")


class UpdateSpaceInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.UpdateSpaceRequest
    path: UpdateSpacePath
    query: UpdateSpaceQuery | None = None
    headers: UpdateSpaceHeader | None = None


class UpdateTenDlcBrandPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    brand_id: str = Field(alias="brandId")
    organization_id: str = Field(alias="organizationId")


class UpdateTenDlcBrandHeader(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    idempotency_key: str | MISSING = Field(default=MISSING, alias="Idempotency-Key")


class UpdateTenDlcBrandInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.UpdateTenDlcBrandRequest
    path: UpdateTenDlcBrandPath
    headers: UpdateTenDlcBrandHeader | None = None


class UpdateTenDlcCampaignPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    campaign_id: str = Field(alias="campaignId")
    organization_id: str = Field(alias="organizationId")


class UpdateTenDlcCampaignHeader(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    idempotency_key: str | MISSING = Field(default=MISSING, alias="Idempotency-Key")
    if_match: str = Field(alias="If-Match")


class UpdateTenDlcCampaignInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.UpdateTenDlcCampaignRequest
    path: UpdateTenDlcCampaignPath
    headers: UpdateTenDlcCampaignHeader


class UpdateVoiceProfilePath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    profile_id: str = Field(alias="profileId")
    project_id: str = Field(alias="projectId")


class UpdateVoiceProfileInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.UpdateVoiceProfileRequest
    path: UpdateVoiceProfilePath


class UpdateVoiceProfileInboundPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    profile_id: str = Field(alias="profileId")
    project_id: str = Field(alias="projectId")


class UpdateVoiceProfileInboundInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.UpdateVoiceProfileInboundRequest
    path: UpdateVoiceProfileInboundPath


class UpdateVoiceProfileOutboundAuthenticationPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    profile_id: str = Field(alias="profileId")
    project_id: str = Field(alias="projectId")


class UpdateVoiceProfileOutboundAuthenticationInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.UpdateVoiceProfileOutboundAuthenticationRequest
    path: UpdateVoiceProfileOutboundAuthenticationPath


class UpdateWebhookDestinationPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    destination_id: str = Field(alias="destinationId")
    project_id: str = Field(alias="projectId")


class UpdateWebhookDestinationInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.UpdateWebhookDestinationRequest
    path: UpdateWebhookDestinationPath


class UploadAttachmentPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    id: str = Field(alias="id")


class UploadAttachmentHeader(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    idempotency_key: str | MISSING = Field(default=MISSING, alias="Idempotency-Key")


class UploadAttachmentInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: UploadFile
    metadata: dict[str, Any] | None = None
    path: UploadAttachmentPath
    headers: UploadAttachmentHeader | None = None


class VerifyTenDlcBrandOtpPath(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    brand_id: str = Field(alias="brandId")
    organization_id: str = Field(alias="organizationId")


class VerifyTenDlcBrandOtpHeader(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    idempotency_key: str | MISSING = Field(default=MISSING, alias="Idempotency-Key")


class VerifyTenDlcBrandOtpInput(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)

    body: models.VerifyTenDlcBrandOtpRequest
    path: VerifyTenDlcBrandOtpPath
    headers: VerifyTenDlcBrandOtpHeader | None = None


_OP_ACCEPT_ORGANIZATION_INVITATION = OperationSpec(
    operation_id="acceptOrganizationInvitation",
    method="POST",
    path="/v1/organizations/invitations/accept",
    safe=False,
    idempotency_key_required=False,
    idempotent=True,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.AcceptOrganizationInvitationResponse),
    },
)

_OP_ADD_SPACE_PARTICIPANT = OperationSpec(
    operation_id="addSpaceParticipant",
    method="POST",
    path="/v1/projects/{id}/spaces/{spaceId}/participants",
    safe=False,
    idempotency_key_required=False,
    idempotent=True,
    request_media_type="application/json",
    accept_media_types=("application/problem+json",),
    success_responses={
        "202": None,
        "204": None,
    },
)

_OP_ASSIGN_SMS_LINE_CAMPAIGN = OperationSpec(
    operation_id="assignSmsLineCampaign",
    method="PUT",
    path="/v1/projects/{projectId}/platforms/sms/lines/{resourceId}/campaign",
    safe=False,
    idempotency_key_required=False,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.Operation),
        "202": TypeAdapter(models.Operation),
    },
)

_OP_ASSIGN_VOICE_LINE_PROFILE = OperationSpec(
    operation_id="assignVoiceLineProfile",
    method="PUT",
    path="/v1/projects/{projectId}/platforms/voice/lines/{resourceId}/profile",
    safe=False,
    idempotency_key_required=False,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.VoiceLineProfileAssignment),
    },
)

_OP_BATCH_UPDATE_VOICE_LINE_PROFILE_ASSIGNMENTS = OperationSpec(
    operation_id="batchUpdateVoiceLineProfileAssignments",
    method="POST",
    path="/v1/projects/{projectId}/platforms/voice/lines/profile-assignments/batch",
    safe=False,
    idempotency_key_required=False,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.BatchUpdateVoiceLineProfileAssignmentsResponse),
    },
)

_OP_CANCEL_OPERATION = OperationSpec(
    operation_id="cancelOperation",
    method="POST",
    path="/v1/projects/{projectId}/platforms/operations/{operationId}/cancel",
    safe=False,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.Operation),
    },
)

_OP_CANCEL_SSO_SUBSCRIPTION = OperationSpec(
    operation_id="cancelSsoSubscription",
    method="POST",
    path="/v1/organizations/{organizationId}/sso/subscription/cancel",
    safe=False,
    idempotency_key_required=False,
    idempotent=True,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "202": TypeAdapter(models.CancelSsoSubscriptionResponse),
    },
)

_OP_CHANGE_PROJECT_SUBSCRIPTION_PLAN = OperationSpec(
    operation_id="changeProjectSubscriptionPlan",
    method="POST",
    path="/v1/projects/{projectId}/billing/subscriptions/{subscriptionId}/change-plan",
    safe=False,
    idempotency_key_required=False,
    idempotent=True,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "202": TypeAdapter(models.BillingOperation),
    },
)

_OP_CHECK_ORGANIZATION_DELETION = OperationSpec(
    operation_id="checkOrganizationDeletion",
    method="GET",
    path="/v1/organizations/{organizationId}/deletion-check",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.CheckOrganizationDeletionResponse),
    },
)

_OP_CHECK_PROJECT_SLUG_AVAILABILITY = OperationSpec(
    operation_id="checkProjectSlugAvailability",
    method="GET",
    path="/v1/organizations/{organizationId}/projects/slug-availability",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.CheckProjectSlugAvailabilityResponse),
    },
)

_OP_CLOSE_ORGANIZATION = OperationSpec(
    operation_id="closeOrganization",
    method="DELETE",
    path="/v1/organizations/{organizationId}",
    safe=False,
    idempotency_key_required=False,
    request_media_type="application/json",
    accept_media_types=("application/problem+json",),
    success_responses={
        "204": None,
    },
)

_OP_COMMIT_ACCOUNT_PROFILE_PICTURE = OperationSpec(
    operation_id="commitAccountProfilePicture",
    method="PUT",
    path="/v1/account/profile-picture",
    safe=False,
    idempotency_key_required=False,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.Account),
    },
)

_OP_COMMIT_AGENT_PROFILE_AVATAR = OperationSpec(
    operation_id="commitAgentProfileAvatar",
    method="PUT",
    path="/v1/projects/{projectId}/agent-profile/avatar",
    safe=False,
    idempotency_key_required=False,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.AgentProfile),
    },
)

_OP_COMMIT_ORGANIZATION_AVATAR = OperationSpec(
    operation_id="commitOrganizationAvatar",
    method="POST",
    path="/v1/organizations/{organizationId}/avatar/commit",
    safe=False,
    idempotency_key_required=False,
    idempotent=True,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.CommitOrganizationAvatarResponse),
    },
)

_OP_CONFIGURE_VOICE_PROFILE_OUTBOUND = OperationSpec(
    operation_id="configureVoiceProfileOutbound",
    method="POST",
    path="/v1/projects/{projectId}/platforms/voice/profiles/{profileId}/outbound",
    safe=False,
    idempotency_key_required=False,
    idempotent=True,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.ConfigureVoiceProfileOutboundResponse),
        "201": TypeAdapter(models.ConfigureVoiceProfileOutboundResponse),
    },
)

_OP_CONNECT_EMAIL_DOMAIN = OperationSpec(
    operation_id="connectEmailDomain",
    method="POST",
    path="/v1/projects/{projectId}/platforms/email/domains",
    safe=False,
    idempotency_key_required=False,
    idempotent=True,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "202": TypeAdapter(models.Operation),
    },
)

_OP_CONNECT_TELEGRAM_BOT = OperationSpec(
    operation_id="connectTelegramBot",
    method="POST",
    path="/v1/projects/{projectId}/platforms/telegram/bots",
    safe=False,
    idempotency_key_required=False,
    idempotent=True,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "202": TypeAdapter(models.Operation),
    },
)

_OP_COUNT_FILTERED_VERIFICATION_CODES = OperationSpec(
    operation_id="countFilteredVerificationCodes",
    method="GET",
    path="/v1/projects/{projectId}/platforms/filtered-otp/count",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.FilteredVerificationCodeCount),
    },
)

_OP_COUNT_MESSAGES = OperationSpec(
    operation_id="countMessages",
    method="GET",
    path="/v1/projects/{id}/messages/count",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.CountMessagesResponse),
    },
)

_OP_COUNT_PROJECTS = OperationSpec(
    operation_id="countProjects",
    method="GET",
    path="/v1/organizations/{organizationId}/projects/count",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.ProjectCount),
    },
)

_OP_COUNT_RESOURCE_FILTERED_VERIFICATION_CODES = OperationSpec(
    operation_id="countResourceFilteredVerificationCodes",
    method="GET",
    path="/v1/projects/{projectId}/platforms/resources/{resourceId}/filtered-otp/count",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.FilteredVerificationCodeCount),
    },
)

_OP_COUNT_SPACES = OperationSpec(
    operation_id="countSpaces",
    method="GET",
    path="/v1/projects/{id}/spaces/count",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.SpaceCount),
    },
)

_OP_COUNT_USERS = OperationSpec(
    operation_id="countUsers",
    method="GET",
    path="/v1/projects/{id}/users/count",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.UserCount),
    },
)

_OP_CREATE_ACCOUNT_PROFILE_PICTURE_UPLOAD = OperationSpec(
    operation_id="createAccountProfilePictureUpload",
    method="POST",
    path="/v1/account/profile-picture/uploads",
    safe=False,
    idempotency_key_required=False,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "201": TypeAdapter(models.ProfilePictureUpload),
    },
)

_OP_CREATE_ACCOUNT_SERVICE_KEY = OperationSpec(
    operation_id="createAccountServiceKey",
    method="POST",
    path="/v1/account/service-keys",
    safe=False,
    idempotency_key_required=False,
    idempotent=True,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "201": TypeAdapter(models.CreateAccountServiceKeyResponse),
    },
)

_OP_CREATE_AGENT_PROFILE_AVATAR_UPLOAD = OperationSpec(
    operation_id="createAgentProfileAvatarUpload",
    method="POST",
    path="/v1/projects/{projectId}/agent-profile/avatar/uploads",
    safe=False,
    idempotency_key_required=False,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "201": TypeAdapter(models.AgentProfileAvatarUpload),
    },
)

_OP_CREATE_DEFAULT_VOICE_PROFILE = OperationSpec(
    operation_id="createDefaultVoiceProfile",
    method="PUT",
    path="/v1/projects/{projectId}/platforms/voice/profiles/default",
    safe=False,
    idempotency_key_required=False,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.VoiceProfile),
        "201": TypeAdapter(models.VoiceProfile),
    },
)

_OP_CREATE_ORGANIZATION = OperationSpec(
    operation_id="createOrganization",
    method="POST",
    path="/v1/organizations",
    safe=False,
    idempotency_key_required=False,
    idempotent=True,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "201": TypeAdapter(models.CreateOrganizationResponse),
    },
)

_OP_CREATE_ORGANIZATION_AVATAR_UPLOAD = OperationSpec(
    operation_id="createOrganizationAvatarUpload",
    method="POST",
    path="/v1/organizations/{organizationId}/avatar/uploads",
    safe=False,
    idempotency_key_required=False,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "201": TypeAdapter(models.CreateOrganizationAvatarUploadResponse),
    },
)

_OP_CREATE_ORGANIZATION_INVITATION = OperationSpec(
    operation_id="createOrganizationInvitation",
    method="POST",
    path="/v1/organizations/{organizationId}/invitations",
    safe=False,
    idempotency_key_required=False,
    idempotent=True,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "201": TypeAdapter(models.CreateOrganizationInvitationResponse),
    },
)

_OP_CREATE_ORGANIZATION_INVOICE_PAYMENT_SESSION = OperationSpec(
    operation_id="createOrganizationInvoicePaymentSession",
    method="POST",
    path="/v1/organizations/{organizationId}/billing/invoices/{invoiceId}/payment-sessions",
    safe=False,
    idempotency_key_required=False,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "201": TypeAdapter(models.BillingHostedSession),
    },
)

_OP_CREATE_ORGANIZATION_OAUTH_CLIENT = OperationSpec(
    operation_id="createOrganizationOauthClient",
    method="POST",
    path="/v1/organizations/{organizationId}/oauth/clients",
    safe=False,
    idempotency_key_required=False,
    idempotent=True,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.CreateOrganizationOauthClientResponse),
        "201": TypeAdapter(models.CreateOrganizationOauthClientCreatedResponse),
    },
)

_OP_CREATE_ORGANIZATION_PAYMENT_METHOD_SESSION = OperationSpec(
    operation_id="createOrganizationPaymentMethodSession",
    method="POST",
    path="/v1/organizations/{organizationId}/billing/payment-method/sessions",
    safe=False,
    idempotency_key_required=False,
    idempotent=True,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "201": TypeAdapter(models.BillingHostedSession),
    },
)

_OP_CREATE_ORGANIZATION_SSO_PORTAL_LINK = OperationSpec(
    operation_id="createOrganizationSsoPortalLink",
    method="POST",
    path="/v1/auth/organizations/{organizationId}/sso/portal",
    safe=False,
    idempotency_key_required=False,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.CreateOrganizationSsoPortalLinkResponse),
    },
)

_OP_CREATE_OR_GET_SPACE = OperationSpec(
    operation_id="createOrGetSpace",
    method="POST",
    path="/v1/projects/{id}/spaces",
    safe=False,
    idempotency_key_required=False,
    idempotent=True,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.PlatformSpace),
        "201": TypeAdapter(models.PlatformSpace),
        "202": None,
    },
)

_OP_CREATE_OR_GET_USER = OperationSpec(
    operation_id="createOrGetUser",
    method="POST",
    path="/v1/projects/{id}/users",
    safe=False,
    idempotency_key_required=False,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.PlatformUser),
        "201": TypeAdapter(models.PlatformUser),
    },
)

_OP_CREATE_PROJECT = OperationSpec(
    operation_id="createProject",
    method="POST",
    path="/v1/organizations/{organizationId}/projects",
    safe=False,
    idempotency_key_required=False,
    idempotent=True,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "201": TypeAdapter(models.Project),
        "202": TypeAdapter(models.Project),
    },
)

_OP_CREATE_PROJECT_API_KEY = OperationSpec(
    operation_id="createProjectApiKey",
    method="POST",
    path="/v1/projects/{projectId}/api-keys",
    safe=False,
    idempotency_key_required=False,
    idempotent=True,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "201": TypeAdapter(models.CreateProjectApiKeyResponse),
    },
)

_OP_CREATE_SERVICE_IDENTITY = OperationSpec(
    operation_id="createServiceIdentity",
    method="POST",
    path="/v1/organizations/{organizationId}/service-identities",
    safe=False,
    idempotency_key_required=False,
    idempotent=True,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.CreateServiceIdentityResponse),
    },
)

_OP_CREATE_SERVICE_IDENTITY_API_KEY = OperationSpec(
    operation_id="createServiceIdentityApiKey",
    method="POST",
    path="/v1/organizations/{organizationId}/service-identities/{serviceIdentityId}/credentials/api-keys",
    safe=False,
    idempotency_key_required=False,
    idempotent=True,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.CreateServiceIdentityApiKeyResponse),
        "201": TypeAdapter(models.CreateServiceIdentityApiKeyCreatedResponse),
    },
)

_OP_CREATE_SERVICE_IDENTITY_M2M_CLIENT = OperationSpec(
    operation_id="createServiceIdentityM2MClient",
    method="POST",
    path="/v1/organizations/{organizationId}/service-identities/{serviceIdentityId}/credentials/m2m-clients",
    safe=False,
    idempotency_key_required=False,
    idempotent=True,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.CreateServiceIdentityM2MClientResponse),
        "201": TypeAdapter(models.CreateServiceIdentityM2MClientCreatedResponse),
    },
)

_OP_CREATE_SHARED_LINE_ASSIGNMENT = OperationSpec(
    operation_id="createSharedLineAssignment",
    method="POST",
    path="/v1/projects/{projectId}/platforms/imessage/assignments",
    safe=False,
    idempotency_key_required=False,
    idempotent=True,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "201": TypeAdapter(models.SharedLineAssignment),
    },
)

_OP_CREATE_TEN_DLC_BRAND = OperationSpec(
    operation_id="createTenDlcBrand",
    method="POST",
    path="/v1/organizations/{organizationId}/ten-dlc/brands",
    safe=False,
    idempotency_key_required=False,
    idempotent=True,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "202": TypeAdapter(models.TenDlcBrand),
    },
)

_OP_CREATE_TEN_DLC_CAMPAIGN = OperationSpec(
    operation_id="createTenDlcCampaign",
    method="POST",
    path="/v1/organizations/{organizationId}/ten-dlc/brands/{brandId}/campaigns",
    safe=False,
    idempotency_key_required=False,
    idempotent=True,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "202": TypeAdapter(models.CreateTenDlcCampaignResponse),
    },
)

_OP_CREATE_VOICE_PROFILE = OperationSpec(
    operation_id="createVoiceProfile",
    method="POST",
    path="/v1/projects/{projectId}/platforms/voice/profiles",
    safe=False,
    idempotency_key_required=False,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "201": TypeAdapter(models.VoiceProfile),
    },
)

_OP_CREATE_WEBHOOK_DESTINATION = OperationSpec(
    operation_id="createWebhookDestination",
    method="POST",
    path="/v1/projects/{projectId}/webhooks/destinations",
    safe=False,
    idempotency_key_required=False,
    idempotent=True,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "201": TypeAdapter(models.CreateWebhookDestinationResponse),
    },
)

_OP_CREATE_WHATSAPP_SHARED_LINE_ASSIGNMENT = OperationSpec(
    operation_id="createWhatsappSharedLineAssignment",
    method="POST",
    path="/v1/projects/{projectId}/platforms/whatsapp/assignments",
    safe=False,
    idempotency_key_required=False,
    idempotent=True,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "201": TypeAdapter(models.SharedLineAssignment),
    },
)

_OP_CREATE_WHATSAPP_VOIP_SENDER = OperationSpec(
    operation_id="createWhatsappVoipSender",
    method="POST",
    path="/v1/projects/{projectId}/platforms/whatsapp-business/account/senders",
    safe=False,
    idempotency_key_required=False,
    idempotent=True,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "202": TypeAdapter(models.Operation),
    },
)

_OP_DELETE_ACCOUNT = OperationSpec(
    operation_id="deleteAccount",
    method="DELETE",
    path="/v1/account",
    safe=False,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.Account),
    },
)

_OP_DELETE_MESSAGE = OperationSpec(
    operation_id="deleteMessage",
    method="DELETE",
    path="/v1/projects/{id}/messages/{messageId}",
    safe=False,
    idempotency_key_required=False,
    accept_media_types=("application/problem+json",),
    success_responses={
        "202": None,
        "204": None,
    },
)

_OP_DELETE_ORGANIZATION_OAUTH_CLIENT = OperationSpec(
    operation_id="deleteOrganizationOauthClient",
    method="DELETE",
    path="/v1/organizations/{organizationId}/oauth/clients/{clientId}",
    safe=False,
    idempotency_key_required=False,
    accept_media_types=("application/problem+json",),
    success_responses={
        "204": None,
    },
)

_OP_DELETE_PROJECT = OperationSpec(
    operation_id="deleteProject",
    method="DELETE",
    path="/v1/projects/{projectId}",
    safe=False,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.Project),
    },
)

_OP_DELETE_SERVICE_IDENTITY_CREDENTIAL = OperationSpec(
    operation_id="deleteServiceIdentityCredential",
    method="DELETE",
    path="/v1/organizations/{organizationId}/service-identities/{serviceIdentityId}/credentials/{credentialId}",
    safe=False,
    idempotency_key_required=False,
    accept_media_types=("application/problem+json",),
    success_responses={
        "204": None,
    },
)

_OP_DELETE_TEN_DLC_BRAND = OperationSpec(
    operation_id="deleteTenDlcBrand",
    method="DELETE",
    path="/v1/organizations/{organizationId}/ten-dlc/brands/{brandId}",
    safe=False,
    idempotency_key_required=False,
    accept_media_types=("application/problem+json",),
    success_responses={
        "204": None,
    },
)

_OP_DELETE_VOICE_PROFILE = OperationSpec(
    operation_id="deleteVoiceProfile",
    method="DELETE",
    path="/v1/projects/{projectId}/platforms/voice/profiles/{profileId}",
    safe=False,
    idempotency_key_required=False,
    accept_media_types=("application/problem+json",),
    success_responses={
        "204": None,
    },
)

_OP_DELETE_VOICE_PROFILE_INBOUND = OperationSpec(
    operation_id="deleteVoiceProfileInbound",
    method="DELETE",
    path="/v1/projects/{projectId}/platforms/voice/profiles/{profileId}/inbound",
    safe=False,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.VoiceProfileInboundConfiguration),
    },
)

_OP_DELETE_VOICE_PROFILE_OUTBOUND = OperationSpec(
    operation_id="deleteVoiceProfileOutbound",
    method="DELETE",
    path="/v1/projects/{projectId}/platforms/voice/profiles/{profileId}/outbound",
    safe=False,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.DeleteVoiceProfileOutboundResponse),
    },
)

_OP_DELETE_WEBHOOK_DESTINATION = OperationSpec(
    operation_id="deleteWebhookDestination",
    method="DELETE",
    path="/v1/projects/{projectId}/webhooks/destinations/{destinationId}",
    safe=False,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.WebhookDestination),
    },
)

_OP_DEVICE_AUTHORIZE = OperationSpec(
    operation_id="deviceAuthorize",
    method="POST",
    path="/v1/auth/device/code",
    safe=False,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.DeviceAuthorizeResponse),
    },
)

_OP_DEVICE_TOKEN = OperationSpec(
    operation_id="deviceToken",
    method="POST",
    path="/v1/auth/device/token",
    safe=False,
    idempotency_key_required=False,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.DeviceTokenResponse),
    },
)

_OP_DISABLE_ORGANIZATION_SSO = OperationSpec(
    operation_id="disableOrganizationSso",
    method="POST",
    path="/v1/auth/organizations/{organizationId}/sso/disable",
    safe=False,
    idempotency_key_required=False,
    idempotent=True,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.OrganizationSsoConfiguration),
    },
)

_OP_DISCONNECT_WHATSAPP_BUSINESS_ACCOUNT = OperationSpec(
    operation_id="disconnectWhatsappBusinessAccount",
    method="DELETE",
    path="/v1/projects/{projectId}/platforms/whatsapp-business/account",
    safe=False,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.Operation),
        "202": TypeAdapter(models.Operation),
    },
)

_OP_DOWNLOAD_ATTACHMENT = OperationSpec(
    operation_id="downloadAttachment",
    method="GET",
    path="/v1/projects/{id}/attachments/{attachmentId}/content",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "*/*",
        "application/problem+json",
    ),
    success_responses={
        "200": bytes,
    },
)

_OP_GET_ACCOUNT = OperationSpec(
    operation_id="getAccount",
    method="GET",
    path="/v1/account",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.Account),
    },
)

_OP_GET_AGENT_PROFILE = OperationSpec(
    operation_id="getAgentProfile",
    method="GET",
    path="/v1/projects/{projectId}/agent-profile",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.AgentProfile),
    },
)

_OP_GET_ATTACHMENT = OperationSpec(
    operation_id="getAttachment",
    method="GET",
    path="/v1/projects/{id}/attachments/{attachmentId}",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.Attachment),
    },
)

_OP_GET_BILLING_PLAN = OperationSpec(
    operation_id="getBillingPlan",
    method="GET",
    path="/v1/billing/plans/{planId}",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.BillingPlan),
    },
)

_OP_GET_CURRENT_ORGANIZATION = OperationSpec(
    operation_id="getCurrentOrganization",
    method="GET",
    path="/v1/organizations/current",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.GetCurrentOrganizationResponse),
    },
)

_OP_GET_DEFAULT_VOICE_PROFILE = OperationSpec(
    operation_id="getDefaultVoiceProfile",
    method="GET",
    path="/v1/projects/{projectId}/platforms/voice/profiles/default",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.VoiceProfile),
    },
)

_OP_GET_DEVELOPER_OTEL_QUERY_SCHEMA = OperationSpec(
    operation_id="getDeveloperOtelQuerySchema",
    method="GET",
    path="/v1/projects/{projectId}/developer/otel/query",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.GetDeveloperOtelQuerySchemaResponse),
    },
)

_OP_GET_DEVELOPER_TRACE = OperationSpec(
    operation_id="getDeveloperTrace",
    method="GET",
    path="/v1/projects/{projectId}/developer/otel/traces/{traceId}",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.GetDeveloperTraceResponse),
    },
)

_OP_GET_EMAIL_DELIVERY_METRICS = OperationSpec(
    operation_id="getEmailDeliveryMetrics",
    method="GET",
    path="/v1/projects/{projectId}/platforms/email/metrics",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.EmailDeliveryMetrics),
    },
)

_OP_GET_EMAIL_SENDING_POLICIES = OperationSpec(
    operation_id="getEmailSendingPolicies",
    method="GET",
    path="/v1/projects/{projectId}/platforms/email/sending-policy",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.EmailSendingPolicies),
    },
)

_OP_GET_EVENT_QUERY_SCHEMA = OperationSpec(
    operation_id="getEventQuerySchema",
    method="GET",
    path="/v1/projects/{projectId}/events/query",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.GetEventQuerySchemaResponse),
    },
)

_OP_GET_EVENT_TYPE_SCHEMA = OperationSpec(
    operation_id="getEventTypeSchema",
    method="GET",
    path="/v1/event-types/{eventType}/schema",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/schema+json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.WebhookEventSchema),
    },
)

_OP_GET_IMESSAGE_PROFILE_SHARING = OperationSpec(
    operation_id="getImessageProfileSharing",
    method="GET",
    path="/v1/projects/{projectId}/platforms/imessage/profile-sharing",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.ImessageProfileSharing),
    },
)

_OP_GET_MESSAGE = OperationSpec(
    operation_id="getMessage",
    method="GET",
    path="/v1/projects/{id}/messages/{messageId}",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.PlatformMessage),
        "304": None,
    },
)

_OP_GET_OAUTH_GRANT = OperationSpec(
    operation_id="getOAuthGrant",
    method="GET",
    path="/v1/account/oauth/grants/{grantId}",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.OAuthGrant),
    },
)

_OP_GET_OPERATION = OperationSpec(
    operation_id="getOperation",
    method="GET",
    path="/v1/projects/{projectId}/platforms/operations/{operationId}",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.GetOperationResponse),
    },
)

_OP_GET_ORGANIZATION = OperationSpec(
    operation_id="getOrganization",
    method="GET",
    path="/v1/organizations/{organizationId}",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.GetOrganizationResponse),
    },
)

_OP_GET_ORGANIZATION_BILLING_ACCOUNT = OperationSpec(
    operation_id="getOrganizationBillingAccount",
    method="GET",
    path="/v1/organizations/{organizationId}/billing/account",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.OrganizationBillingAccount),
    },
)

_OP_GET_ORGANIZATION_BILLING_CONTACT = OperationSpec(
    operation_id="getOrganizationBillingContact",
    method="GET",
    path="/v1/organizations/{organizationId}/billing/contact",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.BillingContact),
    },
)

_OP_GET_ORGANIZATION_BILLING_CURRENT_PERIOD = OperationSpec(
    operation_id="getOrganizationBillingCurrentPeriod",
    method="GET",
    path="/v1/organizations/{organizationId}/billing/current-period",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.OrganizationBillingPeriod),
    },
)

_OP_GET_ORGANIZATION_BILLING_DETAILS = OperationSpec(
    operation_id="getOrganizationBillingDetails",
    method="GET",
    path="/v1/organizations/{organizationId}/billing/details",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.BillingDetails),
    },
)

_OP_GET_ORGANIZATION_BILLING_OPERATION = OperationSpec(
    operation_id="getOrganizationBillingOperation",
    method="GET",
    path="/v1/organizations/{organizationId}/billing/operations/{operationId}",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.BillingOperation),
    },
)

_OP_GET_ORGANIZATION_CONNECTION_STATUS = OperationSpec(
    operation_id="getOrganizationConnectionStatus",
    method="GET",
    path="/v1/auth/organizations/{organizationId}/connection-status",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.OrganizationConnectionStatus),
    },
)

_OP_GET_ORGANIZATION_CREDIT = OperationSpec(
    operation_id="getOrganizationCredit",
    method="GET",
    path="/v1/organizations/{organizationId}/billing/credit",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.OrganizationBillingCredit),
    },
)

_OP_GET_ORGANIZATION_INVOICE = OperationSpec(
    operation_id="getOrganizationInvoice",
    method="GET",
    path="/v1/organizations/{organizationId}/billing/invoices/{invoiceId}",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.BillingInvoice),
    },
)

_OP_GET_ORGANIZATION_OAUTH_CLIENT = OperationSpec(
    operation_id="getOrganizationOauthClient",
    method="GET",
    path="/v1/organizations/{organizationId}/oauth/clients/{clientId}",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.GetOrganizationOauthClientResponse),
    },
)

_OP_GET_ORGANIZATION_PAYMENT_METHOD = OperationSpec(
    operation_id="getOrganizationPaymentMethod",
    method="GET",
    path="/v1/organizations/{organizationId}/billing/payment-method",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.OrganizationBillingPaymentMethod),
    },
)

_OP_GET_ORGANIZATION_SSO_CONFIGURATION = OperationSpec(
    operation_id="getOrganizationSsoConfiguration",
    method="GET",
    path="/v1/auth/organizations/{organizationId}/sso",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.OrganizationSsoConfiguration),
    },
)

_OP_GET_ORGANIZATION_SUBSCRIPTION = OperationSpec(
    operation_id="getOrganizationSubscription",
    method="GET",
    path="/v1/organizations/{organizationId}/billing/subscription",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.BillingSubscription),
    },
)

_OP_GET_PROJECT = OperationSpec(
    operation_id="getProject",
    method="GET",
    path="/v1/projects/{projectId}",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.Project),
    },
)

_OP_GET_PROJECT_API_KEY = OperationSpec(
    operation_id="getProjectApiKey",
    method="GET",
    path="/v1/projects/{projectId}/api-keys/{apiKeyId}",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.ApiKey),
    },
)

_OP_GET_PROJECT_BILLING_OPERATION = OperationSpec(
    operation_id="getProjectBillingOperation",
    method="GET",
    path="/v1/projects/{projectId}/billing/operations/{operationId}",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.BillingOperation),
    },
)

_OP_GET_PROJECT_BILLING_USAGE = OperationSpec(
    operation_id="getProjectBillingUsage",
    method="GET",
    path="/v1/projects/{projectId}/billing/usage",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.GetProjectBillingUsageResponse),
    },
)

_OP_GET_PROJECT_CLOSURE_STATUS = OperationSpec(
    operation_id="getProjectClosureStatus",
    method="GET",
    path="/v1/organizations/{organizationId}/projects/closure-status",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.GetProjectClosureStatusResponse),
    },
)

_OP_GET_PROJECT_IMESSAGE_PLATFORM = OperationSpec(
    operation_id="getProjectImessagePlatform",
    method="GET",
    path="/v1/projects/{projectId}/platforms/imessage",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.ProjectPlatformSettings),
    },
)

_OP_GET_PROJECT_SUBSCRIPTION = OperationSpec(
    operation_id="getProjectSubscription",
    method="GET",
    path="/v1/projects/{projectId}/billing/subscriptions/{subscriptionId}",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.BillingSubscription),
    },
)

_OP_GET_PROJECT_WHATSAPP_PLATFORM = OperationSpec(
    operation_id="getProjectWhatsappPlatform",
    method="GET",
    path="/v1/projects/{projectId}/platforms/whatsapp",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.ProjectPlatformSettings),
    },
)

_OP_GET_RESOURCE = OperationSpec(
    operation_id="getResource",
    method="GET",
    path="/v1/projects/{projectId}/platforms/resources/{resourceId}",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.Resource),
    },
)

_OP_GET_SERVICE_IDENTITY = OperationSpec(
    operation_id="getServiceIdentity",
    method="GET",
    path="/v1/organizations/{organizationId}/service-identities/{serviceIdentityId}",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.GetServiceIdentityResponse),
    },
)

_OP_GET_SERVICE_IDENTITY_CREDENTIAL = OperationSpec(
    operation_id="getServiceIdentityCredential",
    method="GET",
    path="/v1/organizations/{organizationId}/service-identities/{serviceIdentityId}/credentials/{credentialId}",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.GetServiceIdentityCredentialResponse),
    },
)

_OP_GET_SHARED_LINE_ASSIGNMENT = OperationSpec(
    operation_id="getSharedLineAssignment",
    method="GET",
    path="/v1/projects/{projectId}/platforms/imessage/assignments/{assignmentId}",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.SharedLineAssignment),
    },
)

_OP_GET_SMS_LINE_CAMPAIGN_ASSIGNMENT = OperationSpec(
    operation_id="getSmsLineCampaignAssignment",
    method="GET",
    path="/v1/projects/{projectId}/platforms/sms/lines/{resourceId}/campaign",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.GetSmsLineCampaignAssignmentResponse),
    },
)

_OP_GET_SPACE = OperationSpec(
    operation_id="getSpace",
    method="GET",
    path="/v1/projects/{id}/spaces/{spaceId}",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.PlatformSpace),
        "304": None,
    },
)

_OP_GET_SPACE_PARTICIPANT = OperationSpec(
    operation_id="getSpaceParticipant",
    method="GET",
    path="/v1/projects/{id}/spaces/{spaceId}/participants/{userId}",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.PlatformUser),
        "304": None,
    },
)

_OP_GET_SSO_SUBSCRIPTION = OperationSpec(
    operation_id="getSsoSubscription",
    method="GET",
    path="/v1/organizations/{organizationId}/sso/subscription",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.GetSsoSubscriptionResponse),
    },
)

_OP_GET_TEN_DLC_BRAND = OperationSpec(
    operation_id="getTenDlcBrand",
    method="GET",
    path="/v1/organizations/{organizationId}/ten-dlc/brands/{brandId}",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.TenDlcBrand),
    },
)

_OP_GET_TEN_DLC_BRAND_OTP = OperationSpec(
    operation_id="getTenDlcBrandOtp",
    method="GET",
    path="/v1/organizations/{organizationId}/ten-dlc/brands/{brandId}/otp",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.TenDlcBrandOtp),
    },
)

_OP_GET_TEN_DLC_CAMPAIGN = OperationSpec(
    operation_id="getTenDlcCampaign",
    method="GET",
    path="/v1/organizations/{organizationId}/ten-dlc/campaigns/{campaignId}",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.TenDlcCampaign),
    },
)

_OP_GET_TEN_DLC_CAMPAIGN_FEES = OperationSpec(
    operation_id="getTenDlcCampaignFees",
    method="GET",
    path="/v1/organizations/{organizationId}/ten-dlc/fees",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.GetTenDlcCampaignFeesResponse),
    },
)

_OP_GET_USER = OperationSpec(
    operation_id="getUser",
    method="GET",
    path="/v1/projects/{id}/users/{userId}",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.PlatformUser),
        "304": None,
    },
)

_OP_GET_VOICE_LINE_PROFILE_ASSIGNMENT = OperationSpec(
    operation_id="getVoiceLineProfileAssignment",
    method="GET",
    path="/v1/projects/{projectId}/platforms/voice/lines/{resourceId}/profile",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.VoiceLineProfileAssignment),
    },
)

_OP_GET_VOICE_PROFILE = OperationSpec(
    operation_id="getVoiceProfile",
    method="GET",
    path="/v1/projects/{projectId}/platforms/voice/profiles/{profileId}",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.VoiceProfile),
    },
)

_OP_GET_WEBHOOK_DESTINATION = OperationSpec(
    operation_id="getWebhookDestination",
    method="GET",
    path="/v1/projects/{projectId}/webhooks/destinations/{destinationId}",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.WebhookDestination),
    },
)

_OP_GET_WEBHOOK_EVENT_SCHEMA = OperationSpec(
    operation_id="getWebhookEventSchema",
    method="GET",
    path="/v1/projects/{projectId}/webhooks/event-types/{eventType}/schema",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/schema+json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.WebhookEventSchema),
    },
)

_OP_GET_WHATSAPP_BUSINESS_ACCOUNT = OperationSpec(
    operation_id="getWhatsappBusinessAccount",
    method="GET",
    path="/v1/projects/{projectId}/platforms/whatsapp-business/account",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.WhatsappBusinessAccount),
    },
)

_OP_GET_WHATSAPP_BUSINESS_VERIFICATION_CODE = OperationSpec(
    operation_id="getWhatsappBusinessVerificationCode",
    method="GET",
    path="/v1/projects/{projectId}/platforms/whatsapp-business/numbers/{resourceId}/verification-code",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.GetWhatsappBusinessVerificationCodeResponse),
    },
)

_OP_GET_WHATSAPP_SHARED_LINE_ASSIGNMENT = OperationSpec(
    operation_id="getWhatsappSharedLineAssignment",
    method="GET",
    path="/v1/projects/{projectId}/platforms/whatsapp/assignments/{assignmentId}",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.SharedLineAssignment),
    },
)

_OP_LEAVE_ORGANIZATION = OperationSpec(
    operation_id="leaveOrganization",
    method="POST",
    path="/v1/organizations/{organizationId}/leave",
    safe=False,
    idempotency_key_required=False,
    idempotent=True,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.LeaveOrganizationResponse),
    },
)

_OP_LIST_ACCOUNT_SERVICE_KEYS = OperationSpec(
    operation_id="listAccountServiceKeys",
    method="GET",
    path="/v1/account/service-keys",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.ListAccountServiceKeysResponse),
    },
)

_OP_LIST_ATTACHMENTS = OperationSpec(
    operation_id="listAttachments",
    method="GET",
    path="/v1/projects/{id}/attachments",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.AttachmentPage),
    },
)

_OP_LIST_BILLING_PLANS = OperationSpec(
    operation_id="listBillingPlans",
    method="GET",
    path="/v1/billing/plans",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.ListBillingPlansResponse),
    },
)

_OP_LIST_DEVELOPER_OTEL_LOGS = OperationSpec(
    operation_id="listDeveloperOtelLogs",
    method="GET",
    path="/v1/projects/{projectId}/developer/otel/logs",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.ListDeveloperOtelLogsResponse),
    },
)

_OP_LIST_DEVELOPER_TRACES = OperationSpec(
    operation_id="listDeveloperTraces",
    method="GET",
    path="/v1/projects/{projectId}/developer/otel/traces",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.ListDeveloperTracesResponse),
    },
)

_OP_LIST_EMAIL_RECOMMENDATIONS = OperationSpec(
    operation_id="listEmailRecommendations",
    method="GET",
    path="/v1/projects/{projectId}/platforms/email/recommendations",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.EmailRecommendations),
    },
)

_OP_LIST_EVENT_TYPES = OperationSpec(
    operation_id="listEventTypes",
    method="GET",
    path="/v1/event-types",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.ListEventTypesResponse),
    },
)

_OP_LIST_FILTERED_VERIFICATION_CODES = OperationSpec(
    operation_id="listFilteredVerificationCodes",
    method="GET",
    path="/v1/projects/{projectId}/platforms/filtered-otp",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.FilteredVerificationCodePage),
    },
)

_OP_LIST_MESSAGES = OperationSpec(
    operation_id="listMessages",
    method="GET",
    path="/v1/projects/{id}/messages",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.MessagePage),
    },
)

_OP_LIST_NUMBER_AREA_CODES = OperationSpec(
    operation_id="listNumberAreaCodes",
    method="GET",
    path="/v1/projects/{projectId}/platforms/sms/numbers/area-codes",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.ListNumberAreaCodesResponse),
    },
)

_OP_LIST_NUMBER_COUNTRIES = OperationSpec(
    operation_id="listNumberCountries",
    method="GET",
    path="/v1/projects/{projectId}/platforms/sms/numbers/countries",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.ListNumberCountriesResponse),
    },
)

_OP_LIST_OAUTH_GRANTS = OperationSpec(
    operation_id="listOAuthGrants",
    method="GET",
    path="/v1/account/oauth/grants",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.ListOAuthGrantsResponse),
    },
)

_OP_LIST_OAUTH_SCOPES = OperationSpec(
    operation_id="listOAuthScopes",
    method="GET",
    path="/v1/auth/oauth/scopes",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.ListOAuthScopesResponse),
    },
)

_OP_LIST_OPERATIONS = OperationSpec(
    operation_id="listOperations",
    method="GET",
    path="/v1/projects/{projectId}/platforms/operations",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.OperationPage),
    },
)

_OP_LIST_ORGANIZATION_CREDIT_TRANSACTIONS = OperationSpec(
    operation_id="listOrganizationCreditTransactions",
    method="GET",
    path="/v1/organizations/{organizationId}/billing/credit-transactions",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.ListOrganizationCreditTransactionsResponse),
    },
)

_OP_LIST_ORGANIZATION_INVITATIONS = OperationSpec(
    operation_id="listOrganizationInvitations",
    method="GET",
    path="/v1/organizations/{organizationId}/invitations",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.ListOrganizationInvitationsResponse),
    },
)

_OP_LIST_ORGANIZATION_INVOICES = OperationSpec(
    operation_id="listOrganizationInvoices",
    method="GET",
    path="/v1/organizations/{organizationId}/billing/invoices",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.ListOrganizationInvoicesResponse),
    },
)

_OP_LIST_ORGANIZATION_MEMBERS = OperationSpec(
    operation_id="listOrganizationMembers",
    method="GET",
    path="/v1/organizations/{organizationId}/members",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.ListOrganizationMembersResponse),
    },
)

_OP_LIST_ORGANIZATION_OAUTH_CLIENTS = OperationSpec(
    operation_id="listOrganizationOauthClients",
    method="GET",
    path="/v1/organizations/{organizationId}/oauth/clients",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.ListOrganizationOauthClientsResponse),
    },
)

_OP_LIST_ORGANIZATION_PAYMENT_ACTIONS = OperationSpec(
    operation_id="listOrganizationPaymentActions",
    method="GET",
    path="/v1/organizations/{organizationId}/billing/payment-actions",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.ListOrganizationPaymentActionsResponse),
    },
)

_OP_LIST_ORGANIZATIONS = OperationSpec(
    operation_id="listOrganizations",
    method="GET",
    path="/v1/organizations",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.ListOrganizationsResponse),
    },
)

_OP_LIST_PROJECT_API_KEYS = OperationSpec(
    operation_id="listProjectApiKeys",
    method="GET",
    path="/v1/projects/{projectId}/api-keys",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.ListProjectApiKeysResponse),
    },
)

_OP_LIST_PROJECT_PLATFORMS = OperationSpec(
    operation_id="listProjectPlatforms",
    method="GET",
    path="/v1/projects/{projectId}/platforms",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.ListProjectPlatformsResponse),
    },
)

_OP_LIST_PROJECTS = OperationSpec(
    operation_id="listProjects",
    method="GET",
    path="/v1/organizations/{organizationId}/projects",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.ProjectPage),
    },
)

_OP_LIST_PROJECT_SUBSCRIPTIONS = OperationSpec(
    operation_id="listProjectSubscriptions",
    method="GET",
    path="/v1/projects/{projectId}/billing/subscriptions",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.ListProjectSubscriptionsResponse),
    },
)

_OP_LIST_RESOURCE_FILTERED_VERIFICATION_CODES = OperationSpec(
    operation_id="listResourceFilteredVerificationCodes",
    method="GET",
    path="/v1/projects/{projectId}/platforms/resources/{resourceId}/filtered-otp",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.FilteredVerificationCodePage),
    },
)

_OP_LIST_RESOURCES = OperationSpec(
    operation_id="listResources",
    method="GET",
    path="/v1/projects/{projectId}/platforms/resources",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.ResourcePage),
    },
)

_OP_LIST_SERVICE_IDENTITIES = OperationSpec(
    operation_id="listServiceIdentities",
    method="GET",
    path="/v1/organizations/{organizationId}/service-identities",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.ListServiceIdentitiesResponse),
    },
)

_OP_LIST_SERVICE_IDENTITY_CREDENTIALS = OperationSpec(
    operation_id="listServiceIdentityCredentials",
    method="GET",
    path="/v1/organizations/{organizationId}/service-identities/{serviceIdentityId}/credentials",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.ListServiceIdentityCredentialsResponse),
    },
)

_OP_LIST_SERVICE_IDENTITY_PERMISSIONS = OperationSpec(
    operation_id="listServiceIdentityPermissions",
    method="GET",
    path="/v1/organizations/{organizationId}/service-identities/permissions",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.ListServiceIdentityPermissionsResponse),
    },
)

_OP_LIST_SHARED_LINE_ASSIGNMENTS = OperationSpec(
    operation_id="listSharedLineAssignments",
    method="GET",
    path="/v1/projects/{projectId}/platforms/imessage/assignments",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.SharedLineAssignmentPage),
    },
)

_OP_LIST_SPACES = OperationSpec(
    operation_id="listSpaces",
    method="GET",
    path="/v1/projects/{id}/spaces",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.SpacePage),
    },
)

_OP_LIST_TEN_DLC_BRANDS = OperationSpec(
    operation_id="listTenDlcBrands",
    method="GET",
    path="/v1/organizations/{organizationId}/ten-dlc/brands",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.ListTenDlcBrandsResponse),
    },
)

_OP_LIST_TEN_DLC_CAMPAIGN_REVIEW_HISTORY = OperationSpec(
    operation_id="listTenDlcCampaignReviewHistory",
    method="GET",
    path="/v1/organizations/{organizationId}/ten-dlc/campaigns/{campaignId}/review-history",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.ListTenDlcCampaignReviewHistoryResponse),
    },
)

_OP_LIST_TEN_DLC_CAMPAIGNS = OperationSpec(
    operation_id="listTenDlcCampaigns",
    method="GET",
    path="/v1/organizations/{organizationId}/ten-dlc/campaigns",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.ListTenDlcCampaignsResponse),
    },
)

_OP_LIST_TEN_DLC_CAMPAIGN_USE_CASES = OperationSpec(
    operation_id="listTenDlcCampaignUseCases",
    method="GET",
    path="/v1/organizations/{organizationId}/ten-dlc/campaign-use-cases",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.ListTenDlcCampaignUseCasesResponse),
    },
)

_OP_LIST_USERS = OperationSpec(
    operation_id="listUsers",
    method="GET",
    path="/v1/projects/{id}/users",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.UserPage),
    },
)

_OP_LIST_VOICE_PROFILES = OperationSpec(
    operation_id="listVoiceProfiles",
    method="GET",
    path="/v1/projects/{projectId}/platforms/voice/profiles",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.VoiceProfilePage),
    },
)

_OP_LIST_WEBHOOK_API_VERSIONS = OperationSpec(
    operation_id="listWebhookApiVersions",
    method="GET",
    path="/v1/projects/{projectId}/webhooks/api-versions",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.ListWebhookApiVersionsResponse),
    },
)

_OP_LIST_WEBHOOK_DESTINATIONS = OperationSpec(
    operation_id="listWebhookDestinations",
    method="GET",
    path="/v1/projects/{projectId}/webhooks/destinations",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.WebhookDestinationPage),
    },
)

_OP_LIST_WEBHOOK_EGRESS_ADDRESSES = OperationSpec(
    operation_id="listWebhookEgressAddresses",
    method="GET",
    path="/v1/projects/{projectId}/webhooks/egress-addresses",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.ListWebhookEgressAddressesResponse),
    },
)

_OP_LIST_WEBHOOK_EVENT_TYPES = OperationSpec(
    operation_id="listWebhookEventTypes",
    method="GET",
    path="/v1/projects/{projectId}/webhooks/event-types",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.ListWebhookEventTypesResponse),
    },
)

_OP_LIST_WHATSAPP_ACCOUNT_PHONE_NUMBERS = OperationSpec(
    operation_id="listWhatsappAccountPhoneNumbers",
    method="GET",
    path="/v1/projects/{projectId}/platforms/whatsapp-business/account/phone-numbers",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.ListWhatsappAccountPhoneNumbersResponse),
    },
)

_OP_LIST_WHATSAPP_SHARED_LINE_ASSIGNMENTS = OperationSpec(
    operation_id="listWhatsappSharedLineAssignments",
    method="GET",
    path="/v1/projects/{projectId}/platforms/whatsapp/assignments",
    safe=True,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.SharedLineAssignmentPage),
    },
)

_OP_MARK_SPACE_READ = OperationSpec(
    operation_id="markSpaceRead",
    method="POST",
    path="/v1/projects/{id}/spaces/{spaceId}/read",
    safe=False,
    idempotency_key_required=False,
    idempotent=True,
    accept_media_types=("application/problem+json",),
    success_responses={
        "202": None,
        "204": None,
    },
)

_OP_PREVIEW_ORGANIZATION_BILLING_CHANGE = OperationSpec(
    operation_id="previewOrganizationBillingChange",
    method="POST",
    path="/v1/organizations/{organizationId}/billing/preview",
    safe=False,
    idempotency_key_required=False,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.BillingChangePreview),
    },
)

_OP_PREVIEW_ORGANIZATION_INVITATION = OperationSpec(
    operation_id="previewOrganizationInvitation",
    method="POST",
    path="/v1/organizations/invitations/preview",
    safe=False,
    idempotency_key_required=False,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.PreviewOrganizationInvitationResponse),
    },
)

_OP_PREVIEW_PROJECT_BILLING_CHANGE = OperationSpec(
    operation_id="previewProjectBillingChange",
    method="POST",
    path="/v1/projects/{projectId}/billing/preview",
    safe=False,
    idempotency_key_required=False,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.BillingChangePreview),
    },
)

_OP_PROVISION_IMESSAGE_DEDICATED_LINE = OperationSpec(
    operation_id="provisionImessageDedicatedLine",
    method="POST",
    path="/v1/projects/{projectId}/platforms/imessage/dedicated",
    safe=False,
    idempotency_key_required=False,
    idempotent=True,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "202": TypeAdapter(models.Operation),
    },
)

_OP_PROVISION_WHATSAPP_DEDICATED_LINE = OperationSpec(
    operation_id="provisionWhatsappDedicatedLine",
    method="POST",
    path="/v1/projects/{projectId}/platforms/whatsapp/dedicated",
    safe=False,
    idempotency_key_required=False,
    idempotent=True,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "202": TypeAdapter(models.Operation),
    },
)

_OP_PURCHASE_SMS_NUMBER = OperationSpec(
    operation_id="purchaseSmsNumber",
    method="POST",
    path="/v1/projects/{projectId}/platforms/sms/numbers",
    safe=False,
    idempotency_key_required=False,
    idempotent=True,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "202": TypeAdapter(models.Operation),
    },
)

_OP_QUERY_DEVELOPER_OTEL = OperationSpec(
    operation_id="queryDeveloperOtel",
    method="POST",
    path="/v1/projects/{projectId}/developer/otel/query",
    safe=False,
    idempotency_key_required=False,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.QueryDeveloperOtelResponse),
    },
)

_OP_QUERY_EVENTS = OperationSpec(
    operation_id="queryEvents",
    method="POST",
    path="/v1/projects/{projectId}/events/query",
    safe=False,
    idempotency_key_required=False,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.QueryEventsResponse),
    },
)

_OP_REFRESH_ORGANIZATION_SSO_CONNECTION = OperationSpec(
    operation_id="refreshOrganizationSsoConnection",
    method="POST",
    path="/v1/auth/organizations/{organizationId}/sso/refresh",
    safe=False,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.OrganizationSsoConfiguration),
    },
)

_OP_RELEASE_IMESSAGE_DEDICATED_LINE = OperationSpec(
    operation_id="releaseImessageDedicatedLine",
    method="DELETE",
    path="/v1/projects/{projectId}/platforms/imessage/dedicated/{resourceId}",
    safe=False,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.Operation),
        "202": TypeAdapter(models.Operation),
    },
)

_OP_RELEASE_RESOURCE = OperationSpec(
    operation_id="releaseResource",
    method="DELETE",
    path="/v1/projects/{projectId}/platforms/resources/{resourceId}",
    safe=False,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.Operation),
        "202": TypeAdapter(models.Operation),
    },
)

_OP_RELEASE_SHARED_LINE_ASSIGNMENT = OperationSpec(
    operation_id="releaseSharedLineAssignment",
    method="DELETE",
    path="/v1/projects/{projectId}/platforms/imessage/assignments/{assignmentId}",
    safe=False,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.SharedLineAssignment),
    },
)

_OP_RELEASE_WHATSAPP_DEDICATED_LINE = OperationSpec(
    operation_id="releaseWhatsappDedicatedLine",
    method="DELETE",
    path="/v1/projects/{projectId}/platforms/whatsapp/dedicated/{resourceId}",
    safe=False,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.Operation),
        "202": TypeAdapter(models.Operation),
    },
)

_OP_RELEASE_WHATSAPP_SHARED_LINE_ASSIGNMENT = OperationSpec(
    operation_id="releaseWhatsappSharedLineAssignment",
    method="DELETE",
    path="/v1/projects/{projectId}/platforms/whatsapp/assignments/{assignmentId}",
    safe=False,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.SharedLineAssignment),
    },
)

_OP_REMOVE_ORGANIZATION_AVATAR = OperationSpec(
    operation_id="removeOrganizationAvatar",
    method="DELETE",
    path="/v1/organizations/{organizationId}/avatar",
    safe=False,
    idempotency_key_required=False,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.RemoveOrganizationAvatarResponse),
    },
)

_OP_REMOVE_ORGANIZATION_MEMBER = OperationSpec(
    operation_id="removeOrganizationMember",
    method="DELETE",
    path="/v1/organizations/{organizationId}/members/{memberAccountId}",
    safe=False,
    idempotency_key_required=False,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.RemoveOrganizationMemberResponse),
    },
)

_OP_REMOVE_SPACE_PARTICIPANT = OperationSpec(
    operation_id="removeSpaceParticipant",
    method="DELETE",
    path="/v1/projects/{id}/spaces/{spaceId}/participants/{userId}",
    safe=False,
    idempotency_key_required=False,
    accept_media_types=("application/problem+json",),
    success_responses={
        "202": None,
        "204": None,
    },
)

_OP_REPLACE_VOICE_PROFILE_INBOUND = OperationSpec(
    operation_id="replaceVoiceProfileInbound",
    method="PUT",
    path="/v1/projects/{projectId}/platforms/voice/profiles/{profileId}/inbound",
    safe=False,
    idempotency_key_required=False,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.VoiceProfileInboundConfiguration),
        "201": TypeAdapter(models.VoiceProfileInboundConfiguration),
    },
)

_OP_RESEND_ORGANIZATION_INVITATION = OperationSpec(
    operation_id="resendOrganizationInvitation",
    method="POST",
    path="/v1/organizations/{organizationId}/invitations/{invitationId}/resend",
    safe=False,
    idempotency_key_required=False,
    idempotent=True,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.ResendOrganizationInvitationResponse),
    },
)

_OP_RESET_ACCOUNT_PROFILE_PICTURE = OperationSpec(
    operation_id="resetAccountProfilePicture",
    method="DELETE",
    path="/v1/account/profile-picture",
    safe=False,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.Account),
    },
)

_OP_RESET_AGENT_PROFILE_AVATAR = OperationSpec(
    operation_id="resetAgentProfileAvatar",
    method="DELETE",
    path="/v1/projects/{projectId}/agent-profile/avatar",
    safe=False,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.AgentProfile),
    },
)

_OP_RESUBMIT_TEN_DLC_CAMPAIGN = OperationSpec(
    operation_id="resubmitTenDlcCampaign",
    method="POST",
    path="/v1/organizations/{organizationId}/ten-dlc/campaigns/{campaignId}/resubmit",
    safe=False,
    idempotency_key_required=False,
    idempotent=True,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "202": TypeAdapter(models.ResubmitTenDlcCampaignResponse),
    },
)

_OP_RETRY_ORGANIZATION_CONNECTION_SYNC = OperationSpec(
    operation_id="retryOrganizationConnectionSync",
    method="POST",
    path="/v1/auth/organizations/{organizationId}/connection-sync/retry",
    safe=False,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.OrganizationConnectionStatus),
    },
)

_OP_RETRY_WEBHOOK_DELIVERY = OperationSpec(
    operation_id="retryWebhookDelivery",
    method="POST",
    path="/v1/projects/{projectId}/webhooks/destinations/{destinationId}/retries",
    safe=False,
    idempotency_key_required=False,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "202": TypeAdapter(models.RetryWebhookDeliveryResponse),
    },
)

_OP_REVOKE_ACCOUNT_SERVICE_KEY = OperationSpec(
    operation_id="revokeAccountServiceKey",
    method="DELETE",
    path="/v1/account/service-keys/{serviceKeyId}",
    safe=False,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.RevokeAccountServiceKeyResponse),
    },
)

_OP_REVOKE_OAUTH_GRANT = OperationSpec(
    operation_id="revokeOAuthGrant",
    method="DELETE",
    path="/v1/account/oauth/grants/{grantId}",
    safe=False,
    idempotency_key_required=False,
    accept_media_types=("application/problem+json",),
    success_responses={
        "204": None,
    },
)

_OP_REVOKE_ORGANIZATION_INVITATION = OperationSpec(
    operation_id="revokeOrganizationInvitation",
    method="POST",
    path="/v1/organizations/{organizationId}/invitations/{invitationId}/revoke",
    safe=False,
    idempotency_key_required=False,
    idempotent=True,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.RevokeOrganizationInvitationResponse),
    },
)

_OP_REVOKE_ORGANIZATION_OAUTH_CLIENT_PREVIOUS_SECRET = OperationSpec(
    operation_id="revokeOrganizationOauthClientPreviousSecret",
    method="POST",
    path="/v1/organizations/{organizationId}/oauth/clients/{clientId}/revoke-previous-secret",
    safe=False,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.RevokeOrganizationOauthClientPreviousSecretResponse),
    },
)

_OP_REVOKE_PROJECT_API_KEY = OperationSpec(
    operation_id="revokeProjectApiKey",
    method="DELETE",
    path="/v1/projects/{projectId}/api-keys/{apiKeyId}",
    safe=False,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.ApiKey),
    },
)

_OP_REVOKE_SERVICE_IDENTITY_CREDENTIAL_PREVIOUS_SECRET = OperationSpec(
    operation_id="revokeServiceIdentityCredentialPreviousSecret",
    method="POST",
    path="/v1/organizations/{organizationId}/service-identities/{serviceIdentityId}/credentials/{credentialId}/revoke-previous-secret",
    safe=False,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.RevokeServiceIdentityCredentialPreviousSecretResponse),
    },
)

_OP_ROTATE_ORGANIZATION_OAUTH_CLIENT_SECRET = OperationSpec(
    operation_id="rotateOrganizationOauthClientSecret",
    method="POST",
    path="/v1/organizations/{organizationId}/oauth/clients/{clientId}/rotate-secret",
    safe=False,
    idempotency_key_required=False,
    idempotent=True,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.RotateOrganizationOauthClientSecretResponse),
    },
)

_OP_ROTATE_SERVICE_IDENTITY_CREDENTIAL_SECRET = OperationSpec(
    operation_id="rotateServiceIdentityCredentialSecret",
    method="POST",
    path="/v1/organizations/{organizationId}/service-identities/{serviceIdentityId}/credentials/{credentialId}/rotate-secret",
    safe=False,
    idempotency_key_required=False,
    idempotent=True,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.RotateServiceIdentityCredentialSecretResponse),
    },
)

_OP_ROTATE_VOICE_PROFILE_OUTBOUND_CREDENTIAL = OperationSpec(
    operation_id="rotateVoiceProfileOutboundCredential",
    method="POST",
    path="/v1/projects/{projectId}/platforms/voice/profiles/{profileId}/outbound/rotate",
    safe=False,
    idempotency_key_required=False,
    idempotent=True,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.RotateVoiceProfileOutboundCredentialResponse),
    },
)

_OP_ROTATE_WEBHOOK_SIGNING_SECRET = OperationSpec(
    operation_id="rotateWebhookSigningSecret",
    method="POST",
    path="/v1/projects/{projectId}/webhooks/destinations/{destinationId}/secret-rotations",
    safe=False,
    idempotency_key_required=False,
    idempotent=True,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.RotateWebhookSigningSecretResponse),
    },
)

_OP_SEND_MESSAGE = OperationSpec(
    operation_id="sendMessage",
    method="POST",
    path="/v1/projects/{id}/messages",
    safe=False,
    idempotency_key_required=False,
    idempotent=True,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "202": TypeAdapter(models.SentMessage),
    },
)

_OP_SET_IMESSAGE_PROFILE_SHARING = OperationSpec(
    operation_id="setImessageProfileSharing",
    method="PUT",
    path="/v1/projects/{projectId}/platforms/imessage/profile-sharing",
    safe=False,
    idempotency_key_required=False,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.ImessageProfileSharing),
    },
)

_OP_SET_ORGANIZATION_BILLING_CONTACT = OperationSpec(
    operation_id="setOrganizationBillingContact",
    method="PUT",
    path="/v1/organizations/{organizationId}/billing/contact",
    safe=False,
    idempotency_key_required=False,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.BillingContact),
    },
)

_OP_SUBSCRIBE_SSO = OperationSpec(
    operation_id="subscribeSso",
    method="POST",
    path="/v1/organizations/{organizationId}/sso/subscription",
    safe=False,
    idempotency_key_required=False,
    idempotent=True,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "202": TypeAdapter(models.SubscribeSsoResponse),
    },
)

_OP_TRANSFER_ORGANIZATION_OWNERSHIP = OperationSpec(
    operation_id="transferOrganizationOwnership",
    method="POST",
    path="/v1/organizations/{organizationId}/transfer-ownership",
    safe=False,
    idempotency_key_required=False,
    idempotent=True,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.TransferOrganizationOwnershipResponse),
    },
)

_OP_TRIGGER_TEN_DLC_BRAND_OTP = OperationSpec(
    operation_id="triggerTenDlcBrandOtp",
    method="POST",
    path="/v1/organizations/{organizationId}/ten-dlc/brands/{brandId}/otp",
    safe=False,
    idempotency_key_required=False,
    idempotent=True,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "202": TypeAdapter(models.TenDlcBrandOtp),
    },
)

_OP_UNASSIGN_SMS_LINE_CAMPAIGN = OperationSpec(
    operation_id="unassignSmsLineCampaign",
    method="DELETE",
    path="/v1/projects/{projectId}/platforms/sms/lines/{resourceId}/campaign",
    safe=False,
    idempotency_key_required=False,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.Operation),
        "202": TypeAdapter(models.Operation),
    },
)

_OP_UNASSIGN_VOICE_LINE_PROFILE = OperationSpec(
    operation_id="unassignVoiceLineProfile",
    method="DELETE",
    path="/v1/projects/{projectId}/platforms/voice/lines/{resourceId}/profile",
    safe=False,
    idempotency_key_required=False,
    accept_media_types=("application/problem+json",),
    success_responses={
        "204": None,
    },
)

_OP_UPDATE_ACCOUNT = OperationSpec(
    operation_id="updateAccount",
    method="PATCH",
    path="/v1/account",
    safe=False,
    idempotency_key_required=False,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.Account),
    },
)

_OP_UPDATE_AGENT_PROFILE = OperationSpec(
    operation_id="updateAgentProfile",
    method="PATCH",
    path="/v1/projects/{projectId}/agent-profile",
    safe=False,
    idempotency_key_required=False,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.AgentProfile),
    },
)

_OP_UPDATE_DEFAULT_VOICE_PROFILE = OperationSpec(
    operation_id="updateDefaultVoiceProfile",
    method="PATCH",
    path="/v1/projects/{projectId}/platforms/voice/profiles/default",
    safe=False,
    idempotency_key_required=False,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.VoiceProfile),
    },
)

_OP_UPDATE_OAUTH_GRANT = OperationSpec(
    operation_id="updateOAuthGrant",
    method="PATCH",
    path="/v1/account/oauth/grants/{grantId}",
    safe=False,
    idempotency_key_required=False,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.OAuthGrant),
    },
)

_OP_UPDATE_ORGANIZATION = OperationSpec(
    operation_id="updateOrganization",
    method="PATCH",
    path="/v1/organizations/{organizationId}",
    safe=False,
    idempotency_key_required=False,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.UpdateOrganizationResponse),
    },
)

_OP_UPDATE_ORGANIZATION_BILLING_DETAILS = OperationSpec(
    operation_id="updateOrganizationBillingDetails",
    method="PATCH",
    path="/v1/organizations/{organizationId}/billing/details",
    safe=False,
    idempotency_key_required=False,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.BillingDetails),
    },
)

_OP_UPDATE_ORGANIZATION_MEMBER_ROLE = OperationSpec(
    operation_id="updateOrganizationMemberRole",
    method="PATCH",
    path="/v1/organizations/{organizationId}/members/{memberAccountId}",
    safe=False,
    idempotency_key_required=False,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.UpdateOrganizationMemberRoleResponse),
    },
)

_OP_UPDATE_ORGANIZATION_OAUTH_CLIENT = OperationSpec(
    operation_id="updateOrganizationOauthClient",
    method="PATCH",
    path="/v1/organizations/{organizationId}/oauth/clients/{clientId}",
    safe=False,
    idempotency_key_required=False,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.UpdateOrganizationOauthClientResponse),
    },
)

_OP_UPDATE_ORGANIZATION_SSO_POLICY = OperationSpec(
    operation_id="updateOrganizationSsoPolicy",
    method="PATCH",
    path="/v1/auth/organizations/{organizationId}/sso",
    safe=False,
    idempotency_key_required=False,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.OrganizationSsoConfiguration),
    },
)

_OP_UPDATE_PROJECT = OperationSpec(
    operation_id="updateProject",
    method="PATCH",
    path="/v1/projects/{projectId}",
    safe=False,
    idempotency_key_required=False,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.Project),
    },
)

_OP_UPDATE_PROJECT_API_KEY = OperationSpec(
    operation_id="updateProjectApiKey",
    method="PATCH",
    path="/v1/projects/{projectId}/api-keys/{apiKeyId}",
    safe=False,
    idempotency_key_required=False,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.ApiKey),
    },
)

_OP_UPDATE_SERVICE_IDENTITY = OperationSpec(
    operation_id="updateServiceIdentity",
    method="PATCH",
    path="/v1/organizations/{organizationId}/service-identities/{serviceIdentityId}",
    safe=False,
    idempotency_key_required=False,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.UpdateServiceIdentityResponse),
    },
)

_OP_UPDATE_SPACE = OperationSpec(
    operation_id="updateSpace",
    method="PATCH",
    path="/v1/projects/{id}/spaces/{spaceId}",
    safe=False,
    idempotency_key_required=False,
    idempotent=True,
    request_media_type="application/json",
    accept_media_types=("application/problem+json",),
    success_responses={
        "202": None,
    },
)

_OP_UPDATE_TEN_DLC_BRAND = OperationSpec(
    operation_id="updateTenDlcBrand",
    method="PATCH",
    path="/v1/organizations/{organizationId}/ten-dlc/brands/{brandId}",
    safe=False,
    idempotency_key_required=False,
    idempotent=True,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.TenDlcBrand),
        "202": TypeAdapter(models.TenDlcBrand),
    },
)

_OP_UPDATE_TEN_DLC_CAMPAIGN = OperationSpec(
    operation_id="updateTenDlcCampaign",
    method="PATCH",
    path="/v1/organizations/{organizationId}/ten-dlc/campaigns/{campaignId}",
    safe=False,
    idempotency_key_required=False,
    idempotent=True,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.TenDlcCampaign),
        "202": TypeAdapter(models.TenDlcCampaign),
    },
)

_OP_UPDATE_VOICE_PROFILE = OperationSpec(
    operation_id="updateVoiceProfile",
    method="PATCH",
    path="/v1/projects/{projectId}/platforms/voice/profiles/{profileId}",
    safe=False,
    idempotency_key_required=False,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.VoiceProfile),
    },
)

_OP_UPDATE_VOICE_PROFILE_INBOUND = OperationSpec(
    operation_id="updateVoiceProfileInbound",
    method="PATCH",
    path="/v1/projects/{projectId}/platforms/voice/profiles/{profileId}/inbound",
    safe=False,
    idempotency_key_required=False,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.VoiceProfileInboundConfiguration),
    },
)

_OP_UPDATE_VOICE_PROFILE_OUTBOUND_AUTHENTICATION = OperationSpec(
    operation_id="updateVoiceProfileOutboundAuthentication",
    method="PATCH",
    path="/v1/projects/{projectId}/platforms/voice/profiles/{profileId}/outbound",
    safe=False,
    idempotency_key_required=False,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.UpdateVoiceProfileOutboundAuthenticationResponse),
    },
)

_OP_UPDATE_WEBHOOK_DESTINATION = OperationSpec(
    operation_id="updateWebhookDestination",
    method="PATCH",
    path="/v1/projects/{projectId}/webhooks/destinations/{destinationId}",
    safe=False,
    idempotency_key_required=False,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.WebhookDestination),
    },
)

_OP_UPLOAD_ATTACHMENT = OperationSpec(
    operation_id="uploadAttachment",
    method="POST",
    path="/v1/projects/{id}/attachments",
    safe=False,
    idempotency_key_required=False,
    idempotent=True,
    file_upload=True,
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.Attachment),
        "201": TypeAdapter(models.Attachment),
    },
)

_OP_VERIFY_TEN_DLC_BRAND_OTP = OperationSpec(
    operation_id="verifyTenDlcBrandOtp",
    method="POST",
    path="/v1/organizations/{organizationId}/ten-dlc/brands/{brandId}/otp/verify",
    safe=False,
    idempotency_key_required=False,
    idempotent=True,
    request_media_type="application/json",
    accept_media_types=(
        "application/json",
        "application/problem+json",
    ),
    success_responses={
        "200": TypeAdapter(models.TenDlcBrandOtp),
    },
)


class SyncRawOrganizationsProjectsResource:
    def __init__(self, transport: SyncTransport) -> None:
        self._transport = transport

    def check_project_slug_availability(
        self, input: CheckProjectSlugAvailabilityInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.CheckProjectSlugAvailabilityResponse]:
        "Check project slug availability\n\nReports whether createProject or updateProject would accept `slug` right now. Advisory: only the write itself takes the slug, so a caller must still handle SLUG_TAKEN. A slug they would refuse on shape, including one under 3 characters, is rejected with 422; a reserved slug and one a live project holds answer `available: false` with a reason. A deleted project's slug is available. A caller without a slug of its own omits it from createProject instead."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_CHECK_PROJECT_SLUG_AVAILABILITY, payload, options)

    def count(
        self, input: CountProjectsInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ProjectCount]:
        "Count projects\n\nCounts the projects the same filter would list. The count is read from the primary, so it is authoritative rather than replica-lagged."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_COUNT_PROJECTS, payload, options)

    def create(
        self, input: CreateProjectInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.Project]:
        "Create project\n\nCreates in the authorized organization. In addition to account credentials, explicitly granted Service Identity API keys and M2M tokens may create projects. Project API keys cannot create projects. Caller identity and credential evidence come only from the trusted authorization context. The slug is optional: without one, it is derived from name, with a short suffix when that is taken. A sent slug is stored exactly as sent, must be 3 to 63 lowercase ASCII alphanumerics separated by single hyphens, and cannot be reserved or held by another live project. Either way it is globally unique among live projects, and updateProject can change it later. Completed Idempotency-Key outcomes are retained for a non-sliding 24-hour window."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_CREATE_PROJECT, payload, options)

    def get_project_closure_status(
        self, input: GetProjectClosureStatusInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.GetProjectClosureStatusResponse]:
        "Get project closure status\n\nReturns closure progress for projectId within organizationId, including deletionOperationId, domain progress and ready. This read operation does not initiate deletion."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_GET_PROJECT_CLOSURE_STATUS, payload, options)

    def list(
        self, input: ListProjectsInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ProjectPage]:
        "List projects\n\nReturns a cursor-paginated page of the active projects in organizationId. Filter using query and the documented creation-time bounds, and navigate with pageSize and pageToken. Project roles are not returned and role is not a supported filter."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_LIST_PROJECTS, payload, options)


class SyncRawOrganizationsBillingResource:
    def __init__(self, transport: SyncTransport) -> None:
        self._transport = transport

    def create_organization_invoice_payment_session(
        self,
        input: CreateOrganizationInvoicePaymentSessionInput,
        *,
        options: RequestOptions | None = None,
    ) -> RawResponse[models.BillingHostedSession]:
        "Create an invoice payment session\n\nCreates a hosted payment session URL for an unpaid invoice (or an authentication URL when a payment awaits customer 3DS confirmation). Pass {} to use the default return URL, or { returnUrl } to override it. Direct the customer to the returned url to complete payment."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(
            _OP_CREATE_ORGANIZATION_INVOICE_PAYMENT_SESSION, payload, options
        )

    def create_organization_payment_method_session(
        self,
        input: CreateOrganizationPaymentMethodSessionInput,
        *,
        options: RequestOptions | None = None,
    ) -> RawResponse[models.BillingHostedSession]:
        "Create payment method setup session\n\nCreates a hosted payment-method setup session URL for adding or replacing the organization's card (no request body; redirect target is configured on the payment connection). Direct the customer to url, then check getOrganizationPaymentMethod to verify capture. Supply an optional Idempotency-Key header for safe retries."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(
            _OP_CREATE_ORGANIZATION_PAYMENT_METHOD_SESSION, payload, options
        )

    def get_organization_billing_account(
        self, input: GetOrganizationBillingAccountInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.OrganizationBillingAccount]:
        "Get organization billing account\n\nReturns the organization's commercial billing account status: collectionMethod (charge_automatically or send_invoice), enterprise invoice agreement terms when applicable, dunning standing, purchaseEligibility, and billing timeZone. Does not modify billing."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_GET_ORGANIZATION_BILLING_ACCOUNT, payload, options)

    def get_organization_billing_contact(
        self, input: GetOrganizationBillingContactInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.BillingContact]:
        "Get organization billing email recipients\n\nReturns the organization's configured billing email recipients and currently resolved email addresses. Defaults to the organization Owner when unset."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_GET_ORGANIZATION_BILLING_CONTACT, payload, options)

    def get_organization_billing_current_period(
        self,
        input: GetOrganizationBillingCurrentPeriodInput,
        *,
        options: RequestOptions | None = None,
    ) -> RawResponse[models.OrganizationBillingPeriod]:
        "Get organization current billing period\n\nReturns current open billing-period charges for send_invoice organizations. Returns 404 BILLING_PERIOD_NOT_FOUND when the organization uses charge_automatically or its subscriptions do not yet share a consolidated billing period. Check getOrganizationBillingAccount for collectionMethod. Does not change billing."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(
            _OP_GET_ORGANIZATION_BILLING_CURRENT_PERIOD, payload, options
        )

    def get_organization_billing_details(
        self, input: GetOrganizationBillingDetailsInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.BillingDetails]:
        "Get organization billing details\n\nReturns the organization's invoice billing details (legal name, registration number, tax ID, address, and contact) printed under Bill to on future invoices. Unset fields are null."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_GET_ORGANIZATION_BILLING_DETAILS, payload, options)

    def get_organization_billing_operation(
        self, input: GetOrganizationBillingOperationInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.BillingOperation]:
        "Get organization billing operation\n\nReturns the authoritative ADS-0004 state of an asynchronous organization billing operation (such as a one-off invoice or organization fixed-charge change). Poll while status is pending or requires_action (honoring Retry-After) until succeeded or failed."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_GET_ORGANIZATION_BILLING_OPERATION, payload, options)

    def get_organization_credit(
        self, input: GetOrganizationCreditInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.OrganizationBillingCredit]:
        "Get organization credit\n\nReturns the organization's available credit balance across credit notes, credit grants, and prepayments. Automatically offsets future subscription invoices. Does not change credit."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_GET_ORGANIZATION_CREDIT, payload, options)

    def get_organization_invoice(
        self, input: GetOrganizationInvoiceInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.BillingInvoice]:
        "Get an organization invoice\n\nReturns a single invoice belonging to the selected organization. Does not make a payment."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_GET_ORGANIZATION_INVOICE, payload, options)

    def get_organization_payment_method(
        self, input: GetOrganizationPaymentMethodInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.OrganizationBillingPaymentMethod]:
        "Get organization payment method\n\nReturns whether the selected organization has a default card on file and its non-sensitive card metadata. For collectionMethod, enterprise contract terms, standing, and purchase eligibility, call getOrganizationBillingAccount."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_GET_ORGANIZATION_PAYMENT_METHOD, payload, options)

    def get_organization_subscription(
        self, input: GetOrganizationSubscriptionInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.BillingSubscription]:
        "Get organization subscription\n\nReturns authoritative live state for the organization's own subscription, including plan details, overrides, held fixed charges, coupons, billing period, scheduled plan changes, and timeZone. Returns 404 SUBSCRIPTION_NOT_FOUND when the organization holds no subscription. Does not change plans."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_GET_ORGANIZATION_SUBSCRIPTION, payload, options)

    def list_organization_credit_transactions(
        self,
        input: ListOrganizationCreditTransactionsInput,
        *,
        options: RequestOptions | None = None,
    ) -> RawResponse[models.ListOrganizationCreditTransactionsResponse]:
        "List organization credit transactions\n\nLists the organization's credit balance transactions, newest first, including credit notes issued, credit grants, invoice applications, restorations, and voids. Pass nextPageToken as pageToken to paginate. The ledger is append-only and read as a list: a transaction has no id and no route of its own, and a transaction recorded between two page reads can repeat the last row of the earlier page."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_LIST_ORGANIZATION_CREDIT_TRANSACTIONS, payload, options)

    def list_organization_invoices(
        self, input: ListOrganizationInvoicesInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ListOrganizationInvoicesResponse]:
        "List organization invoices\n\nLists the organization's invoices, newest first, leaving out those that charge nothing. One not yet issued has status draft. Pass subject to filter to the organization or a single project, and nextPageToken as pageToken to paginate. Does not make a payment."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_LIST_ORGANIZATION_INVOICES, payload, options)

    def list_organization_payment_actions(
        self, input: ListOrganizationPaymentActionsInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ListOrganizationPaymentActionsResponse]:
        "List organization payment actions\n\nReturns the selected organization's payments waiting on the customer's authentication (3DS), newest first, with what each pays for: a pending plan change, fixed-charge increase or one-off invoice, or an invoice such as a renewal. A plan change is not invoiced until it is paid, so its payment has no invoice number yet. Pass subject to list only the payments for the organization itself or one of its projects, and nextPageToken as pageToken to paginate. Pay an invoice to complete its payment; listing makes no payment."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_LIST_ORGANIZATION_PAYMENT_ACTIONS, payload, options)

    def preview_organization_billing_change(
        self, input: PreviewOrganizationBillingChangeInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.BillingChangePreview]:
        "Preview an organization billing change\n\nPreviews a fixed-charge quantity change on the organization's own subscription (such as SSO or 10DLC), returning simulated dueNow, dueLater, upcomingInvoices, and nextCharge. Actual fixed-charge units are purchased or released via their owning product APIs. Including promotionCode requires billing:manage. Does not change billing."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_PREVIEW_ORGANIZATION_BILLING_CHANGE, payload, options)

    def set_organization_billing_contact(
        self, input: SetOrganizationBillingContactInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.BillingContact]:
        "Set organization billing email recipients\n\nReplaces the organization's billing email recipients. Each item is discriminated by type (account or email). Pass an empty list to restore the default (the Owner)."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_SET_ORGANIZATION_BILLING_CONTACT, payload, options)

    def update_organization_billing_details(
        self, input: UpdateOrganizationBillingDetailsInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.BillingDetails]:
        "Update organization billing details\n\nPartially updates the organization's billing details printed on future invoices. Omitted fields remain unchanged; null or empty string clears a field. Previously issued invoice PDFs are unchanged."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_UPDATE_ORGANIZATION_BILLING_DETAILS, payload, options)


class SyncRawOrganizationsResource:
    def __init__(self, transport: SyncTransport) -> None:
        self._transport = transport
        self.billing = SyncRawOrganizationsBillingResource(transport)
        self.projects = SyncRawOrganizationsProjectsResource(transport)

    def accept_organization_invitation(
        self, input: AcceptOrganizationInvitationInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.AcceptOrganizationInvitationResponse]:
        "Accept an invitation to all organization projects\n\nAccepts an invitation by its token and adds the signed-in account to the organization with the invited role. An existing member keeps their role, except a Viewer who joined through SSO just-in-time provisioning and whose role has never been changed, who takes the invited role; a removed member can rejoin only with an invitation created after the removal, else 409. The account's verified email must match the invited address, the invitation must be pending and unexpired, and its inviter must still be an Owner or Admin; in an organization that requires SSO it returns 403, because the invitee joins by signing in through that SSO instead. Call it with account credentials acting as the account itself and an optional Idempotency-Key header. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_ACCEPT_ORGANIZATION_INVITATION, payload, options)

    def cancel_sso_subscription(
        self, input: CancelSsoSubscriptionInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.CancelSsoSubscriptionResponse]:
        "Cancel the SSO subscription\n\nCancels the organization's SSO subscription at once, but only after SSO has been turned off: while SSO is still required it returns 409. The unused days become organization credit, and SSO setup closes. Only Owners and Admins can call it, with account credentials and an optional Idempotency-Key header. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_CANCEL_SSO_SUBSCRIPTION, payload, options)

    def check_organization_deletion(
        self, input: CheckOrganizationDeletionInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.CheckOrganizationDeletionResponse]:
        "Check organization deletion prerequisites\n\nReports whether the organization can be deleted now (canDelete), the blockers to clear first, such as active projects or unpaid invoices, and the version to send to closeOrganization. The answer is advisory, because deletion checks again. Only the Owner can call it, with account credentials; in an organization that requires SSO, sign in through SSO, because Account Service Keys are refused."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_CHECK_ORGANIZATION_DELETION, payload, options)

    def close_organization(
        self, input: CloseOrganizationInput, *, options: RequestOptions | None = None
    ) -> RawResponse[None]:
        "Delete organization\n\nDeletes the organization: it leaves normal access when the call returns 204, and Photon then releases its app installations, registrations and billing subscriptions in the background. It cannot be undone and needs no active projects, nothing owed, and the expectedVersion from checkOrganizationDeletion; a blocked or stale request returns 409. Only the Owner can call it, with account credentials (in an organization that requires SSO, a session signed in through SSO)."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_CLOSE_ORGANIZATION, payload, options)

    def commit_organization_avatar(
        self, input: CommitOrganizationAvatarInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.CommitOrganizationAvatarResponse]:
        "Commit an organization avatar\n\nSets the organization's avatar to an image uploaded with createOrganizationAvatarUpload, after checking its size, type and contents, and discards the previous avatar; an invalid or expired upload is rejected. Owners and Admins can call it with account credentials. Send the current version as expectedVersion, because a stale version returns 409, and an optional Idempotency-Key header. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_COMMIT_ORGANIZATION_AVATAR, payload, options)

    def create_organization(
        self, input: CreateOrganizationInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.CreateOrganizationResponse]:
        "Create an organization\n\nCreates an organization with the supplied name and makes the calling account its Owner; SSO and just-in-time provisioning start disabled. Billing is set up after the response, so the 201 body has no billingInitialization; read it from getOrganization or listOrganizations to follow the setup. Call it with account credentials acting as the account itself and an optional Idempotency-Key header; an account that is closing gets 409. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_CREATE_ORGANIZATION, payload, options)

    def create_organization_avatar_upload(
        self, input: CreateOrganizationAvatarUploadInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.CreateOrganizationAvatarUploadResponse]:
        "Create an organization avatar upload\n\nUpload a JPEG, PNG, or WebP image up to 5 MiB with every returned form field and the file last. Upload directly without Photon credentials, then commit the uploadId. Do not log or cache upload URLs or fields."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_CREATE_ORGANIZATION_AVATAR_UPLOAD, payload, options)

    def create_organization_invitation(
        self, input: CreateOrganizationInvitationInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.CreateOrganizationInvitationResponse]:
        "Invite a Member or Viewer to all organization projects\n\nInvites an email address to the organization as a Member or Viewer and emails it a link that stays valid for 7 days; the Admin and Owner roles can't be invited. Owners and Admins can call it with account credentials and an optional Idempotency-Key header. Inviting an address that has a pending invitation for the same role resends it and a different role returns 409, while sending too often (twice within a minute, more than 30 an hour or 100 pending per organization) returns 429. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_CREATE_ORGANIZATION_INVITATION, payload, options)

    def create_organization_oauth_client(
        self, input: CreateOrganizationOauthClientInput, *, options: RequestOptions | None = None
    ) -> RawResponse[
        models.CreateOrganizationOauthClientResponse
        | models.CreateOrganizationOauthClientCreatedResponse
    ]:
        "Create an organization OAuth client\n\nCreates a third-party OAuth application with its first secret, which the 201 answer returns once as `secret`. Store it securely: it cannot be read again. Retrying with the same Idempotency-Key answers 200 with the same application and `secret: null`; without a key, a retry creates another application. A replay never returns the secret again, so a client that lost the 201 answer must rotate the secret or create a new application. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_CREATE_ORGANIZATION_OAUTH_CLIENT, payload, options)

    def create_service_identity(
        self, input: CreateServiceIdentityInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.CreateServiceIdentityResponse]:
        "Create an organization Service Identity\n\nCreates an active Service Identity, a machine identity owned by the organization, with a name and a non-empty set of permissions from listServiceIdentityPermissions; it starts with no credentials. Owners and Admins can call it with account credentials and an optional Idempotency-Key header. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_CREATE_SERVICE_IDENTITY, payload, options)

    def create_service_identity_api_key(
        self, input: CreateServiceIdentityApiKeyInput, *, options: RequestOptions | None = None
    ) -> RawResponse[
        models.CreateServiceIdentityApiKeyResponse
        | models.CreateServiceIdentityApiKeyCreatedResponse
    ]:
        "Create a Service Identity API key\n\nCreates an API key for an active Service Identity that no app installation manages; the key acts with the identity's current permissions. The 201 answer returns the key once as `secret`. Retrying with the same Idempotency-Key answers 200 with `secret: null`; without a key, a retry creates another. A replay never returns the key again, so a client that lost the 201 answer must delete it and create a new one. expectedIdentityVersion must match the identity's current version, else 409. Owners and Admins can call it with account credentials. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_CREATE_SERVICE_IDENTITY_API_KEY, payload, options)

    def create_service_identity_m2m_client(
        self, input: CreateServiceIdentityM2MClientInput, *, options: RequestOptions | None = None
    ) -> RawResponse[
        models.CreateServiceIdentityM2MClientResponse
        | models.CreateServiceIdentityM2MClientCreatedResponse
    ]:
        "Create a Service Identity M2M client\n\nCreates an M2M client for an active Service Identity that no app installation manages: its own `clientId` and a secret, returned once as `secret`, to exchange for access tokens by client credentials. Retrying with the same Idempotency-Key answers 200 with `secret: null`; without a key, a retry creates another. A replay never returns the secret again, so a client that lost the 201 answer must rotate the secret or delete the client and create a new one. expectedIdentityVersion must match the identity's current version, else 409. Owners and Admins can call it with account credentials. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_CREATE_SERVICE_IDENTITY_M2M_CLIENT, payload, options)

    def create_ten_dlc_brand(
        self, input: CreateTenDlcBrandInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.TenDlcBrand]:
        "Register a brand\n\nRegisters an encrypted US 10DLC brand. Registration is free, but it is refused with 402 before anything is created when the organization has no payment method on file, or has an invoice overdue 7 days or more or a disputed payment. Registration starts immediately and consumes one of the organization's rolling registration slots; deleting the brand later does not return the slot. The response is redacted; EIN and phone are write-only and represented only by their last four characters. Poll the URL in Location while status is submitting or submitted. Idempotency-Key is optional: a retry with the same key and request within at least 24 hours of completion repeats nothing and answers the outcome of the first, and retries do not extend that window."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_CREATE_TEN_DLC_BRAND, payload, options)

    def create_ten_dlc_campaign(
        self, input: CreateTenDlcCampaignInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.CreateTenDlcCampaignResponse]:
        "Register a campaign\n\nCreates a campaign for an organization-owned brand, charges the non-refundable registration amount, and submits automatically after brand verification and qualification. The selected use cases are immutable after submission. Replay a pending request with the same body and Idempotency-Key; a request sent without a key can't be replayed, and sending it again registers another campaign. Idempotency-Key is optional: a retry with the same key and request within at least 24 hours of completion repeats nothing and answers the outcome of the first, and retries do not extend that window."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_CREATE_TEN_DLC_CAMPAIGN, payload, options)

    def delete_organization_oauth_client(
        self, input: DeleteOrganizationOauthClientInput, *, options: RequestOptions | None = None
    ) -> RawResponse[None]:
        "Delete an organization OAuth client\n\nDeletes the application with every secret, ends every grant made to it, and stops its tokens. A later read or delete answers 404."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_DELETE_ORGANIZATION_OAUTH_CLIENT, payload, options)

    def delete_service_identity_credential(
        self, input: DeleteServiceIdentityCredentialInput, *, options: RequestOptions | None = None
    ) -> RawResponse[None]:
        "Delete a Service Identity credential\n\nDeletes an API key or M2M client; this can't be undone. Its secrets stop working, and the tokens an M2M client obtained stop being accepted at once. A later read or delete answers 404."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_DELETE_SERVICE_IDENTITY_CREDENTIAL, payload, options)

    def delete_ten_dlc_brand(
        self, input: DeleteTenDlcBrandInput, *, options: RequestOptions | None = None
    ) -> RawResponse[None]:
        "Delete an unverified brand registration\n\nDeletes a brand whose registration was never verified: one in status otp_required or action_required that has no campaigns. The deletion is final once this returns; the brand is no longer listed, and every route addressing its ID returns BRAND_NOT_FOUND. Deleting a brand that is already deleted also returns BRAND_NOT_FOUND, so a client that retries after a lost response can treat it as done. A deleted brand still counts toward the organization's rolling registration limit."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_DELETE_TEN_DLC_BRAND, payload, options)

    def get_current_organization(
        self,
        input: GetCurrentOrganizationInput | None = None,
        *,
        options: RequestOptions | None = None,
    ) -> RawResponse[models.GetCurrentOrganizationResponse]:
        "Read the credential's organization\n\nReads the organization the credential is bound to: the organization an OAuth grant was consented for, or a Service Identity's own organization. Use it to discover which organization an integration acts for, and pass its organizationId to organization-scoped operations."
        payload = (input or GetCurrentOrganizationInput()).model_dump(
            mode="json", by_alias=True, exclude_unset=True
        )
        return self._transport.request(_OP_GET_CURRENT_ORGANIZATION, payload, options)

    def get_organization(
        self, input: GetOrganizationInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.GetOrganizationResponse]:
        "Read organization name and avatar\n\nReturns the organization's name, avatar URL, version and billing setup progress. Any member can read it with account credentials, and a Service Identity granted organization:read or an OAuth grant with the organization:read scope can read the organization it is bound to. Send version as expectedVersion when renaming the organization or changing its avatar."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_GET_ORGANIZATION, payload, options)

    def get_organization_oauth_client(
        self, input: GetOrganizationOauthClientInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.GetOrganizationOauthClientResponse]:
        "Read an organization OAuth client\n\nReturns one third-party OAuth application the organization owns, with its secret's last characters but never the secret. Any member can call it with account credentials. The ETag response header is the value its writes take in If-Match."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_GET_ORGANIZATION_OAUTH_CLIENT, payload, options)

    def get_service_identity(
        self, input: GetServiceIdentityInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.GetServiceIdentityResponse]:
        "Read a Service Identity\n\nReturns one Service Identity with its permissions, status and version. Any member can call it with account credentials. Send version as expectedVersion to updateServiceIdentity, or as expectedIdentityVersion when creating a credential."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_GET_SERVICE_IDENTITY, payload, options)

    def get_service_identity_credential(
        self, input: GetServiceIdentityCredentialInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.GetServiceIdentityCredentialResponse]:
        "Read a Service Identity credential\n\nReturns one API key or M2M client of a Service Identity, with its secret's last characters but never the secret. The ETag response header is the value its writes take in If-Match."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_GET_SERVICE_IDENTITY_CREDENTIAL, payload, options)

    def get_sso_subscription(
        self, input: GetSsoSubscriptionInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.GetSsoSubscriptionResponse]:
        "Read SSO subscription\n\nReturns the organization's SSO subscription: its state, the current monthly price and billing period, whether a payment method must be added first, and whether SSO can be set up (canConfigure). Only Owners and Admins can call it, with account credentials. Send its amount, currency and currentPeriodEnd as the quote when subscribing."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_GET_SSO_SUBSCRIPTION, payload, options)

    def get_ten_dlc_brand(
        self, input: GetTenDlcBrandInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.TenDlcBrand]:
        "Get a redacted brand\n\nReturns the redacted registration record for brandId within the selected organization. Use this representation to inspect registration state; it does not return every sensitive field originally submitted when the brand was registered. Supply organizationId for the organization that owns the registration."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_GET_TEN_DLC_BRAND, payload, options)

    def get_ten_dlc_brand_otp(
        self, input: GetTenDlcBrandOtpInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.TenDlcBrandOtp]:
        "Get sole-proprietor OTP status\n\nReturns the redacted one-time-password verification state for an organization-owned brand. OTP verification applies only to sole-proprietor brands. Reading this endpoint does not request another code or verify a supplied code; use the trigger and verification operations for those actions. Supply organizationId for the organization that owns the registration."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_GET_TEN_DLC_BRAND_OTP, payload, options)

    def get_ten_dlc_campaign(
        self, input: GetTenDlcCampaignInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.TenDlcCampaign]:
        "Get a campaign\n\nReturns the registration record and current state of campaignId within the selected organization. This is the read operation for observing a campaign after registration or correction; a successful read does not itself indicate that registration has been approved. Supply organizationId for the organization that owns the registration."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_GET_TEN_DLC_CAMPAIGN, payload, options)

    def get_ten_dlc_campaign_fees(
        self, input: GetTenDlcCampaignFeesInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.GetTenDlcCampaignFeesResponse]:
        "Get campaign fees\n\nReturns what registering a campaign bills the selected organization: the non-refundable registration fee, charged again on every resubmission, and this organization's monthly fee for each campaign, billed from carrier approval. Amounts are in cents and exclude tax. Show them before creating or resubmitting a campaign."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_GET_TEN_DLC_CAMPAIGN_FEES, payload, options)

    def leave_organization(
        self, input: LeaveOrganizationInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.LeaveOrganizationResponse]:
        "Leave an organization; Owners must transfer or close first\n\nRemoves the authenticated account's own membership. Nothing is revoked: the account's sessions, OAuth grants and Account Service Keys stop being accepted for the organization and its projects shortly after the call, and project API keys and Service Identity credentials it created keep working until they are revoked. Any member except the Owner can call it, with account credentials or an OAuth grant for this organization with the organization:read scope; the Owner gets 409 and must transfer ownership or delete the organization first. Send the caller's own membership version as expectedVersion, because a stale version returns 409, and an optional Idempotency-Key header. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_LEAVE_ORGANIZATION, payload, options)

    def list_organization_invitations(
        self, input: ListOrganizationInvitationsInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ListOrganizationInvitationsResponse]:
        "List pending organization invitations\n\nLists the organization's pending, unexpired invitations, newest first, one page at a time: pageSize sets the page size, and nextPageToken, sent back as pageToken, reads the next page. Accepted, revoked and expired invitations are left out, and invitation links are never returned. Owners and Admins can call it with account credentials."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_LIST_ORGANIZATION_INVITATIONS, payload, options)

    def list_organization_members(
        self, input: ListOrganizationMembersInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ListOrganizationMembersResponse]:
        "List current organization members\n\nLists the organization's active members, ordered by account ID, with each member's role, membership version and account profile (name, email and picture); a member whose account is missing or deleted has a null profile. Any member can call it with account credentials, or with an OAuth grant for this organization that has the organization:read scope. It returns one page at a time: pageSize sets the page size, and nextPageToken, sent back as pageToken, reads the next page."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_LIST_ORGANIZATION_MEMBERS, payload, options)

    def list_organization_oauth_clients(
        self, input: ListOrganizationOauthClientsInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ListOrganizationOauthClientsResponse]:
        "List organization OAuth clients\n\nLists the third-party OAuth applications the organization owns, never their secrets, in one unpaginated response: an organization has at most 10. Any member can call it with account credentials."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_LIST_ORGANIZATION_OAUTH_CLIENTS, payload, options)

    def list_organizations(
        self, input: ListOrganizationsInput | None = None, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ListOrganizationsResponse]:
        "List organizations\n\nLists the active organizations the authenticated account belongs to, oldest first, one page at a time: pageSize sets the page size, and nextPageToken, sent back as pageToken, reads the next page. ownedOrganizationIds marks the organizations on the page that the account owns. Call it with account credentials acting as the account itself; OAuth grants and Service Identities are refused."
        payload = (input or ListOrganizationsInput()).model_dump(
            mode="json", by_alias=True, exclude_unset=True
        )
        return self._transport.request(_OP_LIST_ORGANIZATIONS, payload, options)

    def list_service_identities(
        self, input: ListServiceIdentitiesInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ListServiceIdentitiesResponse]:
        "List organization Service Identities\n\nLists every Service Identity in the organization, oldest first, including disabled ones and those managed by app installations, one page at a time: pageSize sets the page size, and nextPageToken, sent back as pageToken, reads the next page. Any member can call it with account credentials. It returns identity metadata only, never credentials."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_LIST_SERVICE_IDENTITIES, payload, options)

    def list_service_identity_credentials(
        self, input: ListServiceIdentityCredentialsInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ListServiceIdentityCredentialsResponse]:
        "List Service Identity credentials\n\nLists a Service Identity's API keys and M2M clients, oldest first, never their secrets, in one unpaginated response: an identity holds at most 10. Only Owners and Admins can call it, with account credentials."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_LIST_SERVICE_IDENTITY_CREDENTIALS, payload, options)

    def list_service_identity_permissions(
        self, input: ListServiceIdentityPermissionsInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ListServiceIdentityPermissionsResponse]:
        "List grantable Service Identity permissions\n\nThe permissions a Service Identity or installable app may be granted: the machine set of the current auth contract, sorted. Create, update, and app declarations accept exactly these values."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_LIST_SERVICE_IDENTITY_PERMISSIONS, payload, options)

    def list_ten_dlc_brands(
        self, input: ListTenDlcBrandsInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ListTenDlcBrandsResponse]:
        "List brands\n\nLists the selected organization's 10DLC brands, a page at a time. Use status to filter the result, and pageSize and pageToken to page through it: pass the nextPageToken of one page as the pageToken of the next, until a page has no nextPageToken. Entries use a brand summary representation (identifier, display name, profile type, entity type when present, status and timestamps) rather than the full redacted brand; use getTenDlcBrand to read a brand's redacted registration details. Supply organizationId for the organization that owns the registration."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_LIST_TEN_DLC_BRANDS, payload, options)

    def list_ten_dlc_campaign_review_history(
        self, input: ListTenDlcCampaignReviewHistoryInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ListTenDlcCampaignReviewHistoryResponse]:
        "List campaign review history\n\nReturns observed review-state changes for an organization-owned campaign, ordered newest first. Navigate the result with pageSize and pageToken. The history records changes already observed by Photon; it does not initiate a new review or resubmit the campaign. Supply organizationId for the organization that owns the registration."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_LIST_TEN_DLC_CAMPAIGN_REVIEW_HISTORY, payload, options)

    def list_ten_dlc_campaigns(
        self, input: ListTenDlcCampaignsInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ListTenDlcCampaignsResponse]:
        "List campaigns\n\nLists 10DLC campaigns visible within the selected organization. Filter by brandId, status or useCases, and use pageSize and pageToken to page through the result: pass the nextPageToken of one page as the pageToken of the next, until a page has no nextPageToken. The result describes campaign registration state; listing a campaign does not submit or modify it. Supply organizationId for the organization that owns the registration."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_LIST_TEN_DLC_CAMPAIGNS, payload, options)

    def list_ten_dlc_campaign_use_cases(
        self, input: ListTenDlcCampaignUseCasesInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ListTenDlcCampaignUseCasesResponse]:
        "List campaign use cases\n\nReturns the selectable messaging purposes and the allowed selection count. Campaign registration types are derived automatically from the brand profile and selected purposes."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_LIST_TEN_DLC_CAMPAIGN_USE_CASES, payload, options)

    def preview_organization_invitation(
        self, input: PreviewOrganizationInvitationInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.PreviewOrganizationInvitationResponse]:
        "Preview an organization invitation after sign-in\n\nReturns what an invitation offers to the signed-in account that holds its token: the organization, role, expiry, member count and inviter with masked email addresses, whether the account's verified email matches the invitation, and whether SSO is required to accept it. Call it with account credentials acting as the account itself; it changes nothing. An unknown token returns 404, and an expired or revoked invitation, or one accepted by another account, returns 409."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_PREVIEW_ORGANIZATION_INVITATION, payload, options)

    def remove_organization_avatar(
        self, input: RemoveOrganizationAvatarInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.RemoveOrganizationAvatarResponse]:
        "Remove an organization avatar\n\nRemoves the organization's custom avatar, so avatarUrl becomes null, and returns the organization with its new version. Owners and Admins can call it with account credentials. Send the current version as expectedVersion, because a stale version returns 409."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_REMOVE_ORGANIZATION_AVATAR, payload, options)

    def remove_organization_member(
        self, input: RemoveOrganizationMemberInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.RemoveOrganizationMemberResponse]:
        "Remove a member from the organization\n\nRemoves an active member from the organization. Nothing is revoked: their sessions, OAuth grants and Account Service Keys stop being accepted for the organization and its projects shortly after the call, and project API keys and Service Identity credentials they created or hold keep working until an Owner or Admin revokes them. Owners and Admins can call it with account credentials, but only the Owner can remove an Admin, and neither the Owner nor the caller can be removed here (409; leave with leaveOrganization). Send the member's current membership version as expectedVersion, because a stale version returns 409."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_REMOVE_ORGANIZATION_MEMBER, payload, options)

    def resend_organization_invitation(
        self, input: ResendOrganizationInvitationInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ResendOrganizationInvitationResponse]:
        "Resend an organization invitation\n\nEmails a pending invitation again with the same link and restarts its 7-day expiry. Owners and Admins can call it with account credentials and an optional Idempotency-Key header. An expired, revoked or accepted invitation returns 409, and a resend within 60 seconds of the last send, or past the organization's 30 sends an hour, returns 429. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_RESEND_ORGANIZATION_INVITATION, payload, options)

    def resubmit_ten_dlc_campaign(
        self, input: ResubmitTenDlcCampaignInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ResubmitTenDlcCampaignResponse]:
        "Resubmit a rejected campaign\n\nResubmits saved campaign corrections, with an optional appeal explanation. An explanation is required when content has not changed. If-Match must carry the ETag from your latest read of the campaign. Each accepted resubmission incurs the existing non-refundable registration amount. Replay pending requests with the same body, If-Match and Idempotency-Key; a request sent without a key can't be replayed. Idempotency-Key is optional: a retry with the same key and request within at least 24 hours of completion repeats nothing and answers the outcome of the first, and retries do not extend that window."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_RESUBMIT_TEN_DLC_CAMPAIGN, payload, options)

    def revoke_organization_invitation(
        self, input: RevokeOrganizationInvitationInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.RevokeOrganizationInvitationResponse]:
        "Revoke an organization invitation\n\nRevokes an invitation so its link can no longer be previewed or accepted; no email is sent, and an accepted invitation can't be revoked (409). Owners and Admins can call it with account credentials and an optional Idempotency-Key header. Revoking an invitation that is already revoked or expired succeeds. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_REVOKE_ORGANIZATION_INVITATION, payload, options)

    def revoke_organization_oauth_client_previous_secret(
        self,
        input: RevokeOrganizationOauthClientPreviousSecretInput,
        *,
        options: RequestOptions | None = None,
    ) -> RawResponse[models.RevokeOrganizationOauthClientPreviousSecretResponse]:
        "End an organization OAuth client's previous secret\n\nEnds the previous secret now, before the end its rotation chose. The current secret goes on working. Repeating it changes nothing."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(
            _OP_REVOKE_ORGANIZATION_OAUTH_CLIENT_PREVIOUS_SECRET, payload, options
        )

    def revoke_service_identity_credential_previous_secret(
        self,
        input: RevokeServiceIdentityCredentialPreviousSecretInput,
        *,
        options: RequestOptions | None = None,
    ) -> RawResponse[models.RevokeServiceIdentityCredentialPreviousSecretResponse]:
        "End a Service Identity M2M client's previous secret\n\nEnds an M2M client's previous secret now, before the end its rotation chose. The current secret goes on working. Repeating it changes nothing. An API key answers 409."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(
            _OP_REVOKE_SERVICE_IDENTITY_CREDENTIAL_PREVIOUS_SECRET, payload, options
        )

    def rotate_organization_oauth_client_secret(
        self,
        input: RotateOrganizationOauthClientSecretInput,
        *,
        options: RequestOptions | None = None,
    ) -> RawResponse[models.RotateOrganizationOauthClientSecretResponse]:
        "Rotate an organization OAuth client's secret\n\nGives the application a new secret, returned once as `secret`. The current one becomes the previous secret and keeps working for `expirePreviousSecretIn` seconds; a previous secret that still works ends at once. Send an Idempotency-Key and keep it across retries: a retry answers `secret: null`, while a new key or unkeyed retry rotates again and ends the secret it replaced. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(
            _OP_ROTATE_ORGANIZATION_OAUTH_CLIENT_SECRET, payload, options
        )

    def rotate_service_identity_credential_secret(
        self,
        input: RotateServiceIdentityCredentialSecretInput,
        *,
        options: RequestOptions | None = None,
    ) -> RawResponse[models.RotateServiceIdentityCredentialSecretResponse]:
        "Rotate a Service Identity M2M client's secret\n\nGives an M2M client a new secret, returned once as `secret`, and keeps its client ID. The current one becomes the previous secret and keeps working for `expirePreviousSecretIn` seconds; a previous secret that still works ends at once. Send an Idempotency-Key and keep it across retries: a retry answers `secret: null`, while a new key or unkeyed retry rotates again and ends the secret it replaced. An API key answers 409. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(
            _OP_ROTATE_SERVICE_IDENTITY_CREDENTIAL_SECRET, payload, options
        )

    def subscribe_sso(
        self, input: SubscribeSsoInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.SubscribeSsoResponse]:
        "Subscribe to organization SSO\n\nStarts the organization's SSO subscription, billed monthly in advance and prorated. Send the current quote from getSsoSubscription as expectedAmount, expectedCurrency and expectedCurrentPeriodEnd, because a changed price returns 409; the 202 means the request was accepted, and the charge and its outcome then show in the subscription's state. Only Owners and Admins can call it, with account credentials and an optional Idempotency-Key header. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_SUBSCRIBE_SSO, payload, options)

    def transfer_organization_ownership(
        self, input: TransferOrganizationOwnershipInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.TransferOrganizationOwnershipResponse]:
        "Transfer organization ownership to an existing member\n\nMakes another active member the Owner and turns the current Owner into a Member. Only the Owner can call it, with account credentials and an optional Idempotency-Key header. Send the organization's current version, not a membership version, as expectedVersion; a stale version or naming yourself returns 409. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_TRANSFER_ORGANIZATION_OWNERSHIP, payload, options)

    def trigger_ten_dlc_brand_otp(
        self, input: TriggerTenDlcBrandOtpInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.TenDlcBrandOtp]:
        "Trigger sole-proprietor OTP\n\nRequests delivery of a verification code for an organization-owned sole-proprietor brand. A 202 response acknowledges the delivery request and does not mean the brand has been verified. Inspect the OTP status and submit the received code through verifyTenDlcBrandOtp. Requests may be rate limited. Idempotency-Key is optional: a retry with the same key and request within at least 24 hours of completion repeats nothing and answers the outcome of the first, and retries do not extend that window. Supply organizationId for the organization that owns the registration."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_TRIGGER_TEN_DLC_BRAND_OTP, payload, options)

    def update_organization(
        self, input: UpdateOrganizationInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.UpdateOrganizationResponse]:
        "Change organization name\n\nRenames the organization and returns it with its new version. Owners and Admins can call it with account credentials. Send the current version as expectedVersion, because a stale version returns 409."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_UPDATE_ORGANIZATION, payload, options)

    def update_organization_member_role(
        self, input: UpdateOrganizationMemberRoleInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.UpdateOrganizationMemberRoleResponse]:
        "Change an organization member's role across all projects\n\nChanges an active member's role to admin, member or viewer. Owners and Admins can call it with account credentials, but only the Owner can make someone an Admin or change an Admin's role, and nobody can change the Owner's role or their own here (409). Send the member's current membership version as expectedVersion, because a stale version returns 409."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_UPDATE_ORGANIZATION_MEMBER_ROLE, payload, options)

    def update_organization_oauth_client(
        self, input: UpdateOrganizationOauthClientInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.UpdateOrganizationOauthClientResponse]:
        "Update an organization OAuth client\n\nRequires If-Match from the latest answer that returned the client. A stale value returns 412; a rotation makes earlier ETags stale too."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_UPDATE_ORGANIZATION_OAUTH_CLIENT, payload, options)

    def update_service_identity(
        self, input: UpdateServiceIdentityInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.UpdateServiceIdentityResponse]:
        "Update a Service Identity\n\nChanges a Service Identity's name, its permissions (the list replaces the current one) or its status. Disabling an identity stops its API keys and M2M tokens from authorizing requests without revoking them, and an identity managed by an app installation can't be changed (409). Owners and Admins can call it with account credentials; send the current version as expectedVersion, because a stale version returns 409."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_UPDATE_SERVICE_IDENTITY, payload, options)

    def update_ten_dlc_brand(
        self, input: UpdateTenDlcBrandInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.TenDlcBrand]:
        "Correct a brand\n\nUpdates a brand with a JSON Merge Patch of its profile: the fields the body names change, address merges field by field, and the rest keep their values. A PATCH containing only supportEmail commits synchronously. Registry-facing and mixed changes use a durable correction: the complete revised profile becomes active atomically once the registry applies it, and if registration then fails the brand reports action_required with that profile and its failureReasons. On a brand whose registration was not accepted, the same PATCH fixes and resubmits it; resubmitting unchanged details returns REGISTRATION_DETAILS_UNCHANGED. A brand's profile type is immutable. Idempotency-Key is optional: a retry with the same key and request within at least 24 hours of completion repeats nothing and answers the outcome of the first, and retries do not extend that window."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_UPDATE_TEN_DLC_BRAND, payload, options)

    def update_ten_dlc_campaign(
        self, input: UpdateTenDlcCampaignInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.TenDlcCampaign]:
        "Update a campaign\n\nUpdates the campaign fields the body names, as a JSON Merge Patch: an omitted field keeps its value, and null removes embeddedLinkSample. If-Match must carry the ETag from your latest read of the campaign. Name changes are local and allowed in every state. Eligible rejected campaigns save content locally until resubmit. Ready campaigns allow asynchronous sample changes. Other states lock campaign content. Idempotency-Key is optional: a retry with the same key and request within at least 24 hours of completion repeats nothing and answers the outcome of the first, and retries do not extend that window."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_UPDATE_TEN_DLC_CAMPAIGN, payload, options)

    def verify_ten_dlc_brand_otp(
        self, input: VerifyTenDlcBrandOtpInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.TenDlcBrandOtp]:
        "Verify sole-proprietor OTP\n\nSubmits otpPin for the selected organization-owned sole-proprietor brand and returns its updated, redacted verification state. A rejected code, a locked verification flow, or rate limiting is reported as an error; read the current OTP status before deciding whether to request another code. Idempotency-Key is optional: a retry with the same key and request within at least 24 hours of completion repeats nothing and answers the outcome of the first, and retries do not extend that window. Supply organizationId for the organization that owns the registration."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_VERIFY_TEN_DLC_BRAND_OTP, payload, options)


class SyncRawProjectsPlatformsImessageAssignmentsResource:
    def __init__(self, transport: SyncTransport) -> None:
        self._transport = transport

    def create(
        self, input: CreateSharedLineAssignmentInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.SharedLineAssignment]:
        "Create shared line assignment\n\nMaps an end user's iMessage handle — an E.164 phone number or an email address — onto one of the project's pooled shared iMessage lines, consuming a seat from the project's entitlement. The assigned number is allocated by the server. When an email address is supplied in `email` the user is sent an invite asynchronously to that address; it is never inferred from the handle, and the response never reports whether the send succeeded. Idempotency-Key is optional and retained for a non-sliding 24-hour window from completion. Requires the platforms:write permission bound to the project resource in the path."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_CREATE_SHARED_LINE_ASSIGNMENT, payload, options)

    def get(
        self, input: GetSharedLineAssignmentInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.SharedLineAssignment]:
        "Get shared line assignment\n\nReads one shared line assignment. Requires the platforms:read permission bound to the project resource in the path."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_GET_SHARED_LINE_ASSIGNMENT, payload, options)

    def list(
        self, input: ListSharedLineAssignmentsInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.SharedLineAssignmentPage]:
        "List shared line assignments\n\nLists the project's shared line assignments, oldest first. Released assignments are excluded unless includeReleased is set. Requires the platforms:read permission bound to the project resource in the path."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_LIST_SHARED_LINE_ASSIGNMENTS, payload, options)

    def release(
        self, input: ReleaseSharedLineAssignmentInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.SharedLineAssignment]:
        "Release shared line assignment\n\nReleases a shared line assignment, freeing both its seat and its handle for reassignment. The row is retained for audit and returned with releasedAt set, so repeating the call is safe. Requires the platforms:write permission bound to the project resource in the path."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_RELEASE_SHARED_LINE_ASSIGNMENT, payload, options)


class SyncRawProjectsPlatformsImessageResource:
    def __init__(self, transport: SyncTransport) -> None:
        self._transport = transport
        self.assignments = SyncRawProjectsPlatformsImessageAssignmentsResource(transport)


class SyncRawProjectsPlatformsResource:
    def __init__(self, transport: SyncTransport) -> None:
        self._transport = transport
        self.imessage = SyncRawProjectsPlatformsImessageResource(transport)

    def assign_sms_line_campaign(
        self, input: AssignSmsLineCampaignInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.Operation]:
        "Assign or replace SMS line campaign\n\nAttach a ready campaign from this project’s organization to its line. Requires platforms:write for the project; human and machine actors retain their authenticated identity. Requires the current assignment version. Provider provisioning runs asynchronously. If the operation fails, its `error` is the problem of one of these codes: `SMS_CAMPAIGN_PROVIDER_REJECTED`, `SMS_CAMPAIGN_RECONCILIATION_REQUIRED`, `SMS_CAMPAIGN_REVOKED`."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_ASSIGN_SMS_LINE_CAMPAIGN, payload, options)

    def assign_voice_line_profile(
        self, input: AssignVoiceLineProfileInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.VoiceLineProfileAssignment]:
        "Assign Voice line profile\n\nAssigns or replaces a line's explicit additional-profile override when the resource version matches. The current default cannot be assigned explicitly. The pstn_voice ability remains the admission source of truth. Requires platforms:write bound to the path project."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_ASSIGN_VOICE_LINE_PROFILE, payload, options)

    def batch_update_voice_line_profile_assignments(
        self,
        input: BatchUpdateVoiceLineProfileAssignmentsInput,
        *,
        options: RequestOptions | None = None,
    ) -> RawResponse[models.BatchUpdateVoiceLineProfileAssignmentsResponse]:
        "Batch update Voice line assignments\n\nAtomically sets additional-profile overrides or switches lines back to the project default for up to 100 Voice-capable lines. A null profileId means use the default. Every expected resource version must match or no line changes. Requires platforms:write bound to the path project."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(
            _OP_BATCH_UPDATE_VOICE_LINE_PROFILE_ASSIGNMENTS, payload, options
        )

    def cancel_operation(
        self, input: CancelOperationInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.Operation]:
        "Cancel operation\n\nWithdraws a provision that has not been fulfilled yet. This is an operations action rather than a DELETE, because there is nothing to delete: no resource exists until the work commits. Whether it is accepted depends on the resource type — a dedicated iMessage line may sit waiting on inventory for hours and withdrawing costs nothing, while an SMS number is cancellable during inventory waiting and answers 409 once the workflow commits to its first provider order. Campaign assignment and detachment operations cannot be cancelled in any state. Wait for completion before requesting another change; that new change is not a guaranteed rollback. The output-only `cancellable` field is a snapshot; the cancellation transaction always checks the current phase under a row lock. A cancel that loses the race against the work finishing also answers 409: the resource exists and is billed for, so what you want then is to release it. Nothing is charged for a cancelled provision — billing runs after the work, so there is never anything to refund. Requires the platforms:write permission bound to the project resource in the path."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_CANCEL_OPERATION, payload, options)

    def configure_voice_profile_outbound(
        self, input: ConfigureVoiceProfileOutboundInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ConfigureVoiceProfileOutboundResponse]:
        "Configure Voice outbound credential\n\nConfigures a SIP credential for outbound calls from a profile when the shared profile version matches. Outbound calls are paid usage, so the organization needs a payment method and no invoices overdue 7 days or more; otherwise this returns 402 ENTITLEMENT_REQUIRED with a reason. authentication.algorithm is required: SHA-256 is recommended, while MD5 is a weaker legacy option supported over UDP, TCP, and TLS; TLS is strongly recommended because UDP and TCP do not encrypt SIP signaling. The profileId may identify the default or an additional profile. The new password is returned once and is never recoverable: an idempotent replay returns null for authentication.password, so if the initial response is lost the client must call POST /v1/projects/{projectId}/platforms/voice/profiles/{profileId}/outbound/rotate to mint a new password. Idempotency-Key is optional and retained permanently per project and operation (exceeding the 24-hour non-sliding minimum). Requires platforms:write bound to the path project."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_CONFIGURE_VOICE_PROFILE_OUTBOUND, payload, options)

    def connect_email_domain(
        self, input: ConnectEmailDomainInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.Operation]:
        "Connect email domain\n\nReserves a normalized DNS domain and starts its durable email-provider setup. The accepted provision consumes one email-domain entitlement slot until it fails, is cancelled, or becomes a live resource; the plan's email.max_email_domains value sets the project limit. The customer resource does not exist until provider identity and DNS setup reach READY; poll the returned operation for progress. A domain may have only one unfinished provision or live resource globally. Email domains have no additional per-domain charge. Idempotency-Key is optional and permanent when supplied (retained permanently, exceeding the 24-hour non-sliding minimum): replaying the same key and canonical domain returns the original operation forever. Requires the platforms:write permission bound to the project resource in the path. If the operation fails, its `error` is the problem of one of these codes: `EMAIL_DOMAIN_PROVIDER_REJECTED`, `EMAIL_DOMAIN_VERIFICATION_FAILED`, `EMAIL_DOMAIN_VERIFICATION_TIMED_OUT`, `EMAIL_TENANT_SETUP_TIMED_OUT`."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_CONNECT_EMAIL_DOMAIN, payload, options)

    def connect_telegram_bot(
        self, input: ConnectTelegramBotInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.Operation]:
        "Connect Telegram bot\n\nStarts a free managed Telegram bot connection. Each project may own one current bot and have one unfinished Telegram provision, including user interaction and failure cleanup. Idempotency-Key is optional and permanent when supplied (retained permanently, exceeding the 24-hour non-sliding minimum): a matching key replays its original operation before either conflict check, even after completion or while a newer setup is active. Otherwise, an unfinished provision takes precedence over an existing bot and returns 409 TELEGRAM_PROVISION_IN_PROGRESS with its operationId and operationUrl; resume it, cancel it while cancellation is available, or wait for it to finish. Only when no provision is active does an existing non-retired bot return 409 TELEGRAM_BOT_ALREADY_CONNECTED with its resourceId; disconnect it before connecting another, even if messaging is disabled or disconnect is unfinished. Rejected keys remain reusable. Open detail.setupUrl to create a new bot, whose name and username are chosen in Telegram, or to connect an existing managed bot, then poll Location. The link remains usable while the operation is active and never expires. POST, GET and list share the same operation details. The API includes detail.setupUrl only for callers with platforms:write for the project; read-only callers receive the other details unchanged. If the operation fails, its `error` is the problem of one of these codes: `TELEGRAM_BOT_ALREADY_CONNECTED`, `TELEGRAM_CONFIGURATION_FAILED`."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_CONNECT_TELEGRAM_BOT, payload, options)

    def count_filtered_verification_codes(
        self, input: CountFilteredVerificationCodesInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.FilteredVerificationCodeCount]:
        "Count filtered verification codes\n\nCounts the verification codes Photon kept from this project's dedicated lines, optionally for one `platform`. Without `receivedAfter` and `receivedBefore` the window is the 30 days before the request; a window longer than 366 days is rejected. The response echoes the window it resolved, so the number always says which period it covers. Requires the platforms:read permission bound to the project resource in the path."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_COUNT_FILTERED_VERIFICATION_CODES, payload, options)

    def count_resource_filtered_verification_codes(
        self,
        input: CountResourceFilteredVerificationCodesInput,
        *,
        options: RequestOptions | None = None,
    ) -> RawResponse[models.FilteredVerificationCodeCount]:
        "Count a line's filtered verification codes\n\nCounts the verification codes Photon kept from one dedicated line. Without `receivedAfter` and `receivedBefore` the window is the 30 days before the request; a window longer than 366 days is rejected. The response echoes the window it resolved, so the number always says which period it covers. Answers 404 unless the project holds the resource now. Codes from an earlier tenure stay in the project-wide list. Filter by `platform` — a dedicated line receives both iMessage and WhatsApp. Requires the platforms:read permission bound to the project resource in the path."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(
            _OP_COUNT_RESOURCE_FILTERED_VERIFICATION_CODES, payload, options
        )

    def create_default_voice_profile(
        self, input: CreateDefaultVoiceProfileInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.VoiceProfile]:
        "Create default Voice profile\n\nCreates the project default Voice profile when absent. An identical replay returns the existing default without changing its version; a different existing default conflicts. Direction configuration is managed separately. Requires platforms:write bound to the path project."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_CREATE_DEFAULT_VOICE_PROFILE, payload, options)

    def create_voice_profile(
        self, input: CreateVoiceProfileInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.VoiceProfile]:
        "Create Voice profile\n\nCreates a direction-neutral additional Voice profile. The project default must already exist. Requires platforms:write bound to the path project."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_CREATE_VOICE_PROFILE, payload, options)

    def create_whatsapp_shared_line_assignment(
        self,
        input: CreateWhatsappSharedLineAssignmentInput,
        *,
        options: RequestOptions | None = None,
    ) -> RawResponse[models.SharedLineAssignment]:
        "Create WhatsApp shared line assignment\n\nMaps an end user's phone number onto one of the project's pooled shared WhatsApp lines, consuming a seat from the project's WhatsApp entitlement. The assigned number is allocated by the server. When an email address is supplied the user is sent an invite asynchronously; the response never reports whether that succeeded. Idempotency-Key is optional and retained for a non-sliding 24-hour window from completion. Requires the platforms:write permission bound to the project resource in the path."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_CREATE_WHATSAPP_SHARED_LINE_ASSIGNMENT, payload, options)

    def create_whatsapp_voip_sender(
        self, input: CreateWhatsappVoipSenderInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.Operation]:
        "Create WhatsApp VoIP sender\n\nRegisters an active, SMS-capable Photon VoIP line on this project's connected WhatsApp Business Account. The account is resolved server-side; callers never select a WABA. The platform creates or reuses the Meta number, requests and consumes the SMS ownership code internally, verifies it, and registers the sender. displayName is optional; when omitted the project agent profile name is snapshotted before acceptance. The VoIP line remains a separate resource and never receives the whatsapp_business ability. Idempotency-Key is optional and permanent when supplied (retained permanently, exceeding the 24-hour non-sliding minimum): replaying the same key and request parameters returns the original operation forever. Requires the platforms:write permission bound to the project resource in the path. If the operation fails, its `error` is the problem of one of these codes: `WHATSAPP_AUTHORIZATION_REVOKED`, `WHATSAPP_DISPLAY_NAME_CONFLICT`, `WHATSAPP_NUMBER_ADD_REFUSED`, `WHATSAPP_NUMBER_LOOKUP_FAILED`, `WHATSAPP_REGISTRATION_REFUSED`, `WHATSAPP_VERIFICATION_REFUSED`, `WHATSAPP_VERIFICATION_REQUEST_REFUSED`, `WHATSAPP_VERIFICATION_TIMED_OUT`."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_CREATE_WHATSAPP_VOIP_SENDER, payload, options)

    def delete_voice_profile(
        self, input: DeleteVoiceProfileInput, *, options: RequestOptions | None = None
    ) -> RawResponse[None]:
        "Delete Voice profile\n\nDeletes an additional profile when expectedVersion matches. Assigned profiles require force=true, which atomically removes every stored override so affected lines follow the default. The default can never be deleted. Requires platforms:write bound to the path project."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_DELETE_VOICE_PROFILE, payload, options)

    def delete_voice_profile_inbound(
        self, input: DeleteVoiceProfileInboundInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.VoiceProfileInboundConfiguration]:
        "Delete Voice inbound configuration\n\nRemoves a profile's inbound destination when the shared profile version matches. The profileId may identify the default or an additional profile. The profile and its line assignments remain. Removing a destination that is already absent changes nothing and keeps the profile version. Requires platforms:write bound to the path project."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_DELETE_VOICE_PROFILE_INBOUND, payload, options)

    def delete_voice_profile_outbound(
        self, input: DeleteVoiceProfileOutboundInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.DeleteVoiceProfileOutboundResponse]:
        "Revoke Voice outbound credential\n\nRevokes outbound calling for a profile when the shared profile version matches. The profileId may identify the default or an additional profile. The profile, inbound destination, and line assignments remain. Requires platforms:write bound to the path project."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_DELETE_VOICE_PROFILE_OUTBOUND, payload, options)

    def disconnect_whatsapp_business_account(
        self,
        input: DisconnectWhatsappBusinessAccountInput,
        *,
        options: RequestOptions | None = None,
    ) -> RawResponse[models.Operation]:
        "Disconnect WhatsApp Business account\n\nDisconnects every attached WhatsApp sender, then unsubscribes our app and removes the project's business account connection. Photon VoIP lines and the numbers in Meta remain. Poll the returned operation. Meta's answers do not fail it: each sender is released as `DELETE /platforms/resources/:resourceId` does, and our app's unsubscribe is a best effort, tried up to three times, a second or two apart, only while the failure is temporary. New signups are blocked while disconnecting, and existing provisions must finish before this request can be accepted. If the operation fails, its `error` is the problem of one of these codes: `WHATSAPP_ACCOUNT_DISCONNECT_FAILED`."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_DISCONNECT_WHATSAPP_BUSINESS_ACCOUNT, payload, options)

    def get_default_voice_profile(
        self, input: GetDefaultVoiceProfileInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.VoiceProfile]:
        "Get default Voice profile\n\nGets the profile currently selected as the project default, including its optional inbound delivery state. Requires platforms:read bound to the path project."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_GET_DEFAULT_VOICE_PROFILE, payload, options)

    def get_email_delivery_metrics(
        self, input: GetEmailDeliveryMetricsInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.EmailDeliveryMetrics]:
        "Get email delivery metrics\n\nReads cached supplementary email series for the exact Project and rolling day or week. Coverage is eligible single-recipient messages; multi-recipient and simulator traffic is excluded. Observed complaints include reported feedback only. Missing data is distinct from zero. Original timestamps and availability are preserved; freshness describes retrieval, not complete event coverage. These series are not complete recipient totals, billing totals or Photon reputation rates. This read never queries the delivery provider or authorizes sending. Requires platforms:read for the path Project."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_GET_EMAIL_DELIVERY_METRICS, payload, options)

    def get_email_sending_policies(
        self, input: GetEmailSendingPoliciesInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.EmailSendingPolicies]:
        "Get email sending policies\n\nReads Organization email recipient allowances shared across all its Projects, with rolling 60-second and 24-hour windows. Also returns Project and Organization review status and Photon policy pauses. Projects have no separate recipient quota. These limits are independent of subscription allowances. A policy pause blocks sending; an unpaused policy does not guarantee that every domain, suppression or account check permits a send. Requires platforms:read for the path Project."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_GET_EMAIL_SENDING_POLICIES, payload, options)

    def get_imessage(
        self, input: GetProjectImessagePlatformInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ProjectPlatformSettings]:
        "Get project iMessage platform\n\nReports whether the project is on shared or dedicated iMessage lines, derived from its billing entitlements. Shared mode carries the seat cap. Both say whether a dedicated line requested now would be assigned without waiting. Requires the platforms:read permission bound to the project resource in the path."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_GET_PROJECT_IMESSAGE_PLATFORM, payload, options)

    def get_imessage_profile_sharing(
        self, input: GetImessageProfileSharingInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ImessageProfileSharing]:
        "Get iMessage profile sharing\n\nReads whether the project's dedicated lines share their iMessage contact profile automatically. Off until set. Requires platforms:read bound to the path project."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_GET_IMESSAGE_PROFILE_SHARING, payload, options)

    def get_operation(
        self, input: GetOperationInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.GetOperationResponse]:
        "Get operation\n\nReads one operation using the same operation representation as creation and list. The API includes detail.setupUrl only with platforms:write for this project. This is the polling endpoint every asynchronous request here points its Location at, and it resolves from the moment that request is accepted — an operation is committed before its work is dispatched, so there is no window in which the URL 404s. Poll until `state` is one of `succeeded`, `failed` or `cancelled`, pacing from the Retry-After the accepting response returned. While an email domain waits for DNS, `detail` always contains the manual records and may additionally contain `automaticSetup` with a signed provider URL to open separately. Once the operation has produced a resource, the response carries that resource too, so the poll that finishes is also the one that tells you what you got. `succeeded` means the work is done; billing runs behind it and is not something the caller waits on. Operations are never purged, so a 404 means the id was never this project's. Requires the platforms:read permission bound to the project resource in the path."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_GET_OPERATION, payload, options)

    def get_project_whatsapp_platform(
        self, input: GetProjectWhatsappPlatformInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ProjectPlatformSettings]:
        "Get project WhatsApp platform\n\nReports whether the project is on shared or dedicated WhatsApp lines, derived from its billing entitlements. Shared mode carries the seat cap. Both say whether a dedicated line requested now would be assigned without waiting. Requires the platforms:read permission bound to the project resource in the path."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_GET_PROJECT_WHATSAPP_PLATFORM, payload, options)

    def get_resource(
        self, input: GetResourceInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.Resource]:
        "Get resource\n\nReads one resource the project holds. A released number stays readable and reads `retired`, because it remains part of this project's history. A dedicated line given back does NOT: returning it to inventory is what makes it claimable by someone else, so it answers 404 and the operation that returned it is the record that this project once held it. Requires the platforms:read permission bound to the project resource in the path."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_GET_RESOURCE, payload, options)

    def get_sms_line_campaign_assignment(
        self, input: GetSmsLineCampaignAssignmentInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.GetSmsLineCampaignAssignmentResponse]:
        "Get SMS line campaign assignment\n\nRead the last confirmed campaign and current eligibility. Follow changes through their operations. Eligibility is a control-plane assessment, not a delivery or recipient-consent guarantee."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_GET_SMS_LINE_CAMPAIGN_ASSIGNMENT, payload, options)

    def get_voice_line_profile_assignment(
        self, input: GetVoiceLineProfileAssignmentInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.VoiceLineProfileAssignment]:
        "Get Voice line profile assignment\n\nGets the explicit additional-profile override for an owned Voice-capable line. A line following the project default returns 200 without profileId. Requires platforms:read bound to the path project."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_GET_VOICE_LINE_PROFILE_ASSIGNMENT, payload, options)

    def get_voice_profile(
        self, input: GetVoiceProfileInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.VoiceProfile]:
        "Get Voice profile\n\nGets one reusable Voice profile, including its optional inbound delivery state. Requires platforms:read bound to the path project."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_GET_VOICE_PROFILE, payload, options)

    def get_whatsapp_business_account(
        self, input: GetWhatsappBusinessAccountInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.WhatsappBusinessAccount]:
        "Get WhatsApp Business account\n\nGets the one WhatsApp Business Account this project has connected, with its number of live senders. Senders are resources and are listed by GET /platforms/resources?ability=whatsapp_business. The account is not a resource and carries no access token. Meta's retained numbers are listed separately by GET /platforms/whatsapp-business/account/phone-numbers. `subscribedAt` is absent until our app is attached to the account's webhooks. Requires the platforms:read permission bound to the project resource in the path."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_GET_WHATSAPP_BUSINESS_ACCOUNT, payload, options)

    def get_whatsapp_business_verification_code(
        self,
        input: GetWhatsappBusinessVerificationCodeInput,
        *,
        options: RequestOptions | None = None,
    ) -> RawResponse[models.GetWhatsappBusinessVerificationCodeResponse]:
        "Get WhatsApp Business verification code\n\nReturns the latest six-digit WhatsApp Business ownership code received by SMS for an active Photon VOIP number, but only when its provider timestamp is strictly newer than the required receivedAfter boundary. receivedAfter must be an RFC 3339 timestamp between this request's arrival time and two minutes before it; once it expires, restart Meta's verification flow with a new boundary. A missing newer code is a retryable 404 with Retry-After: 2. Poll after 2, 4, 8, then 10 seconds, applying ±20% jitter and capping later intervals at 10 seconds. Stop when the original boundary is two minutes old. Responses are never cached. Requires the platforms:write permission bound to the project resource in the path."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(
            _OP_GET_WHATSAPP_BUSINESS_VERIFICATION_CODE, payload, options
        )

    def get_whatsapp_shared_line_assignment(
        self, input: GetWhatsappSharedLineAssignmentInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.SharedLineAssignment]:
        "Get WhatsApp shared line assignment\n\nReads one WhatsApp shared line assignment. Requires the platforms:read permission bound to the project resource in the path."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_GET_WHATSAPP_SHARED_LINE_ASSIGNMENT, payload, options)

    def list_email_recommendations(
        self, input: ListEmailRecommendationsInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.EmailRecommendations]:
        "List email recommendations\n\nReads Photon guidance from stored sending policies, sending setup and domain checks. Project and Organization restrictions repeat on each page of domain observations. Follow nextPageToken until it is absent; domainObservations describe only the current page. Recommendations are advisory reads, never permission to send or resume. Reputation-rate guidance and supplementary delivery advice are explicitly unavailable until their sources are integrated. An empty list does not indicate healthy reputation or resolved findings. Requires platforms:read for the path Project."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_LIST_EMAIL_RECOMMENDATIONS, payload, options)

    def list_filtered_verification_codes(
        self, input: ListFilteredVerificationCodesInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.FilteredVerificationCodePage]:
        "List filtered verification codes\n\nLists the verification codes Photon kept from this project's dedicated lines. Inbound messages that carry a one-time code are filtered before delivery; this is the record that they arrived, so a quiet line can be told apart from a broken one. It records the receiving line, its platform and when the code arrived — never the code itself. Each entry names the dedicated line (`resourceId`) that received it. Newest first, within an optional inclusive `receivedAfter`/`receivedBefore` window. A page may hold fewer than `pageSize` entries and still return a `nextPageToken`; only its absence means the end. Filter by `platform`; to read one line, use its own filtered-otp path. Requires the platforms:read permission bound to the project resource in the path."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_LIST_FILTERED_VERIFICATION_CODES, payload, options)

    def list_number_area_codes(
        self, input: ListNumberAreaCodesInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ListNumberAreaCodesResponse]:
        "List number area codes\n\nLists current provider coverage for US local numbers, sorted and deduplicated. Coverage does not guarantee inventory carrying every required feature. New area-specific purchases must use a listed code; accepted purchases keep waiting if coverage later changes. Requires platforms:read for the path project."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_LIST_NUMBER_AREA_CODES, payload, options)

    def list_number_countries(
        self, input: ListNumberCountriesInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ListNumberCountriesResponse]:
        "List number countries\n\nLists supported purchase countries independently of current provider inventory. Requires platforms:read for the path project."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_LIST_NUMBER_COUNTRIES, payload, options)

    def list_operations(
        self, input: ListOperationsInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.OperationPage]:
        "List operations\n\nLists the project's operations using the same operation representation as creation and GET. The API includes detail.setupUrl only with platforms:write for this project. Results are oldest first — every provision and release it has ever asked for, including the ones still running. This is the entire in-flight view: a resource only appears once it is real, so nothing half-built shows up in the resource list and nothing in flight is missing from this one. Filter by `resourceId` to get one resource's whole history, which for a pooled line is every tenure this project has had on it. `state` is comma-separated; `type` accepts one operation type and an absent filter means everything, including failed and cancelled operations. `endedAfter` keeps only operations that finished after that instant, so what failed or was withdrawn recently is one short page. Requires the platforms:read permission bound to the project resource in the path."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_LIST_OPERATIONS, payload, options)

    def list_project_platforms(
        self, input: ListProjectPlatformsInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ListProjectPlatformsResponse]:
        "List project platforms\n\nLists the platform types available to this project. Every project currently sees the same fixed public contract, answered in-process rather than forwarded, so the list survives an outage of the private service. The project binding exists so that answer can narrow per project without moving the route. Requires the platforms:read permission bound to the project resource in the path."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_LIST_PROJECT_PLATFORMS, payload, options)

    def list_resource_filtered_verification_codes(
        self,
        input: ListResourceFilteredVerificationCodesInput,
        *,
        options: RequestOptions | None = None,
    ) -> RawResponse[models.FilteredVerificationCodePage]:
        "List a line's filtered verification codes\n\nLists the verification codes Photon kept from one dedicated line. Inbound messages that carry a one-time code are filtered before delivery; this is the record that they arrived, so a quiet line can be told apart from a broken one. It records the receiving line, its platform and when the code arrived — never the code itself. Each entry names the dedicated line (`resourceId`) that received it. Newest first, within an optional inclusive `receivedAfter`/`receivedBefore` window. A page may hold fewer than `pageSize` entries and still return a `nextPageToken`; only its absence means the end. Answers 404 unless the project holds the resource now. Codes from an earlier tenure stay in the project-wide list. Filter by `platform` — a dedicated line receives both iMessage and WhatsApp. Requires the platforms:read permission bound to the project resource in the path."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(
            _OP_LIST_RESOURCE_FILTERED_VERIFICATION_CODES, payload, options
        )

    def list_resources(
        self, input: ListResourcesInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ResourcePage]:
        "List resources\n\nLists the project's resources, oldest first, including retired ones unless `state` filters them out. Filter by `type`, by enabled `ability` and by comma-separated `state`. Lifecycle states are unallocated, active and retired; active means owned and non-retired, not provider-confirmed readiness. Every VoIP resource includes detail.activationState: activating or active, defaulting to active without owner-matched saved state. state=active includes numbers still activating. Requires the platforms:read permission bound to the project resource in the path."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_LIST_RESOURCES, payload, options)

    def list_voice_profiles(
        self, input: ListVoiceProfilesInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.VoiceProfilePage]:
        "List Voice profiles\n\nLists reusable Voice profiles in this project. Requires platforms:read bound to the path project."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_LIST_VOICE_PROFILES, payload, options)

    def list_whatsapp_account_phone_numbers(
        self, input: ListWhatsappAccountPhoneNumbersInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ListWhatsappAccountPhoneNumbersResponse]:
        "List WhatsApp account phone numbers\n\nLists the connected WABA's phone numbers directly from Meta, including numbers whose Photon sender was disconnected. Ownership is photon for a number in this project's current Photon inventory and meta otherwise. Match a Photon SMS number by its E.164 phoneNumber and reuse its existing displayName when reconnecting. A null name is unavailable, not permission to choose a new name. A failed lookup returns an error rather than an empty list. Numbers are ordered by phoneNumberId and paged: follow nextPageToken until it is absent before concluding a number is not in the WABA. Requires platforms:read on the path project."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_LIST_WHATSAPP_ACCOUNT_PHONE_NUMBERS, payload, options)

    def list_whatsapp_shared_line_assignments(
        self,
        input: ListWhatsappSharedLineAssignmentsInput,
        *,
        options: RequestOptions | None = None,
    ) -> RawResponse[models.SharedLineAssignmentPage]:
        "List WhatsApp shared line assignments\n\nLists the project's WhatsApp shared line assignments, oldest first. Released assignments are excluded unless includeReleased is set. Requires the platforms:read permission bound to the project resource in the path."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_LIST_WHATSAPP_SHARED_LINE_ASSIGNMENTS, payload, options)

    def provision_imessage_dedicated_line(
        self, input: ProvisionImessageDedicatedLineInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.Operation]:
        "Provision dedicated iMessage line\n\nClaims one dedicated iMessage line for the project and enables iMessage on it. Always answers 202 with an operation: dedicated lines are allocated from available capacity, and unavailable capacity causes a wait rather than a failure — this can legitimately stay `running` for hours, which is exactly why the response is a handle to poll rather than a number. The project's messaging subscription must grant the dedicated iMessage lines entitlement (`imessage_dedicated_lines.can_purchase`), and that is checked before capacity is reserved. The line's own charge starts when a line is claimed; the subscription that grants the entitlement bills on its own terms, which cancelling a request does not change. Waiting requests are served first come, first served. One that is still waiting is cancelled with a `reason` if the project is deleted (`project_deleted`) or its plan stops selling dedicated lines (`entitlement_lost`); while the payer is restricted for overdue payment it keeps waiting. If you no longer want to wait, POST to the operation's cancel endpoint, which charges nothing for the line. Idempotency-Key is optional and permanent when supplied (retained permanently, exceeding the 24-hour non-sliding minimum): repeating it returns the same operation forever, and a further line needs a new key or no key, including while others are still waiting. An optional promotionCode is checked and claimed here, before the request waits for a line: a code that can't be used answers 409 PROMOTION_CODE_REJECTED and starts nothing. Requires the platforms:write permission bound to the project resource in the path. If the operation fails, its `error` is the problem of one of these codes: `CHARGE_REFUSED`, `ENTERPRISE_PLAN_REQUIRED`."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_PROVISION_IMESSAGE_DEDICATED_LINE, payload, options)

    def provision_whatsapp_dedicated_line(
        self, input: ProvisionWhatsappDedicatedLineInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.Operation]:
        "Provision dedicated WhatsApp line\n\nProvisions one dedicated WhatsApp line with WhatsApp and shared Voice enabled. It attaches to an eligible iMessage line the project already owns when possible so both products keep the same number; otherwise it claims healthy, available WhatsApp-capable dedicated-line inventory. Always answers 202, because waiting when no inventory is available is not a failure. The product opens its own charge period after the abilities are enabled; Voice has no separate charge. Waiting requests are served first come, first served, and are cancelled with a `reason` exactly as for a dedicated iMessage line. Cancel the returned operation to stop waiting. An optional promotionCode is checked and claimed here, before the request waits for a line: a code that can't be used answers 409 PROMOTION_CODE_REJECTED and starts nothing. Idempotency-Key is optional and permanent when supplied (retained permanently, exceeding the 24-hour non-sliding minimum): repeating it returns the same operation forever. If the operation fails, its `error` is the problem of one of these codes: `CHARGE_REFUSED`, `ENTERPRISE_PLAN_REQUIRED`."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_PROVISION_WHATSAPP_DEDICATED_LINE, payload, options)

    def purchase_sms_number(
        self, input: PurchaseSmsNumberInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.Operation]:
        'Purchase SMS number\n\nBuys one US local number from the provider and records it as a resource with SMS enabled. Requires countryCode (US) and accepts an optional three-digit geographic areaCode. The server selects an exact matching number. While inventory is empty the operation keeps searching, and the caller can cancel it until ordering begins; a search still empty one minute after the operation was created fails it with `NUMBER_INVENTORY_UNAVAILABLE`. Always answers 202 with an operation: the work runs behind the response, and the Location points at the operation to poll. New area-specific requests must appear in current provider coverage; discover it with GET /sms/numbers/area-codes?countryCode=US. Coverage and subscription checks run before operation creation. Billing follows delivery. Replays return the original operation without checking current coverage. Idempotency-Key is optional and permanent when supplied (retained permanently, exceeding the 24-hour non-sliding minimum): repeating it returns the same operation forever, never a second number. A further number needs a new key or no key, including while others are still running. An optional promotionCode is redeemed with the number\'s charge, which follows delivery: a code billing refuses hands the number back, and its release operation carries the refusal (`reason` `charge_refused`, with `detail.chargeRefusal` `{ code: "promotion_code_rejected", detail: <why> }`). Requires the platforms:write permission bound to the project resource in the path. If the operation fails, its `error` is the problem of one of these codes: `ENTITLEMENT_REQUIRED`, `NUMBER_INVENTORY_UNAVAILABLE`, `NUMBER_ORDER_FAILED`, `NUMBER_ORDER_RECONCILIATION_REQUIRED`, `NUMBER_SEARCH_FAILED`.'
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_PURCHASE_SMS_NUMBER, payload, options)

    def release_imessage_dedicated_line(
        self, input: ReleaseImessageDedicatedLineInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.Operation]:
        "Release dedicated iMessage line\n\nRemoves only iMessage from one dedicated line. Shared Voice is removed only when WhatsApp is absent; if WhatsApp remains, Voice, the resource, ownership, and phone number are preserved. Usually finishes inside this request and answers 200; a slow workflow answers 202 with an operation to poll. Takes no Idempotency-Key because the open iMessage charge period identifies this product tenure. If the operation fails, its `error` is the problem of one of these codes: `RESOURCE_NOT_FOUND`."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_RELEASE_IMESSAGE_DEDICATED_LINE, payload, options)

    def release_resource(
        self, input: ReleaseResourceInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.Operation]:
        "Release resource\n\nGives one resource back, whatever it is. What that means is the resource's own business: an SMS number goes back to the provider and is retired, a dedicated iMessage line goes back to the shared pool and stays in existence for someone else to claim. Either way the provider is contacted first where there is one, then a single transaction disables every ability, ends the project's hold and closes the charge period — so a provider that refuses leaves the resource exactly as it was, still owned and still billed. A WhatsApp Business sender is the exception: Meta never holds its release. A number on a Photon VoIP line is deregistered as a best effort, tried up to three times, a second or two apart, only while the failure is temporary; a number the customer brought is not sent to Meta at all; the sender is retired either way, and the number stays in the customer's WhatsApp Business Account. Usually finishes inside this request and answers 200; if the provider is slow it answers 202 and the Location points at the operation to poll. The decrement runs behind the answer either way, so the resource is gone when you are told it is. Takes no Idempotency-Key — releasing the same resource twice is the same request. Releasing one that is already gone answers 404. Requires the platforms:write permission bound to the project resource in the path. If the operation fails, its `error` is the problem of one of these codes: `EMAIL_DOMAIN_RELEASE_FAILED`, `NUMBER_RELEASE_FAILED`, `RESOURCE_NOT_FOUND`, `TELEGRAM_RELEASE_FAILED`, `WHATSAPP_SENDER_RELEASE_FAILED`."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_RELEASE_RESOURCE, payload, options)

    def release_whatsapp_dedicated_line(
        self, input: ReleaseWhatsappDedicatedLineInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.Operation]:
        "Release dedicated WhatsApp line\n\nRemoves only WhatsApp from one dedicated line. Shared Voice is removed only when iMessage is absent; if iMessage remains, Voice, the resource, ownership, and phone number are preserved. Usually finishes inside this request and answers 200; a slow workflow answers 202 with an operation to poll. Takes no Idempotency-Key because the open WhatsApp charge period identifies this product tenure. If the operation fails, its `error` is the problem of one of these codes: `RESOURCE_NOT_FOUND`."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_RELEASE_WHATSAPP_DEDICATED_LINE, payload, options)

    def release_whatsapp_shared_line_assignment(
        self,
        input: ReleaseWhatsappSharedLineAssignmentInput,
        *,
        options: RequestOptions | None = None,
    ) -> RawResponse[models.SharedLineAssignment]:
        "Release WhatsApp shared line assignment\n\nReleases a WhatsApp shared line assignment, freeing its seat for reassignment. The row is retained for audit and returned with releasedAt set, so repeating the call is safe. Requires the platforms:write permission bound to the project resource in the path."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(
            _OP_RELEASE_WHATSAPP_SHARED_LINE_ASSIGNMENT, payload, options
        )

    def replace_voice_profile_inbound(
        self, input: ReplaceVoiceProfileInboundInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.VoiceProfileInboundConfiguration]:
        "Replace Voice inbound configuration\n\nCreates or fully replaces a profile's inbound destination when the shared profile version matches. The profileId may identify the default or an additional profile. Credentials are required and nullable; null removes destination authentication. A body that matches the stored destination and credentials changes nothing and keeps the profile version. Requires platforms:write bound to the path project."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_REPLACE_VOICE_PROFILE_INBOUND, payload, options)

    def rotate_voice_profile_outbound_credential(
        self,
        input: RotateVoiceProfileOutboundCredentialInput,
        *,
        options: RequestOptions | None = None,
    ) -> RawResponse[models.RotateVoiceProfileOutboundCredentialResponse]:
        "Rotate Voice outbound credential\n\nRotates a SIP profile's outbound credential when expectedVersion matches. The profileId may identify the default or an additional profile. Normal rotation gives the previous credential one hour of grace; emergency rotation gives none. The new password is returned once and is never recoverable: an idempotent replay returns null for password, so if the initial response is lost the client must call this endpoint again with a new Idempotency-Key and the current expectedVersion to mint a new password. Idempotency-Key is optional and retained permanently per project and operation (exceeding the 24-hour non-sliding minimum). Requires platforms:write bound to the path project."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(
            _OP_ROTATE_VOICE_PROFILE_OUTBOUND_CREDENTIAL, payload, options
        )

    def set_imessage_profile_sharing(
        self, input: SetImessageProfileSharingInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ImessageProfileSharing]:
        "Set iMessage profile sharing\n\nTurns automatic sharing of the iMessage contact profile on or off for the project's dedicated lines. Lines in none mode and shared lines never share. Writing the current value changes nothing, so a repeated request needs no Idempotency-Key. The setting does not change any line's resourceVersion. Requires platforms:write bound to the path project."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_SET_IMESSAGE_PROFILE_SHARING, payload, options)

    def unassign_sms_line_campaign(
        self, input: UnassignSmsLineCampaignInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.Operation]:
        "Unassign SMS line campaign\n\nAny project writer, including a scoped API key, may detach the campaign. The number and campaign remain owned. Requires expectedVersion. Local eligibility is blocked immediately; provider detachment runs asynchronously. If the operation fails, its `error` is the problem of one of these codes: `SMS_CAMPAIGN_PROVIDER_REJECTED`, `SMS_CAMPAIGN_RECONCILIATION_REQUIRED`, `SMS_CAMPAIGN_REVOKED`."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_UNASSIGN_SMS_LINE_CAMPAIGN, payload, options)

    def unassign_voice_line_profile(
        self, input: UnassignVoiceLineProfileInput, *, options: RequestOptions | None = None
    ) -> RawResponse[None]:
        "Unassign Voice line profile\n\nRemoves a line's explicit override when the resource version matches so the line follows the project default. Profiles and the pstn_voice ability are unchanged. Requires platforms:write bound to the path project."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_UNASSIGN_VOICE_LINE_PROFILE, payload, options)

    def update_default_voice_profile(
        self, input: UpdateDefaultVoiceProfileInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.VoiceProfile]:
        "Update default Voice profile\n\nPatches the default profile's protocol or mediaEncryption when expectedVersion matches. Omitted fields are preserved. Its server-assigned name is immutable, and directional configuration addresses the profile by the id this resource returns. Requires platforms:write bound to the path project."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_UPDATE_DEFAULT_VOICE_PROFILE, payload, options)

    def update_voice_profile(
        self, input: UpdateVoiceProfileInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.VoiceProfile]:
        "Update Voice profile\n\nPatches an additional profile's name, protocol, or mediaEncryption when expectedVersion matches. Omitted fields are preserved. The default profile's metadata changes only through PATCH /v1/projects/{projectId}/platforms/voice/profiles/default, so a name, protocol, or mediaEncryption patch addressed to its profileId is refused with 409. Directional configuration is managed through the profile's inbound and outbound endpoints. Requires platforms:write bound to the path project."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_UPDATE_VOICE_PROFILE, payload, options)

    def update_voice_profile_inbound(
        self, input: UpdateVoiceProfileInboundInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.VoiceProfileInboundConfiguration]:
        "Update Voice inbound configuration\n\nUpdates selected fields of a profile's inbound destination when the shared profile version matches. The profileId may identify the default or an additional profile. At least one of destinationUri or credentials is required. Credential omission preserves destination authentication, null removes it, and an object replaces it atomically. A request whose fields all match what is stored changes nothing and keeps the profile version. Requires platforms:write bound to the path project."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_UPDATE_VOICE_PROFILE_INBOUND, payload, options)

    def update_voice_profile_outbound_authentication(
        self,
        input: UpdateVoiceProfileOutboundAuthenticationInput,
        *,
        options: RequestOptions | None = None,
    ) -> RawResponse[models.UpdateVoiceProfileOutboundAuthenticationResponse]:
        "Update Voice outbound authentication\n\nChanges a SIP profile's outbound Digest algorithm when expectedVersion matches. The profileId may identify the default or an additional profile. This policy-only change preserves the password, username, and any previous-password grace deadline. SHA-256 is recommended; MD5 is a weaker legacy option. Returns non-secret outbound metadata and the profile version. Requires platforms:write bound to the path project."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(
            _OP_UPDATE_VOICE_PROFILE_OUTBOUND_AUTHENTICATION, payload, options
        )


class SyncRawProjectsBillingResource:
    def __init__(self, transport: SyncTransport) -> None:
        self._transport = transport

    def change_project_subscription_plan(
        self, input: ChangeProjectSubscriptionPlanInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.BillingOperation]:
        "Change a project subscription's plan\n\nChanges the plan one of the project's subscriptions holds, redeeming promotionCode when given. Moving to a higher tier upgrades immediately; moving to a lower tier schedules a downgrade at period end. To leave a paid plan, change to the category's default plan (isDefault: true in listBillingPlans); to cancel a scheduledPlanChange, change to the plan currently held. Returns 202 Accepted with an ADS-0004 operation and a Location header to poll until succeeded or failed; replaying the request returns the same operation. Requires project:manage_billing. An Idempotency-Key header is optional; completed idempotency records are retained for at least 24 hours without sliding on retry."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_CHANGE_PROJECT_SUBSCRIPTION_PLAN, payload, options)

    def get_billing_plan(
        self, input: GetBillingPlanInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.BillingPlan]:
        "Get a billing plan\n\nReturns a single published billing plan by its id. No authentication is required. Reading the catalog does not change billing."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_GET_BILLING_PLAN, payload, options)

    def get_project_billing_operation(
        self, input: GetProjectBillingOperationInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.BillingOperation]:
        "Get project billing operation\n\nReturns the authoritative ADS-0004 state of an asynchronous project billing operation. Poll while status is pending or requires_action (honoring Retry-After) until succeeded or failed."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_GET_PROJECT_BILLING_OPERATION, payload, options)

    def get_project_billing_usage(
        self, input: GetProjectBillingUsageInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.GetProjectBillingUsageResponse]:
        "Get project billing usage\n\nReturns the current billing-period metered usage of each subscription the project holds: its period, accrued cost, and usage per metric. Optionally filter by category. Requires project:read_usage. Does not modify billing."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_GET_PROJECT_BILLING_USAGE, payload, options)

    def get_project_subscription(
        self, input: GetProjectSubscriptionInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.BillingSubscription]:
        "Get a project subscription\n\nReturns the authoritative live state of one of the project's subscriptions: the summary fields plus active plan terms, overrides, held fixed charges, coupons, billing period, and timeZone. Returns 404 SUBSCRIPTION_NOT_FOUND when the project holds no such subscription. Requires project:read_billing."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_GET_PROJECT_SUBSCRIPTION, payload, options)

    def list_billing_plans(
        self, input: ListBillingPlansInput | None = None, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ListBillingPlansResponse]:
        "List billing plans\n\nLists published public billing plans. Optionally filter by category. No authentication is required. Reading the catalog does not change billing."
        payload = (input or ListBillingPlansInput()).model_dump(
            mode="json", by_alias=True, exclude_unset=True
        )
        return self._transport.request(_OP_LIST_BILLING_PLANS, payload, options)

    def list_project_subscriptions(
        self, input: ListProjectSubscriptionsInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ListProjectSubscriptionsResponse]:
        "List project subscriptions\n\nLists a summary of each subscription the project holds, from low-latency snapshots: the plan held, the feature entitlements in effect, the payer's standing, and a scheduled plan change. For pricing, held fixed charges, coupons, and the billing period, read the subscription by id with getProjectSubscription. Requires project:read_usage."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_LIST_PROJECT_SUBSCRIPTIONS, payload, options)

    def preview_project_billing_change(
        self, input: PreviewProjectBillingChangeInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.BillingChangePreview]:
        "Preview a project billing change\n\nPreviews a plan change (type: plan_change) or fixed-charge quantity change (type: fixed_charge) on one of the project's subscriptions, named by subscriptionId, returning simulated dueNow, dueLater, upcomingInvoices, and nextCharge. Execute plan changes with changeProjectSubscriptionPlan; fixed-charge units (such as dedicated lines and phone numbers) are purchased or released via their owning product APIs. Including promotionCode requires project:manage_billing. Does not modify billing."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_PREVIEW_PROJECT_BILLING_CHANGE, payload, options)


class SyncRawProjectsAgentProfileResource:
    def __init__(self, transport: SyncTransport) -> None:
        self._transport = transport

    def commit_avatar(
        self, input: CommitAgentProfileAvatarInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.AgentProfile]:
        "Commit agent avatar\n\nCommits an agent avatar previously uploaded through createAgentProfileAvatarUpload. Call this only after the direct multipart upload succeeds, using the uploadId from the same upload session. The service validates the temporary object's Project ownership, size, content type, image bytes, dimensions, encryption, and age before changing the agent profile."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_COMMIT_AGENT_PROFILE_AVATAR, payload, options)

    def create_avatar_upload(
        self, input: CreateAgentProfileAvatarUploadInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.AgentProfileAvatarUpload]:
        "Create agent avatar upload\n\nCreates a ten-minute, Project-bound presigned S3 POST for a JPEG, PNG, or WebP agent avatar up to 5 MiB. Copy every returned formFields entry into a multipart/form-data request to uploadUrl, append the local file as the final form part, and upload it directly without sending Photon credentials. After the upload succeeds, call commitAgentProfileAvatar with the returned uploadId. Do not cache or log the upload URL or form fields."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_CREATE_AGENT_PROFILE_AVATAR_UPLOAD, payload, options)

    def get(
        self, input: GetAgentProfileInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.AgentProfile]:
        "Get agent profile\n\nReturns the agent profile belonging to the identified project. The profile is project-scoped and is distinct from the authenticated account's personal profile. Use the dedicated avatar operations when uploading or removing an agent avatar."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_GET_AGENT_PROFILE, payload, options)

    def reset_avatar(
        self, input: ResetAgentProfileAvatarInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.AgentProfile]:
        "Reset agent avatar\n\nReplaces the selected project's agent avatar with the project's default avatar, a generated planet image derived from the project ID, and returns the updated agent profile. The reset does not restore an earlier avatar: a custom avatar it replaces is discarded and must be uploaded and committed again to use it. When the default avatar is already in use, the profile is returned unchanged. This does not change the account's personal profile picture."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_RESET_AGENT_PROFILE_AVATAR, payload, options)

    def update(
        self, input: UpdateAgentProfileInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.AgentProfile]:
        "Update agent profile\n\nUpdates the supplied firstName and lastName fields in the project's agent profile and returns the updated profile. Avatar upload, commit and reset are separate operations. The caller must be authorized to change configuration for the selected project."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_UPDATE_AGENT_PROFILE, payload, options)


class SyncRawProjectsResource:
    def __init__(self, transport: SyncTransport) -> None:
        self._transport = transport
        self.agent_profile = SyncRawProjectsAgentProfileResource(transport)
        self.billing = SyncRawProjectsBillingResource(transport)
        self.platforms = SyncRawProjectsPlatformsResource(transport)

    def add_space_participant(
        self, input: AddSpaceParticipantInput, *, options: RequestOptions | None = None
    ) -> RawResponse[None]:
        "Add a Space participant\n\nAdds a Project User to a Space that supports participant management. Returns 204 when the User already participates, or an empty 202 when accepted."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_ADD_SPACE_PARTICIPANT, payload, options)

    def count_messages(
        self, input: CountMessagesInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.CountMessagesResponse]:
        "Count Messages\n\nCounts matching Messages before pagination. Delivery updates do not add Messages; results are eventually consistent."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_COUNT_MESSAGES, payload, options)

    def count_spaces(
        self, input: CountSpacesInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.SpaceCount]:
        "Count Spaces\n\nCounts distinct Spaces matching the list filters; multiple matching Messages count once. Results are eventually consistent."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_COUNT_SPACES, payload, options)

    def count_users(
        self, input: CountUsersInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.UserCount]:
        "Count Users\n\nCounts distinct Users matching the list filters, including incoming senders or outgoing recipients selected by Message filters. Results are eventually consistent."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_COUNT_USERS, payload, options)

    def create_or_get_space(
        self, input: CreateOrGetSpaceInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.PlatformSpace | None]:
        "Create or get a Space\n\nCreates or returns a project Space. When supplied, Idempotency-Key binds the project, platform, unordered initial User IDs, and explicit actorId (when provided) for at least 24 hours after workflow completion; omitting it starts an independent request. Concurrent matching requests join the same operation; conflicting reuse returns 422 immediately, including while in flight. A new email key creates a new thread; direct Spaces and SMS groups converge by participants. Every creation and successful replay requires at least one currently project-owned Agent, or for iMessage a shared-line Agent in a direct Space whose peer has an active Assignment of this project on that line. When actorId is omitted, Photon infers the executing Agent line from the Space participants, selecting the earliest-created project line when multiple lines participate. For iMessage, an existing exact match is reused; otherwise the selected dedicated phone Agent creates the native direct chat or group. Multiple matching native groups return SPACE_AMBIGUOUS; incomplete group membership cannot establish an exact match. Replays return 200 and the current stored Space, with Idempotent-Replayed: true. A timeout does not cancel accepted work: retry the same key and input when Idempotency-Key was supplied; retrying without one starts a new request."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_CREATE_OR_GET_SPACE, payload, options)

    def create_or_get_user(
        self, input: CreateOrGetUserInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.PlatformUser]:
        "Create or get a User\n\nCreates or reconciles a User by normalized handle. WhatsApp and iMessage phone classification uses line allocation and project ownership; New iMessage email handles start as Human without lookup; existing email identities retain their producer-observed classification and ownership. WhatsApp Business uses project ownership. These three platforms perform no provider profile or enrichment fetch. Shared Agents expose type=shared without ownership IDs; dedicated Agents expose resourceId for this project or pairwise managedBy for another project. Dedicated lines without an active owner are unavailable. SMS retains its existing ownership and phone number enrichment behavior. Email retains domain ownership resolution, lowercase ASCII domains and case-preserved local parts. Dependency failures fail before classification writes. The natural identity is the project path ID, platform, and handle. Retrying after a committed creation whose response was lost returns the same User with 200 rather than replaying 201."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_CREATE_OR_GET_USER, payload, options)

    def create_project_api_key(
        self, input: CreateProjectApiKeyInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.CreateProjectApiKeyResponse]:
        "Create project API key\n\nCreates a key bound to the selected project using the supplied name, permissions and optional expiry. The secret is returned only in the initial 201 response; idempotent replays within the non-sliding 24-hour Idempotency-Key retention window return 201 with secret set to null and Idempotent-Replayed: true, and a client that lost the first response must recreate the key because other reads never return it. Store it securely. The key is scoped to this project and does not grant account-level access."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_CREATE_PROJECT_API_KEY, payload, options)

    def create_webhook_destination(
        self, input: CreateWebhookDestinationInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.CreateWebhookDestinationResponse]:
        "Create webhook destination\n\nCreates a webhook destination for the selected project using its URL, payload API version, event selection and other documented settings. The initial 201 response includes the signing secret once, never in destination reads; store it securely for signature verification. Completed Idempotency-Key outcomes are retained for at least 24 hours from completion without extending expiry on retries: a retry with the same optional Idempotency-Key and request body within that window returns 201 with signingSecret set to null and Idempotent-Replayed: true without creating a second destination, and if the initial response is lost you must rotate the signing secret or recreate the destination. The API version must be selectable and selected event types must belong to that version's catalog."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_CREATE_WEBHOOK_DESTINATION, payload, options)

    def delete(
        self, input: DeleteProjectInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.Project]:
        "Delete project\n\nStarts deletion of the identified project using a credential authorized for project management. Inspect the documented response and use getProjectClosureStatus with the organization and project identifiers to read closure progress. A project API key is not an accepted credential for this operation."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_DELETE_PROJECT, payload, options)

    def delete_message(
        self, input: DeleteMessageInput, *, options: RequestOptions | None = None
    ) -> RawResponse[None]:
        "Delete a Message\n\nDeletes an outbound Message or withdraws an outbound reaction sent by a Project Agent line. Returns 204 when already deleted, or an empty 202 when accepted for asynchronous execution."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_DELETE_MESSAGE, payload, options)

    def delete_webhook_destination(
        self, input: DeleteWebhookDestinationInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.WebhookDestination]:
        "Delete webhook destination\n\nDeletes the selected project's destination and returns its stable tombstone. Repeated deletion returns the deletion representation. This operation removes the destination configuration; it is separate from disabling a destination through an update."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_DELETE_WEBHOOK_DESTINATION, payload, options)

    def download_attachment(
        self, input: DownloadAttachmentInput, *, options: RequestOptions | None = None
    ) -> RawResponse[bytes]:
        "Download attachment\n\nDownloads an Attachment's bytes. If unavailable after ten seconds, returns ATTACHMENT_NOT_READY with Retry-After: 5."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_DOWNLOAD_ATTACHMENT, payload, options)

    def get(
        self, input: GetProjectInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.Project]:
        "Get project\n\nReturns the identified project's settings for an authorized caller. The credential must be allowed to access that project; possession of an unrelated project's key does not provide access. Missing and deleted projects are reported through the documented error responses."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_GET_PROJECT, payload, options)

    def get_attachment(
        self, input: GetAttachmentInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.Attachment]:
        "Get attachment\n\nReturns an Attachment's metadata. Use the content endpoint to download its bytes. If its metadata is unavailable after ten seconds, returns ATTACHMENT_NOT_READY with Retry-After: 5."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_GET_ATTACHMENT, payload, options)

    def get_developer_otel_query_schema(
        self, input: GetDeveloperOtelQuerySchemaInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.GetDeveloperOtelQuerySchemaResponse]:
        "Get the Developer OTel query schema\n\nReturns the logical tables and columns the advanced query endpoint can read, together with the supported SQL capabilities and request limits. Callers, especially agents, should read this schema instead of guessing column names."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_GET_DEVELOPER_OTEL_QUERY_SCHEMA, payload, options)

    def get_developer_trace(
        self, input: GetDeveloperTraceInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.GetDeveloperTraceResponse]:
        "Get a Developer trace\n\nReturns the complete Project-visible stored OTLP trace without rewriting Span fields or attributes."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_GET_DEVELOPER_TRACE, payload, options)

    def get_event_query_schema(
        self, input: GetEventQuerySchemaInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.GetEventQuerySchemaResponse]:
        "Get the Events SQL schema\n\nReturns the SQL schema of the change history tables (message_events, space_events, user_events, call_events), supported queries, and limits for the selected API version."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_GET_EVENT_QUERY_SCHEMA, payload, options)

    def get_message(
        self, input: GetMessageInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.PlatformMessage | None]:
        "Get a Message\n\nReturns one stored Message by canonical Photon Message ID on any supported contract platform. The globally unique Message ID is resolved within the authorized Project. Unsupported platform Messages are outside this collection and return MESSAGE_NOT_FOUND."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_GET_MESSAGE, payload, options)

    def get_project_api_key(
        self, input: GetProjectApiKeyInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ApiKey]:
        "Get project API key\n\nReturns the identified key on the selected project. Revoked and expired keys are returned too: revokedAt and expiresAt tell them apart from a live key. The response contains key metadata and permissions, never the secret value."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_GET_PROJECT_API_KEY, payload, options)

    def get_space(
        self, input: GetSpaceInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.PlatformSpace | None]:
        "Get a Space\n\nReturns one stored Space by canonical Photon Space ID. A Space of a kind its platform does not support returns OPERATION_UNAVAILABLE."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_GET_SPACE, payload, options)

    def get_space_participant(
        self, input: GetSpaceParticipantInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.PlatformUser | None]:
        "Get a Space participant\n\nReturns one User participating in the Space. Returns SPACE_NOT_FOUND when the Space does not exist, PARTICIPANT_NOT_FOUND when the User is not a participant in this Space, or USER_NOT_FOUND when the participant's User record cannot be read."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_GET_SPACE_PARTICIPANT, payload, options)

    def get_user(
        self, input: GetUserInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.PlatformUser | None]:
        "Get an User\n\nReturns one User after refreshing its Human or Agent classification and project ownership where supported. iMessage email identities retain their producer-observed classification and ownership because no current email ownership lookup is available. WhatsApp, WhatsApp Business and iMessage perform no provider fetch; only SMS Human classifications perform a phone number lookup. Current-project Agents expose resourceId; external-project Agents expose only pairwise managedBy. Conditional response evaluation uses the post-reconciliation representation. Stored reads use each platform definition; projection requires adapter support."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_GET_USER, payload, options)

    def get_webhook_destination(
        self, input: GetWebhookDestinationInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.WebhookDestination]:
        "Get webhook destination\n\nReturns the configuration of one webhook destination belonging to the selected project. Missing or deleted destinations are reported as errors. This read does not disclose the signing secret returned when the destination or a secret rotation was created."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_GET_WEBHOOK_DESTINATION, payload, options)

    def get_webhook_event_schema(
        self, input: GetWebhookEventSchemaInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.WebhookEventSchema]:
        "Get webhook event schema\n\nReturns the published reader JSON Schema for eventType in the requested webhook apiVersion. Use it to interpret events for that exact payload version. The response media type is application/schema+json; an authorized conditional request may return 304 without a body. Unsupported event/version combinations are rejected."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_GET_WEBHOOK_EVENT_SCHEMA, payload, options)

    def list_attachments(
        self, input: ListAttachmentsInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.AttachmentPage]:
        "List attachments\n\nLists the Project's Attachment metadata, with optional time filters. An Attachment can be absent until its upload finishes, which advances its updatedAt; follow changes with updatedSince."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_LIST_ATTACHMENTS, payload, options)

    def list_developer_otel_logs(
        self, input: ListDeveloperOtelLogsInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ListDeveloperOtelLogsResponse]:
        "List Developer OTel log records\n\nReturns Project-visible Developer LogRecords in Timestamp, TraceId, SpanId descending order; records that tie on all three keep the same order on every call. The from/to range uses RFC 3339 timestamps at millisecond precision. To read the next page, send nextPageToken as pageToken with the same range and filters, until a response has no nextPageToken."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_LIST_DEVELOPER_OTEL_LOGS, payload, options)

    def list_developer_traces(
        self, input: ListDeveloperTracesInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ListDeveloperTracesResponse]:
        "List Developer traces\n\nReturns root Span summaries in Timestamp and TraceId descending order. The from/to range uses RFC 3339 timestamps at millisecond precision. To read the next page, send nextPageToken as pageToken with the same range and filters, until a response has no nextPageToken."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_LIST_DEVELOPER_TRACES, payload, options)

    def list_messages(
        self, input: ListMessagesInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.MessagePage]:
        "List Messages\n\nLists the Project's Messages, with optional resource, conversation, soft-delete, and time filters. Results are eventually consistent."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_LIST_MESSAGES, payload, options)

    def list_project_api_keys(
        self, input: ListProjectApiKeysInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ListProjectApiKeysResponse]:
        "List project API keys\n\nLists the API keys on the selected project, ordered newest first. Revoked keys are not listed; expired keys stay listed until they are revoked. Entries contain key metadata and permissions, never secret values. Use the returned identifiers to manage an existing key; lost secrets cannot be recovered through this operation."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_LIST_PROJECT_API_KEYS, payload, options)

    def list_spaces(
        self, input: ListSpacesInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.SpacePage]:
        "List Spaces\n\nLists the Project's stored Spaces, with optional participant and Message filters. Results are eventually consistent."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_LIST_SPACES, payload, options)

    def list_users(
        self, input: ListUsersInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.UserPage]:
        "List Users\n\nLists stored Users without refreshing their classification; use Get User for current details. Message filters select incoming senders or outgoing recipients, excluding the Message's own endpoint."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_LIST_USERS, payload, options)

    def list_webhook_api_versions(
        self, input: ListWebhookApiVersionsInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ListWebhookApiVersionsResponse]:
        "List webhook API versions\n\nLists the published webhook payload API versions and their lifecycle metadata. The list is the same for every project. Use the selectable indicator when choosing a version for a destination. These payload dates are separate from SDK package versions. An authorized conditional request may return 304 without a response body."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_LIST_WEBHOOK_API_VERSIONS, payload, options)

    def list_webhook_destinations(
        self, input: ListWebhookDestinationsInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.WebhookDestinationPage]:
        "List webhook destinations\n\nReturns a cursor-paginated page of active webhook destinations configured for the selected project. Use pageSize and pageToken to navigate it. The listing returns destination configuration, never signing secrets."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_LIST_WEBHOOK_DESTINATIONS, payload, options)

    def list_webhook_egress_addresses(
        self, input: ListWebhookEgressAddressesInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ListWebhookEgressAddressesResponse]:
        "List webhook egress addresses\n\nReturns the public network addresses from which this environment sends webhook deliveries. Use this information when configuring the receiving system's network allowlist. The result is environment-specific and does not describe the API service's ingress addresses."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_LIST_WEBHOOK_EGRESS_ADDRESSES, payload, options)

    def list_webhook_event_types(
        self, input: ListWebhookEventTypesInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ListWebhookEventTypesResponse]:
        "List webhook event types\n\nLists the webhook event types available in the requested apiVersion, including their descriptions, audiences and reader-schema URLs. Use this versioned catalog when selecting a destination's enabledEvents. The response may include version-retirement information; an authorized conditional request can return 304 without a body."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_LIST_WEBHOOK_EVENT_TYPES, payload, options)

    def mark_space_read(
        self, input: MarkSpaceReadInput, *, options: RequestOptions | None = None
    ) -> RawResponse[None]:
        "Mark a Space as read\n\nMarks a Space as read on platforms that support conversation-level read receipts. Returns 204 when no unread change remains, or an empty 202 when accepted; success is reported as space.reads.updated, failure as space.read.failed."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_MARK_SPACE_READ, payload, options)

    def query_developer_otel(
        self, input: QueryDeveloperOtelInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.QueryDeveloperOtelResponse]:
        "Query Developer OTel data\n\nExecutes one parameterized, read-only ClickHouse SELECT statement against the current Project's telemetry tables (otel_logs, otel_traces) and hourly rollup views (otel_request_hours, otel_delivery_duration_hours, otel_delivery_count_hours), plus the cluster-wide otel_rollup_hours completion watermark view. Supports non-recursive CTEs, subqueries, JOINs, and UNION; SELECT without FROM remains disabled, as do GLOBAL, ASOF, and PASTE JOIN. Every tenant source is subject to the authorized Project's Row Policies; otel_rollup_hours carries no tenant data. This advanced endpoint supplements the basic resource endpoints."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_QUERY_DEVELOPER_OTEL, payload, options)

    def query_events(
        self, input: QueryEventsInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.QueryEventsResponse]:
        "Query events\n\nRuns one read-only ClickHouse SQL SELECT statement over the Project's message_events, space_events, user_events, call_events tables, at most 65536 UTF-8 bytes. Get the SQL schema for supported columns, capabilities, and limits.\n\nparameters holds the values for the {name:Type} placeholders in sql, keyed by name and passed as strings. Placeholders take scalar types only, so pass a list as one delimited string. At most 64 parameters and 32768 UTF-8 bytes in total."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_QUERY_EVENTS, payload, options)

    def remove_space_participant(
        self, input: RemoveSpaceParticipantInput, *, options: RequestOptions | None = None
    ) -> RawResponse[None]:
        "Remove a Space participant\n\nRemoves a participant User from a Space that supports participant management, or leaves the group when userId is the Agent line itself. Returns 204 when the User is already absent, or an empty 202 when accepted."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_REMOVE_SPACE_PARTICIPANT, payload, options)

    def retry_webhook_delivery(
        self, input: RetryWebhookDeliveryInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.RetryWebhookDeliveryResponse]:
        "Retry webhook delivery\n\nRequests an immediate attempt of the selected delivery if it is still the waiting head for its destination and event type. This overrides the current backoff, including Retry-After, once. It preserves event identity and the retry budget. Delivered, active, disabled and dead-lettered deliveries cannot be retried. A 202 acknowledges the wake-up, not successful delivery."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_RETRY_WEBHOOK_DELIVERY, payload, options)

    def revoke_project_api_key(
        self, input: RevokeProjectApiKeyInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ApiKey]:
        "Revoke project API key\n\nRevokes the identified key on the selected project and returns its revoked metadata. Repeating the deletion returns the same revokedAt value. This operation does not rotate the key or return a replacement secret. A key whose managedBy is set is revoked only by that service and returns 409 API_KEY_MANAGED."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_REVOKE_PROJECT_API_KEY, payload, options)

    def rotate_webhook_signing_secret(
        self, input: RotateWebhookSigningSecretInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.RotateWebhookSigningSecretResponse]:
        "Rotate webhook signing secret\n\nRotates the signing secret for the selected project's webhook destination and returns the new secret once. The optional overlapSeconds controls the requested overlap with the previous secret according to the documented request constraints. Store the new secret securely and update the receiver's signature verification configuration; destination reads never return it. Completed Idempotency-Key outcomes are retained for at least 24 hours from completion without extending expiry on retries: a retry with the same optional Idempotency-Key and request body within that window returns 200 with signingSecret set to null and Idempotent-Replayed: true without rotating again, and if the initial response is lost you must rotate the secret again with a new key."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_ROTATE_WEBHOOK_SIGNING_SECRET, payload, options)

    def send_message(
        self, input: SendMessageInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.SentMessage]:
        "Send a Message\n\nSends SMS, email, WhatsApp Personal, WhatsApp Business, iMessage, or Telegram text and image messages. A shared iMessage line sends only in direct Spaces, only to a peer with an active Assignment who has messaged it since that Assignment. SMS and MMS require current Platforms authorization for the sender and every recipient; campaign eligibility is required unless every recipient is in-network. Accepts an optional Idempotency-Key scoped to the Project and sendMessage operation, retaining deduplication records for at least 24 hours; omitting it sends a new Message."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_SEND_MESSAGE, payload, options)

    def update(
        self, input: UpdateProjectInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.Project]:
        "Update project\n\nUpdates the identified project's name, slug, or both, and returns the updated project; an omitted field keeps its value. A slug is checked as createProject checks one: 422 for its shape, 400 INVALID_ARGUMENT when reserved, 409 SLUG_TAKEN when another live project holds it. The old slug is freed at once and does not redirect. Use an authorized account or organization service-identity credential; a project API key is not accepted."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_UPDATE_PROJECT, payload, options)

    def update_project_api_key(
        self, input: UpdateProjectApiKeyInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ApiKey]:
        "Update project API key\n\nRenames the identified project key, replaces its permission list, or both, and returns the updated metadata. A supplied permission list replaces the whole list. Sending the name and permissions the key already has leaves it unchanged. This request does not create a new secret or change the key's expiry or project binding. A key whose managedBy is set is changed only by that service and returns 409 API_KEY_MANAGED."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_UPDATE_PROJECT_API_KEY, payload, options)

    def update_space(
        self, input: UpdateSpaceInput, *, options: RequestOptions | None = None
    ) -> RawResponse[None]:
        "Update a Space\n\nUpdates Space metadata (name, avatar, or background) on a supported Space kind. Returns an empty 202 when accepted; subscribe to space.updated and space.update.failed for the outcome."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_UPDATE_SPACE, payload, options)

    def update_webhook_destination(
        self, input: UpdateWebhookDestinationInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.WebhookDestination]:
        "Update webhook destination\n\nUpdates the supplied URL, name, description, status or enabledEvents fields on a project's webhook destination and returns its updated configuration. The payload API version is not a mutable field in this request. Event selections are checked against the destination's versioned catalog; signing-secret rotation is a separate operation."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_UPDATE_WEBHOOK_DESTINATION, payload, options)

    def upload_attachment(
        self, input: UploadAttachmentInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.Attachment]:
        "Upload attachment\n\nUploads a file and returns its Attachment once ready to download. When supplied, Idempotency-Key deduplicates uploads within the Project over the declared metadata and file bytes, retaining completed records for at least 24 hours; omitting it starts an independent upload."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True, exclude={"body"})
        payload["body"] = input.body
        return self._transport.request(_OP_UPLOAD_ATTACHMENT, payload, options)


class SyncRawAccountResource:
    def __init__(self, transport: SyncTransport) -> None:
        self._transport = transport

    def commit_profile_picture(
        self, input: CommitAccountProfilePictureInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.Account]:
        "Commit profile picture\n\nCommits a profile picture previously uploaded through createAccountProfilePictureUpload. Call this only after the direct multipart upload succeeds, using the uploadId from the same upload session. The service validates the temporary object's ownership, size, content type, image bytes, dimensions, encryption, and age before changing the Account."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_COMMIT_ACCOUNT_PROFILE_PICTURE, payload, options)

    def create_account_service_key(
        self, input: CreateAccountServiceKeyInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.CreateAccountServiceKeyResponse]:
        "Create Account Service Key\n\nCreates a service key for the authenticated account with the supplied name and optional expiresAt. Returns 201 with key metadata and a one-time credential on creation; store the credential securely because a replay with the same Idempotency-Key returns secret set to null, the listing endpoint never returns credentials, and a client that lost the first response—including when the initial request times out on the server after the key commits—must revoke or recreate the credential. Completed Idempotency-Key outcomes are retained for 24 hours from completion without sliding on retries. A same-key retry sent after the key's own expiresAt has passed returns 400 instead of the replayed 201, because expiresAt is validated before execution. These credentials act as the account and must not be distributed as project-scoped keys."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_CREATE_ACCOUNT_SERVICE_KEY, payload, options)

    def create_profile_picture_upload(
        self,
        input: CreateAccountProfilePictureUploadInput,
        *,
        options: RequestOptions | None = None,
    ) -> RawResponse[models.ProfilePictureUpload]:
        "Create profile picture upload\n\nCreates a ten-minute, Account-bound presigned S3 POST for a JPEG, PNG, or WebP profile picture up to 5 MiB. Copy every returned formFields entry into a multipart/form-data request to uploadUrl, append the local file as the final form part, and upload it directly without sending Photon credentials. After the upload succeeds, call commitAccountProfilePicture with the returned uploadId. Do not cache or log the upload URL or form fields."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_CREATE_ACCOUNT_PROFILE_PICTURE_UPLOAD, payload, options)

    def delete(
        self, input: DeleteAccountInput | None = None, *, options: RequestOptions | None = None
    ) -> RawResponse[models.Account]:
        "Delete account\n\nDeletes the authenticated account and returns its account tombstone. The operation is rejected while the account still owns organizations; transfer or close those organizations before retrying. This endpoint acts on the caller's account and does not accept another account's identifier."
        payload = (input or DeleteAccountInput()).model_dump(
            mode="json", by_alias=True, exclude_unset=True
        )
        return self._transport.request(_OP_DELETE_ACCOUNT, payload, options)

    def get(
        self, input: GetAccountInput | None = None, *, options: RequestOptions | None = None
    ) -> RawResponse[models.Account]:
        "Get account\n\nReturns the profile of the authenticated account. The account is selected from the credential rather than a request parameter. A missing or deleted account is reported as an error instead of an empty profile."
        payload = (input or GetAccountInput()).model_dump(
            mode="json", by_alias=True, exclude_unset=True
        )
        return self._transport.request(_OP_GET_ACCOUNT, payload, options)

    def get_oauth_grant(
        self, input: GetOAuthGrantInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.OAuthGrant]:
        "Get OAuth grant\n\nReturns one of the authenticated user's active grants. A revoked grant answers 404."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_GET_OAUTH_GRANT, payload, options)

    def list_account_service_keys(
        self,
        input: ListAccountServiceKeysInput | None = None,
        *,
        options: RequestOptions | None = None,
    ) -> RawResponse[models.ListAccountServiceKeysResponse]:
        "List Account Service Keys\n\nReturns metadata for the authenticated account's unrevoked service keys, including expired keys, ordered newest first. Secret values are not returned; a key's credential is disclosed only when that key is created."
        payload = (input or ListAccountServiceKeysInput()).model_dump(
            mode="json", by_alias=True, exclude_unset=True
        )
        return self._transport.request(_OP_LIST_ACCOUNT_SERVICE_KEYS, payload, options)

    def list_oauth_grants(
        self, input: ListOAuthGrantsInput | None = None, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ListOAuthGrantsResponse]:
        "List OAuth grants\n\nLists the applications the authenticated user has connected: one grant per connection, each to one organization and to all or selected projects."
        payload = (input or ListOAuthGrantsInput()).model_dump(
            mode="json", by_alias=True, exclude_unset=True
        )
        return self._transport.request(_OP_LIST_OAUTH_GRANTS, payload, options)

    def reset_profile_picture(
        self,
        input: ResetAccountProfilePictureInput | None = None,
        *,
        options: RequestOptions | None = None,
    ) -> RawResponse[models.Account]:
        "Remove profile picture\n\nRemoves the authenticated account's custom profile picture and returns the account using its default picture. This operation does not upload a replacement; use the upload-and-commit operations when setting a new custom picture."
        payload = (input or ResetAccountProfilePictureInput()).model_dump(
            mode="json", by_alias=True, exclude_unset=True
        )
        return self._transport.request(_OP_RESET_ACCOUNT_PROFILE_PICTURE, payload, options)

    def revoke_account_service_key(
        self, input: RevokeAccountServiceKeyInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.RevokeAccountServiceKeyResponse]:
        "Revoke Account Service Key\n\nRevokes the account-owned service key identified by serviceKeyId and returns its revoked metadata. Repeating the revocation is stable. Revocation changes the credential's validity; it does not create a replacement key."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_REVOKE_ACCOUNT_SERVICE_KEY, payload, options)

    def revoke_oauth_grant(
        self, input: RevokeOAuthGrantInput, *, options: RequestOptions | None = None
    ) -> RawResponse[None]:
        "Revoke OAuth grant\n\nRevokes one grant. Its tokens stop working at once and its refresh token ends; other grants of the same application are untouched. Safe to repeat."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_REVOKE_OAUTH_GRANT, payload, options)

    def update(
        self, input: UpdateAccountInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.Account]:
        "Update account\n\nUpdates the supplied firstName and lastName fields on the authenticated account and returns the updated profile. Only the documented profile fields can be changed through this endpoint; profile-picture uploads and phone-number verification use their dedicated operations."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_UPDATE_ACCOUNT, payload, options)

    def update_oauth_grant(
        self, input: UpdateOAuthGrantInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.OAuthGrant]:
        "Update OAuth grant projects\n\nReplaces the projects a grant covers. Takes effect on the application's next request."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_UPDATE_OAUTH_GRANT, payload, options)


class SyncRawAuthDeviceResource:
    def __init__(self, transport: SyncTransport) -> None:
        self._transport = transport

    def authorize(
        self, input: DeviceAuthorizeInput | None = None, *, options: RequestOptions | None = None
    ) -> RawResponse[models.DeviceAuthorizeResponse]:
        "Start device authorization\n\nStarts the device authorization flow for a CLI or another device without a browser. Show the verification URL and user code, then poll the token endpoint at the returned interval. No request fields are required; any supplied body is ignored."
        payload = (input or DeviceAuthorizeInput()).model_dump(
            mode="json", by_alias=True, exclude_unset=True
        )
        return self._transport.request(_OP_DEVICE_AUTHORIZE, payload, options)

    def token(
        self, input: DeviceTokenInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.DeviceTokenResponse]:
        "Exchange device code or refresh token\n\nExchanges an authorized device code or a refresh token for an access token and rotating refresh token. Accepts JSON and form-encoded bodies. While polling, wait at least interval seconds and increase the interval on slow_down. Store the new refresh token after every successful grant.\n\nThis SDK method sends uncompressed JSON (application/json). Other request formats described above apply to direct HTTP requests."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_DEVICE_TOKEN, payload, options)


class SyncRawAuthResource:
    def __init__(self, transport: SyncTransport) -> None:
        self._transport = transport
        self.device = SyncRawAuthDeviceResource(transport)

    def create_organization_sso_portal_link(
        self, input: CreateOrganizationSsoPortalLinkInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.CreateOrganizationSsoPortalLinkResponse]:
        "Create organization setup portal link\n\nReturns an organization setup portal URL. Supply returnTo and optionally intent, either sso or domain_verification; sso is the default. Open the returned URL to complete the selected setup flow."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_CREATE_ORGANIZATION_SSO_PORTAL_LINK, payload, options)

    def disable_organization_sso(
        self, input: DisableOrganizationSsoInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.OrganizationSsoConfiguration]:
        "Disable organization SSO\n\nDeletes the provider connection, releases the SSO requirement once the connection is gone, then unbinds the chosen domains. Retry with the same Idempotency-Key to resume or await the same run; completed outcomes are retained for a non-sliding 24-hour window."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_DISABLE_ORGANIZATION_SSO, payload, options)

    def get_organization_connection_status(
        self, input: GetOrganizationConnectionStatusInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.OrganizationConnectionStatus]:
        "Get organization connection status\n\nRequires current human organization membership. Synchronization status does not attest SSO configuration or completed authorization."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_GET_ORGANIZATION_CONNECTION_STATUS, payload, options)

    def get_organization_sso_configuration(
        self, input: GetOrganizationSsoConfigurationInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.OrganizationSsoConfiguration]:
        "Get organization SSO configuration\n\nReturns the selected organization’s SSO connection state, configuration version, and desired and effective policy settings. Read policySyncStatus alongside the enforcement fields to distinguish requested settings from synchronized settings."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_GET_ORGANIZATION_SSO_CONFIGURATION, payload, options)

    def list_oauth_scopes(
        self, input: ListOAuthScopesInput | None = None, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ListOAuthScopesResponse]:
        "List OAuth scopes\n\nLists the business permissions available to OAuth applications."
        payload = (input or ListOAuthScopesInput()).model_dump(
            mode="json", by_alias=True, exclude_unset=True
        )
        return self._transport.request(_OP_LIST_OAUTH_SCOPES, payload, options)

    def refresh_organization_sso_connection(
        self, input: RefreshOrganizationSsoConnectionInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.OrganizationSsoConfiguration]:
        "Refresh organization SSO connection\n\nRefreshes the selected organization’s SSO connection and returns its current connection state, configuration version and policy synchronization status. This operation takes no request body."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_REFRESH_ORGANIZATION_SSO_CONNECTION, payload, options)

    def retry_organization_connection_sync(
        self, input: RetryOrganizationConnectionSyncInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.OrganizationConnectionStatus]:
        "Retry organization connection sync\n\nReconciles existing local intent. Takes no body and cannot change membership, roles or authentication policy."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_RETRY_ORGANIZATION_CONNECTION_SYNC, payload, options)

    def update_organization_sso_policy(
        self, input: UpdateOrganizationSsoPolicyInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.OrganizationSsoConfiguration]:
        "Update organization SSO policy\n\nUpdates whether SSO can admit new members automatically using ssoJitEnabled and the current expectedVersion. Returns the organization’s SSO configuration and policy synchronization status; a successful response does not mean every desired policy setting has finished synchronizing."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_UPDATE_ORGANIZATION_SSO_POLICY, payload, options)


class SyncRawSystemResource:
    def __init__(self, transport: SyncTransport) -> None:
        self._transport = transport

    def get_event_type_schema(
        self, input: GetEventTypeSchemaInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.WebhookEventSchema]:
        "Get an event type's reader schema\n\nReturns the reader JSON Schema for an event and payload date. When apiVersion is omitted, the catalog selects its default document date. A matching If-None-Match returns 304 without a body."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return self._transport.request(_OP_GET_EVENT_TYPE_SCHEMA, payload, options)

    def list_event_types(
        self, input: ListEventTypesInput | None = None, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ListEventTypesResponse]:
        "List event types\n\nLists the events for the selected payload date; GET /v1/event-types/{eventType}/schema returns each one's reader schema. When apiVersion is omitted, the catalog selects its default document date. Photon-Version selects the HTTP response contract independently. A matching If-None-Match returns 304 without a body."
        payload = (input or ListEventTypesInput()).model_dump(
            mode="json", by_alias=True, exclude_unset=True
        )
        return self._transport.request(_OP_LIST_EVENT_TYPES, payload, options)


class SyncOrganizationsProjectsResource:
    def __init__(self, transport: SyncTransport) -> None:
        self._raw_resource = SyncRawOrganizationsProjectsResource(transport)

    def check_project_slug_availability(
        self, input: CheckProjectSlugAvailabilityInput, *, options: RequestOptions | None = None
    ) -> models.CheckProjectSlugAvailabilityResponse:
        "Check project slug availability\n\nReports whether createProject or updateProject would accept `slug` right now. Advisory: only the write itself takes the slug, so a caller must still handle SLUG_TAKEN. A slug they would refuse on shape, including one under 3 characters, is rejected with 422; a reserved slug and one a live project holds answer `available: false` with a reason. A deleted project's slug is available. A caller without a slug of its own omits it from createProject instead."
        return (self._raw_resource.check_project_slug_availability(input, options=options)).data

    def count(
        self, input: CountProjectsInput, *, options: RequestOptions | None = None
    ) -> models.ProjectCount:
        "Count projects\n\nCounts the projects the same filter would list. The count is read from the primary, so it is authoritative rather than replica-lagged."
        return (self._raw_resource.count(input, options=options)).data

    def create(
        self, input: CreateProjectInput, *, options: RequestOptions | None = None
    ) -> models.Project:
        "Create project\n\nCreates in the authorized organization. In addition to account credentials, explicitly granted Service Identity API keys and M2M tokens may create projects. Project API keys cannot create projects. Caller identity and credential evidence come only from the trusted authorization context. The slug is optional: without one, it is derived from name, with a short suffix when that is taken. A sent slug is stored exactly as sent, must be 3 to 63 lowercase ASCII alphanumerics separated by single hyphens, and cannot be reserved or held by another live project. Either way it is globally unique among live projects, and updateProject can change it later. Completed Idempotency-Key outcomes are retained for a non-sliding 24-hour window."
        return (self._raw_resource.create(input, options=options)).data

    def get_project_closure_status(
        self, input: GetProjectClosureStatusInput, *, options: RequestOptions | None = None
    ) -> models.GetProjectClosureStatusResponse:
        "Get project closure status\n\nReturns closure progress for projectId within organizationId, including deletionOperationId, domain progress and ready. This read operation does not initiate deletion."
        return (self._raw_resource.get_project_closure_status(input, options=options)).data

    def list(
        self, input: ListProjectsInput, *, options: RequestOptions | None = None
    ) -> models.ProjectPage:
        "List projects\n\nReturns a cursor-paginated page of the active projects in organizationId. Filter using query and the documented creation-time bounds, and navigate with pageSize and pageToken. Project roles are not returned and role is not a supported filter."
        return (self._raw_resource.list(input, options=options)).data


class SyncOrganizationsBillingResource:
    def __init__(self, transport: SyncTransport) -> None:
        self._raw_resource = SyncRawOrganizationsBillingResource(transport)

    def create_organization_invoice_payment_session(
        self,
        input: CreateOrganizationInvoicePaymentSessionInput,
        *,
        options: RequestOptions | None = None,
    ) -> models.BillingHostedSession:
        "Create an invoice payment session\n\nCreates a hosted payment session URL for an unpaid invoice (or an authentication URL when a payment awaits customer 3DS confirmation). Pass {} to use the default return URL, or { returnUrl } to override it. Direct the customer to the returned url to complete payment."
        return (
            self._raw_resource.create_organization_invoice_payment_session(input, options=options)
        ).data

    def create_organization_payment_method_session(
        self,
        input: CreateOrganizationPaymentMethodSessionInput,
        *,
        options: RequestOptions | None = None,
    ) -> models.BillingHostedSession:
        "Create payment method setup session\n\nCreates a hosted payment-method setup session URL for adding or replacing the organization's card (no request body; redirect target is configured on the payment connection). Direct the customer to url, then check getOrganizationPaymentMethod to verify capture. Supply an optional Idempotency-Key header for safe retries."
        return (
            self._raw_resource.create_organization_payment_method_session(input, options=options)
        ).data

    def get_organization_billing_account(
        self, input: GetOrganizationBillingAccountInput, *, options: RequestOptions | None = None
    ) -> models.OrganizationBillingAccount:
        "Get organization billing account\n\nReturns the organization's commercial billing account status: collectionMethod (charge_automatically or send_invoice), enterprise invoice agreement terms when applicable, dunning standing, purchaseEligibility, and billing timeZone. Does not modify billing."
        return (self._raw_resource.get_organization_billing_account(input, options=options)).data

    def get_organization_billing_contact(
        self, input: GetOrganizationBillingContactInput, *, options: RequestOptions | None = None
    ) -> models.BillingContact:
        "Get organization billing email recipients\n\nReturns the organization's configured billing email recipients and currently resolved email addresses. Defaults to the organization Owner when unset."
        return (self._raw_resource.get_organization_billing_contact(input, options=options)).data

    def get_organization_billing_current_period(
        self,
        input: GetOrganizationBillingCurrentPeriodInput,
        *,
        options: RequestOptions | None = None,
    ) -> models.OrganizationBillingPeriod:
        "Get organization current billing period\n\nReturns current open billing-period charges for send_invoice organizations. Returns 404 BILLING_PERIOD_NOT_FOUND when the organization uses charge_automatically or its subscriptions do not yet share a consolidated billing period. Check getOrganizationBillingAccount for collectionMethod. Does not change billing."
        return (
            self._raw_resource.get_organization_billing_current_period(input, options=options)
        ).data

    def get_organization_billing_details(
        self, input: GetOrganizationBillingDetailsInput, *, options: RequestOptions | None = None
    ) -> models.BillingDetails:
        "Get organization billing details\n\nReturns the organization's invoice billing details (legal name, registration number, tax ID, address, and contact) printed under Bill to on future invoices. Unset fields are null."
        return (self._raw_resource.get_organization_billing_details(input, options=options)).data

    def get_organization_billing_operation(
        self, input: GetOrganizationBillingOperationInput, *, options: RequestOptions | None = None
    ) -> models.BillingOperation:
        "Get organization billing operation\n\nReturns the authoritative ADS-0004 state of an asynchronous organization billing operation (such as a one-off invoice or organization fixed-charge change). Poll while status is pending or requires_action (honoring Retry-After) until succeeded or failed."
        return (self._raw_resource.get_organization_billing_operation(input, options=options)).data

    def get_organization_credit(
        self, input: GetOrganizationCreditInput, *, options: RequestOptions | None = None
    ) -> models.OrganizationBillingCredit:
        "Get organization credit\n\nReturns the organization's available credit balance across credit notes, credit grants, and prepayments. Automatically offsets future subscription invoices. Does not change credit."
        return (self._raw_resource.get_organization_credit(input, options=options)).data

    def get_organization_invoice(
        self, input: GetOrganizationInvoiceInput, *, options: RequestOptions | None = None
    ) -> models.BillingInvoice:
        "Get an organization invoice\n\nReturns a single invoice belonging to the selected organization. Does not make a payment."
        return (self._raw_resource.get_organization_invoice(input, options=options)).data

    def get_organization_payment_method(
        self, input: GetOrganizationPaymentMethodInput, *, options: RequestOptions | None = None
    ) -> models.OrganizationBillingPaymentMethod:
        "Get organization payment method\n\nReturns whether the selected organization has a default card on file and its non-sensitive card metadata. For collectionMethod, enterprise contract terms, standing, and purchase eligibility, call getOrganizationBillingAccount."
        return (self._raw_resource.get_organization_payment_method(input, options=options)).data

    def get_organization_subscription(
        self, input: GetOrganizationSubscriptionInput, *, options: RequestOptions | None = None
    ) -> models.BillingSubscription:
        "Get organization subscription\n\nReturns authoritative live state for the organization's own subscription, including plan details, overrides, held fixed charges, coupons, billing period, scheduled plan changes, and timeZone. Returns 404 SUBSCRIPTION_NOT_FOUND when the organization holds no subscription. Does not change plans."
        return (self._raw_resource.get_organization_subscription(input, options=options)).data

    def list_organization_credit_transactions(
        self,
        input: ListOrganizationCreditTransactionsInput,
        *,
        options: RequestOptions | None = None,
    ) -> models.ListOrganizationCreditTransactionsResponse:
        "List organization credit transactions\n\nLists the organization's credit balance transactions, newest first, including credit notes issued, credit grants, invoice applications, restorations, and voids. Pass nextPageToken as pageToken to paginate. The ledger is append-only and read as a list: a transaction has no id and no route of its own, and a transaction recorded between two page reads can repeat the last row of the earlier page."
        return (
            self._raw_resource.list_organization_credit_transactions(input, options=options)
        ).data

    def list_organization_invoices(
        self, input: ListOrganizationInvoicesInput, *, options: RequestOptions | None = None
    ) -> models.ListOrganizationInvoicesResponse:
        "List organization invoices\n\nLists the organization's invoices, newest first, leaving out those that charge nothing. One not yet issued has status draft. Pass subject to filter to the organization or a single project, and nextPageToken as pageToken to paginate. Does not make a payment."
        return (self._raw_resource.list_organization_invoices(input, options=options)).data

    def list_organization_payment_actions(
        self, input: ListOrganizationPaymentActionsInput, *, options: RequestOptions | None = None
    ) -> models.ListOrganizationPaymentActionsResponse:
        "List organization payment actions\n\nReturns the selected organization's payments waiting on the customer's authentication (3DS), newest first, with what each pays for: a pending plan change, fixed-charge increase or one-off invoice, or an invoice such as a renewal. A plan change is not invoiced until it is paid, so its payment has no invoice number yet. Pass subject to list only the payments for the organization itself or one of its projects, and nextPageToken as pageToken to paginate. Pay an invoice to complete its payment; listing makes no payment."
        return (self._raw_resource.list_organization_payment_actions(input, options=options)).data

    def preview_organization_billing_change(
        self, input: PreviewOrganizationBillingChangeInput, *, options: RequestOptions | None = None
    ) -> models.BillingChangePreview:
        "Preview an organization billing change\n\nPreviews a fixed-charge quantity change on the organization's own subscription (such as SSO or 10DLC), returning simulated dueNow, dueLater, upcomingInvoices, and nextCharge. Actual fixed-charge units are purchased or released via their owning product APIs. Including promotionCode requires billing:manage. Does not change billing."
        return (self._raw_resource.preview_organization_billing_change(input, options=options)).data

    def set_organization_billing_contact(
        self, input: SetOrganizationBillingContactInput, *, options: RequestOptions | None = None
    ) -> models.BillingContact:
        "Set organization billing email recipients\n\nReplaces the organization's billing email recipients. Each item is discriminated by type (account or email). Pass an empty list to restore the default (the Owner)."
        return (self._raw_resource.set_organization_billing_contact(input, options=options)).data

    def update_organization_billing_details(
        self, input: UpdateOrganizationBillingDetailsInput, *, options: RequestOptions | None = None
    ) -> models.BillingDetails:
        "Update organization billing details\n\nPartially updates the organization's billing details printed on future invoices. Omitted fields remain unchanged; null or empty string clears a field. Previously issued invoice PDFs are unchanged."
        return (self._raw_resource.update_organization_billing_details(input, options=options)).data


class SyncOrganizationsResource:
    def __init__(self, transport: SyncTransport) -> None:
        self._raw_resource = SyncRawOrganizationsResource(transport)
        self.billing = SyncOrganizationsBillingResource(transport)
        self.projects = SyncOrganizationsProjectsResource(transport)

    def accept_organization_invitation(
        self, input: AcceptOrganizationInvitationInput, *, options: RequestOptions | None = None
    ) -> models.AcceptOrganizationInvitationResponse:
        "Accept an invitation to all organization projects\n\nAccepts an invitation by its token and adds the signed-in account to the organization with the invited role. An existing member keeps their role, except a Viewer who joined through SSO just-in-time provisioning and whose role has never been changed, who takes the invited role; a removed member can rejoin only with an invitation created after the removal, else 409. The account's verified email must match the invited address, the invitation must be pending and unexpired, and its inviter must still be an Owner or Admin; in an organization that requires SSO it returns 403, because the invitee joins by signing in through that SSO instead. Call it with account credentials acting as the account itself and an optional Idempotency-Key header. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries."
        return (self._raw_resource.accept_organization_invitation(input, options=options)).data

    def cancel_sso_subscription(
        self, input: CancelSsoSubscriptionInput, *, options: RequestOptions | None = None
    ) -> models.CancelSsoSubscriptionResponse:
        "Cancel the SSO subscription\n\nCancels the organization's SSO subscription at once, but only after SSO has been turned off: while SSO is still required it returns 409. The unused days become organization credit, and SSO setup closes. Only Owners and Admins can call it, with account credentials and an optional Idempotency-Key header. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries."
        return (self._raw_resource.cancel_sso_subscription(input, options=options)).data

    def check_organization_deletion(
        self, input: CheckOrganizationDeletionInput, *, options: RequestOptions | None = None
    ) -> models.CheckOrganizationDeletionResponse:
        "Check organization deletion prerequisites\n\nReports whether the organization can be deleted now (canDelete), the blockers to clear first, such as active projects or unpaid invoices, and the version to send to closeOrganization. The answer is advisory, because deletion checks again. Only the Owner can call it, with account credentials; in an organization that requires SSO, sign in through SSO, because Account Service Keys are refused."
        return (self._raw_resource.check_organization_deletion(input, options=options)).data

    def close_organization(
        self, input: CloseOrganizationInput, *, options: RequestOptions | None = None
    ) -> None:
        "Delete organization\n\nDeletes the organization: it leaves normal access when the call returns 204, and Photon then releases its app installations, registrations and billing subscriptions in the background. It cannot be undone and needs no active projects, nothing owed, and the expectedVersion from checkOrganizationDeletion; a blocked or stale request returns 409. Only the Owner can call it, with account credentials (in an organization that requires SSO, a session signed in through SSO)."
        return (self._raw_resource.close_organization(input, options=options)).data

    def commit_organization_avatar(
        self, input: CommitOrganizationAvatarInput, *, options: RequestOptions | None = None
    ) -> models.CommitOrganizationAvatarResponse:
        "Commit an organization avatar\n\nSets the organization's avatar to an image uploaded with createOrganizationAvatarUpload, after checking its size, type and contents, and discards the previous avatar; an invalid or expired upload is rejected. Owners and Admins can call it with account credentials. Send the current version as expectedVersion, because a stale version returns 409, and an optional Idempotency-Key header. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries."
        return (self._raw_resource.commit_organization_avatar(input, options=options)).data

    def create_organization(
        self, input: CreateOrganizationInput, *, options: RequestOptions | None = None
    ) -> models.CreateOrganizationResponse:
        "Create an organization\n\nCreates an organization with the supplied name and makes the calling account its Owner; SSO and just-in-time provisioning start disabled. Billing is set up after the response, so the 201 body has no billingInitialization; read it from getOrganization or listOrganizations to follow the setup. Call it with account credentials acting as the account itself and an optional Idempotency-Key header; an account that is closing gets 409. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries."
        return (self._raw_resource.create_organization(input, options=options)).data

    def create_organization_avatar_upload(
        self, input: CreateOrganizationAvatarUploadInput, *, options: RequestOptions | None = None
    ) -> models.CreateOrganizationAvatarUploadResponse:
        "Create an organization avatar upload\n\nUpload a JPEG, PNG, or WebP image up to 5 MiB with every returned form field and the file last. Upload directly without Photon credentials, then commit the uploadId. Do not log or cache upload URLs or fields."
        return (self._raw_resource.create_organization_avatar_upload(input, options=options)).data

    def create_organization_invitation(
        self, input: CreateOrganizationInvitationInput, *, options: RequestOptions | None = None
    ) -> models.CreateOrganizationInvitationResponse:
        "Invite a Member or Viewer to all organization projects\n\nInvites an email address to the organization as a Member or Viewer and emails it a link that stays valid for 7 days; the Admin and Owner roles can't be invited. Owners and Admins can call it with account credentials and an optional Idempotency-Key header. Inviting an address that has a pending invitation for the same role resends it and a different role returns 409, while sending too often (twice within a minute, more than 30 an hour or 100 pending per organization) returns 429. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries."
        return (self._raw_resource.create_organization_invitation(input, options=options)).data

    def create_organization_oauth_client(
        self, input: CreateOrganizationOauthClientInput, *, options: RequestOptions | None = None
    ) -> (
        models.CreateOrganizationOauthClientResponse
        | models.CreateOrganizationOauthClientCreatedResponse
    ):
        "Create an organization OAuth client\n\nCreates a third-party OAuth application with its first secret, which the 201 answer returns once as `secret`. Store it securely: it cannot be read again. Retrying with the same Idempotency-Key answers 200 with the same application and `secret: null`; without a key, a retry creates another application. A replay never returns the secret again, so a client that lost the 201 answer must rotate the secret or create a new application. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries."
        return (self._raw_resource.create_organization_oauth_client(input, options=options)).data

    def create_service_identity(
        self, input: CreateServiceIdentityInput, *, options: RequestOptions | None = None
    ) -> models.CreateServiceIdentityResponse:
        "Create an organization Service Identity\n\nCreates an active Service Identity, a machine identity owned by the organization, with a name and a non-empty set of permissions from listServiceIdentityPermissions; it starts with no credentials. Owners and Admins can call it with account credentials and an optional Idempotency-Key header. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries."
        return (self._raw_resource.create_service_identity(input, options=options)).data

    def create_service_identity_api_key(
        self, input: CreateServiceIdentityApiKeyInput, *, options: RequestOptions | None = None
    ) -> (
        models.CreateServiceIdentityApiKeyResponse
        | models.CreateServiceIdentityApiKeyCreatedResponse
    ):
        "Create a Service Identity API key\n\nCreates an API key for an active Service Identity that no app installation manages; the key acts with the identity's current permissions. The 201 answer returns the key once as `secret`. Retrying with the same Idempotency-Key answers 200 with `secret: null`; without a key, a retry creates another. A replay never returns the key again, so a client that lost the 201 answer must delete it and create a new one. expectedIdentityVersion must match the identity's current version, else 409. Owners and Admins can call it with account credentials. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries."
        return (self._raw_resource.create_service_identity_api_key(input, options=options)).data

    def create_service_identity_m2m_client(
        self, input: CreateServiceIdentityM2MClientInput, *, options: RequestOptions | None = None
    ) -> (
        models.CreateServiceIdentityM2MClientResponse
        | models.CreateServiceIdentityM2MClientCreatedResponse
    ):
        "Create a Service Identity M2M client\n\nCreates an M2M client for an active Service Identity that no app installation manages: its own `clientId` and a secret, returned once as `secret`, to exchange for access tokens by client credentials. Retrying with the same Idempotency-Key answers 200 with `secret: null`; without a key, a retry creates another. A replay never returns the secret again, so a client that lost the 201 answer must rotate the secret or delete the client and create a new one. expectedIdentityVersion must match the identity's current version, else 409. Owners and Admins can call it with account credentials. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries."
        return (self._raw_resource.create_service_identity_m2m_client(input, options=options)).data

    def create_ten_dlc_brand(
        self, input: CreateTenDlcBrandInput, *, options: RequestOptions | None = None
    ) -> models.TenDlcBrand:
        "Register a brand\n\nRegisters an encrypted US 10DLC brand. Registration is free, but it is refused with 402 before anything is created when the organization has no payment method on file, or has an invoice overdue 7 days or more or a disputed payment. Registration starts immediately and consumes one of the organization's rolling registration slots; deleting the brand later does not return the slot. The response is redacted; EIN and phone are write-only and represented only by their last four characters. Poll the URL in Location while status is submitting or submitted. Idempotency-Key is optional: a retry with the same key and request within at least 24 hours of completion repeats nothing and answers the outcome of the first, and retries do not extend that window."
        return (self._raw_resource.create_ten_dlc_brand(input, options=options)).data

    def create_ten_dlc_campaign(
        self, input: CreateTenDlcCampaignInput, *, options: RequestOptions | None = None
    ) -> models.CreateTenDlcCampaignResponse:
        "Register a campaign\n\nCreates a campaign for an organization-owned brand, charges the non-refundable registration amount, and submits automatically after brand verification and qualification. The selected use cases are immutable after submission. Replay a pending request with the same body and Idempotency-Key; a request sent without a key can't be replayed, and sending it again registers another campaign. Idempotency-Key is optional: a retry with the same key and request within at least 24 hours of completion repeats nothing and answers the outcome of the first, and retries do not extend that window."
        return (self._raw_resource.create_ten_dlc_campaign(input, options=options)).data

    def delete_organization_oauth_client(
        self, input: DeleteOrganizationOauthClientInput, *, options: RequestOptions | None = None
    ) -> None:
        "Delete an organization OAuth client\n\nDeletes the application with every secret, ends every grant made to it, and stops its tokens. A later read or delete answers 404."
        return (self._raw_resource.delete_organization_oauth_client(input, options=options)).data

    def delete_service_identity_credential(
        self, input: DeleteServiceIdentityCredentialInput, *, options: RequestOptions | None = None
    ) -> None:
        "Delete a Service Identity credential\n\nDeletes an API key or M2M client; this can't be undone. Its secrets stop working, and the tokens an M2M client obtained stop being accepted at once. A later read or delete answers 404."
        return (self._raw_resource.delete_service_identity_credential(input, options=options)).data

    def delete_ten_dlc_brand(
        self, input: DeleteTenDlcBrandInput, *, options: RequestOptions | None = None
    ) -> None:
        "Delete an unverified brand registration\n\nDeletes a brand whose registration was never verified: one in status otp_required or action_required that has no campaigns. The deletion is final once this returns; the brand is no longer listed, and every route addressing its ID returns BRAND_NOT_FOUND. Deleting a brand that is already deleted also returns BRAND_NOT_FOUND, so a client that retries after a lost response can treat it as done. A deleted brand still counts toward the organization's rolling registration limit."
        return (self._raw_resource.delete_ten_dlc_brand(input, options=options)).data

    def get_current_organization(
        self,
        input: GetCurrentOrganizationInput | None = None,
        *,
        options: RequestOptions | None = None,
    ) -> models.GetCurrentOrganizationResponse:
        "Read the credential's organization\n\nReads the organization the credential is bound to: the organization an OAuth grant was consented for, or a Service Identity's own organization. Use it to discover which organization an integration acts for, and pass its organizationId to organization-scoped operations."
        return (self._raw_resource.get_current_organization(input, options=options)).data

    def get_organization(
        self, input: GetOrganizationInput, *, options: RequestOptions | None = None
    ) -> models.GetOrganizationResponse:
        "Read organization name and avatar\n\nReturns the organization's name, avatar URL, version and billing setup progress. Any member can read it with account credentials, and a Service Identity granted organization:read or an OAuth grant with the organization:read scope can read the organization it is bound to. Send version as expectedVersion when renaming the organization or changing its avatar."
        return (self._raw_resource.get_organization(input, options=options)).data

    def get_organization_oauth_client(
        self, input: GetOrganizationOauthClientInput, *, options: RequestOptions | None = None
    ) -> models.GetOrganizationOauthClientResponse:
        "Read an organization OAuth client\n\nReturns one third-party OAuth application the organization owns, with its secret's last characters but never the secret. Any member can call it with account credentials. The ETag response header is the value its writes take in If-Match."
        return (self._raw_resource.get_organization_oauth_client(input, options=options)).data

    def get_service_identity(
        self, input: GetServiceIdentityInput, *, options: RequestOptions | None = None
    ) -> models.GetServiceIdentityResponse:
        "Read a Service Identity\n\nReturns one Service Identity with its permissions, status and version. Any member can call it with account credentials. Send version as expectedVersion to updateServiceIdentity, or as expectedIdentityVersion when creating a credential."
        return (self._raw_resource.get_service_identity(input, options=options)).data

    def get_service_identity_credential(
        self, input: GetServiceIdentityCredentialInput, *, options: RequestOptions | None = None
    ) -> models.GetServiceIdentityCredentialResponse:
        "Read a Service Identity credential\n\nReturns one API key or M2M client of a Service Identity, with its secret's last characters but never the secret. The ETag response header is the value its writes take in If-Match."
        return (self._raw_resource.get_service_identity_credential(input, options=options)).data

    def get_sso_subscription(
        self, input: GetSsoSubscriptionInput, *, options: RequestOptions | None = None
    ) -> models.GetSsoSubscriptionResponse:
        "Read SSO subscription\n\nReturns the organization's SSO subscription: its state, the current monthly price and billing period, whether a payment method must be added first, and whether SSO can be set up (canConfigure). Only Owners and Admins can call it, with account credentials. Send its amount, currency and currentPeriodEnd as the quote when subscribing."
        return (self._raw_resource.get_sso_subscription(input, options=options)).data

    def get_ten_dlc_brand(
        self, input: GetTenDlcBrandInput, *, options: RequestOptions | None = None
    ) -> models.TenDlcBrand:
        "Get a redacted brand\n\nReturns the redacted registration record for brandId within the selected organization. Use this representation to inspect registration state; it does not return every sensitive field originally submitted when the brand was registered. Supply organizationId for the organization that owns the registration."
        return (self._raw_resource.get_ten_dlc_brand(input, options=options)).data

    def get_ten_dlc_brand_otp(
        self, input: GetTenDlcBrandOtpInput, *, options: RequestOptions | None = None
    ) -> models.TenDlcBrandOtp:
        "Get sole-proprietor OTP status\n\nReturns the redacted one-time-password verification state for an organization-owned brand. OTP verification applies only to sole-proprietor brands. Reading this endpoint does not request another code or verify a supplied code; use the trigger and verification operations for those actions. Supply organizationId for the organization that owns the registration."
        return (self._raw_resource.get_ten_dlc_brand_otp(input, options=options)).data

    def get_ten_dlc_campaign(
        self, input: GetTenDlcCampaignInput, *, options: RequestOptions | None = None
    ) -> models.TenDlcCampaign:
        "Get a campaign\n\nReturns the registration record and current state of campaignId within the selected organization. This is the read operation for observing a campaign after registration or correction; a successful read does not itself indicate that registration has been approved. Supply organizationId for the organization that owns the registration."
        return (self._raw_resource.get_ten_dlc_campaign(input, options=options)).data

    def get_ten_dlc_campaign_fees(
        self, input: GetTenDlcCampaignFeesInput, *, options: RequestOptions | None = None
    ) -> models.GetTenDlcCampaignFeesResponse:
        "Get campaign fees\n\nReturns what registering a campaign bills the selected organization: the non-refundable registration fee, charged again on every resubmission, and this organization's monthly fee for each campaign, billed from carrier approval. Amounts are in cents and exclude tax. Show them before creating or resubmitting a campaign."
        return (self._raw_resource.get_ten_dlc_campaign_fees(input, options=options)).data

    def leave_organization(
        self, input: LeaveOrganizationInput, *, options: RequestOptions | None = None
    ) -> models.LeaveOrganizationResponse:
        "Leave an organization; Owners must transfer or close first\n\nRemoves the authenticated account's own membership. Nothing is revoked: the account's sessions, OAuth grants and Account Service Keys stop being accepted for the organization and its projects shortly after the call, and project API keys and Service Identity credentials it created keep working until they are revoked. Any member except the Owner can call it, with account credentials or an OAuth grant for this organization with the organization:read scope; the Owner gets 409 and must transfer ownership or delete the organization first. Send the caller's own membership version as expectedVersion, because a stale version returns 409, and an optional Idempotency-Key header. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries."
        return (self._raw_resource.leave_organization(input, options=options)).data

    def list_organization_invitations(
        self, input: ListOrganizationInvitationsInput, *, options: RequestOptions | None = None
    ) -> models.ListOrganizationInvitationsResponse:
        "List pending organization invitations\n\nLists the organization's pending, unexpired invitations, newest first, one page at a time: pageSize sets the page size, and nextPageToken, sent back as pageToken, reads the next page. Accepted, revoked and expired invitations are left out, and invitation links are never returned. Owners and Admins can call it with account credentials."
        return (self._raw_resource.list_organization_invitations(input, options=options)).data

    def list_organization_members(
        self, input: ListOrganizationMembersInput, *, options: RequestOptions | None = None
    ) -> models.ListOrganizationMembersResponse:
        "List current organization members\n\nLists the organization's active members, ordered by account ID, with each member's role, membership version and account profile (name, email and picture); a member whose account is missing or deleted has a null profile. Any member can call it with account credentials, or with an OAuth grant for this organization that has the organization:read scope. It returns one page at a time: pageSize sets the page size, and nextPageToken, sent back as pageToken, reads the next page."
        return (self._raw_resource.list_organization_members(input, options=options)).data

    def list_organization_oauth_clients(
        self, input: ListOrganizationOauthClientsInput, *, options: RequestOptions | None = None
    ) -> models.ListOrganizationOauthClientsResponse:
        "List organization OAuth clients\n\nLists the third-party OAuth applications the organization owns, never their secrets, in one unpaginated response: an organization has at most 10. Any member can call it with account credentials."
        return (self._raw_resource.list_organization_oauth_clients(input, options=options)).data

    def list_organizations(
        self, input: ListOrganizationsInput | None = None, *, options: RequestOptions | None = None
    ) -> models.ListOrganizationsResponse:
        "List organizations\n\nLists the active organizations the authenticated account belongs to, oldest first, one page at a time: pageSize sets the page size, and nextPageToken, sent back as pageToken, reads the next page. ownedOrganizationIds marks the organizations on the page that the account owns. Call it with account credentials acting as the account itself; OAuth grants and Service Identities are refused."
        return (self._raw_resource.list_organizations(input, options=options)).data

    def list_service_identities(
        self, input: ListServiceIdentitiesInput, *, options: RequestOptions | None = None
    ) -> models.ListServiceIdentitiesResponse:
        "List organization Service Identities\n\nLists every Service Identity in the organization, oldest first, including disabled ones and those managed by app installations, one page at a time: pageSize sets the page size, and nextPageToken, sent back as pageToken, reads the next page. Any member can call it with account credentials. It returns identity metadata only, never credentials."
        return (self._raw_resource.list_service_identities(input, options=options)).data

    def list_service_identity_credentials(
        self, input: ListServiceIdentityCredentialsInput, *, options: RequestOptions | None = None
    ) -> models.ListServiceIdentityCredentialsResponse:
        "List Service Identity credentials\n\nLists a Service Identity's API keys and M2M clients, oldest first, never their secrets, in one unpaginated response: an identity holds at most 10. Only Owners and Admins can call it, with account credentials."
        return (self._raw_resource.list_service_identity_credentials(input, options=options)).data

    def list_service_identity_permissions(
        self, input: ListServiceIdentityPermissionsInput, *, options: RequestOptions | None = None
    ) -> models.ListServiceIdentityPermissionsResponse:
        "List grantable Service Identity permissions\n\nThe permissions a Service Identity or installable app may be granted: the machine set of the current auth contract, sorted. Create, update, and app declarations accept exactly these values."
        return (self._raw_resource.list_service_identity_permissions(input, options=options)).data

    def list_ten_dlc_brands(
        self, input: ListTenDlcBrandsInput, *, options: RequestOptions | None = None
    ) -> models.ListTenDlcBrandsResponse:
        "List brands\n\nLists the selected organization's 10DLC brands, a page at a time. Use status to filter the result, and pageSize and pageToken to page through it: pass the nextPageToken of one page as the pageToken of the next, until a page has no nextPageToken. Entries use a brand summary representation (identifier, display name, profile type, entity type when present, status and timestamps) rather than the full redacted brand; use getTenDlcBrand to read a brand's redacted registration details. Supply organizationId for the organization that owns the registration."
        return (self._raw_resource.list_ten_dlc_brands(input, options=options)).data

    def list_ten_dlc_campaign_review_history(
        self, input: ListTenDlcCampaignReviewHistoryInput, *, options: RequestOptions | None = None
    ) -> models.ListTenDlcCampaignReviewHistoryResponse:
        "List campaign review history\n\nReturns observed review-state changes for an organization-owned campaign, ordered newest first. Navigate the result with pageSize and pageToken. The history records changes already observed by Photon; it does not initiate a new review or resubmit the campaign. Supply organizationId for the organization that owns the registration."
        return (
            self._raw_resource.list_ten_dlc_campaign_review_history(input, options=options)
        ).data

    def list_ten_dlc_campaigns(
        self, input: ListTenDlcCampaignsInput, *, options: RequestOptions | None = None
    ) -> models.ListTenDlcCampaignsResponse:
        "List campaigns\n\nLists 10DLC campaigns visible within the selected organization. Filter by brandId, status or useCases, and use pageSize and pageToken to page through the result: pass the nextPageToken of one page as the pageToken of the next, until a page has no nextPageToken. The result describes campaign registration state; listing a campaign does not submit or modify it. Supply organizationId for the organization that owns the registration."
        return (self._raw_resource.list_ten_dlc_campaigns(input, options=options)).data

    def list_ten_dlc_campaign_use_cases(
        self, input: ListTenDlcCampaignUseCasesInput, *, options: RequestOptions | None = None
    ) -> models.ListTenDlcCampaignUseCasesResponse:
        "List campaign use cases\n\nReturns the selectable messaging purposes and the allowed selection count. Campaign registration types are derived automatically from the brand profile and selected purposes."
        return (self._raw_resource.list_ten_dlc_campaign_use_cases(input, options=options)).data

    def preview_organization_invitation(
        self, input: PreviewOrganizationInvitationInput, *, options: RequestOptions | None = None
    ) -> models.PreviewOrganizationInvitationResponse:
        "Preview an organization invitation after sign-in\n\nReturns what an invitation offers to the signed-in account that holds its token: the organization, role, expiry, member count and inviter with masked email addresses, whether the account's verified email matches the invitation, and whether SSO is required to accept it. Call it with account credentials acting as the account itself; it changes nothing. An unknown token returns 404, and an expired or revoked invitation, or one accepted by another account, returns 409."
        return (self._raw_resource.preview_organization_invitation(input, options=options)).data

    def remove_organization_avatar(
        self, input: RemoveOrganizationAvatarInput, *, options: RequestOptions | None = None
    ) -> models.RemoveOrganizationAvatarResponse:
        "Remove an organization avatar\n\nRemoves the organization's custom avatar, so avatarUrl becomes null, and returns the organization with its new version. Owners and Admins can call it with account credentials. Send the current version as expectedVersion, because a stale version returns 409."
        return (self._raw_resource.remove_organization_avatar(input, options=options)).data

    def remove_organization_member(
        self, input: RemoveOrganizationMemberInput, *, options: RequestOptions | None = None
    ) -> models.RemoveOrganizationMemberResponse:
        "Remove a member from the organization\n\nRemoves an active member from the organization. Nothing is revoked: their sessions, OAuth grants and Account Service Keys stop being accepted for the organization and its projects shortly after the call, and project API keys and Service Identity credentials they created or hold keep working until an Owner or Admin revokes them. Owners and Admins can call it with account credentials, but only the Owner can remove an Admin, and neither the Owner nor the caller can be removed here (409; leave with leaveOrganization). Send the member's current membership version as expectedVersion, because a stale version returns 409."
        return (self._raw_resource.remove_organization_member(input, options=options)).data

    def resend_organization_invitation(
        self, input: ResendOrganizationInvitationInput, *, options: RequestOptions | None = None
    ) -> models.ResendOrganizationInvitationResponse:
        "Resend an organization invitation\n\nEmails a pending invitation again with the same link and restarts its 7-day expiry. Owners and Admins can call it with account credentials and an optional Idempotency-Key header. An expired, revoked or accepted invitation returns 409, and a resend within 60 seconds of the last send, or past the organization's 30 sends an hour, returns 429. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries."
        return (self._raw_resource.resend_organization_invitation(input, options=options)).data

    def resubmit_ten_dlc_campaign(
        self, input: ResubmitTenDlcCampaignInput, *, options: RequestOptions | None = None
    ) -> models.ResubmitTenDlcCampaignResponse:
        "Resubmit a rejected campaign\n\nResubmits saved campaign corrections, with an optional appeal explanation. An explanation is required when content has not changed. If-Match must carry the ETag from your latest read of the campaign. Each accepted resubmission incurs the existing non-refundable registration amount. Replay pending requests with the same body, If-Match and Idempotency-Key; a request sent without a key can't be replayed. Idempotency-Key is optional: a retry with the same key and request within at least 24 hours of completion repeats nothing and answers the outcome of the first, and retries do not extend that window."
        return (self._raw_resource.resubmit_ten_dlc_campaign(input, options=options)).data

    def revoke_organization_invitation(
        self, input: RevokeOrganizationInvitationInput, *, options: RequestOptions | None = None
    ) -> models.RevokeOrganizationInvitationResponse:
        "Revoke an organization invitation\n\nRevokes an invitation so its link can no longer be previewed or accepted; no email is sent, and an accepted invitation can't be revoked (409). Owners and Admins can call it with account credentials and an optional Idempotency-Key header. Revoking an invitation that is already revoked or expired succeeds. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries."
        return (self._raw_resource.revoke_organization_invitation(input, options=options)).data

    def revoke_organization_oauth_client_previous_secret(
        self,
        input: RevokeOrganizationOauthClientPreviousSecretInput,
        *,
        options: RequestOptions | None = None,
    ) -> models.RevokeOrganizationOauthClientPreviousSecretResponse:
        "End an organization OAuth client's previous secret\n\nEnds the previous secret now, before the end its rotation chose. The current secret goes on working. Repeating it changes nothing."
        return (
            self._raw_resource.revoke_organization_oauth_client_previous_secret(
                input, options=options
            )
        ).data

    def revoke_service_identity_credential_previous_secret(
        self,
        input: RevokeServiceIdentityCredentialPreviousSecretInput,
        *,
        options: RequestOptions | None = None,
    ) -> models.RevokeServiceIdentityCredentialPreviousSecretResponse:
        "End a Service Identity M2M client's previous secret\n\nEnds an M2M client's previous secret now, before the end its rotation chose. The current secret goes on working. Repeating it changes nothing. An API key answers 409."
        return (
            self._raw_resource.revoke_service_identity_credential_previous_secret(
                input, options=options
            )
        ).data

    def rotate_organization_oauth_client_secret(
        self,
        input: RotateOrganizationOauthClientSecretInput,
        *,
        options: RequestOptions | None = None,
    ) -> models.RotateOrganizationOauthClientSecretResponse:
        "Rotate an organization OAuth client's secret\n\nGives the application a new secret, returned once as `secret`. The current one becomes the previous secret and keeps working for `expirePreviousSecretIn` seconds; a previous secret that still works ends at once. Send an Idempotency-Key and keep it across retries: a retry answers `secret: null`, while a new key or unkeyed retry rotates again and ends the secret it replaced. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries."
        return (
            self._raw_resource.rotate_organization_oauth_client_secret(input, options=options)
        ).data

    def rotate_service_identity_credential_secret(
        self,
        input: RotateServiceIdentityCredentialSecretInput,
        *,
        options: RequestOptions | None = None,
    ) -> models.RotateServiceIdentityCredentialSecretResponse:
        "Rotate a Service Identity M2M client's secret\n\nGives an M2M client a new secret, returned once as `secret`, and keeps its client ID. The current one becomes the previous secret and keeps working for `expirePreviousSecretIn` seconds; a previous secret that still works ends at once. Send an Idempotency-Key and keep it across retries: a retry answers `secret: null`, while a new key or unkeyed retry rotates again and ends the secret it replaced. An API key answers 409. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries."
        return (
            self._raw_resource.rotate_service_identity_credential_secret(input, options=options)
        ).data

    def subscribe_sso(
        self, input: SubscribeSsoInput, *, options: RequestOptions | None = None
    ) -> models.SubscribeSsoResponse:
        "Subscribe to organization SSO\n\nStarts the organization's SSO subscription, billed monthly in advance and prorated. Send the current quote from getSsoSubscription as expectedAmount, expectedCurrency and expectedCurrentPeriodEnd, because a changed price returns 409; the 202 means the request was accepted, and the charge and its outcome then show in the subscription's state. Only Owners and Admins can call it, with account credentials and an optional Idempotency-Key header. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries."
        return (self._raw_resource.subscribe_sso(input, options=options)).data

    def transfer_organization_ownership(
        self, input: TransferOrganizationOwnershipInput, *, options: RequestOptions | None = None
    ) -> models.TransferOrganizationOwnershipResponse:
        "Transfer organization ownership to an existing member\n\nMakes another active member the Owner and turns the current Owner into a Member. Only the Owner can call it, with account credentials and an optional Idempotency-Key header. Send the organization's current version, not a membership version, as expectedVersion; a stale version or naming yourself returns 409. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries."
        return (self._raw_resource.transfer_organization_ownership(input, options=options)).data

    def trigger_ten_dlc_brand_otp(
        self, input: TriggerTenDlcBrandOtpInput, *, options: RequestOptions | None = None
    ) -> models.TenDlcBrandOtp:
        "Trigger sole-proprietor OTP\n\nRequests delivery of a verification code for an organization-owned sole-proprietor brand. A 202 response acknowledges the delivery request and does not mean the brand has been verified. Inspect the OTP status and submit the received code through verifyTenDlcBrandOtp. Requests may be rate limited. Idempotency-Key is optional: a retry with the same key and request within at least 24 hours of completion repeats nothing and answers the outcome of the first, and retries do not extend that window. Supply organizationId for the organization that owns the registration."
        return (self._raw_resource.trigger_ten_dlc_brand_otp(input, options=options)).data

    def update_organization(
        self, input: UpdateOrganizationInput, *, options: RequestOptions | None = None
    ) -> models.UpdateOrganizationResponse:
        "Change organization name\n\nRenames the organization and returns it with its new version. Owners and Admins can call it with account credentials. Send the current version as expectedVersion, because a stale version returns 409."
        return (self._raw_resource.update_organization(input, options=options)).data

    def update_organization_member_role(
        self, input: UpdateOrganizationMemberRoleInput, *, options: RequestOptions | None = None
    ) -> models.UpdateOrganizationMemberRoleResponse:
        "Change an organization member's role across all projects\n\nChanges an active member's role to admin, member or viewer. Owners and Admins can call it with account credentials, but only the Owner can make someone an Admin or change an Admin's role, and nobody can change the Owner's role or their own here (409). Send the member's current membership version as expectedVersion, because a stale version returns 409."
        return (self._raw_resource.update_organization_member_role(input, options=options)).data

    def update_organization_oauth_client(
        self, input: UpdateOrganizationOauthClientInput, *, options: RequestOptions | None = None
    ) -> models.UpdateOrganizationOauthClientResponse:
        "Update an organization OAuth client\n\nRequires If-Match from the latest answer that returned the client. A stale value returns 412; a rotation makes earlier ETags stale too."
        return (self._raw_resource.update_organization_oauth_client(input, options=options)).data

    def update_service_identity(
        self, input: UpdateServiceIdentityInput, *, options: RequestOptions | None = None
    ) -> models.UpdateServiceIdentityResponse:
        "Update a Service Identity\n\nChanges a Service Identity's name, its permissions (the list replaces the current one) or its status. Disabling an identity stops its API keys and M2M tokens from authorizing requests without revoking them, and an identity managed by an app installation can't be changed (409). Owners and Admins can call it with account credentials; send the current version as expectedVersion, because a stale version returns 409."
        return (self._raw_resource.update_service_identity(input, options=options)).data

    def update_ten_dlc_brand(
        self, input: UpdateTenDlcBrandInput, *, options: RequestOptions | None = None
    ) -> models.TenDlcBrand:
        "Correct a brand\n\nUpdates a brand with a JSON Merge Patch of its profile: the fields the body names change, address merges field by field, and the rest keep their values. A PATCH containing only supportEmail commits synchronously. Registry-facing and mixed changes use a durable correction: the complete revised profile becomes active atomically once the registry applies it, and if registration then fails the brand reports action_required with that profile and its failureReasons. On a brand whose registration was not accepted, the same PATCH fixes and resubmits it; resubmitting unchanged details returns REGISTRATION_DETAILS_UNCHANGED. A brand's profile type is immutable. Idempotency-Key is optional: a retry with the same key and request within at least 24 hours of completion repeats nothing and answers the outcome of the first, and retries do not extend that window."
        return (self._raw_resource.update_ten_dlc_brand(input, options=options)).data

    def update_ten_dlc_campaign(
        self, input: UpdateTenDlcCampaignInput, *, options: RequestOptions | None = None
    ) -> models.TenDlcCampaign:
        "Update a campaign\n\nUpdates the campaign fields the body names, as a JSON Merge Patch: an omitted field keeps its value, and null removes embeddedLinkSample. If-Match must carry the ETag from your latest read of the campaign. Name changes are local and allowed in every state. Eligible rejected campaigns save content locally until resubmit. Ready campaigns allow asynchronous sample changes. Other states lock campaign content. Idempotency-Key is optional: a retry with the same key and request within at least 24 hours of completion repeats nothing and answers the outcome of the first, and retries do not extend that window."
        return (self._raw_resource.update_ten_dlc_campaign(input, options=options)).data

    def verify_ten_dlc_brand_otp(
        self, input: VerifyTenDlcBrandOtpInput, *, options: RequestOptions | None = None
    ) -> models.TenDlcBrandOtp:
        "Verify sole-proprietor OTP\n\nSubmits otpPin for the selected organization-owned sole-proprietor brand and returns its updated, redacted verification state. A rejected code, a locked verification flow, or rate limiting is reported as an error; read the current OTP status before deciding whether to request another code. Idempotency-Key is optional: a retry with the same key and request within at least 24 hours of completion repeats nothing and answers the outcome of the first, and retries do not extend that window. Supply organizationId for the organization that owns the registration."
        return (self._raw_resource.verify_ten_dlc_brand_otp(input, options=options)).data


class SyncProjectsPlatformsImessageAssignmentsResource:
    def __init__(self, transport: SyncTransport) -> None:
        self._raw_resource = SyncRawProjectsPlatformsImessageAssignmentsResource(transport)

    def create(
        self, input: CreateSharedLineAssignmentInput, *, options: RequestOptions | None = None
    ) -> models.SharedLineAssignment:
        "Create shared line assignment\n\nMaps an end user's iMessage handle — an E.164 phone number or an email address — onto one of the project's pooled shared iMessage lines, consuming a seat from the project's entitlement. The assigned number is allocated by the server. When an email address is supplied in `email` the user is sent an invite asynchronously to that address; it is never inferred from the handle, and the response never reports whether the send succeeded. Idempotency-Key is optional and retained for a non-sliding 24-hour window from completion. Requires the platforms:write permission bound to the project resource in the path."
        return (self._raw_resource.create(input, options=options)).data

    def get(
        self, input: GetSharedLineAssignmentInput, *, options: RequestOptions | None = None
    ) -> models.SharedLineAssignment:
        "Get shared line assignment\n\nReads one shared line assignment. Requires the platforms:read permission bound to the project resource in the path."
        return (self._raw_resource.get(input, options=options)).data

    def list(
        self, input: ListSharedLineAssignmentsInput, *, options: RequestOptions | None = None
    ) -> models.SharedLineAssignmentPage:
        "List shared line assignments\n\nLists the project's shared line assignments, oldest first. Released assignments are excluded unless includeReleased is set. Requires the platforms:read permission bound to the project resource in the path."
        return (self._raw_resource.list(input, options=options)).data

    def release(
        self, input: ReleaseSharedLineAssignmentInput, *, options: RequestOptions | None = None
    ) -> models.SharedLineAssignment:
        "Release shared line assignment\n\nReleases a shared line assignment, freeing both its seat and its handle for reassignment. The row is retained for audit and returned with releasedAt set, so repeating the call is safe. Requires the platforms:write permission bound to the project resource in the path."
        return (self._raw_resource.release(input, options=options)).data


class SyncProjectsPlatformsImessageResource:
    def __init__(self, transport: SyncTransport) -> None:
        self._raw_resource = SyncRawProjectsPlatformsImessageResource(transport)
        self.assignments = SyncProjectsPlatformsImessageAssignmentsResource(transport)


class SyncProjectsPlatformsResource:
    def __init__(self, transport: SyncTransport) -> None:
        self._raw_resource = SyncRawProjectsPlatformsResource(transport)
        self.imessage = SyncProjectsPlatformsImessageResource(transport)

    def assign_sms_line_campaign(
        self, input: AssignSmsLineCampaignInput, *, options: RequestOptions | None = None
    ) -> models.Operation:
        "Assign or replace SMS line campaign\n\nAttach a ready campaign from this project’s organization to its line. Requires platforms:write for the project; human and machine actors retain their authenticated identity. Requires the current assignment version. Provider provisioning runs asynchronously. If the operation fails, its `error` is the problem of one of these codes: `SMS_CAMPAIGN_PROVIDER_REJECTED`, `SMS_CAMPAIGN_RECONCILIATION_REQUIRED`, `SMS_CAMPAIGN_REVOKED`."
        return (self._raw_resource.assign_sms_line_campaign(input, options=options)).data

    def assign_voice_line_profile(
        self, input: AssignVoiceLineProfileInput, *, options: RequestOptions | None = None
    ) -> models.VoiceLineProfileAssignment:
        "Assign Voice line profile\n\nAssigns or replaces a line's explicit additional-profile override when the resource version matches. The current default cannot be assigned explicitly. The pstn_voice ability remains the admission source of truth. Requires platforms:write bound to the path project."
        return (self._raw_resource.assign_voice_line_profile(input, options=options)).data

    def batch_update_voice_line_profile_assignments(
        self,
        input: BatchUpdateVoiceLineProfileAssignmentsInput,
        *,
        options: RequestOptions | None = None,
    ) -> models.BatchUpdateVoiceLineProfileAssignmentsResponse:
        "Batch update Voice line assignments\n\nAtomically sets additional-profile overrides or switches lines back to the project default for up to 100 Voice-capable lines. A null profileId means use the default. Every expected resource version must match or no line changes. Requires platforms:write bound to the path project."
        return (
            self._raw_resource.batch_update_voice_line_profile_assignments(input, options=options)
        ).data

    def cancel_operation(
        self, input: CancelOperationInput, *, options: RequestOptions | None = None
    ) -> models.Operation:
        "Cancel operation\n\nWithdraws a provision that has not been fulfilled yet. This is an operations action rather than a DELETE, because there is nothing to delete: no resource exists until the work commits. Whether it is accepted depends on the resource type — a dedicated iMessage line may sit waiting on inventory for hours and withdrawing costs nothing, while an SMS number is cancellable during inventory waiting and answers 409 once the workflow commits to its first provider order. Campaign assignment and detachment operations cannot be cancelled in any state. Wait for completion before requesting another change; that new change is not a guaranteed rollback. The output-only `cancellable` field is a snapshot; the cancellation transaction always checks the current phase under a row lock. A cancel that loses the race against the work finishing also answers 409: the resource exists and is billed for, so what you want then is to release it. Nothing is charged for a cancelled provision — billing runs after the work, so there is never anything to refund. Requires the platforms:write permission bound to the project resource in the path."
        return (self._raw_resource.cancel_operation(input, options=options)).data

    def configure_voice_profile_outbound(
        self, input: ConfigureVoiceProfileOutboundInput, *, options: RequestOptions | None = None
    ) -> models.ConfigureVoiceProfileOutboundResponse:
        "Configure Voice outbound credential\n\nConfigures a SIP credential for outbound calls from a profile when the shared profile version matches. Outbound calls are paid usage, so the organization needs a payment method and no invoices overdue 7 days or more; otherwise this returns 402 ENTITLEMENT_REQUIRED with a reason. authentication.algorithm is required: SHA-256 is recommended, while MD5 is a weaker legacy option supported over UDP, TCP, and TLS; TLS is strongly recommended because UDP and TCP do not encrypt SIP signaling. The profileId may identify the default or an additional profile. The new password is returned once and is never recoverable: an idempotent replay returns null for authentication.password, so if the initial response is lost the client must call POST /v1/projects/{projectId}/platforms/voice/profiles/{profileId}/outbound/rotate to mint a new password. Idempotency-Key is optional and retained permanently per project and operation (exceeding the 24-hour non-sliding minimum). Requires platforms:write bound to the path project."
        return (self._raw_resource.configure_voice_profile_outbound(input, options=options)).data

    def connect_email_domain(
        self, input: ConnectEmailDomainInput, *, options: RequestOptions | None = None
    ) -> models.Operation:
        "Connect email domain\n\nReserves a normalized DNS domain and starts its durable email-provider setup. The accepted provision consumes one email-domain entitlement slot until it fails, is cancelled, or becomes a live resource; the plan's email.max_email_domains value sets the project limit. The customer resource does not exist until provider identity and DNS setup reach READY; poll the returned operation for progress. A domain may have only one unfinished provision or live resource globally. Email domains have no additional per-domain charge. Idempotency-Key is optional and permanent when supplied (retained permanently, exceeding the 24-hour non-sliding minimum): replaying the same key and canonical domain returns the original operation forever. Requires the platforms:write permission bound to the project resource in the path. If the operation fails, its `error` is the problem of one of these codes: `EMAIL_DOMAIN_PROVIDER_REJECTED`, `EMAIL_DOMAIN_VERIFICATION_FAILED`, `EMAIL_DOMAIN_VERIFICATION_TIMED_OUT`, `EMAIL_TENANT_SETUP_TIMED_OUT`."
        return (self._raw_resource.connect_email_domain(input, options=options)).data

    def connect_telegram_bot(
        self, input: ConnectTelegramBotInput, *, options: RequestOptions | None = None
    ) -> models.Operation:
        "Connect Telegram bot\n\nStarts a free managed Telegram bot connection. Each project may own one current bot and have one unfinished Telegram provision, including user interaction and failure cleanup. Idempotency-Key is optional and permanent when supplied (retained permanently, exceeding the 24-hour non-sliding minimum): a matching key replays its original operation before either conflict check, even after completion or while a newer setup is active. Otherwise, an unfinished provision takes precedence over an existing bot and returns 409 TELEGRAM_PROVISION_IN_PROGRESS with its operationId and operationUrl; resume it, cancel it while cancellation is available, or wait for it to finish. Only when no provision is active does an existing non-retired bot return 409 TELEGRAM_BOT_ALREADY_CONNECTED with its resourceId; disconnect it before connecting another, even if messaging is disabled or disconnect is unfinished. Rejected keys remain reusable. Open detail.setupUrl to create a new bot, whose name and username are chosen in Telegram, or to connect an existing managed bot, then poll Location. The link remains usable while the operation is active and never expires. POST, GET and list share the same operation details. The API includes detail.setupUrl only for callers with platforms:write for the project; read-only callers receive the other details unchanged. If the operation fails, its `error` is the problem of one of these codes: `TELEGRAM_BOT_ALREADY_CONNECTED`, `TELEGRAM_CONFIGURATION_FAILED`."
        return (self._raw_resource.connect_telegram_bot(input, options=options)).data

    def count_filtered_verification_codes(
        self, input: CountFilteredVerificationCodesInput, *, options: RequestOptions | None = None
    ) -> models.FilteredVerificationCodeCount:
        "Count filtered verification codes\n\nCounts the verification codes Photon kept from this project's dedicated lines, optionally for one `platform`. Without `receivedAfter` and `receivedBefore` the window is the 30 days before the request; a window longer than 366 days is rejected. The response echoes the window it resolved, so the number always says which period it covers. Requires the platforms:read permission bound to the project resource in the path."
        return (self._raw_resource.count_filtered_verification_codes(input, options=options)).data

    def count_resource_filtered_verification_codes(
        self,
        input: CountResourceFilteredVerificationCodesInput,
        *,
        options: RequestOptions | None = None,
    ) -> models.FilteredVerificationCodeCount:
        "Count a line's filtered verification codes\n\nCounts the verification codes Photon kept from one dedicated line. Without `receivedAfter` and `receivedBefore` the window is the 30 days before the request; a window longer than 366 days is rejected. The response echoes the window it resolved, so the number always says which period it covers. Answers 404 unless the project holds the resource now. Codes from an earlier tenure stay in the project-wide list. Filter by `platform` — a dedicated line receives both iMessage and WhatsApp. Requires the platforms:read permission bound to the project resource in the path."
        return (
            self._raw_resource.count_resource_filtered_verification_codes(input, options=options)
        ).data

    def create_default_voice_profile(
        self, input: CreateDefaultVoiceProfileInput, *, options: RequestOptions | None = None
    ) -> models.VoiceProfile:
        "Create default Voice profile\n\nCreates the project default Voice profile when absent. An identical replay returns the existing default without changing its version; a different existing default conflicts. Direction configuration is managed separately. Requires platforms:write bound to the path project."
        return (self._raw_resource.create_default_voice_profile(input, options=options)).data

    def create_voice_profile(
        self, input: CreateVoiceProfileInput, *, options: RequestOptions | None = None
    ) -> models.VoiceProfile:
        "Create Voice profile\n\nCreates a direction-neutral additional Voice profile. The project default must already exist. Requires platforms:write bound to the path project."
        return (self._raw_resource.create_voice_profile(input, options=options)).data

    def create_whatsapp_shared_line_assignment(
        self,
        input: CreateWhatsappSharedLineAssignmentInput,
        *,
        options: RequestOptions | None = None,
    ) -> models.SharedLineAssignment:
        "Create WhatsApp shared line assignment\n\nMaps an end user's phone number onto one of the project's pooled shared WhatsApp lines, consuming a seat from the project's WhatsApp entitlement. The assigned number is allocated by the server. When an email address is supplied the user is sent an invite asynchronously; the response never reports whether that succeeded. Idempotency-Key is optional and retained for a non-sliding 24-hour window from completion. Requires the platforms:write permission bound to the project resource in the path."
        return (
            self._raw_resource.create_whatsapp_shared_line_assignment(input, options=options)
        ).data

    def create_whatsapp_voip_sender(
        self, input: CreateWhatsappVoipSenderInput, *, options: RequestOptions | None = None
    ) -> models.Operation:
        "Create WhatsApp VoIP sender\n\nRegisters an active, SMS-capable Photon VoIP line on this project's connected WhatsApp Business Account. The account is resolved server-side; callers never select a WABA. The platform creates or reuses the Meta number, requests and consumes the SMS ownership code internally, verifies it, and registers the sender. displayName is optional; when omitted the project agent profile name is snapshotted before acceptance. The VoIP line remains a separate resource and never receives the whatsapp_business ability. Idempotency-Key is optional and permanent when supplied (retained permanently, exceeding the 24-hour non-sliding minimum): replaying the same key and request parameters returns the original operation forever. Requires the platforms:write permission bound to the project resource in the path. If the operation fails, its `error` is the problem of one of these codes: `WHATSAPP_AUTHORIZATION_REVOKED`, `WHATSAPP_DISPLAY_NAME_CONFLICT`, `WHATSAPP_NUMBER_ADD_REFUSED`, `WHATSAPP_NUMBER_LOOKUP_FAILED`, `WHATSAPP_REGISTRATION_REFUSED`, `WHATSAPP_VERIFICATION_REFUSED`, `WHATSAPP_VERIFICATION_REQUEST_REFUSED`, `WHATSAPP_VERIFICATION_TIMED_OUT`."
        return (self._raw_resource.create_whatsapp_voip_sender(input, options=options)).data

    def delete_voice_profile(
        self, input: DeleteVoiceProfileInput, *, options: RequestOptions | None = None
    ) -> None:
        "Delete Voice profile\n\nDeletes an additional profile when expectedVersion matches. Assigned profiles require force=true, which atomically removes every stored override so affected lines follow the default. The default can never be deleted. Requires platforms:write bound to the path project."
        return (self._raw_resource.delete_voice_profile(input, options=options)).data

    def delete_voice_profile_inbound(
        self, input: DeleteVoiceProfileInboundInput, *, options: RequestOptions | None = None
    ) -> models.VoiceProfileInboundConfiguration:
        "Delete Voice inbound configuration\n\nRemoves a profile's inbound destination when the shared profile version matches. The profileId may identify the default or an additional profile. The profile and its line assignments remain. Removing a destination that is already absent changes nothing and keeps the profile version. Requires platforms:write bound to the path project."
        return (self._raw_resource.delete_voice_profile_inbound(input, options=options)).data

    def delete_voice_profile_outbound(
        self, input: DeleteVoiceProfileOutboundInput, *, options: RequestOptions | None = None
    ) -> models.DeleteVoiceProfileOutboundResponse:
        "Revoke Voice outbound credential\n\nRevokes outbound calling for a profile when the shared profile version matches. The profileId may identify the default or an additional profile. The profile, inbound destination, and line assignments remain. Requires platforms:write bound to the path project."
        return (self._raw_resource.delete_voice_profile_outbound(input, options=options)).data

    def disconnect_whatsapp_business_account(
        self,
        input: DisconnectWhatsappBusinessAccountInput,
        *,
        options: RequestOptions | None = None,
    ) -> models.Operation:
        "Disconnect WhatsApp Business account\n\nDisconnects every attached WhatsApp sender, then unsubscribes our app and removes the project's business account connection. Photon VoIP lines and the numbers in Meta remain. Poll the returned operation. Meta's answers do not fail it: each sender is released as `DELETE /platforms/resources/:resourceId` does, and our app's unsubscribe is a best effort, tried up to three times, a second or two apart, only while the failure is temporary. New signups are blocked while disconnecting, and existing provisions must finish before this request can be accepted. If the operation fails, its `error` is the problem of one of these codes: `WHATSAPP_ACCOUNT_DISCONNECT_FAILED`."
        return (
            self._raw_resource.disconnect_whatsapp_business_account(input, options=options)
        ).data

    def get_default_voice_profile(
        self, input: GetDefaultVoiceProfileInput, *, options: RequestOptions | None = None
    ) -> models.VoiceProfile:
        "Get default Voice profile\n\nGets the profile currently selected as the project default, including its optional inbound delivery state. Requires platforms:read bound to the path project."
        return (self._raw_resource.get_default_voice_profile(input, options=options)).data

    def get_email_delivery_metrics(
        self, input: GetEmailDeliveryMetricsInput, *, options: RequestOptions | None = None
    ) -> models.EmailDeliveryMetrics:
        "Get email delivery metrics\n\nReads cached supplementary email series for the exact Project and rolling day or week. Coverage is eligible single-recipient messages; multi-recipient and simulator traffic is excluded. Observed complaints include reported feedback only. Missing data is distinct from zero. Original timestamps and availability are preserved; freshness describes retrieval, not complete event coverage. These series are not complete recipient totals, billing totals or Photon reputation rates. This read never queries the delivery provider or authorizes sending. Requires platforms:read for the path Project."
        return (self._raw_resource.get_email_delivery_metrics(input, options=options)).data

    def get_email_sending_policies(
        self, input: GetEmailSendingPoliciesInput, *, options: RequestOptions | None = None
    ) -> models.EmailSendingPolicies:
        "Get email sending policies\n\nReads Organization email recipient allowances shared across all its Projects, with rolling 60-second and 24-hour windows. Also returns Project and Organization review status and Photon policy pauses. Projects have no separate recipient quota. These limits are independent of subscription allowances. A policy pause blocks sending; an unpaused policy does not guarantee that every domain, suppression or account check permits a send. Requires platforms:read for the path Project."
        return (self._raw_resource.get_email_sending_policies(input, options=options)).data

    def get_imessage(
        self, input: GetProjectImessagePlatformInput, *, options: RequestOptions | None = None
    ) -> models.ProjectPlatformSettings:
        "Get project iMessage platform\n\nReports whether the project is on shared or dedicated iMessage lines, derived from its billing entitlements. Shared mode carries the seat cap. Both say whether a dedicated line requested now would be assigned without waiting. Requires the platforms:read permission bound to the project resource in the path."
        return (self._raw_resource.get_imessage(input, options=options)).data

    def get_imessage_profile_sharing(
        self, input: GetImessageProfileSharingInput, *, options: RequestOptions | None = None
    ) -> models.ImessageProfileSharing:
        "Get iMessage profile sharing\n\nReads whether the project's dedicated lines share their iMessage contact profile automatically. Off until set. Requires platforms:read bound to the path project."
        return (self._raw_resource.get_imessage_profile_sharing(input, options=options)).data

    def get_operation(
        self, input: GetOperationInput, *, options: RequestOptions | None = None
    ) -> models.GetOperationResponse:
        "Get operation\n\nReads one operation using the same operation representation as creation and list. The API includes detail.setupUrl only with platforms:write for this project. This is the polling endpoint every asynchronous request here points its Location at, and it resolves from the moment that request is accepted — an operation is committed before its work is dispatched, so there is no window in which the URL 404s. Poll until `state` is one of `succeeded`, `failed` or `cancelled`, pacing from the Retry-After the accepting response returned. While an email domain waits for DNS, `detail` always contains the manual records and may additionally contain `automaticSetup` with a signed provider URL to open separately. Once the operation has produced a resource, the response carries that resource too, so the poll that finishes is also the one that tells you what you got. `succeeded` means the work is done; billing runs behind it and is not something the caller waits on. Operations are never purged, so a 404 means the id was never this project's. Requires the platforms:read permission bound to the project resource in the path."
        return (self._raw_resource.get_operation(input, options=options)).data

    def get_project_whatsapp_platform(
        self, input: GetProjectWhatsappPlatformInput, *, options: RequestOptions | None = None
    ) -> models.ProjectPlatformSettings:
        "Get project WhatsApp platform\n\nReports whether the project is on shared or dedicated WhatsApp lines, derived from its billing entitlements. Shared mode carries the seat cap. Both say whether a dedicated line requested now would be assigned without waiting. Requires the platforms:read permission bound to the project resource in the path."
        return (self._raw_resource.get_project_whatsapp_platform(input, options=options)).data

    def get_resource(
        self, input: GetResourceInput, *, options: RequestOptions | None = None
    ) -> models.Resource:
        "Get resource\n\nReads one resource the project holds. A released number stays readable and reads `retired`, because it remains part of this project's history. A dedicated line given back does NOT: returning it to inventory is what makes it claimable by someone else, so it answers 404 and the operation that returned it is the record that this project once held it. Requires the platforms:read permission bound to the project resource in the path."
        return (self._raw_resource.get_resource(input, options=options)).data

    def get_sms_line_campaign_assignment(
        self, input: GetSmsLineCampaignAssignmentInput, *, options: RequestOptions | None = None
    ) -> models.GetSmsLineCampaignAssignmentResponse:
        "Get SMS line campaign assignment\n\nRead the last confirmed campaign and current eligibility. Follow changes through their operations. Eligibility is a control-plane assessment, not a delivery or recipient-consent guarantee."
        return (self._raw_resource.get_sms_line_campaign_assignment(input, options=options)).data

    def get_voice_line_profile_assignment(
        self, input: GetVoiceLineProfileAssignmentInput, *, options: RequestOptions | None = None
    ) -> models.VoiceLineProfileAssignment:
        "Get Voice line profile assignment\n\nGets the explicit additional-profile override for an owned Voice-capable line. A line following the project default returns 200 without profileId. Requires platforms:read bound to the path project."
        return (self._raw_resource.get_voice_line_profile_assignment(input, options=options)).data

    def get_voice_profile(
        self, input: GetVoiceProfileInput, *, options: RequestOptions | None = None
    ) -> models.VoiceProfile:
        "Get Voice profile\n\nGets one reusable Voice profile, including its optional inbound delivery state. Requires platforms:read bound to the path project."
        return (self._raw_resource.get_voice_profile(input, options=options)).data

    def get_whatsapp_business_account(
        self, input: GetWhatsappBusinessAccountInput, *, options: RequestOptions | None = None
    ) -> models.WhatsappBusinessAccount:
        "Get WhatsApp Business account\n\nGets the one WhatsApp Business Account this project has connected, with its number of live senders. Senders are resources and are listed by GET /platforms/resources?ability=whatsapp_business. The account is not a resource and carries no access token. Meta's retained numbers are listed separately by GET /platforms/whatsapp-business/account/phone-numbers. `subscribedAt` is absent until our app is attached to the account's webhooks. Requires the platforms:read permission bound to the project resource in the path."
        return (self._raw_resource.get_whatsapp_business_account(input, options=options)).data

    def get_whatsapp_business_verification_code(
        self,
        input: GetWhatsappBusinessVerificationCodeInput,
        *,
        options: RequestOptions | None = None,
    ) -> models.GetWhatsappBusinessVerificationCodeResponse:
        "Get WhatsApp Business verification code\n\nReturns the latest six-digit WhatsApp Business ownership code received by SMS for an active Photon VOIP number, but only when its provider timestamp is strictly newer than the required receivedAfter boundary. receivedAfter must be an RFC 3339 timestamp between this request's arrival time and two minutes before it; once it expires, restart Meta's verification flow with a new boundary. A missing newer code is a retryable 404 with Retry-After: 2. Poll after 2, 4, 8, then 10 seconds, applying ±20% jitter and capping later intervals at 10 seconds. Stop when the original boundary is two minutes old. Responses are never cached. Requires the platforms:write permission bound to the project resource in the path."
        return (
            self._raw_resource.get_whatsapp_business_verification_code(input, options=options)
        ).data

    def get_whatsapp_shared_line_assignment(
        self, input: GetWhatsappSharedLineAssignmentInput, *, options: RequestOptions | None = None
    ) -> models.SharedLineAssignment:
        "Get WhatsApp shared line assignment\n\nReads one WhatsApp shared line assignment. Requires the platforms:read permission bound to the project resource in the path."
        return (self._raw_resource.get_whatsapp_shared_line_assignment(input, options=options)).data

    def list_email_recommendations(
        self, input: ListEmailRecommendationsInput, *, options: RequestOptions | None = None
    ) -> models.EmailRecommendations:
        "List email recommendations\n\nReads Photon guidance from stored sending policies, sending setup and domain checks. Project and Organization restrictions repeat on each page of domain observations. Follow nextPageToken until it is absent; domainObservations describe only the current page. Recommendations are advisory reads, never permission to send or resume. Reputation-rate guidance and supplementary delivery advice are explicitly unavailable until their sources are integrated. An empty list does not indicate healthy reputation or resolved findings. Requires platforms:read for the path Project."
        return (self._raw_resource.list_email_recommendations(input, options=options)).data

    def list_filtered_verification_codes(
        self, input: ListFilteredVerificationCodesInput, *, options: RequestOptions | None = None
    ) -> models.FilteredVerificationCodePage:
        "List filtered verification codes\n\nLists the verification codes Photon kept from this project's dedicated lines. Inbound messages that carry a one-time code are filtered before delivery; this is the record that they arrived, so a quiet line can be told apart from a broken one. It records the receiving line, its platform and when the code arrived — never the code itself. Each entry names the dedicated line (`resourceId`) that received it. Newest first, within an optional inclusive `receivedAfter`/`receivedBefore` window. A page may hold fewer than `pageSize` entries and still return a `nextPageToken`; only its absence means the end. Filter by `platform`; to read one line, use its own filtered-otp path. Requires the platforms:read permission bound to the project resource in the path."
        return (self._raw_resource.list_filtered_verification_codes(input, options=options)).data

    def list_number_area_codes(
        self, input: ListNumberAreaCodesInput, *, options: RequestOptions | None = None
    ) -> models.ListNumberAreaCodesResponse:
        "List number area codes\n\nLists current provider coverage for US local numbers, sorted and deduplicated. Coverage does not guarantee inventory carrying every required feature. New area-specific purchases must use a listed code; accepted purchases keep waiting if coverage later changes. Requires platforms:read for the path project."
        return (self._raw_resource.list_number_area_codes(input, options=options)).data

    def list_number_countries(
        self, input: ListNumberCountriesInput, *, options: RequestOptions | None = None
    ) -> models.ListNumberCountriesResponse:
        "List number countries\n\nLists supported purchase countries independently of current provider inventory. Requires platforms:read for the path project."
        return (self._raw_resource.list_number_countries(input, options=options)).data

    def list_operations(
        self, input: ListOperationsInput, *, options: RequestOptions | None = None
    ) -> models.OperationPage:
        "List operations\n\nLists the project's operations using the same operation representation as creation and GET. The API includes detail.setupUrl only with platforms:write for this project. Results are oldest first — every provision and release it has ever asked for, including the ones still running. This is the entire in-flight view: a resource only appears once it is real, so nothing half-built shows up in the resource list and nothing in flight is missing from this one. Filter by `resourceId` to get one resource's whole history, which for a pooled line is every tenure this project has had on it. `state` is comma-separated; `type` accepts one operation type and an absent filter means everything, including failed and cancelled operations. `endedAfter` keeps only operations that finished after that instant, so what failed or was withdrawn recently is one short page. Requires the platforms:read permission bound to the project resource in the path."
        return (self._raw_resource.list_operations(input, options=options)).data

    def list_project_platforms(
        self, input: ListProjectPlatformsInput, *, options: RequestOptions | None = None
    ) -> models.ListProjectPlatformsResponse:
        "List project platforms\n\nLists the platform types available to this project. Every project currently sees the same fixed public contract, answered in-process rather than forwarded, so the list survives an outage of the private service. The project binding exists so that answer can narrow per project without moving the route. Requires the platforms:read permission bound to the project resource in the path."
        return (self._raw_resource.list_project_platforms(input, options=options)).data

    def list_resource_filtered_verification_codes(
        self,
        input: ListResourceFilteredVerificationCodesInput,
        *,
        options: RequestOptions | None = None,
    ) -> models.FilteredVerificationCodePage:
        "List a line's filtered verification codes\n\nLists the verification codes Photon kept from one dedicated line. Inbound messages that carry a one-time code are filtered before delivery; this is the record that they arrived, so a quiet line can be told apart from a broken one. It records the receiving line, its platform and when the code arrived — never the code itself. Each entry names the dedicated line (`resourceId`) that received it. Newest first, within an optional inclusive `receivedAfter`/`receivedBefore` window. A page may hold fewer than `pageSize` entries and still return a `nextPageToken`; only its absence means the end. Answers 404 unless the project holds the resource now. Codes from an earlier tenure stay in the project-wide list. Filter by `platform` — a dedicated line receives both iMessage and WhatsApp. Requires the platforms:read permission bound to the project resource in the path."
        return (
            self._raw_resource.list_resource_filtered_verification_codes(input, options=options)
        ).data

    def list_resources(
        self, input: ListResourcesInput, *, options: RequestOptions | None = None
    ) -> models.ResourcePage:
        "List resources\n\nLists the project's resources, oldest first, including retired ones unless `state` filters them out. Filter by `type`, by enabled `ability` and by comma-separated `state`. Lifecycle states are unallocated, active and retired; active means owned and non-retired, not provider-confirmed readiness. Every VoIP resource includes detail.activationState: activating or active, defaulting to active without owner-matched saved state. state=active includes numbers still activating. Requires the platforms:read permission bound to the project resource in the path."
        return (self._raw_resource.list_resources(input, options=options)).data

    def list_voice_profiles(
        self, input: ListVoiceProfilesInput, *, options: RequestOptions | None = None
    ) -> models.VoiceProfilePage:
        "List Voice profiles\n\nLists reusable Voice profiles in this project. Requires platforms:read bound to the path project."
        return (self._raw_resource.list_voice_profiles(input, options=options)).data

    def list_whatsapp_account_phone_numbers(
        self, input: ListWhatsappAccountPhoneNumbersInput, *, options: RequestOptions | None = None
    ) -> models.ListWhatsappAccountPhoneNumbersResponse:
        "List WhatsApp account phone numbers\n\nLists the connected WABA's phone numbers directly from Meta, including numbers whose Photon sender was disconnected. Ownership is photon for a number in this project's current Photon inventory and meta otherwise. Match a Photon SMS number by its E.164 phoneNumber and reuse its existing displayName when reconnecting. A null name is unavailable, not permission to choose a new name. A failed lookup returns an error rather than an empty list. Numbers are ordered by phoneNumberId and paged: follow nextPageToken until it is absent before concluding a number is not in the WABA. Requires platforms:read on the path project."
        return (self._raw_resource.list_whatsapp_account_phone_numbers(input, options=options)).data

    def list_whatsapp_shared_line_assignments(
        self,
        input: ListWhatsappSharedLineAssignmentsInput,
        *,
        options: RequestOptions | None = None,
    ) -> models.SharedLineAssignmentPage:
        "List WhatsApp shared line assignments\n\nLists the project's WhatsApp shared line assignments, oldest first. Released assignments are excluded unless includeReleased is set. Requires the platforms:read permission bound to the project resource in the path."
        return (
            self._raw_resource.list_whatsapp_shared_line_assignments(input, options=options)
        ).data

    def provision_imessage_dedicated_line(
        self, input: ProvisionImessageDedicatedLineInput, *, options: RequestOptions | None = None
    ) -> models.Operation:
        "Provision dedicated iMessage line\n\nClaims one dedicated iMessage line for the project and enables iMessage on it. Always answers 202 with an operation: dedicated lines are allocated from available capacity, and unavailable capacity causes a wait rather than a failure — this can legitimately stay `running` for hours, which is exactly why the response is a handle to poll rather than a number. The project's messaging subscription must grant the dedicated iMessage lines entitlement (`imessage_dedicated_lines.can_purchase`), and that is checked before capacity is reserved. The line's own charge starts when a line is claimed; the subscription that grants the entitlement bills on its own terms, which cancelling a request does not change. Waiting requests are served first come, first served. One that is still waiting is cancelled with a `reason` if the project is deleted (`project_deleted`) or its plan stops selling dedicated lines (`entitlement_lost`); while the payer is restricted for overdue payment it keeps waiting. If you no longer want to wait, POST to the operation's cancel endpoint, which charges nothing for the line. Idempotency-Key is optional and permanent when supplied (retained permanently, exceeding the 24-hour non-sliding minimum): repeating it returns the same operation forever, and a further line needs a new key or no key, including while others are still waiting. An optional promotionCode is checked and claimed here, before the request waits for a line: a code that can't be used answers 409 PROMOTION_CODE_REJECTED and starts nothing. Requires the platforms:write permission bound to the project resource in the path. If the operation fails, its `error` is the problem of one of these codes: `CHARGE_REFUSED`, `ENTERPRISE_PLAN_REQUIRED`."
        return (self._raw_resource.provision_imessage_dedicated_line(input, options=options)).data

    def provision_whatsapp_dedicated_line(
        self, input: ProvisionWhatsappDedicatedLineInput, *, options: RequestOptions | None = None
    ) -> models.Operation:
        "Provision dedicated WhatsApp line\n\nProvisions one dedicated WhatsApp line with WhatsApp and shared Voice enabled. It attaches to an eligible iMessage line the project already owns when possible so both products keep the same number; otherwise it claims healthy, available WhatsApp-capable dedicated-line inventory. Always answers 202, because waiting when no inventory is available is not a failure. The product opens its own charge period after the abilities are enabled; Voice has no separate charge. Waiting requests are served first come, first served, and are cancelled with a `reason` exactly as for a dedicated iMessage line. Cancel the returned operation to stop waiting. An optional promotionCode is checked and claimed here, before the request waits for a line: a code that can't be used answers 409 PROMOTION_CODE_REJECTED and starts nothing. Idempotency-Key is optional and permanent when supplied (retained permanently, exceeding the 24-hour non-sliding minimum): repeating it returns the same operation forever. If the operation fails, its `error` is the problem of one of these codes: `CHARGE_REFUSED`, `ENTERPRISE_PLAN_REQUIRED`."
        return (self._raw_resource.provision_whatsapp_dedicated_line(input, options=options)).data

    def purchase_sms_number(
        self, input: PurchaseSmsNumberInput, *, options: RequestOptions | None = None
    ) -> models.Operation:
        'Purchase SMS number\n\nBuys one US local number from the provider and records it as a resource with SMS enabled. Requires countryCode (US) and accepts an optional three-digit geographic areaCode. The server selects an exact matching number. While inventory is empty the operation keeps searching, and the caller can cancel it until ordering begins; a search still empty one minute after the operation was created fails it with `NUMBER_INVENTORY_UNAVAILABLE`. Always answers 202 with an operation: the work runs behind the response, and the Location points at the operation to poll. New area-specific requests must appear in current provider coverage; discover it with GET /sms/numbers/area-codes?countryCode=US. Coverage and subscription checks run before operation creation. Billing follows delivery. Replays return the original operation without checking current coverage. Idempotency-Key is optional and permanent when supplied (retained permanently, exceeding the 24-hour non-sliding minimum): repeating it returns the same operation forever, never a second number. A further number needs a new key or no key, including while others are still running. An optional promotionCode is redeemed with the number\'s charge, which follows delivery: a code billing refuses hands the number back, and its release operation carries the refusal (`reason` `charge_refused`, with `detail.chargeRefusal` `{ code: "promotion_code_rejected", detail: <why> }`). Requires the platforms:write permission bound to the project resource in the path. If the operation fails, its `error` is the problem of one of these codes: `ENTITLEMENT_REQUIRED`, `NUMBER_INVENTORY_UNAVAILABLE`, `NUMBER_ORDER_FAILED`, `NUMBER_ORDER_RECONCILIATION_REQUIRED`, `NUMBER_SEARCH_FAILED`.'
        return (self._raw_resource.purchase_sms_number(input, options=options)).data

    def release_imessage_dedicated_line(
        self, input: ReleaseImessageDedicatedLineInput, *, options: RequestOptions | None = None
    ) -> models.Operation:
        "Release dedicated iMessage line\n\nRemoves only iMessage from one dedicated line. Shared Voice is removed only when WhatsApp is absent; if WhatsApp remains, Voice, the resource, ownership, and phone number are preserved. Usually finishes inside this request and answers 200; a slow workflow answers 202 with an operation to poll. Takes no Idempotency-Key because the open iMessage charge period identifies this product tenure. If the operation fails, its `error` is the problem of one of these codes: `RESOURCE_NOT_FOUND`."
        return (self._raw_resource.release_imessage_dedicated_line(input, options=options)).data

    def release_resource(
        self, input: ReleaseResourceInput, *, options: RequestOptions | None = None
    ) -> models.Operation:
        "Release resource\n\nGives one resource back, whatever it is. What that means is the resource's own business: an SMS number goes back to the provider and is retired, a dedicated iMessage line goes back to the shared pool and stays in existence for someone else to claim. Either way the provider is contacted first where there is one, then a single transaction disables every ability, ends the project's hold and closes the charge period — so a provider that refuses leaves the resource exactly as it was, still owned and still billed. A WhatsApp Business sender is the exception: Meta never holds its release. A number on a Photon VoIP line is deregistered as a best effort, tried up to three times, a second or two apart, only while the failure is temporary; a number the customer brought is not sent to Meta at all; the sender is retired either way, and the number stays in the customer's WhatsApp Business Account. Usually finishes inside this request and answers 200; if the provider is slow it answers 202 and the Location points at the operation to poll. The decrement runs behind the answer either way, so the resource is gone when you are told it is. Takes no Idempotency-Key — releasing the same resource twice is the same request. Releasing one that is already gone answers 404. Requires the platforms:write permission bound to the project resource in the path. If the operation fails, its `error` is the problem of one of these codes: `EMAIL_DOMAIN_RELEASE_FAILED`, `NUMBER_RELEASE_FAILED`, `RESOURCE_NOT_FOUND`, `TELEGRAM_RELEASE_FAILED`, `WHATSAPP_SENDER_RELEASE_FAILED`."
        return (self._raw_resource.release_resource(input, options=options)).data

    def release_whatsapp_dedicated_line(
        self, input: ReleaseWhatsappDedicatedLineInput, *, options: RequestOptions | None = None
    ) -> models.Operation:
        "Release dedicated WhatsApp line\n\nRemoves only WhatsApp from one dedicated line. Shared Voice is removed only when iMessage is absent; if iMessage remains, Voice, the resource, ownership, and phone number are preserved. Usually finishes inside this request and answers 200; a slow workflow answers 202 with an operation to poll. Takes no Idempotency-Key because the open WhatsApp charge period identifies this product tenure. If the operation fails, its `error` is the problem of one of these codes: `RESOURCE_NOT_FOUND`."
        return (self._raw_resource.release_whatsapp_dedicated_line(input, options=options)).data

    def release_whatsapp_shared_line_assignment(
        self,
        input: ReleaseWhatsappSharedLineAssignmentInput,
        *,
        options: RequestOptions | None = None,
    ) -> models.SharedLineAssignment:
        "Release WhatsApp shared line assignment\n\nReleases a WhatsApp shared line assignment, freeing its seat for reassignment. The row is retained for audit and returned with releasedAt set, so repeating the call is safe. Requires the platforms:write permission bound to the project resource in the path."
        return (
            self._raw_resource.release_whatsapp_shared_line_assignment(input, options=options)
        ).data

    def replace_voice_profile_inbound(
        self, input: ReplaceVoiceProfileInboundInput, *, options: RequestOptions | None = None
    ) -> models.VoiceProfileInboundConfiguration:
        "Replace Voice inbound configuration\n\nCreates or fully replaces a profile's inbound destination when the shared profile version matches. The profileId may identify the default or an additional profile. Credentials are required and nullable; null removes destination authentication. A body that matches the stored destination and credentials changes nothing and keeps the profile version. Requires platforms:write bound to the path project."
        return (self._raw_resource.replace_voice_profile_inbound(input, options=options)).data

    def rotate_voice_profile_outbound_credential(
        self,
        input: RotateVoiceProfileOutboundCredentialInput,
        *,
        options: RequestOptions | None = None,
    ) -> models.RotateVoiceProfileOutboundCredentialResponse:
        "Rotate Voice outbound credential\n\nRotates a SIP profile's outbound credential when expectedVersion matches. The profileId may identify the default or an additional profile. Normal rotation gives the previous credential one hour of grace; emergency rotation gives none. The new password is returned once and is never recoverable: an idempotent replay returns null for password, so if the initial response is lost the client must call this endpoint again with a new Idempotency-Key and the current expectedVersion to mint a new password. Idempotency-Key is optional and retained permanently per project and operation (exceeding the 24-hour non-sliding minimum). Requires platforms:write bound to the path project."
        return (
            self._raw_resource.rotate_voice_profile_outbound_credential(input, options=options)
        ).data

    def set_imessage_profile_sharing(
        self, input: SetImessageProfileSharingInput, *, options: RequestOptions | None = None
    ) -> models.ImessageProfileSharing:
        "Set iMessage profile sharing\n\nTurns automatic sharing of the iMessage contact profile on or off for the project's dedicated lines. Lines in none mode and shared lines never share. Writing the current value changes nothing, so a repeated request needs no Idempotency-Key. The setting does not change any line's resourceVersion. Requires platforms:write bound to the path project."
        return (self._raw_resource.set_imessage_profile_sharing(input, options=options)).data

    def unassign_sms_line_campaign(
        self, input: UnassignSmsLineCampaignInput, *, options: RequestOptions | None = None
    ) -> models.Operation:
        "Unassign SMS line campaign\n\nAny project writer, including a scoped API key, may detach the campaign. The number and campaign remain owned. Requires expectedVersion. Local eligibility is blocked immediately; provider detachment runs asynchronously. If the operation fails, its `error` is the problem of one of these codes: `SMS_CAMPAIGN_PROVIDER_REJECTED`, `SMS_CAMPAIGN_RECONCILIATION_REQUIRED`, `SMS_CAMPAIGN_REVOKED`."
        return (self._raw_resource.unassign_sms_line_campaign(input, options=options)).data

    def unassign_voice_line_profile(
        self, input: UnassignVoiceLineProfileInput, *, options: RequestOptions | None = None
    ) -> None:
        "Unassign Voice line profile\n\nRemoves a line's explicit override when the resource version matches so the line follows the project default. Profiles and the pstn_voice ability are unchanged. Requires platforms:write bound to the path project."
        return (self._raw_resource.unassign_voice_line_profile(input, options=options)).data

    def update_default_voice_profile(
        self, input: UpdateDefaultVoiceProfileInput, *, options: RequestOptions | None = None
    ) -> models.VoiceProfile:
        "Update default Voice profile\n\nPatches the default profile's protocol or mediaEncryption when expectedVersion matches. Omitted fields are preserved. Its server-assigned name is immutable, and directional configuration addresses the profile by the id this resource returns. Requires platforms:write bound to the path project."
        return (self._raw_resource.update_default_voice_profile(input, options=options)).data

    def update_voice_profile(
        self, input: UpdateVoiceProfileInput, *, options: RequestOptions | None = None
    ) -> models.VoiceProfile:
        "Update Voice profile\n\nPatches an additional profile's name, protocol, or mediaEncryption when expectedVersion matches. Omitted fields are preserved. The default profile's metadata changes only through PATCH /v1/projects/{projectId}/platforms/voice/profiles/default, so a name, protocol, or mediaEncryption patch addressed to its profileId is refused with 409. Directional configuration is managed through the profile's inbound and outbound endpoints. Requires platforms:write bound to the path project."
        return (self._raw_resource.update_voice_profile(input, options=options)).data

    def update_voice_profile_inbound(
        self, input: UpdateVoiceProfileInboundInput, *, options: RequestOptions | None = None
    ) -> models.VoiceProfileInboundConfiguration:
        "Update Voice inbound configuration\n\nUpdates selected fields of a profile's inbound destination when the shared profile version matches. The profileId may identify the default or an additional profile. At least one of destinationUri or credentials is required. Credential omission preserves destination authentication, null removes it, and an object replaces it atomically. A request whose fields all match what is stored changes nothing and keeps the profile version. Requires platforms:write bound to the path project."
        return (self._raw_resource.update_voice_profile_inbound(input, options=options)).data

    def update_voice_profile_outbound_authentication(
        self,
        input: UpdateVoiceProfileOutboundAuthenticationInput,
        *,
        options: RequestOptions | None = None,
    ) -> models.UpdateVoiceProfileOutboundAuthenticationResponse:
        "Update Voice outbound authentication\n\nChanges a SIP profile's outbound Digest algorithm when expectedVersion matches. The profileId may identify the default or an additional profile. This policy-only change preserves the password, username, and any previous-password grace deadline. SHA-256 is recommended; MD5 is a weaker legacy option. Returns non-secret outbound metadata and the profile version. Requires platforms:write bound to the path project."
        return (
            self._raw_resource.update_voice_profile_outbound_authentication(input, options=options)
        ).data


class SyncProjectsBillingResource:
    def __init__(self, transport: SyncTransport) -> None:
        self._raw_resource = SyncRawProjectsBillingResource(transport)

    def change_project_subscription_plan(
        self, input: ChangeProjectSubscriptionPlanInput, *, options: RequestOptions | None = None
    ) -> models.BillingOperation:
        "Change a project subscription's plan\n\nChanges the plan one of the project's subscriptions holds, redeeming promotionCode when given. Moving to a higher tier upgrades immediately; moving to a lower tier schedules a downgrade at period end. To leave a paid plan, change to the category's default plan (isDefault: true in listBillingPlans); to cancel a scheduledPlanChange, change to the plan currently held. Returns 202 Accepted with an ADS-0004 operation and a Location header to poll until succeeded or failed; replaying the request returns the same operation. Requires project:manage_billing. An Idempotency-Key header is optional; completed idempotency records are retained for at least 24 hours without sliding on retry."
        return (self._raw_resource.change_project_subscription_plan(input, options=options)).data

    def get_billing_plan(
        self, input: GetBillingPlanInput, *, options: RequestOptions | None = None
    ) -> models.BillingPlan:
        "Get a billing plan\n\nReturns a single published billing plan by its id. No authentication is required. Reading the catalog does not change billing."
        return (self._raw_resource.get_billing_plan(input, options=options)).data

    def get_project_billing_operation(
        self, input: GetProjectBillingOperationInput, *, options: RequestOptions | None = None
    ) -> models.BillingOperation:
        "Get project billing operation\n\nReturns the authoritative ADS-0004 state of an asynchronous project billing operation. Poll while status is pending or requires_action (honoring Retry-After) until succeeded or failed."
        return (self._raw_resource.get_project_billing_operation(input, options=options)).data

    def get_project_billing_usage(
        self, input: GetProjectBillingUsageInput, *, options: RequestOptions | None = None
    ) -> models.GetProjectBillingUsageResponse:
        "Get project billing usage\n\nReturns the current billing-period metered usage of each subscription the project holds: its period, accrued cost, and usage per metric. Optionally filter by category. Requires project:read_usage. Does not modify billing."
        return (self._raw_resource.get_project_billing_usage(input, options=options)).data

    def get_project_subscription(
        self, input: GetProjectSubscriptionInput, *, options: RequestOptions | None = None
    ) -> models.BillingSubscription:
        "Get a project subscription\n\nReturns the authoritative live state of one of the project's subscriptions: the summary fields plus active plan terms, overrides, held fixed charges, coupons, billing period, and timeZone. Returns 404 SUBSCRIPTION_NOT_FOUND when the project holds no such subscription. Requires project:read_billing."
        return (self._raw_resource.get_project_subscription(input, options=options)).data

    def list_billing_plans(
        self, input: ListBillingPlansInput | None = None, *, options: RequestOptions | None = None
    ) -> models.ListBillingPlansResponse:
        "List billing plans\n\nLists published public billing plans. Optionally filter by category. No authentication is required. Reading the catalog does not change billing."
        return (self._raw_resource.list_billing_plans(input, options=options)).data

    def list_project_subscriptions(
        self, input: ListProjectSubscriptionsInput, *, options: RequestOptions | None = None
    ) -> models.ListProjectSubscriptionsResponse:
        "List project subscriptions\n\nLists a summary of each subscription the project holds, from low-latency snapshots: the plan held, the feature entitlements in effect, the payer's standing, and a scheduled plan change. For pricing, held fixed charges, coupons, and the billing period, read the subscription by id with getProjectSubscription. Requires project:read_usage."
        return (self._raw_resource.list_project_subscriptions(input, options=options)).data

    def preview_project_billing_change(
        self, input: PreviewProjectBillingChangeInput, *, options: RequestOptions | None = None
    ) -> models.BillingChangePreview:
        "Preview a project billing change\n\nPreviews a plan change (type: plan_change) or fixed-charge quantity change (type: fixed_charge) on one of the project's subscriptions, named by subscriptionId, returning simulated dueNow, dueLater, upcomingInvoices, and nextCharge. Execute plan changes with changeProjectSubscriptionPlan; fixed-charge units (such as dedicated lines and phone numbers) are purchased or released via their owning product APIs. Including promotionCode requires project:manage_billing. Does not modify billing."
        return (self._raw_resource.preview_project_billing_change(input, options=options)).data


class SyncProjectsAgentProfileResource:
    def __init__(self, transport: SyncTransport) -> None:
        self._raw_resource = SyncRawProjectsAgentProfileResource(transport)

    def commit_avatar(
        self, input: CommitAgentProfileAvatarInput, *, options: RequestOptions | None = None
    ) -> models.AgentProfile:
        "Commit agent avatar\n\nCommits an agent avatar previously uploaded through createAgentProfileAvatarUpload. Call this only after the direct multipart upload succeeds, using the uploadId from the same upload session. The service validates the temporary object's Project ownership, size, content type, image bytes, dimensions, encryption, and age before changing the agent profile."
        return (self._raw_resource.commit_avatar(input, options=options)).data

    def create_avatar_upload(
        self, input: CreateAgentProfileAvatarUploadInput, *, options: RequestOptions | None = None
    ) -> models.AgentProfileAvatarUpload:
        "Create agent avatar upload\n\nCreates a ten-minute, Project-bound presigned S3 POST for a JPEG, PNG, or WebP agent avatar up to 5 MiB. Copy every returned formFields entry into a multipart/form-data request to uploadUrl, append the local file as the final form part, and upload it directly without sending Photon credentials. After the upload succeeds, call commitAgentProfileAvatar with the returned uploadId. Do not cache or log the upload URL or form fields."
        return (self._raw_resource.create_avatar_upload(input, options=options)).data

    def get(
        self, input: GetAgentProfileInput, *, options: RequestOptions | None = None
    ) -> models.AgentProfile:
        "Get agent profile\n\nReturns the agent profile belonging to the identified project. The profile is project-scoped and is distinct from the authenticated account's personal profile. Use the dedicated avatar operations when uploading or removing an agent avatar."
        return (self._raw_resource.get(input, options=options)).data

    def reset_avatar(
        self, input: ResetAgentProfileAvatarInput, *, options: RequestOptions | None = None
    ) -> models.AgentProfile:
        "Reset agent avatar\n\nReplaces the selected project's agent avatar with the project's default avatar, a generated planet image derived from the project ID, and returns the updated agent profile. The reset does not restore an earlier avatar: a custom avatar it replaces is discarded and must be uploaded and committed again to use it. When the default avatar is already in use, the profile is returned unchanged. This does not change the account's personal profile picture."
        return (self._raw_resource.reset_avatar(input, options=options)).data

    def update(
        self, input: UpdateAgentProfileInput, *, options: RequestOptions | None = None
    ) -> models.AgentProfile:
        "Update agent profile\n\nUpdates the supplied firstName and lastName fields in the project's agent profile and returns the updated profile. Avatar upload, commit and reset are separate operations. The caller must be authorized to change configuration for the selected project."
        return (self._raw_resource.update(input, options=options)).data


class SyncProjectsResource:
    def __init__(self, transport: SyncTransport) -> None:
        self._raw_resource = SyncRawProjectsResource(transport)
        self.agent_profile = SyncProjectsAgentProfileResource(transport)
        self.billing = SyncProjectsBillingResource(transport)
        self.platforms = SyncProjectsPlatformsResource(transport)

    def add_space_participant(
        self, input: AddSpaceParticipantInput, *, options: RequestOptions | None = None
    ) -> None:
        "Add a Space participant\n\nAdds a Project User to a Space that supports participant management. Returns 204 when the User already participates, or an empty 202 when accepted."
        return (self._raw_resource.add_space_participant(input, options=options)).data

    def count_messages(
        self, input: CountMessagesInput, *, options: RequestOptions | None = None
    ) -> models.CountMessagesResponse:
        "Count Messages\n\nCounts matching Messages before pagination. Delivery updates do not add Messages; results are eventually consistent."
        return (self._raw_resource.count_messages(input, options=options)).data

    def count_spaces(
        self, input: CountSpacesInput, *, options: RequestOptions | None = None
    ) -> models.SpaceCount:
        "Count Spaces\n\nCounts distinct Spaces matching the list filters; multiple matching Messages count once. Results are eventually consistent."
        return (self._raw_resource.count_spaces(input, options=options)).data

    def count_users(
        self, input: CountUsersInput, *, options: RequestOptions | None = None
    ) -> models.UserCount:
        "Count Users\n\nCounts distinct Users matching the list filters, including incoming senders or outgoing recipients selected by Message filters. Results are eventually consistent."
        return (self._raw_resource.count_users(input, options=options)).data

    def create_or_get_space(
        self, input: CreateOrGetSpaceInput, *, options: RequestOptions | None = None
    ) -> models.PlatformSpace | None:
        "Create or get a Space\n\nCreates or returns a project Space. When supplied, Idempotency-Key binds the project, platform, unordered initial User IDs, and explicit actorId (when provided) for at least 24 hours after workflow completion; omitting it starts an independent request. Concurrent matching requests join the same operation; conflicting reuse returns 422 immediately, including while in flight. A new email key creates a new thread; direct Spaces and SMS groups converge by participants. Every creation and successful replay requires at least one currently project-owned Agent, or for iMessage a shared-line Agent in a direct Space whose peer has an active Assignment of this project on that line. When actorId is omitted, Photon infers the executing Agent line from the Space participants, selecting the earliest-created project line when multiple lines participate. For iMessage, an existing exact match is reused; otherwise the selected dedicated phone Agent creates the native direct chat or group. Multiple matching native groups return SPACE_AMBIGUOUS; incomplete group membership cannot establish an exact match. Replays return 200 and the current stored Space, with Idempotent-Replayed: true. A timeout does not cancel accepted work: retry the same key and input when Idempotency-Key was supplied; retrying without one starts a new request."
        return (self._raw_resource.create_or_get_space(input, options=options)).data

    def create_or_get_user(
        self, input: CreateOrGetUserInput, *, options: RequestOptions | None = None
    ) -> models.PlatformUser:
        "Create or get a User\n\nCreates or reconciles a User by normalized handle. WhatsApp and iMessage phone classification uses line allocation and project ownership; New iMessage email handles start as Human without lookup; existing email identities retain their producer-observed classification and ownership. WhatsApp Business uses project ownership. These three platforms perform no provider profile or enrichment fetch. Shared Agents expose type=shared without ownership IDs; dedicated Agents expose resourceId for this project or pairwise managedBy for another project. Dedicated lines without an active owner are unavailable. SMS retains its existing ownership and phone number enrichment behavior. Email retains domain ownership resolution, lowercase ASCII domains and case-preserved local parts. Dependency failures fail before classification writes. The natural identity is the project path ID, platform, and handle. Retrying after a committed creation whose response was lost returns the same User with 200 rather than replaying 201."
        return (self._raw_resource.create_or_get_user(input, options=options)).data

    def create_project_api_key(
        self, input: CreateProjectApiKeyInput, *, options: RequestOptions | None = None
    ) -> models.CreateProjectApiKeyResponse:
        "Create project API key\n\nCreates a key bound to the selected project using the supplied name, permissions and optional expiry. The secret is returned only in the initial 201 response; idempotent replays within the non-sliding 24-hour Idempotency-Key retention window return 201 with secret set to null and Idempotent-Replayed: true, and a client that lost the first response must recreate the key because other reads never return it. Store it securely. The key is scoped to this project and does not grant account-level access."
        return (self._raw_resource.create_project_api_key(input, options=options)).data

    def create_webhook_destination(
        self, input: CreateWebhookDestinationInput, *, options: RequestOptions | None = None
    ) -> models.CreateWebhookDestinationResponse:
        "Create webhook destination\n\nCreates a webhook destination for the selected project using its URL, payload API version, event selection and other documented settings. The initial 201 response includes the signing secret once, never in destination reads; store it securely for signature verification. Completed Idempotency-Key outcomes are retained for at least 24 hours from completion without extending expiry on retries: a retry with the same optional Idempotency-Key and request body within that window returns 201 with signingSecret set to null and Idempotent-Replayed: true without creating a second destination, and if the initial response is lost you must rotate the signing secret or recreate the destination. The API version must be selectable and selected event types must belong to that version's catalog."
        return (self._raw_resource.create_webhook_destination(input, options=options)).data

    def delete(
        self, input: DeleteProjectInput, *, options: RequestOptions | None = None
    ) -> models.Project:
        "Delete project\n\nStarts deletion of the identified project using a credential authorized for project management. Inspect the documented response and use getProjectClosureStatus with the organization and project identifiers to read closure progress. A project API key is not an accepted credential for this operation."
        return (self._raw_resource.delete(input, options=options)).data

    def delete_message(
        self, input: DeleteMessageInput, *, options: RequestOptions | None = None
    ) -> None:
        "Delete a Message\n\nDeletes an outbound Message or withdraws an outbound reaction sent by a Project Agent line. Returns 204 when already deleted, or an empty 202 when accepted for asynchronous execution."
        return (self._raw_resource.delete_message(input, options=options)).data

    def delete_webhook_destination(
        self, input: DeleteWebhookDestinationInput, *, options: RequestOptions | None = None
    ) -> models.WebhookDestination:
        "Delete webhook destination\n\nDeletes the selected project's destination and returns its stable tombstone. Repeated deletion returns the deletion representation. This operation removes the destination configuration; it is separate from disabling a destination through an update."
        return (self._raw_resource.delete_webhook_destination(input, options=options)).data

    def download_attachment(
        self, input: DownloadAttachmentInput, *, options: RequestOptions | None = None
    ) -> bytes:
        "Download attachment\n\nDownloads an Attachment's bytes. If unavailable after ten seconds, returns ATTACHMENT_NOT_READY with Retry-After: 5."
        return (self._raw_resource.download_attachment(input, options=options)).data

    def get(
        self, input: GetProjectInput, *, options: RequestOptions | None = None
    ) -> models.Project:
        "Get project\n\nReturns the identified project's settings for an authorized caller. The credential must be allowed to access that project; possession of an unrelated project's key does not provide access. Missing and deleted projects are reported through the documented error responses."
        return (self._raw_resource.get(input, options=options)).data

    def get_attachment(
        self, input: GetAttachmentInput, *, options: RequestOptions | None = None
    ) -> models.Attachment:
        "Get attachment\n\nReturns an Attachment's metadata. Use the content endpoint to download its bytes. If its metadata is unavailable after ten seconds, returns ATTACHMENT_NOT_READY with Retry-After: 5."
        return (self._raw_resource.get_attachment(input, options=options)).data

    def get_developer_otel_query_schema(
        self, input: GetDeveloperOtelQuerySchemaInput, *, options: RequestOptions | None = None
    ) -> models.GetDeveloperOtelQuerySchemaResponse:
        "Get the Developer OTel query schema\n\nReturns the logical tables and columns the advanced query endpoint can read, together with the supported SQL capabilities and request limits. Callers, especially agents, should read this schema instead of guessing column names."
        return (self._raw_resource.get_developer_otel_query_schema(input, options=options)).data

    def get_developer_trace(
        self, input: GetDeveloperTraceInput, *, options: RequestOptions | None = None
    ) -> models.GetDeveloperTraceResponse:
        "Get a Developer trace\n\nReturns the complete Project-visible stored OTLP trace without rewriting Span fields or attributes."
        return (self._raw_resource.get_developer_trace(input, options=options)).data

    def get_event_query_schema(
        self, input: GetEventQuerySchemaInput, *, options: RequestOptions | None = None
    ) -> models.GetEventQuerySchemaResponse:
        "Get the Events SQL schema\n\nReturns the SQL schema of the change history tables (message_events, space_events, user_events, call_events), supported queries, and limits for the selected API version."
        return (self._raw_resource.get_event_query_schema(input, options=options)).data

    def get_message(
        self, input: GetMessageInput, *, options: RequestOptions | None = None
    ) -> models.PlatformMessage | None:
        "Get a Message\n\nReturns one stored Message by canonical Photon Message ID on any supported contract platform. The globally unique Message ID is resolved within the authorized Project. Unsupported platform Messages are outside this collection and return MESSAGE_NOT_FOUND."
        return (self._raw_resource.get_message(input, options=options)).data

    def get_project_api_key(
        self, input: GetProjectApiKeyInput, *, options: RequestOptions | None = None
    ) -> models.ApiKey:
        "Get project API key\n\nReturns the identified key on the selected project. Revoked and expired keys are returned too: revokedAt and expiresAt tell them apart from a live key. The response contains key metadata and permissions, never the secret value."
        return (self._raw_resource.get_project_api_key(input, options=options)).data

    def get_space(
        self, input: GetSpaceInput, *, options: RequestOptions | None = None
    ) -> models.PlatformSpace | None:
        "Get a Space\n\nReturns one stored Space by canonical Photon Space ID. A Space of a kind its platform does not support returns OPERATION_UNAVAILABLE."
        return (self._raw_resource.get_space(input, options=options)).data

    def get_space_participant(
        self, input: GetSpaceParticipantInput, *, options: RequestOptions | None = None
    ) -> models.PlatformUser | None:
        "Get a Space participant\n\nReturns one User participating in the Space. Returns SPACE_NOT_FOUND when the Space does not exist, PARTICIPANT_NOT_FOUND when the User is not a participant in this Space, or USER_NOT_FOUND when the participant's User record cannot be read."
        return (self._raw_resource.get_space_participant(input, options=options)).data

    def get_user(
        self, input: GetUserInput, *, options: RequestOptions | None = None
    ) -> models.PlatformUser | None:
        "Get an User\n\nReturns one User after refreshing its Human or Agent classification and project ownership where supported. iMessage email identities retain their producer-observed classification and ownership because no current email ownership lookup is available. WhatsApp, WhatsApp Business and iMessage perform no provider fetch; only SMS Human classifications perform a phone number lookup. Current-project Agents expose resourceId; external-project Agents expose only pairwise managedBy. Conditional response evaluation uses the post-reconciliation representation. Stored reads use each platform definition; projection requires adapter support."
        return (self._raw_resource.get_user(input, options=options)).data

    def get_webhook_destination(
        self, input: GetWebhookDestinationInput, *, options: RequestOptions | None = None
    ) -> models.WebhookDestination:
        "Get webhook destination\n\nReturns the configuration of one webhook destination belonging to the selected project. Missing or deleted destinations are reported as errors. This read does not disclose the signing secret returned when the destination or a secret rotation was created."
        return (self._raw_resource.get_webhook_destination(input, options=options)).data

    def get_webhook_event_schema(
        self, input: GetWebhookEventSchemaInput, *, options: RequestOptions | None = None
    ) -> models.WebhookEventSchema:
        "Get webhook event schema\n\nReturns the published reader JSON Schema for eventType in the requested webhook apiVersion. Use it to interpret events for that exact payload version. The response media type is application/schema+json; an authorized conditional request may return 304 without a body. Unsupported event/version combinations are rejected."
        return (self._raw_resource.get_webhook_event_schema(input, options=options)).data

    def list_attachments(
        self, input: ListAttachmentsInput, *, options: RequestOptions | None = None
    ) -> models.AttachmentPage:
        "List attachments\n\nLists the Project's Attachment metadata, with optional time filters. An Attachment can be absent until its upload finishes, which advances its updatedAt; follow changes with updatedSince."
        return (self._raw_resource.list_attachments(input, options=options)).data

    def list_developer_otel_logs(
        self, input: ListDeveloperOtelLogsInput, *, options: RequestOptions | None = None
    ) -> models.ListDeveloperOtelLogsResponse:
        "List Developer OTel log records\n\nReturns Project-visible Developer LogRecords in Timestamp, TraceId, SpanId descending order; records that tie on all three keep the same order on every call. The from/to range uses RFC 3339 timestamps at millisecond precision. To read the next page, send nextPageToken as pageToken with the same range and filters, until a response has no nextPageToken."
        return (self._raw_resource.list_developer_otel_logs(input, options=options)).data

    def list_developer_traces(
        self, input: ListDeveloperTracesInput, *, options: RequestOptions | None = None
    ) -> models.ListDeveloperTracesResponse:
        "List Developer traces\n\nReturns root Span summaries in Timestamp and TraceId descending order. The from/to range uses RFC 3339 timestamps at millisecond precision. To read the next page, send nextPageToken as pageToken with the same range and filters, until a response has no nextPageToken."
        return (self._raw_resource.list_developer_traces(input, options=options)).data

    def list_messages(
        self, input: ListMessagesInput, *, options: RequestOptions | None = None
    ) -> models.MessagePage:
        "List Messages\n\nLists the Project's Messages, with optional resource, conversation, soft-delete, and time filters. Results are eventually consistent."
        return (self._raw_resource.list_messages(input, options=options)).data

    def list_project_api_keys(
        self, input: ListProjectApiKeysInput, *, options: RequestOptions | None = None
    ) -> models.ListProjectApiKeysResponse:
        "List project API keys\n\nLists the API keys on the selected project, ordered newest first. Revoked keys are not listed; expired keys stay listed until they are revoked. Entries contain key metadata and permissions, never secret values. Use the returned identifiers to manage an existing key; lost secrets cannot be recovered through this operation."
        return (self._raw_resource.list_project_api_keys(input, options=options)).data

    def list_spaces(
        self, input: ListSpacesInput, *, options: RequestOptions | None = None
    ) -> models.SpacePage:
        "List Spaces\n\nLists the Project's stored Spaces, with optional participant and Message filters. Results are eventually consistent."
        return (self._raw_resource.list_spaces(input, options=options)).data

    def list_users(
        self, input: ListUsersInput, *, options: RequestOptions | None = None
    ) -> models.UserPage:
        "List Users\n\nLists stored Users without refreshing their classification; use Get User for current details. Message filters select incoming senders or outgoing recipients, excluding the Message's own endpoint."
        return (self._raw_resource.list_users(input, options=options)).data

    def list_webhook_api_versions(
        self, input: ListWebhookApiVersionsInput, *, options: RequestOptions | None = None
    ) -> models.ListWebhookApiVersionsResponse:
        "List webhook API versions\n\nLists the published webhook payload API versions and their lifecycle metadata. The list is the same for every project. Use the selectable indicator when choosing a version for a destination. These payload dates are separate from SDK package versions. An authorized conditional request may return 304 without a response body."
        return (self._raw_resource.list_webhook_api_versions(input, options=options)).data

    def list_webhook_destinations(
        self, input: ListWebhookDestinationsInput, *, options: RequestOptions | None = None
    ) -> models.WebhookDestinationPage:
        "List webhook destinations\n\nReturns a cursor-paginated page of active webhook destinations configured for the selected project. Use pageSize and pageToken to navigate it. The listing returns destination configuration, never signing secrets."
        return (self._raw_resource.list_webhook_destinations(input, options=options)).data

    def list_webhook_egress_addresses(
        self, input: ListWebhookEgressAddressesInput, *, options: RequestOptions | None = None
    ) -> models.ListWebhookEgressAddressesResponse:
        "List webhook egress addresses\n\nReturns the public network addresses from which this environment sends webhook deliveries. Use this information when configuring the receiving system's network allowlist. The result is environment-specific and does not describe the API service's ingress addresses."
        return (self._raw_resource.list_webhook_egress_addresses(input, options=options)).data

    def list_webhook_event_types(
        self, input: ListWebhookEventTypesInput, *, options: RequestOptions | None = None
    ) -> models.ListWebhookEventTypesResponse:
        "List webhook event types\n\nLists the webhook event types available in the requested apiVersion, including their descriptions, audiences and reader-schema URLs. Use this versioned catalog when selecting a destination's enabledEvents. The response may include version-retirement information; an authorized conditional request can return 304 without a body."
        return (self._raw_resource.list_webhook_event_types(input, options=options)).data

    def mark_space_read(
        self, input: MarkSpaceReadInput, *, options: RequestOptions | None = None
    ) -> None:
        "Mark a Space as read\n\nMarks a Space as read on platforms that support conversation-level read receipts. Returns 204 when no unread change remains, or an empty 202 when accepted; success is reported as space.reads.updated, failure as space.read.failed."
        return (self._raw_resource.mark_space_read(input, options=options)).data

    def query_developer_otel(
        self, input: QueryDeveloperOtelInput, *, options: RequestOptions | None = None
    ) -> models.QueryDeveloperOtelResponse:
        "Query Developer OTel data\n\nExecutes one parameterized, read-only ClickHouse SELECT statement against the current Project's telemetry tables (otel_logs, otel_traces) and hourly rollup views (otel_request_hours, otel_delivery_duration_hours, otel_delivery_count_hours), plus the cluster-wide otel_rollup_hours completion watermark view. Supports non-recursive CTEs, subqueries, JOINs, and UNION; SELECT without FROM remains disabled, as do GLOBAL, ASOF, and PASTE JOIN. Every tenant source is subject to the authorized Project's Row Policies; otel_rollup_hours carries no tenant data. This advanced endpoint supplements the basic resource endpoints."
        return (self._raw_resource.query_developer_otel(input, options=options)).data

    def query_events(
        self, input: QueryEventsInput, *, options: RequestOptions | None = None
    ) -> models.QueryEventsResponse:
        "Query events\n\nRuns one read-only ClickHouse SQL SELECT statement over the Project's message_events, space_events, user_events, call_events tables, at most 65536 UTF-8 bytes. Get the SQL schema for supported columns, capabilities, and limits.\n\nparameters holds the values for the {name:Type} placeholders in sql, keyed by name and passed as strings. Placeholders take scalar types only, so pass a list as one delimited string. At most 64 parameters and 32768 UTF-8 bytes in total."
        return (self._raw_resource.query_events(input, options=options)).data

    def remove_space_participant(
        self, input: RemoveSpaceParticipantInput, *, options: RequestOptions | None = None
    ) -> None:
        "Remove a Space participant\n\nRemoves a participant User from a Space that supports participant management, or leaves the group when userId is the Agent line itself. Returns 204 when the User is already absent, or an empty 202 when accepted."
        return (self._raw_resource.remove_space_participant(input, options=options)).data

    def retry_webhook_delivery(
        self, input: RetryWebhookDeliveryInput, *, options: RequestOptions | None = None
    ) -> models.RetryWebhookDeliveryResponse:
        "Retry webhook delivery\n\nRequests an immediate attempt of the selected delivery if it is still the waiting head for its destination and event type. This overrides the current backoff, including Retry-After, once. It preserves event identity and the retry budget. Delivered, active, disabled and dead-lettered deliveries cannot be retried. A 202 acknowledges the wake-up, not successful delivery."
        return (self._raw_resource.retry_webhook_delivery(input, options=options)).data

    def revoke_project_api_key(
        self, input: RevokeProjectApiKeyInput, *, options: RequestOptions | None = None
    ) -> models.ApiKey:
        "Revoke project API key\n\nRevokes the identified key on the selected project and returns its revoked metadata. Repeating the deletion returns the same revokedAt value. This operation does not rotate the key or return a replacement secret. A key whose managedBy is set is revoked only by that service and returns 409 API_KEY_MANAGED."
        return (self._raw_resource.revoke_project_api_key(input, options=options)).data

    def rotate_webhook_signing_secret(
        self, input: RotateWebhookSigningSecretInput, *, options: RequestOptions | None = None
    ) -> models.RotateWebhookSigningSecretResponse:
        "Rotate webhook signing secret\n\nRotates the signing secret for the selected project's webhook destination and returns the new secret once. The optional overlapSeconds controls the requested overlap with the previous secret according to the documented request constraints. Store the new secret securely and update the receiver's signature verification configuration; destination reads never return it. Completed Idempotency-Key outcomes are retained for at least 24 hours from completion without extending expiry on retries: a retry with the same optional Idempotency-Key and request body within that window returns 200 with signingSecret set to null and Idempotent-Replayed: true without rotating again, and if the initial response is lost you must rotate the secret again with a new key."
        return (self._raw_resource.rotate_webhook_signing_secret(input, options=options)).data

    def send_message(
        self, input: SendMessageInput, *, options: RequestOptions | None = None
    ) -> models.SentMessage:
        "Send a Message\n\nSends SMS, email, WhatsApp Personal, WhatsApp Business, iMessage, or Telegram text and image messages. A shared iMessage line sends only in direct Spaces, only to a peer with an active Assignment who has messaged it since that Assignment. SMS and MMS require current Platforms authorization for the sender and every recipient; campaign eligibility is required unless every recipient is in-network. Accepts an optional Idempotency-Key scoped to the Project and sendMessage operation, retaining deduplication records for at least 24 hours; omitting it sends a new Message."
        return (self._raw_resource.send_message(input, options=options)).data

    def update(
        self, input: UpdateProjectInput, *, options: RequestOptions | None = None
    ) -> models.Project:
        "Update project\n\nUpdates the identified project's name, slug, or both, and returns the updated project; an omitted field keeps its value. A slug is checked as createProject checks one: 422 for its shape, 400 INVALID_ARGUMENT when reserved, 409 SLUG_TAKEN when another live project holds it. The old slug is freed at once and does not redirect. Use an authorized account or organization service-identity credential; a project API key is not accepted."
        return (self._raw_resource.update(input, options=options)).data

    def update_project_api_key(
        self, input: UpdateProjectApiKeyInput, *, options: RequestOptions | None = None
    ) -> models.ApiKey:
        "Update project API key\n\nRenames the identified project key, replaces its permission list, or both, and returns the updated metadata. A supplied permission list replaces the whole list. Sending the name and permissions the key already has leaves it unchanged. This request does not create a new secret or change the key's expiry or project binding. A key whose managedBy is set is changed only by that service and returns 409 API_KEY_MANAGED."
        return (self._raw_resource.update_project_api_key(input, options=options)).data

    def update_space(
        self, input: UpdateSpaceInput, *, options: RequestOptions | None = None
    ) -> None:
        "Update a Space\n\nUpdates Space metadata (name, avatar, or background) on a supported Space kind. Returns an empty 202 when accepted; subscribe to space.updated and space.update.failed for the outcome."
        return (self._raw_resource.update_space(input, options=options)).data

    def update_webhook_destination(
        self, input: UpdateWebhookDestinationInput, *, options: RequestOptions | None = None
    ) -> models.WebhookDestination:
        "Update webhook destination\n\nUpdates the supplied URL, name, description, status or enabledEvents fields on a project's webhook destination and returns its updated configuration. The payload API version is not a mutable field in this request. Event selections are checked against the destination's versioned catalog; signing-secret rotation is a separate operation."
        return (self._raw_resource.update_webhook_destination(input, options=options)).data

    def upload_attachment(
        self, input: UploadAttachmentInput, *, options: RequestOptions | None = None
    ) -> models.Attachment:
        "Upload attachment\n\nUploads a file and returns its Attachment once ready to download. When supplied, Idempotency-Key deduplicates uploads within the Project over the declared metadata and file bytes, retaining completed records for at least 24 hours; omitting it starts an independent upload."
        return (self._raw_resource.upload_attachment(input, options=options)).data


class SyncAccountResource:
    def __init__(self, transport: SyncTransport) -> None:
        self._raw_resource = SyncRawAccountResource(transport)

    def commit_profile_picture(
        self, input: CommitAccountProfilePictureInput, *, options: RequestOptions | None = None
    ) -> models.Account:
        "Commit profile picture\n\nCommits a profile picture previously uploaded through createAccountProfilePictureUpload. Call this only after the direct multipart upload succeeds, using the uploadId from the same upload session. The service validates the temporary object's ownership, size, content type, image bytes, dimensions, encryption, and age before changing the Account."
        return (self._raw_resource.commit_profile_picture(input, options=options)).data

    def create_account_service_key(
        self, input: CreateAccountServiceKeyInput, *, options: RequestOptions | None = None
    ) -> models.CreateAccountServiceKeyResponse:
        "Create Account Service Key\n\nCreates a service key for the authenticated account with the supplied name and optional expiresAt. Returns 201 with key metadata and a one-time credential on creation; store the credential securely because a replay with the same Idempotency-Key returns secret set to null, the listing endpoint never returns credentials, and a client that lost the first response—including when the initial request times out on the server after the key commits—must revoke or recreate the credential. Completed Idempotency-Key outcomes are retained for 24 hours from completion without sliding on retries. A same-key retry sent after the key's own expiresAt has passed returns 400 instead of the replayed 201, because expiresAt is validated before execution. These credentials act as the account and must not be distributed as project-scoped keys."
        return (self._raw_resource.create_account_service_key(input, options=options)).data

    def create_profile_picture_upload(
        self,
        input: CreateAccountProfilePictureUploadInput,
        *,
        options: RequestOptions | None = None,
    ) -> models.ProfilePictureUpload:
        "Create profile picture upload\n\nCreates a ten-minute, Account-bound presigned S3 POST for a JPEG, PNG, or WebP profile picture up to 5 MiB. Copy every returned formFields entry into a multipart/form-data request to uploadUrl, append the local file as the final form part, and upload it directly without sending Photon credentials. After the upload succeeds, call commitAccountProfilePicture with the returned uploadId. Do not cache or log the upload URL or form fields."
        return (self._raw_resource.create_profile_picture_upload(input, options=options)).data

    def delete(
        self, input: DeleteAccountInput | None = None, *, options: RequestOptions | None = None
    ) -> models.Account:
        "Delete account\n\nDeletes the authenticated account and returns its account tombstone. The operation is rejected while the account still owns organizations; transfer or close those organizations before retrying. This endpoint acts on the caller's account and does not accept another account's identifier."
        return (self._raw_resource.delete(input, options=options)).data

    def get(
        self, input: GetAccountInput | None = None, *, options: RequestOptions | None = None
    ) -> models.Account:
        "Get account\n\nReturns the profile of the authenticated account. The account is selected from the credential rather than a request parameter. A missing or deleted account is reported as an error instead of an empty profile."
        return (self._raw_resource.get(input, options=options)).data

    def get_oauth_grant(
        self, input: GetOAuthGrantInput, *, options: RequestOptions | None = None
    ) -> models.OAuthGrant:
        "Get OAuth grant\n\nReturns one of the authenticated user's active grants. A revoked grant answers 404."
        return (self._raw_resource.get_oauth_grant(input, options=options)).data

    def list_account_service_keys(
        self,
        input: ListAccountServiceKeysInput | None = None,
        *,
        options: RequestOptions | None = None,
    ) -> models.ListAccountServiceKeysResponse:
        "List Account Service Keys\n\nReturns metadata for the authenticated account's unrevoked service keys, including expired keys, ordered newest first. Secret values are not returned; a key's credential is disclosed only when that key is created."
        return (self._raw_resource.list_account_service_keys(input, options=options)).data

    def list_oauth_grants(
        self, input: ListOAuthGrantsInput | None = None, *, options: RequestOptions | None = None
    ) -> models.ListOAuthGrantsResponse:
        "List OAuth grants\n\nLists the applications the authenticated user has connected: one grant per connection, each to one organization and to all or selected projects."
        return (self._raw_resource.list_oauth_grants(input, options=options)).data

    def reset_profile_picture(
        self,
        input: ResetAccountProfilePictureInput | None = None,
        *,
        options: RequestOptions | None = None,
    ) -> models.Account:
        "Remove profile picture\n\nRemoves the authenticated account's custom profile picture and returns the account using its default picture. This operation does not upload a replacement; use the upload-and-commit operations when setting a new custom picture."
        return (self._raw_resource.reset_profile_picture(input, options=options)).data

    def revoke_account_service_key(
        self, input: RevokeAccountServiceKeyInput, *, options: RequestOptions | None = None
    ) -> models.RevokeAccountServiceKeyResponse:
        "Revoke Account Service Key\n\nRevokes the account-owned service key identified by serviceKeyId and returns its revoked metadata. Repeating the revocation is stable. Revocation changes the credential's validity; it does not create a replacement key."
        return (self._raw_resource.revoke_account_service_key(input, options=options)).data

    def revoke_oauth_grant(
        self, input: RevokeOAuthGrantInput, *, options: RequestOptions | None = None
    ) -> None:
        "Revoke OAuth grant\n\nRevokes one grant. Its tokens stop working at once and its refresh token ends; other grants of the same application are untouched. Safe to repeat."
        return (self._raw_resource.revoke_oauth_grant(input, options=options)).data

    def update(
        self, input: UpdateAccountInput, *, options: RequestOptions | None = None
    ) -> models.Account:
        "Update account\n\nUpdates the supplied firstName and lastName fields on the authenticated account and returns the updated profile. Only the documented profile fields can be changed through this endpoint; profile-picture uploads and phone-number verification use their dedicated operations."
        return (self._raw_resource.update(input, options=options)).data

    def update_oauth_grant(
        self, input: UpdateOAuthGrantInput, *, options: RequestOptions | None = None
    ) -> models.OAuthGrant:
        "Update OAuth grant projects\n\nReplaces the projects a grant covers. Takes effect on the application's next request."
        return (self._raw_resource.update_oauth_grant(input, options=options)).data


class SyncAuthDeviceResource:
    def __init__(self, transport: SyncTransport) -> None:
        self._raw_resource = SyncRawAuthDeviceResource(transport)

    def authorize(
        self, input: DeviceAuthorizeInput | None = None, *, options: RequestOptions | None = None
    ) -> models.DeviceAuthorizeResponse:
        "Start device authorization\n\nStarts the device authorization flow for a CLI or another device without a browser. Show the verification URL and user code, then poll the token endpoint at the returned interval. No request fields are required; any supplied body is ignored."
        return (self._raw_resource.authorize(input, options=options)).data

    def token(
        self, input: DeviceTokenInput, *, options: RequestOptions | None = None
    ) -> models.DeviceTokenResponse:
        "Exchange device code or refresh token\n\nExchanges an authorized device code or a refresh token for an access token and rotating refresh token. Accepts JSON and form-encoded bodies. While polling, wait at least interval seconds and increase the interval on slow_down. Store the new refresh token after every successful grant.\n\nThis SDK method sends uncompressed JSON (application/json). Other request formats described above apply to direct HTTP requests."
        return (self._raw_resource.token(input, options=options)).data


class SyncAuthResource:
    def __init__(self, transport: SyncTransport) -> None:
        self._raw_resource = SyncRawAuthResource(transport)
        self.device = SyncAuthDeviceResource(transport)

    def create_organization_sso_portal_link(
        self, input: CreateOrganizationSsoPortalLinkInput, *, options: RequestOptions | None = None
    ) -> models.CreateOrganizationSsoPortalLinkResponse:
        "Create organization setup portal link\n\nReturns an organization setup portal URL. Supply returnTo and optionally intent, either sso or domain_verification; sso is the default. Open the returned URL to complete the selected setup flow."
        return (self._raw_resource.create_organization_sso_portal_link(input, options=options)).data

    def disable_organization_sso(
        self, input: DisableOrganizationSsoInput, *, options: RequestOptions | None = None
    ) -> models.OrganizationSsoConfiguration:
        "Disable organization SSO\n\nDeletes the provider connection, releases the SSO requirement once the connection is gone, then unbinds the chosen domains. Retry with the same Idempotency-Key to resume or await the same run; completed outcomes are retained for a non-sliding 24-hour window."
        return (self._raw_resource.disable_organization_sso(input, options=options)).data

    def get_organization_connection_status(
        self, input: GetOrganizationConnectionStatusInput, *, options: RequestOptions | None = None
    ) -> models.OrganizationConnectionStatus:
        "Get organization connection status\n\nRequires current human organization membership. Synchronization status does not attest SSO configuration or completed authorization."
        return (self._raw_resource.get_organization_connection_status(input, options=options)).data

    def get_organization_sso_configuration(
        self, input: GetOrganizationSsoConfigurationInput, *, options: RequestOptions | None = None
    ) -> models.OrganizationSsoConfiguration:
        "Get organization SSO configuration\n\nReturns the selected organization’s SSO connection state, configuration version, and desired and effective policy settings. Read policySyncStatus alongside the enforcement fields to distinguish requested settings from synchronized settings."
        return (self._raw_resource.get_organization_sso_configuration(input, options=options)).data

    def list_oauth_scopes(
        self, input: ListOAuthScopesInput | None = None, *, options: RequestOptions | None = None
    ) -> models.ListOAuthScopesResponse:
        "List OAuth scopes\n\nLists the business permissions available to OAuth applications."
        return (self._raw_resource.list_oauth_scopes(input, options=options)).data

    def refresh_organization_sso_connection(
        self, input: RefreshOrganizationSsoConnectionInput, *, options: RequestOptions | None = None
    ) -> models.OrganizationSsoConfiguration:
        "Refresh organization SSO connection\n\nRefreshes the selected organization’s SSO connection and returns its current connection state, configuration version and policy synchronization status. This operation takes no request body."
        return (self._raw_resource.refresh_organization_sso_connection(input, options=options)).data

    def retry_organization_connection_sync(
        self, input: RetryOrganizationConnectionSyncInput, *, options: RequestOptions | None = None
    ) -> models.OrganizationConnectionStatus:
        "Retry organization connection sync\n\nReconciles existing local intent. Takes no body and cannot change membership, roles or authentication policy."
        return (self._raw_resource.retry_organization_connection_sync(input, options=options)).data

    def update_organization_sso_policy(
        self, input: UpdateOrganizationSsoPolicyInput, *, options: RequestOptions | None = None
    ) -> models.OrganizationSsoConfiguration:
        "Update organization SSO policy\n\nUpdates whether SSO can admit new members automatically using ssoJitEnabled and the current expectedVersion. Returns the organization’s SSO configuration and policy synchronization status; a successful response does not mean every desired policy setting has finished synchronizing."
        return (self._raw_resource.update_organization_sso_policy(input, options=options)).data


class SyncSystemResource:
    def __init__(self, transport: SyncTransport) -> None:
        self._raw_resource = SyncRawSystemResource(transport)

    def get_event_type_schema(
        self, input: GetEventTypeSchemaInput, *, options: RequestOptions | None = None
    ) -> models.WebhookEventSchema:
        "Get an event type's reader schema\n\nReturns the reader JSON Schema for an event and payload date. When apiVersion is omitted, the catalog selects its default document date. A matching If-None-Match returns 304 without a body."
        return (self._raw_resource.get_event_type_schema(input, options=options)).data

    def list_event_types(
        self, input: ListEventTypesInput | None = None, *, options: RequestOptions | None = None
    ) -> models.ListEventTypesResponse:
        "List event types\n\nLists the events for the selected payload date; GET /v1/event-types/{eventType}/schema returns each one's reader schema. When apiVersion is omitted, the catalog selects its default document date. Photon-Version selects the HTTP response contract independently. A matching If-None-Match returns 304 without a body."
        return (self._raw_resource.list_event_types(input, options=options)).data


class AsyncRawOrganizationsProjectsResource:
    def __init__(self, transport: AsyncTransport) -> None:
        self._transport = transport

    async def check_project_slug_availability(
        self, input: CheckProjectSlugAvailabilityInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.CheckProjectSlugAvailabilityResponse]:
        "Check project slug availability\n\nReports whether createProject or updateProject would accept `slug` right now. Advisory: only the write itself takes the slug, so a caller must still handle SLUG_TAKEN. A slug they would refuse on shape, including one under 3 characters, is rejected with 422; a reserved slug and one a live project holds answer `available: false` with a reason. A deleted project's slug is available. A caller without a slug of its own omits it from createProject instead."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_CHECK_PROJECT_SLUG_AVAILABILITY, payload, options)

    async def count(
        self, input: CountProjectsInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ProjectCount]:
        "Count projects\n\nCounts the projects the same filter would list. The count is read from the primary, so it is authoritative rather than replica-lagged."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_COUNT_PROJECTS, payload, options)

    async def create(
        self, input: CreateProjectInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.Project]:
        "Create project\n\nCreates in the authorized organization. In addition to account credentials, explicitly granted Service Identity API keys and M2M tokens may create projects. Project API keys cannot create projects. Caller identity and credential evidence come only from the trusted authorization context. The slug is optional: without one, it is derived from name, with a short suffix when that is taken. A sent slug is stored exactly as sent, must be 3 to 63 lowercase ASCII alphanumerics separated by single hyphens, and cannot be reserved or held by another live project. Either way it is globally unique among live projects, and updateProject can change it later. Completed Idempotency-Key outcomes are retained for a non-sliding 24-hour window."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_CREATE_PROJECT, payload, options)

    async def get_project_closure_status(
        self, input: GetProjectClosureStatusInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.GetProjectClosureStatusResponse]:
        "Get project closure status\n\nReturns closure progress for projectId within organizationId, including deletionOperationId, domain progress and ready. This read operation does not initiate deletion."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_GET_PROJECT_CLOSURE_STATUS, payload, options)

    async def list(
        self, input: ListProjectsInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ProjectPage]:
        "List projects\n\nReturns a cursor-paginated page of the active projects in organizationId. Filter using query and the documented creation-time bounds, and navigate with pageSize and pageToken. Project roles are not returned and role is not a supported filter."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_LIST_PROJECTS, payload, options)


class AsyncRawOrganizationsBillingResource:
    def __init__(self, transport: AsyncTransport) -> None:
        self._transport = transport

    async def create_organization_invoice_payment_session(
        self,
        input: CreateOrganizationInvoicePaymentSessionInput,
        *,
        options: RequestOptions | None = None,
    ) -> RawResponse[models.BillingHostedSession]:
        "Create an invoice payment session\n\nCreates a hosted payment session URL for an unpaid invoice (or an authentication URL when a payment awaits customer 3DS confirmation). Pass {} to use the default return URL, or { returnUrl } to override it. Direct the customer to the returned url to complete payment."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(
            _OP_CREATE_ORGANIZATION_INVOICE_PAYMENT_SESSION, payload, options
        )

    async def create_organization_payment_method_session(
        self,
        input: CreateOrganizationPaymentMethodSessionInput,
        *,
        options: RequestOptions | None = None,
    ) -> RawResponse[models.BillingHostedSession]:
        "Create payment method setup session\n\nCreates a hosted payment-method setup session URL for adding or replacing the organization's card (no request body; redirect target is configured on the payment connection). Direct the customer to url, then check getOrganizationPaymentMethod to verify capture. Supply an optional Idempotency-Key header for safe retries."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(
            _OP_CREATE_ORGANIZATION_PAYMENT_METHOD_SESSION, payload, options
        )

    async def get_organization_billing_account(
        self, input: GetOrganizationBillingAccountInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.OrganizationBillingAccount]:
        "Get organization billing account\n\nReturns the organization's commercial billing account status: collectionMethod (charge_automatically or send_invoice), enterprise invoice agreement terms when applicable, dunning standing, purchaseEligibility, and billing timeZone. Does not modify billing."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_GET_ORGANIZATION_BILLING_ACCOUNT, payload, options)

    async def get_organization_billing_contact(
        self, input: GetOrganizationBillingContactInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.BillingContact]:
        "Get organization billing email recipients\n\nReturns the organization's configured billing email recipients and currently resolved email addresses. Defaults to the organization Owner when unset."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_GET_ORGANIZATION_BILLING_CONTACT, payload, options)

    async def get_organization_billing_current_period(
        self,
        input: GetOrganizationBillingCurrentPeriodInput,
        *,
        options: RequestOptions | None = None,
    ) -> RawResponse[models.OrganizationBillingPeriod]:
        "Get organization current billing period\n\nReturns current open billing-period charges for send_invoice organizations. Returns 404 BILLING_PERIOD_NOT_FOUND when the organization uses charge_automatically or its subscriptions do not yet share a consolidated billing period. Check getOrganizationBillingAccount for collectionMethod. Does not change billing."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(
            _OP_GET_ORGANIZATION_BILLING_CURRENT_PERIOD, payload, options
        )

    async def get_organization_billing_details(
        self, input: GetOrganizationBillingDetailsInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.BillingDetails]:
        "Get organization billing details\n\nReturns the organization's invoice billing details (legal name, registration number, tax ID, address, and contact) printed under Bill to on future invoices. Unset fields are null."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_GET_ORGANIZATION_BILLING_DETAILS, payload, options)

    async def get_organization_billing_operation(
        self, input: GetOrganizationBillingOperationInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.BillingOperation]:
        "Get organization billing operation\n\nReturns the authoritative ADS-0004 state of an asynchronous organization billing operation (such as a one-off invoice or organization fixed-charge change). Poll while status is pending or requires_action (honoring Retry-After) until succeeded or failed."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(
            _OP_GET_ORGANIZATION_BILLING_OPERATION, payload, options
        )

    async def get_organization_credit(
        self, input: GetOrganizationCreditInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.OrganizationBillingCredit]:
        "Get organization credit\n\nReturns the organization's available credit balance across credit notes, credit grants, and prepayments. Automatically offsets future subscription invoices. Does not change credit."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_GET_ORGANIZATION_CREDIT, payload, options)

    async def get_organization_invoice(
        self, input: GetOrganizationInvoiceInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.BillingInvoice]:
        "Get an organization invoice\n\nReturns a single invoice belonging to the selected organization. Does not make a payment."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_GET_ORGANIZATION_INVOICE, payload, options)

    async def get_organization_payment_method(
        self, input: GetOrganizationPaymentMethodInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.OrganizationBillingPaymentMethod]:
        "Get organization payment method\n\nReturns whether the selected organization has a default card on file and its non-sensitive card metadata. For collectionMethod, enterprise contract terms, standing, and purchase eligibility, call getOrganizationBillingAccount."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_GET_ORGANIZATION_PAYMENT_METHOD, payload, options)

    async def get_organization_subscription(
        self, input: GetOrganizationSubscriptionInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.BillingSubscription]:
        "Get organization subscription\n\nReturns authoritative live state for the organization's own subscription, including plan details, overrides, held fixed charges, coupons, billing period, scheduled plan changes, and timeZone. Returns 404 SUBSCRIPTION_NOT_FOUND when the organization holds no subscription. Does not change plans."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_GET_ORGANIZATION_SUBSCRIPTION, payload, options)

    async def list_organization_credit_transactions(
        self,
        input: ListOrganizationCreditTransactionsInput,
        *,
        options: RequestOptions | None = None,
    ) -> RawResponse[models.ListOrganizationCreditTransactionsResponse]:
        "List organization credit transactions\n\nLists the organization's credit balance transactions, newest first, including credit notes issued, credit grants, invoice applications, restorations, and voids. Pass nextPageToken as pageToken to paginate. The ledger is append-only and read as a list: a transaction has no id and no route of its own, and a transaction recorded between two page reads can repeat the last row of the earlier page."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(
            _OP_LIST_ORGANIZATION_CREDIT_TRANSACTIONS, payload, options
        )

    async def list_organization_invoices(
        self, input: ListOrganizationInvoicesInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ListOrganizationInvoicesResponse]:
        "List organization invoices\n\nLists the organization's invoices, newest first, leaving out those that charge nothing. One not yet issued has status draft. Pass subject to filter to the organization or a single project, and nextPageToken as pageToken to paginate. Does not make a payment."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_LIST_ORGANIZATION_INVOICES, payload, options)

    async def list_organization_payment_actions(
        self, input: ListOrganizationPaymentActionsInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ListOrganizationPaymentActionsResponse]:
        "List organization payment actions\n\nReturns the selected organization's payments waiting on the customer's authentication (3DS), newest first, with what each pays for: a pending plan change, fixed-charge increase or one-off invoice, or an invoice such as a renewal. A plan change is not invoiced until it is paid, so its payment has no invoice number yet. Pass subject to list only the payments for the organization itself or one of its projects, and nextPageToken as pageToken to paginate. Pay an invoice to complete its payment; listing makes no payment."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(
            _OP_LIST_ORGANIZATION_PAYMENT_ACTIONS, payload, options
        )

    async def preview_organization_billing_change(
        self, input: PreviewOrganizationBillingChangeInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.BillingChangePreview]:
        "Preview an organization billing change\n\nPreviews a fixed-charge quantity change on the organization's own subscription (such as SSO or 10DLC), returning simulated dueNow, dueLater, upcomingInvoices, and nextCharge. Actual fixed-charge units are purchased or released via their owning product APIs. Including promotionCode requires billing:manage. Does not change billing."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(
            _OP_PREVIEW_ORGANIZATION_BILLING_CHANGE, payload, options
        )

    async def set_organization_billing_contact(
        self, input: SetOrganizationBillingContactInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.BillingContact]:
        "Set organization billing email recipients\n\nReplaces the organization's billing email recipients. Each item is discriminated by type (account or email). Pass an empty list to restore the default (the Owner)."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_SET_ORGANIZATION_BILLING_CONTACT, payload, options)

    async def update_organization_billing_details(
        self, input: UpdateOrganizationBillingDetailsInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.BillingDetails]:
        "Update organization billing details\n\nPartially updates the organization's billing details printed on future invoices. Omitted fields remain unchanged; null or empty string clears a field. Previously issued invoice PDFs are unchanged."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(
            _OP_UPDATE_ORGANIZATION_BILLING_DETAILS, payload, options
        )


class AsyncRawOrganizationsResource:
    def __init__(self, transport: AsyncTransport) -> None:
        self._transport = transport
        self.billing = AsyncRawOrganizationsBillingResource(transport)
        self.projects = AsyncRawOrganizationsProjectsResource(transport)

    async def accept_organization_invitation(
        self, input: AcceptOrganizationInvitationInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.AcceptOrganizationInvitationResponse]:
        "Accept an invitation to all organization projects\n\nAccepts an invitation by its token and adds the signed-in account to the organization with the invited role. An existing member keeps their role, except a Viewer who joined through SSO just-in-time provisioning and whose role has never been changed, who takes the invited role; a removed member can rejoin only with an invitation created after the removal, else 409. The account's verified email must match the invited address, the invitation must be pending and unexpired, and its inviter must still be an Owner or Admin; in an organization that requires SSO it returns 403, because the invitee joins by signing in through that SSO instead. Call it with account credentials acting as the account itself and an optional Idempotency-Key header. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_ACCEPT_ORGANIZATION_INVITATION, payload, options)

    async def cancel_sso_subscription(
        self, input: CancelSsoSubscriptionInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.CancelSsoSubscriptionResponse]:
        "Cancel the SSO subscription\n\nCancels the organization's SSO subscription at once, but only after SSO has been turned off: while SSO is still required it returns 409. The unused days become organization credit, and SSO setup closes. Only Owners and Admins can call it, with account credentials and an optional Idempotency-Key header. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_CANCEL_SSO_SUBSCRIPTION, payload, options)

    async def check_organization_deletion(
        self, input: CheckOrganizationDeletionInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.CheckOrganizationDeletionResponse]:
        "Check organization deletion prerequisites\n\nReports whether the organization can be deleted now (canDelete), the blockers to clear first, such as active projects or unpaid invoices, and the version to send to closeOrganization. The answer is advisory, because deletion checks again. Only the Owner can call it, with account credentials; in an organization that requires SSO, sign in through SSO, because Account Service Keys are refused."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_CHECK_ORGANIZATION_DELETION, payload, options)

    async def close_organization(
        self, input: CloseOrganizationInput, *, options: RequestOptions | None = None
    ) -> RawResponse[None]:
        "Delete organization\n\nDeletes the organization: it leaves normal access when the call returns 204, and Photon then releases its app installations, registrations and billing subscriptions in the background. It cannot be undone and needs no active projects, nothing owed, and the expectedVersion from checkOrganizationDeletion; a blocked or stale request returns 409. Only the Owner can call it, with account credentials (in an organization that requires SSO, a session signed in through SSO)."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_CLOSE_ORGANIZATION, payload, options)

    async def commit_organization_avatar(
        self, input: CommitOrganizationAvatarInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.CommitOrganizationAvatarResponse]:
        "Commit an organization avatar\n\nSets the organization's avatar to an image uploaded with createOrganizationAvatarUpload, after checking its size, type and contents, and discards the previous avatar; an invalid or expired upload is rejected. Owners and Admins can call it with account credentials. Send the current version as expectedVersion, because a stale version returns 409, and an optional Idempotency-Key header. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_COMMIT_ORGANIZATION_AVATAR, payload, options)

    async def create_organization(
        self, input: CreateOrganizationInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.CreateOrganizationResponse]:
        "Create an organization\n\nCreates an organization with the supplied name and makes the calling account its Owner; SSO and just-in-time provisioning start disabled. Billing is set up after the response, so the 201 body has no billingInitialization; read it from getOrganization or listOrganizations to follow the setup. Call it with account credentials acting as the account itself and an optional Idempotency-Key header; an account that is closing gets 409. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_CREATE_ORGANIZATION, payload, options)

    async def create_organization_avatar_upload(
        self, input: CreateOrganizationAvatarUploadInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.CreateOrganizationAvatarUploadResponse]:
        "Create an organization avatar upload\n\nUpload a JPEG, PNG, or WebP image up to 5 MiB with every returned form field and the file last. Upload directly without Photon credentials, then commit the uploadId. Do not log or cache upload URLs or fields."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(
            _OP_CREATE_ORGANIZATION_AVATAR_UPLOAD, payload, options
        )

    async def create_organization_invitation(
        self, input: CreateOrganizationInvitationInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.CreateOrganizationInvitationResponse]:
        "Invite a Member or Viewer to all organization projects\n\nInvites an email address to the organization as a Member or Viewer and emails it a link that stays valid for 7 days; the Admin and Owner roles can't be invited. Owners and Admins can call it with account credentials and an optional Idempotency-Key header. Inviting an address that has a pending invitation for the same role resends it and a different role returns 409, while sending too often (twice within a minute, more than 30 an hour or 100 pending per organization) returns 429. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_CREATE_ORGANIZATION_INVITATION, payload, options)

    async def create_organization_oauth_client(
        self, input: CreateOrganizationOauthClientInput, *, options: RequestOptions | None = None
    ) -> RawResponse[
        models.CreateOrganizationOauthClientResponse
        | models.CreateOrganizationOauthClientCreatedResponse
    ]:
        "Create an organization OAuth client\n\nCreates a third-party OAuth application with its first secret, which the 201 answer returns once as `secret`. Store it securely: it cannot be read again. Retrying with the same Idempotency-Key answers 200 with the same application and `secret: null`; without a key, a retry creates another application. A replay never returns the secret again, so a client that lost the 201 answer must rotate the secret or create a new application. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_CREATE_ORGANIZATION_OAUTH_CLIENT, payload, options)

    async def create_service_identity(
        self, input: CreateServiceIdentityInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.CreateServiceIdentityResponse]:
        "Create an organization Service Identity\n\nCreates an active Service Identity, a machine identity owned by the organization, with a name and a non-empty set of permissions from listServiceIdentityPermissions; it starts with no credentials. Owners and Admins can call it with account credentials and an optional Idempotency-Key header. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_CREATE_SERVICE_IDENTITY, payload, options)

    async def create_service_identity_api_key(
        self, input: CreateServiceIdentityApiKeyInput, *, options: RequestOptions | None = None
    ) -> RawResponse[
        models.CreateServiceIdentityApiKeyResponse
        | models.CreateServiceIdentityApiKeyCreatedResponse
    ]:
        "Create a Service Identity API key\n\nCreates an API key for an active Service Identity that no app installation manages; the key acts with the identity's current permissions. The 201 answer returns the key once as `secret`. Retrying with the same Idempotency-Key answers 200 with `secret: null`; without a key, a retry creates another. A replay never returns the key again, so a client that lost the 201 answer must delete it and create a new one. expectedIdentityVersion must match the identity's current version, else 409. Owners and Admins can call it with account credentials. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_CREATE_SERVICE_IDENTITY_API_KEY, payload, options)

    async def create_service_identity_m2m_client(
        self, input: CreateServiceIdentityM2MClientInput, *, options: RequestOptions | None = None
    ) -> RawResponse[
        models.CreateServiceIdentityM2MClientResponse
        | models.CreateServiceIdentityM2MClientCreatedResponse
    ]:
        "Create a Service Identity M2M client\n\nCreates an M2M client for an active Service Identity that no app installation manages: its own `clientId` and a secret, returned once as `secret`, to exchange for access tokens by client credentials. Retrying with the same Idempotency-Key answers 200 with `secret: null`; without a key, a retry creates another. A replay never returns the secret again, so a client that lost the 201 answer must rotate the secret or delete the client and create a new one. expectedIdentityVersion must match the identity's current version, else 409. Owners and Admins can call it with account credentials. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(
            _OP_CREATE_SERVICE_IDENTITY_M2M_CLIENT, payload, options
        )

    async def create_ten_dlc_brand(
        self, input: CreateTenDlcBrandInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.TenDlcBrand]:
        "Register a brand\n\nRegisters an encrypted US 10DLC brand. Registration is free, but it is refused with 402 before anything is created when the organization has no payment method on file, or has an invoice overdue 7 days or more or a disputed payment. Registration starts immediately and consumes one of the organization's rolling registration slots; deleting the brand later does not return the slot. The response is redacted; EIN and phone are write-only and represented only by their last four characters. Poll the URL in Location while status is submitting or submitted. Idempotency-Key is optional: a retry with the same key and request within at least 24 hours of completion repeats nothing and answers the outcome of the first, and retries do not extend that window."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_CREATE_TEN_DLC_BRAND, payload, options)

    async def create_ten_dlc_campaign(
        self, input: CreateTenDlcCampaignInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.CreateTenDlcCampaignResponse]:
        "Register a campaign\n\nCreates a campaign for an organization-owned brand, charges the non-refundable registration amount, and submits automatically after brand verification and qualification. The selected use cases are immutable after submission. Replay a pending request with the same body and Idempotency-Key; a request sent without a key can't be replayed, and sending it again registers another campaign. Idempotency-Key is optional: a retry with the same key and request within at least 24 hours of completion repeats nothing and answers the outcome of the first, and retries do not extend that window."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_CREATE_TEN_DLC_CAMPAIGN, payload, options)

    async def delete_organization_oauth_client(
        self, input: DeleteOrganizationOauthClientInput, *, options: RequestOptions | None = None
    ) -> RawResponse[None]:
        "Delete an organization OAuth client\n\nDeletes the application with every secret, ends every grant made to it, and stops its tokens. A later read or delete answers 404."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_DELETE_ORGANIZATION_OAUTH_CLIENT, payload, options)

    async def delete_service_identity_credential(
        self, input: DeleteServiceIdentityCredentialInput, *, options: RequestOptions | None = None
    ) -> RawResponse[None]:
        "Delete a Service Identity credential\n\nDeletes an API key or M2M client; this can't be undone. Its secrets stop working, and the tokens an M2M client obtained stop being accepted at once. A later read or delete answers 404."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(
            _OP_DELETE_SERVICE_IDENTITY_CREDENTIAL, payload, options
        )

    async def delete_ten_dlc_brand(
        self, input: DeleteTenDlcBrandInput, *, options: RequestOptions | None = None
    ) -> RawResponse[None]:
        "Delete an unverified brand registration\n\nDeletes a brand whose registration was never verified: one in status otp_required or action_required that has no campaigns. The deletion is final once this returns; the brand is no longer listed, and every route addressing its ID returns BRAND_NOT_FOUND. Deleting a brand that is already deleted also returns BRAND_NOT_FOUND, so a client that retries after a lost response can treat it as done. A deleted brand still counts toward the organization's rolling registration limit."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_DELETE_TEN_DLC_BRAND, payload, options)

    async def get_current_organization(
        self,
        input: GetCurrentOrganizationInput | None = None,
        *,
        options: RequestOptions | None = None,
    ) -> RawResponse[models.GetCurrentOrganizationResponse]:
        "Read the credential's organization\n\nReads the organization the credential is bound to: the organization an OAuth grant was consented for, or a Service Identity's own organization. Use it to discover which organization an integration acts for, and pass its organizationId to organization-scoped operations."
        payload = (input or GetCurrentOrganizationInput()).model_dump(
            mode="json", by_alias=True, exclude_unset=True
        )
        return await self._transport.request(_OP_GET_CURRENT_ORGANIZATION, payload, options)

    async def get_organization(
        self, input: GetOrganizationInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.GetOrganizationResponse]:
        "Read organization name and avatar\n\nReturns the organization's name, avatar URL, version and billing setup progress. Any member can read it with account credentials, and a Service Identity granted organization:read or an OAuth grant with the organization:read scope can read the organization it is bound to. Send version as expectedVersion when renaming the organization or changing its avatar."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_GET_ORGANIZATION, payload, options)

    async def get_organization_oauth_client(
        self, input: GetOrganizationOauthClientInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.GetOrganizationOauthClientResponse]:
        "Read an organization OAuth client\n\nReturns one third-party OAuth application the organization owns, with its secret's last characters but never the secret. Any member can call it with account credentials. The ETag response header is the value its writes take in If-Match."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_GET_ORGANIZATION_OAUTH_CLIENT, payload, options)

    async def get_service_identity(
        self, input: GetServiceIdentityInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.GetServiceIdentityResponse]:
        "Read a Service Identity\n\nReturns one Service Identity with its permissions, status and version. Any member can call it with account credentials. Send version as expectedVersion to updateServiceIdentity, or as expectedIdentityVersion when creating a credential."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_GET_SERVICE_IDENTITY, payload, options)

    async def get_service_identity_credential(
        self, input: GetServiceIdentityCredentialInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.GetServiceIdentityCredentialResponse]:
        "Read a Service Identity credential\n\nReturns one API key or M2M client of a Service Identity, with its secret's last characters but never the secret. The ETag response header is the value its writes take in If-Match."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_GET_SERVICE_IDENTITY_CREDENTIAL, payload, options)

    async def get_sso_subscription(
        self, input: GetSsoSubscriptionInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.GetSsoSubscriptionResponse]:
        "Read SSO subscription\n\nReturns the organization's SSO subscription: its state, the current monthly price and billing period, whether a payment method must be added first, and whether SSO can be set up (canConfigure). Only Owners and Admins can call it, with account credentials. Send its amount, currency and currentPeriodEnd as the quote when subscribing."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_GET_SSO_SUBSCRIPTION, payload, options)

    async def get_ten_dlc_brand(
        self, input: GetTenDlcBrandInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.TenDlcBrand]:
        "Get a redacted brand\n\nReturns the redacted registration record for brandId within the selected organization. Use this representation to inspect registration state; it does not return every sensitive field originally submitted when the brand was registered. Supply organizationId for the organization that owns the registration."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_GET_TEN_DLC_BRAND, payload, options)

    async def get_ten_dlc_brand_otp(
        self, input: GetTenDlcBrandOtpInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.TenDlcBrandOtp]:
        "Get sole-proprietor OTP status\n\nReturns the redacted one-time-password verification state for an organization-owned brand. OTP verification applies only to sole-proprietor brands. Reading this endpoint does not request another code or verify a supplied code; use the trigger and verification operations for those actions. Supply organizationId for the organization that owns the registration."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_GET_TEN_DLC_BRAND_OTP, payload, options)

    async def get_ten_dlc_campaign(
        self, input: GetTenDlcCampaignInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.TenDlcCampaign]:
        "Get a campaign\n\nReturns the registration record and current state of campaignId within the selected organization. This is the read operation for observing a campaign after registration or correction; a successful read does not itself indicate that registration has been approved. Supply organizationId for the organization that owns the registration."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_GET_TEN_DLC_CAMPAIGN, payload, options)

    async def get_ten_dlc_campaign_fees(
        self, input: GetTenDlcCampaignFeesInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.GetTenDlcCampaignFeesResponse]:
        "Get campaign fees\n\nReturns what registering a campaign bills the selected organization: the non-refundable registration fee, charged again on every resubmission, and this organization's monthly fee for each campaign, billed from carrier approval. Amounts are in cents and exclude tax. Show them before creating or resubmitting a campaign."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_GET_TEN_DLC_CAMPAIGN_FEES, payload, options)

    async def leave_organization(
        self, input: LeaveOrganizationInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.LeaveOrganizationResponse]:
        "Leave an organization; Owners must transfer or close first\n\nRemoves the authenticated account's own membership. Nothing is revoked: the account's sessions, OAuth grants and Account Service Keys stop being accepted for the organization and its projects shortly after the call, and project API keys and Service Identity credentials it created keep working until they are revoked. Any member except the Owner can call it, with account credentials or an OAuth grant for this organization with the organization:read scope; the Owner gets 409 and must transfer ownership or delete the organization first. Send the caller's own membership version as expectedVersion, because a stale version returns 409, and an optional Idempotency-Key header. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_LEAVE_ORGANIZATION, payload, options)

    async def list_organization_invitations(
        self, input: ListOrganizationInvitationsInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ListOrganizationInvitationsResponse]:
        "List pending organization invitations\n\nLists the organization's pending, unexpired invitations, newest first, one page at a time: pageSize sets the page size, and nextPageToken, sent back as pageToken, reads the next page. Accepted, revoked and expired invitations are left out, and invitation links are never returned. Owners and Admins can call it with account credentials."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_LIST_ORGANIZATION_INVITATIONS, payload, options)

    async def list_organization_members(
        self, input: ListOrganizationMembersInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ListOrganizationMembersResponse]:
        "List current organization members\n\nLists the organization's active members, ordered by account ID, with each member's role, membership version and account profile (name, email and picture); a member whose account is missing or deleted has a null profile. Any member can call it with account credentials, or with an OAuth grant for this organization that has the organization:read scope. It returns one page at a time: pageSize sets the page size, and nextPageToken, sent back as pageToken, reads the next page."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_LIST_ORGANIZATION_MEMBERS, payload, options)

    async def list_organization_oauth_clients(
        self, input: ListOrganizationOauthClientsInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ListOrganizationOauthClientsResponse]:
        "List organization OAuth clients\n\nLists the third-party OAuth applications the organization owns, never their secrets, in one unpaginated response: an organization has at most 10. Any member can call it with account credentials."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_LIST_ORGANIZATION_OAUTH_CLIENTS, payload, options)

    async def list_organizations(
        self, input: ListOrganizationsInput | None = None, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ListOrganizationsResponse]:
        "List organizations\n\nLists the active organizations the authenticated account belongs to, oldest first, one page at a time: pageSize sets the page size, and nextPageToken, sent back as pageToken, reads the next page. ownedOrganizationIds marks the organizations on the page that the account owns. Call it with account credentials acting as the account itself; OAuth grants and Service Identities are refused."
        payload = (input or ListOrganizationsInput()).model_dump(
            mode="json", by_alias=True, exclude_unset=True
        )
        return await self._transport.request(_OP_LIST_ORGANIZATIONS, payload, options)

    async def list_service_identities(
        self, input: ListServiceIdentitiesInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ListServiceIdentitiesResponse]:
        "List organization Service Identities\n\nLists every Service Identity in the organization, oldest first, including disabled ones and those managed by app installations, one page at a time: pageSize sets the page size, and nextPageToken, sent back as pageToken, reads the next page. Any member can call it with account credentials. It returns identity metadata only, never credentials."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_LIST_SERVICE_IDENTITIES, payload, options)

    async def list_service_identity_credentials(
        self, input: ListServiceIdentityCredentialsInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ListServiceIdentityCredentialsResponse]:
        "List Service Identity credentials\n\nLists a Service Identity's API keys and M2M clients, oldest first, never their secrets, in one unpaginated response: an identity holds at most 10. Only Owners and Admins can call it, with account credentials."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(
            _OP_LIST_SERVICE_IDENTITY_CREDENTIALS, payload, options
        )

    async def list_service_identity_permissions(
        self, input: ListServiceIdentityPermissionsInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ListServiceIdentityPermissionsResponse]:
        "List grantable Service Identity permissions\n\nThe permissions a Service Identity or installable app may be granted: the machine set of the current auth contract, sorted. Create, update, and app declarations accept exactly these values."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(
            _OP_LIST_SERVICE_IDENTITY_PERMISSIONS, payload, options
        )

    async def list_ten_dlc_brands(
        self, input: ListTenDlcBrandsInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ListTenDlcBrandsResponse]:
        "List brands\n\nLists the selected organization's 10DLC brands, a page at a time. Use status to filter the result, and pageSize and pageToken to page through it: pass the nextPageToken of one page as the pageToken of the next, until a page has no nextPageToken. Entries use a brand summary representation (identifier, display name, profile type, entity type when present, status and timestamps) rather than the full redacted brand; use getTenDlcBrand to read a brand's redacted registration details. Supply organizationId for the organization that owns the registration."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_LIST_TEN_DLC_BRANDS, payload, options)

    async def list_ten_dlc_campaign_review_history(
        self, input: ListTenDlcCampaignReviewHistoryInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ListTenDlcCampaignReviewHistoryResponse]:
        "List campaign review history\n\nReturns observed review-state changes for an organization-owned campaign, ordered newest first. Navigate the result with pageSize and pageToken. The history records changes already observed by Photon; it does not initiate a new review or resubmit the campaign. Supply organizationId for the organization that owns the registration."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(
            _OP_LIST_TEN_DLC_CAMPAIGN_REVIEW_HISTORY, payload, options
        )

    async def list_ten_dlc_campaigns(
        self, input: ListTenDlcCampaignsInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ListTenDlcCampaignsResponse]:
        "List campaigns\n\nLists 10DLC campaigns visible within the selected organization. Filter by brandId, status or useCases, and use pageSize and pageToken to page through the result: pass the nextPageToken of one page as the pageToken of the next, until a page has no nextPageToken. The result describes campaign registration state; listing a campaign does not submit or modify it. Supply organizationId for the organization that owns the registration."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_LIST_TEN_DLC_CAMPAIGNS, payload, options)

    async def list_ten_dlc_campaign_use_cases(
        self, input: ListTenDlcCampaignUseCasesInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ListTenDlcCampaignUseCasesResponse]:
        "List campaign use cases\n\nReturns the selectable messaging purposes and the allowed selection count. Campaign registration types are derived automatically from the brand profile and selected purposes."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_LIST_TEN_DLC_CAMPAIGN_USE_CASES, payload, options)

    async def preview_organization_invitation(
        self, input: PreviewOrganizationInvitationInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.PreviewOrganizationInvitationResponse]:
        "Preview an organization invitation after sign-in\n\nReturns what an invitation offers to the signed-in account that holds its token: the organization, role, expiry, member count and inviter with masked email addresses, whether the account's verified email matches the invitation, and whether SSO is required to accept it. Call it with account credentials acting as the account itself; it changes nothing. An unknown token returns 404, and an expired or revoked invitation, or one accepted by another account, returns 409."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_PREVIEW_ORGANIZATION_INVITATION, payload, options)

    async def remove_organization_avatar(
        self, input: RemoveOrganizationAvatarInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.RemoveOrganizationAvatarResponse]:
        "Remove an organization avatar\n\nRemoves the organization's custom avatar, so avatarUrl becomes null, and returns the organization with its new version. Owners and Admins can call it with account credentials. Send the current version as expectedVersion, because a stale version returns 409."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_REMOVE_ORGANIZATION_AVATAR, payload, options)

    async def remove_organization_member(
        self, input: RemoveOrganizationMemberInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.RemoveOrganizationMemberResponse]:
        "Remove a member from the organization\n\nRemoves an active member from the organization. Nothing is revoked: their sessions, OAuth grants and Account Service Keys stop being accepted for the organization and its projects shortly after the call, and project API keys and Service Identity credentials they created or hold keep working until an Owner or Admin revokes them. Owners and Admins can call it with account credentials, but only the Owner can remove an Admin, and neither the Owner nor the caller can be removed here (409; leave with leaveOrganization). Send the member's current membership version as expectedVersion, because a stale version returns 409."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_REMOVE_ORGANIZATION_MEMBER, payload, options)

    async def resend_organization_invitation(
        self, input: ResendOrganizationInvitationInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ResendOrganizationInvitationResponse]:
        "Resend an organization invitation\n\nEmails a pending invitation again with the same link and restarts its 7-day expiry. Owners and Admins can call it with account credentials and an optional Idempotency-Key header. An expired, revoked or accepted invitation returns 409, and a resend within 60 seconds of the last send, or past the organization's 30 sends an hour, returns 429. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_RESEND_ORGANIZATION_INVITATION, payload, options)

    async def resubmit_ten_dlc_campaign(
        self, input: ResubmitTenDlcCampaignInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ResubmitTenDlcCampaignResponse]:
        "Resubmit a rejected campaign\n\nResubmits saved campaign corrections, with an optional appeal explanation. An explanation is required when content has not changed. If-Match must carry the ETag from your latest read of the campaign. Each accepted resubmission incurs the existing non-refundable registration amount. Replay pending requests with the same body, If-Match and Idempotency-Key; a request sent without a key can't be replayed. Idempotency-Key is optional: a retry with the same key and request within at least 24 hours of completion repeats nothing and answers the outcome of the first, and retries do not extend that window."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_RESUBMIT_TEN_DLC_CAMPAIGN, payload, options)

    async def revoke_organization_invitation(
        self, input: RevokeOrganizationInvitationInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.RevokeOrganizationInvitationResponse]:
        "Revoke an organization invitation\n\nRevokes an invitation so its link can no longer be previewed or accepted; no email is sent, and an accepted invitation can't be revoked (409). Owners and Admins can call it with account credentials and an optional Idempotency-Key header. Revoking an invitation that is already revoked or expired succeeds. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_REVOKE_ORGANIZATION_INVITATION, payload, options)

    async def revoke_organization_oauth_client_previous_secret(
        self,
        input: RevokeOrganizationOauthClientPreviousSecretInput,
        *,
        options: RequestOptions | None = None,
    ) -> RawResponse[models.RevokeOrganizationOauthClientPreviousSecretResponse]:
        "End an organization OAuth client's previous secret\n\nEnds the previous secret now, before the end its rotation chose. The current secret goes on working. Repeating it changes nothing."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(
            _OP_REVOKE_ORGANIZATION_OAUTH_CLIENT_PREVIOUS_SECRET, payload, options
        )

    async def revoke_service_identity_credential_previous_secret(
        self,
        input: RevokeServiceIdentityCredentialPreviousSecretInput,
        *,
        options: RequestOptions | None = None,
    ) -> RawResponse[models.RevokeServiceIdentityCredentialPreviousSecretResponse]:
        "End a Service Identity M2M client's previous secret\n\nEnds an M2M client's previous secret now, before the end its rotation chose. The current secret goes on working. Repeating it changes nothing. An API key answers 409."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(
            _OP_REVOKE_SERVICE_IDENTITY_CREDENTIAL_PREVIOUS_SECRET, payload, options
        )

    async def rotate_organization_oauth_client_secret(
        self,
        input: RotateOrganizationOauthClientSecretInput,
        *,
        options: RequestOptions | None = None,
    ) -> RawResponse[models.RotateOrganizationOauthClientSecretResponse]:
        "Rotate an organization OAuth client's secret\n\nGives the application a new secret, returned once as `secret`. The current one becomes the previous secret and keeps working for `expirePreviousSecretIn` seconds; a previous secret that still works ends at once. Send an Idempotency-Key and keep it across retries: a retry answers `secret: null`, while a new key or unkeyed retry rotates again and ends the secret it replaced. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(
            _OP_ROTATE_ORGANIZATION_OAUTH_CLIENT_SECRET, payload, options
        )

    async def rotate_service_identity_credential_secret(
        self,
        input: RotateServiceIdentityCredentialSecretInput,
        *,
        options: RequestOptions | None = None,
    ) -> RawResponse[models.RotateServiceIdentityCredentialSecretResponse]:
        "Rotate a Service Identity M2M client's secret\n\nGives an M2M client a new secret, returned once as `secret`, and keeps its client ID. The current one becomes the previous secret and keeps working for `expirePreviousSecretIn` seconds; a previous secret that still works ends at once. Send an Idempotency-Key and keep it across retries: a retry answers `secret: null`, while a new key or unkeyed retry rotates again and ends the secret it replaced. An API key answers 409. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(
            _OP_ROTATE_SERVICE_IDENTITY_CREDENTIAL_SECRET, payload, options
        )

    async def subscribe_sso(
        self, input: SubscribeSsoInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.SubscribeSsoResponse]:
        "Subscribe to organization SSO\n\nStarts the organization's SSO subscription, billed monthly in advance and prorated. Send the current quote from getSsoSubscription as expectedAmount, expectedCurrency and expectedCurrentPeriodEnd, because a changed price returns 409; the 202 means the request was accepted, and the charge and its outcome then show in the subscription's state. Only Owners and Admins can call it, with account credentials and an optional Idempotency-Key header. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_SUBSCRIBE_SSO, payload, options)

    async def transfer_organization_ownership(
        self, input: TransferOrganizationOwnershipInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.TransferOrganizationOwnershipResponse]:
        "Transfer organization ownership to an existing member\n\nMakes another active member the Owner and turns the current Owner into a Member. Only the Owner can call it, with account credentials and an optional Idempotency-Key header. Send the organization's current version, not a membership version, as expectedVersion; a stale version or naming yourself returns 409. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_TRANSFER_ORGANIZATION_OWNERSHIP, payload, options)

    async def trigger_ten_dlc_brand_otp(
        self, input: TriggerTenDlcBrandOtpInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.TenDlcBrandOtp]:
        "Trigger sole-proprietor OTP\n\nRequests delivery of a verification code for an organization-owned sole-proprietor brand. A 202 response acknowledges the delivery request and does not mean the brand has been verified. Inspect the OTP status and submit the received code through verifyTenDlcBrandOtp. Requests may be rate limited. Idempotency-Key is optional: a retry with the same key and request within at least 24 hours of completion repeats nothing and answers the outcome of the first, and retries do not extend that window. Supply organizationId for the organization that owns the registration."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_TRIGGER_TEN_DLC_BRAND_OTP, payload, options)

    async def update_organization(
        self, input: UpdateOrganizationInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.UpdateOrganizationResponse]:
        "Change organization name\n\nRenames the organization and returns it with its new version. Owners and Admins can call it with account credentials. Send the current version as expectedVersion, because a stale version returns 409."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_UPDATE_ORGANIZATION, payload, options)

    async def update_organization_member_role(
        self, input: UpdateOrganizationMemberRoleInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.UpdateOrganizationMemberRoleResponse]:
        "Change an organization member's role across all projects\n\nChanges an active member's role to admin, member or viewer. Owners and Admins can call it with account credentials, but only the Owner can make someone an Admin or change an Admin's role, and nobody can change the Owner's role or their own here (409). Send the member's current membership version as expectedVersion, because a stale version returns 409."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_UPDATE_ORGANIZATION_MEMBER_ROLE, payload, options)

    async def update_organization_oauth_client(
        self, input: UpdateOrganizationOauthClientInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.UpdateOrganizationOauthClientResponse]:
        "Update an organization OAuth client\n\nRequires If-Match from the latest answer that returned the client. A stale value returns 412; a rotation makes earlier ETags stale too."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_UPDATE_ORGANIZATION_OAUTH_CLIENT, payload, options)

    async def update_service_identity(
        self, input: UpdateServiceIdentityInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.UpdateServiceIdentityResponse]:
        "Update a Service Identity\n\nChanges a Service Identity's name, its permissions (the list replaces the current one) or its status. Disabling an identity stops its API keys and M2M tokens from authorizing requests without revoking them, and an identity managed by an app installation can't be changed (409). Owners and Admins can call it with account credentials; send the current version as expectedVersion, because a stale version returns 409."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_UPDATE_SERVICE_IDENTITY, payload, options)

    async def update_ten_dlc_brand(
        self, input: UpdateTenDlcBrandInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.TenDlcBrand]:
        "Correct a brand\n\nUpdates a brand with a JSON Merge Patch of its profile: the fields the body names change, address merges field by field, and the rest keep their values. A PATCH containing only supportEmail commits synchronously. Registry-facing and mixed changes use a durable correction: the complete revised profile becomes active atomically once the registry applies it, and if registration then fails the brand reports action_required with that profile and its failureReasons. On a brand whose registration was not accepted, the same PATCH fixes and resubmits it; resubmitting unchanged details returns REGISTRATION_DETAILS_UNCHANGED. A brand's profile type is immutable. Idempotency-Key is optional: a retry with the same key and request within at least 24 hours of completion repeats nothing and answers the outcome of the first, and retries do not extend that window."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_UPDATE_TEN_DLC_BRAND, payload, options)

    async def update_ten_dlc_campaign(
        self, input: UpdateTenDlcCampaignInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.TenDlcCampaign]:
        "Update a campaign\n\nUpdates the campaign fields the body names, as a JSON Merge Patch: an omitted field keeps its value, and null removes embeddedLinkSample. If-Match must carry the ETag from your latest read of the campaign. Name changes are local and allowed in every state. Eligible rejected campaigns save content locally until resubmit. Ready campaigns allow asynchronous sample changes. Other states lock campaign content. Idempotency-Key is optional: a retry with the same key and request within at least 24 hours of completion repeats nothing and answers the outcome of the first, and retries do not extend that window."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_UPDATE_TEN_DLC_CAMPAIGN, payload, options)

    async def verify_ten_dlc_brand_otp(
        self, input: VerifyTenDlcBrandOtpInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.TenDlcBrandOtp]:
        "Verify sole-proprietor OTP\n\nSubmits otpPin for the selected organization-owned sole-proprietor brand and returns its updated, redacted verification state. A rejected code, a locked verification flow, or rate limiting is reported as an error; read the current OTP status before deciding whether to request another code. Idempotency-Key is optional: a retry with the same key and request within at least 24 hours of completion repeats nothing and answers the outcome of the first, and retries do not extend that window. Supply organizationId for the organization that owns the registration."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_VERIFY_TEN_DLC_BRAND_OTP, payload, options)


class AsyncRawProjectsPlatformsImessageAssignmentsResource:
    def __init__(self, transport: AsyncTransport) -> None:
        self._transport = transport

    async def create(
        self, input: CreateSharedLineAssignmentInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.SharedLineAssignment]:
        "Create shared line assignment\n\nMaps an end user's iMessage handle — an E.164 phone number or an email address — onto one of the project's pooled shared iMessage lines, consuming a seat from the project's entitlement. The assigned number is allocated by the server. When an email address is supplied in `email` the user is sent an invite asynchronously to that address; it is never inferred from the handle, and the response never reports whether the send succeeded. Idempotency-Key is optional and retained for a non-sliding 24-hour window from completion. Requires the platforms:write permission bound to the project resource in the path."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_CREATE_SHARED_LINE_ASSIGNMENT, payload, options)

    async def get(
        self, input: GetSharedLineAssignmentInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.SharedLineAssignment]:
        "Get shared line assignment\n\nReads one shared line assignment. Requires the platforms:read permission bound to the project resource in the path."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_GET_SHARED_LINE_ASSIGNMENT, payload, options)

    async def list(
        self, input: ListSharedLineAssignmentsInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.SharedLineAssignmentPage]:
        "List shared line assignments\n\nLists the project's shared line assignments, oldest first. Released assignments are excluded unless includeReleased is set. Requires the platforms:read permission bound to the project resource in the path."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_LIST_SHARED_LINE_ASSIGNMENTS, payload, options)

    async def release(
        self, input: ReleaseSharedLineAssignmentInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.SharedLineAssignment]:
        "Release shared line assignment\n\nReleases a shared line assignment, freeing both its seat and its handle for reassignment. The row is retained for audit and returned with releasedAt set, so repeating the call is safe. Requires the platforms:write permission bound to the project resource in the path."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_RELEASE_SHARED_LINE_ASSIGNMENT, payload, options)


class AsyncRawProjectsPlatformsImessageResource:
    def __init__(self, transport: AsyncTransport) -> None:
        self._transport = transport
        self.assignments = AsyncRawProjectsPlatformsImessageAssignmentsResource(transport)


class AsyncRawProjectsPlatformsResource:
    def __init__(self, transport: AsyncTransport) -> None:
        self._transport = transport
        self.imessage = AsyncRawProjectsPlatformsImessageResource(transport)

    async def assign_sms_line_campaign(
        self, input: AssignSmsLineCampaignInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.Operation]:
        "Assign or replace SMS line campaign\n\nAttach a ready campaign from this project’s organization to its line. Requires platforms:write for the project; human and machine actors retain their authenticated identity. Requires the current assignment version. Provider provisioning runs asynchronously. If the operation fails, its `error` is the problem of one of these codes: `SMS_CAMPAIGN_PROVIDER_REJECTED`, `SMS_CAMPAIGN_RECONCILIATION_REQUIRED`, `SMS_CAMPAIGN_REVOKED`."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_ASSIGN_SMS_LINE_CAMPAIGN, payload, options)

    async def assign_voice_line_profile(
        self, input: AssignVoiceLineProfileInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.VoiceLineProfileAssignment]:
        "Assign Voice line profile\n\nAssigns or replaces a line's explicit additional-profile override when the resource version matches. The current default cannot be assigned explicitly. The pstn_voice ability remains the admission source of truth. Requires platforms:write bound to the path project."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_ASSIGN_VOICE_LINE_PROFILE, payload, options)

    async def batch_update_voice_line_profile_assignments(
        self,
        input: BatchUpdateVoiceLineProfileAssignmentsInput,
        *,
        options: RequestOptions | None = None,
    ) -> RawResponse[models.BatchUpdateVoiceLineProfileAssignmentsResponse]:
        "Batch update Voice line assignments\n\nAtomically sets additional-profile overrides or switches lines back to the project default for up to 100 Voice-capable lines. A null profileId means use the default. Every expected resource version must match or no line changes. Requires platforms:write bound to the path project."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(
            _OP_BATCH_UPDATE_VOICE_LINE_PROFILE_ASSIGNMENTS, payload, options
        )

    async def cancel_operation(
        self, input: CancelOperationInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.Operation]:
        "Cancel operation\n\nWithdraws a provision that has not been fulfilled yet. This is an operations action rather than a DELETE, because there is nothing to delete: no resource exists until the work commits. Whether it is accepted depends on the resource type — a dedicated iMessage line may sit waiting on inventory for hours and withdrawing costs nothing, while an SMS number is cancellable during inventory waiting and answers 409 once the workflow commits to its first provider order. Campaign assignment and detachment operations cannot be cancelled in any state. Wait for completion before requesting another change; that new change is not a guaranteed rollback. The output-only `cancellable` field is a snapshot; the cancellation transaction always checks the current phase under a row lock. A cancel that loses the race against the work finishing also answers 409: the resource exists and is billed for, so what you want then is to release it. Nothing is charged for a cancelled provision — billing runs after the work, so there is never anything to refund. Requires the platforms:write permission bound to the project resource in the path."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_CANCEL_OPERATION, payload, options)

    async def configure_voice_profile_outbound(
        self, input: ConfigureVoiceProfileOutboundInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ConfigureVoiceProfileOutboundResponse]:
        "Configure Voice outbound credential\n\nConfigures a SIP credential for outbound calls from a profile when the shared profile version matches. Outbound calls are paid usage, so the organization needs a payment method and no invoices overdue 7 days or more; otherwise this returns 402 ENTITLEMENT_REQUIRED with a reason. authentication.algorithm is required: SHA-256 is recommended, while MD5 is a weaker legacy option supported over UDP, TCP, and TLS; TLS is strongly recommended because UDP and TCP do not encrypt SIP signaling. The profileId may identify the default or an additional profile. The new password is returned once and is never recoverable: an idempotent replay returns null for authentication.password, so if the initial response is lost the client must call POST /v1/projects/{projectId}/platforms/voice/profiles/{profileId}/outbound/rotate to mint a new password. Idempotency-Key is optional and retained permanently per project and operation (exceeding the 24-hour non-sliding minimum). Requires platforms:write bound to the path project."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_CONFIGURE_VOICE_PROFILE_OUTBOUND, payload, options)

    async def connect_email_domain(
        self, input: ConnectEmailDomainInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.Operation]:
        "Connect email domain\n\nReserves a normalized DNS domain and starts its durable email-provider setup. The accepted provision consumes one email-domain entitlement slot until it fails, is cancelled, or becomes a live resource; the plan's email.max_email_domains value sets the project limit. The customer resource does not exist until provider identity and DNS setup reach READY; poll the returned operation for progress. A domain may have only one unfinished provision or live resource globally. Email domains have no additional per-domain charge. Idempotency-Key is optional and permanent when supplied (retained permanently, exceeding the 24-hour non-sliding minimum): replaying the same key and canonical domain returns the original operation forever. Requires the platforms:write permission bound to the project resource in the path. If the operation fails, its `error` is the problem of one of these codes: `EMAIL_DOMAIN_PROVIDER_REJECTED`, `EMAIL_DOMAIN_VERIFICATION_FAILED`, `EMAIL_DOMAIN_VERIFICATION_TIMED_OUT`, `EMAIL_TENANT_SETUP_TIMED_OUT`."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_CONNECT_EMAIL_DOMAIN, payload, options)

    async def connect_telegram_bot(
        self, input: ConnectTelegramBotInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.Operation]:
        "Connect Telegram bot\n\nStarts a free managed Telegram bot connection. Each project may own one current bot and have one unfinished Telegram provision, including user interaction and failure cleanup. Idempotency-Key is optional and permanent when supplied (retained permanently, exceeding the 24-hour non-sliding minimum): a matching key replays its original operation before either conflict check, even after completion or while a newer setup is active. Otherwise, an unfinished provision takes precedence over an existing bot and returns 409 TELEGRAM_PROVISION_IN_PROGRESS with its operationId and operationUrl; resume it, cancel it while cancellation is available, or wait for it to finish. Only when no provision is active does an existing non-retired bot return 409 TELEGRAM_BOT_ALREADY_CONNECTED with its resourceId; disconnect it before connecting another, even if messaging is disabled or disconnect is unfinished. Rejected keys remain reusable. Open detail.setupUrl to create a new bot, whose name and username are chosen in Telegram, or to connect an existing managed bot, then poll Location. The link remains usable while the operation is active and never expires. POST, GET and list share the same operation details. The API includes detail.setupUrl only for callers with platforms:write for the project; read-only callers receive the other details unchanged. If the operation fails, its `error` is the problem of one of these codes: `TELEGRAM_BOT_ALREADY_CONNECTED`, `TELEGRAM_CONFIGURATION_FAILED`."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_CONNECT_TELEGRAM_BOT, payload, options)

    async def count_filtered_verification_codes(
        self, input: CountFilteredVerificationCodesInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.FilteredVerificationCodeCount]:
        "Count filtered verification codes\n\nCounts the verification codes Photon kept from this project's dedicated lines, optionally for one `platform`. Without `receivedAfter` and `receivedBefore` the window is the 30 days before the request; a window longer than 366 days is rejected. The response echoes the window it resolved, so the number always says which period it covers. Requires the platforms:read permission bound to the project resource in the path."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(
            _OP_COUNT_FILTERED_VERIFICATION_CODES, payload, options
        )

    async def count_resource_filtered_verification_codes(
        self,
        input: CountResourceFilteredVerificationCodesInput,
        *,
        options: RequestOptions | None = None,
    ) -> RawResponse[models.FilteredVerificationCodeCount]:
        "Count a line's filtered verification codes\n\nCounts the verification codes Photon kept from one dedicated line. Without `receivedAfter` and `receivedBefore` the window is the 30 days before the request; a window longer than 366 days is rejected. The response echoes the window it resolved, so the number always says which period it covers. Answers 404 unless the project holds the resource now. Codes from an earlier tenure stay in the project-wide list. Filter by `platform` — a dedicated line receives both iMessage and WhatsApp. Requires the platforms:read permission bound to the project resource in the path."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(
            _OP_COUNT_RESOURCE_FILTERED_VERIFICATION_CODES, payload, options
        )

    async def create_default_voice_profile(
        self, input: CreateDefaultVoiceProfileInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.VoiceProfile]:
        "Create default Voice profile\n\nCreates the project default Voice profile when absent. An identical replay returns the existing default without changing its version; a different existing default conflicts. Direction configuration is managed separately. Requires platforms:write bound to the path project."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_CREATE_DEFAULT_VOICE_PROFILE, payload, options)

    async def create_voice_profile(
        self, input: CreateVoiceProfileInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.VoiceProfile]:
        "Create Voice profile\n\nCreates a direction-neutral additional Voice profile. The project default must already exist. Requires platforms:write bound to the path project."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_CREATE_VOICE_PROFILE, payload, options)

    async def create_whatsapp_shared_line_assignment(
        self,
        input: CreateWhatsappSharedLineAssignmentInput,
        *,
        options: RequestOptions | None = None,
    ) -> RawResponse[models.SharedLineAssignment]:
        "Create WhatsApp shared line assignment\n\nMaps an end user's phone number onto one of the project's pooled shared WhatsApp lines, consuming a seat from the project's WhatsApp entitlement. The assigned number is allocated by the server. When an email address is supplied the user is sent an invite asynchronously; the response never reports whether that succeeded. Idempotency-Key is optional and retained for a non-sliding 24-hour window from completion. Requires the platforms:write permission bound to the project resource in the path."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(
            _OP_CREATE_WHATSAPP_SHARED_LINE_ASSIGNMENT, payload, options
        )

    async def create_whatsapp_voip_sender(
        self, input: CreateWhatsappVoipSenderInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.Operation]:
        "Create WhatsApp VoIP sender\n\nRegisters an active, SMS-capable Photon VoIP line on this project's connected WhatsApp Business Account. The account is resolved server-side; callers never select a WABA. The platform creates or reuses the Meta number, requests and consumes the SMS ownership code internally, verifies it, and registers the sender. displayName is optional; when omitted the project agent profile name is snapshotted before acceptance. The VoIP line remains a separate resource and never receives the whatsapp_business ability. Idempotency-Key is optional and permanent when supplied (retained permanently, exceeding the 24-hour non-sliding minimum): replaying the same key and request parameters returns the original operation forever. Requires the platforms:write permission bound to the project resource in the path. If the operation fails, its `error` is the problem of one of these codes: `WHATSAPP_AUTHORIZATION_REVOKED`, `WHATSAPP_DISPLAY_NAME_CONFLICT`, `WHATSAPP_NUMBER_ADD_REFUSED`, `WHATSAPP_NUMBER_LOOKUP_FAILED`, `WHATSAPP_REGISTRATION_REFUSED`, `WHATSAPP_VERIFICATION_REFUSED`, `WHATSAPP_VERIFICATION_REQUEST_REFUSED`, `WHATSAPP_VERIFICATION_TIMED_OUT`."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_CREATE_WHATSAPP_VOIP_SENDER, payload, options)

    async def delete_voice_profile(
        self, input: DeleteVoiceProfileInput, *, options: RequestOptions | None = None
    ) -> RawResponse[None]:
        "Delete Voice profile\n\nDeletes an additional profile when expectedVersion matches. Assigned profiles require force=true, which atomically removes every stored override so affected lines follow the default. The default can never be deleted. Requires platforms:write bound to the path project."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_DELETE_VOICE_PROFILE, payload, options)

    async def delete_voice_profile_inbound(
        self, input: DeleteVoiceProfileInboundInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.VoiceProfileInboundConfiguration]:
        "Delete Voice inbound configuration\n\nRemoves a profile's inbound destination when the shared profile version matches. The profileId may identify the default or an additional profile. The profile and its line assignments remain. Removing a destination that is already absent changes nothing and keeps the profile version. Requires platforms:write bound to the path project."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_DELETE_VOICE_PROFILE_INBOUND, payload, options)

    async def delete_voice_profile_outbound(
        self, input: DeleteVoiceProfileOutboundInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.DeleteVoiceProfileOutboundResponse]:
        "Revoke Voice outbound credential\n\nRevokes outbound calling for a profile when the shared profile version matches. The profileId may identify the default or an additional profile. The profile, inbound destination, and line assignments remain. Requires platforms:write bound to the path project."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_DELETE_VOICE_PROFILE_OUTBOUND, payload, options)

    async def disconnect_whatsapp_business_account(
        self,
        input: DisconnectWhatsappBusinessAccountInput,
        *,
        options: RequestOptions | None = None,
    ) -> RawResponse[models.Operation]:
        "Disconnect WhatsApp Business account\n\nDisconnects every attached WhatsApp sender, then unsubscribes our app and removes the project's business account connection. Photon VoIP lines and the numbers in Meta remain. Poll the returned operation. Meta's answers do not fail it: each sender is released as `DELETE /platforms/resources/:resourceId` does, and our app's unsubscribe is a best effort, tried up to three times, a second or two apart, only while the failure is temporary. New signups are blocked while disconnecting, and existing provisions must finish before this request can be accepted. If the operation fails, its `error` is the problem of one of these codes: `WHATSAPP_ACCOUNT_DISCONNECT_FAILED`."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(
            _OP_DISCONNECT_WHATSAPP_BUSINESS_ACCOUNT, payload, options
        )

    async def get_default_voice_profile(
        self, input: GetDefaultVoiceProfileInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.VoiceProfile]:
        "Get default Voice profile\n\nGets the profile currently selected as the project default, including its optional inbound delivery state. Requires platforms:read bound to the path project."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_GET_DEFAULT_VOICE_PROFILE, payload, options)

    async def get_email_delivery_metrics(
        self, input: GetEmailDeliveryMetricsInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.EmailDeliveryMetrics]:
        "Get email delivery metrics\n\nReads cached supplementary email series for the exact Project and rolling day or week. Coverage is eligible single-recipient messages; multi-recipient and simulator traffic is excluded. Observed complaints include reported feedback only. Missing data is distinct from zero. Original timestamps and availability are preserved; freshness describes retrieval, not complete event coverage. These series are not complete recipient totals, billing totals or Photon reputation rates. This read never queries the delivery provider or authorizes sending. Requires platforms:read for the path Project."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_GET_EMAIL_DELIVERY_METRICS, payload, options)

    async def get_email_sending_policies(
        self, input: GetEmailSendingPoliciesInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.EmailSendingPolicies]:
        "Get email sending policies\n\nReads Organization email recipient allowances shared across all its Projects, with rolling 60-second and 24-hour windows. Also returns Project and Organization review status and Photon policy pauses. Projects have no separate recipient quota. These limits are independent of subscription allowances. A policy pause blocks sending; an unpaused policy does not guarantee that every domain, suppression or account check permits a send. Requires platforms:read for the path Project."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_GET_EMAIL_SENDING_POLICIES, payload, options)

    async def get_imessage(
        self, input: GetProjectImessagePlatformInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ProjectPlatformSettings]:
        "Get project iMessage platform\n\nReports whether the project is on shared or dedicated iMessage lines, derived from its billing entitlements. Shared mode carries the seat cap. Both say whether a dedicated line requested now would be assigned without waiting. Requires the platforms:read permission bound to the project resource in the path."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_GET_PROJECT_IMESSAGE_PLATFORM, payload, options)

    async def get_imessage_profile_sharing(
        self, input: GetImessageProfileSharingInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ImessageProfileSharing]:
        "Get iMessage profile sharing\n\nReads whether the project's dedicated lines share their iMessage contact profile automatically. Off until set. Requires platforms:read bound to the path project."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_GET_IMESSAGE_PROFILE_SHARING, payload, options)

    async def get_operation(
        self, input: GetOperationInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.GetOperationResponse]:
        "Get operation\n\nReads one operation using the same operation representation as creation and list. The API includes detail.setupUrl only with platforms:write for this project. This is the polling endpoint every asynchronous request here points its Location at, and it resolves from the moment that request is accepted — an operation is committed before its work is dispatched, so there is no window in which the URL 404s. Poll until `state` is one of `succeeded`, `failed` or `cancelled`, pacing from the Retry-After the accepting response returned. While an email domain waits for DNS, `detail` always contains the manual records and may additionally contain `automaticSetup` with a signed provider URL to open separately. Once the operation has produced a resource, the response carries that resource too, so the poll that finishes is also the one that tells you what you got. `succeeded` means the work is done; billing runs behind it and is not something the caller waits on. Operations are never purged, so a 404 means the id was never this project's. Requires the platforms:read permission bound to the project resource in the path."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_GET_OPERATION, payload, options)

    async def get_project_whatsapp_platform(
        self, input: GetProjectWhatsappPlatformInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ProjectPlatformSettings]:
        "Get project WhatsApp platform\n\nReports whether the project is on shared or dedicated WhatsApp lines, derived from its billing entitlements. Shared mode carries the seat cap. Both say whether a dedicated line requested now would be assigned without waiting. Requires the platforms:read permission bound to the project resource in the path."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_GET_PROJECT_WHATSAPP_PLATFORM, payload, options)

    async def get_resource(
        self, input: GetResourceInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.Resource]:
        "Get resource\n\nReads one resource the project holds. A released number stays readable and reads `retired`, because it remains part of this project's history. A dedicated line given back does NOT: returning it to inventory is what makes it claimable by someone else, so it answers 404 and the operation that returned it is the record that this project once held it. Requires the platforms:read permission bound to the project resource in the path."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_GET_RESOURCE, payload, options)

    async def get_sms_line_campaign_assignment(
        self, input: GetSmsLineCampaignAssignmentInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.GetSmsLineCampaignAssignmentResponse]:
        "Get SMS line campaign assignment\n\nRead the last confirmed campaign and current eligibility. Follow changes through their operations. Eligibility is a control-plane assessment, not a delivery or recipient-consent guarantee."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_GET_SMS_LINE_CAMPAIGN_ASSIGNMENT, payload, options)

    async def get_voice_line_profile_assignment(
        self, input: GetVoiceLineProfileAssignmentInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.VoiceLineProfileAssignment]:
        "Get Voice line profile assignment\n\nGets the explicit additional-profile override for an owned Voice-capable line. A line following the project default returns 200 without profileId. Requires platforms:read bound to the path project."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(
            _OP_GET_VOICE_LINE_PROFILE_ASSIGNMENT, payload, options
        )

    async def get_voice_profile(
        self, input: GetVoiceProfileInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.VoiceProfile]:
        "Get Voice profile\n\nGets one reusable Voice profile, including its optional inbound delivery state. Requires platforms:read bound to the path project."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_GET_VOICE_PROFILE, payload, options)

    async def get_whatsapp_business_account(
        self, input: GetWhatsappBusinessAccountInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.WhatsappBusinessAccount]:
        "Get WhatsApp Business account\n\nGets the one WhatsApp Business Account this project has connected, with its number of live senders. Senders are resources and are listed by GET /platforms/resources?ability=whatsapp_business. The account is not a resource and carries no access token. Meta's retained numbers are listed separately by GET /platforms/whatsapp-business/account/phone-numbers. `subscribedAt` is absent until our app is attached to the account's webhooks. Requires the platforms:read permission bound to the project resource in the path."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_GET_WHATSAPP_BUSINESS_ACCOUNT, payload, options)

    async def get_whatsapp_business_verification_code(
        self,
        input: GetWhatsappBusinessVerificationCodeInput,
        *,
        options: RequestOptions | None = None,
    ) -> RawResponse[models.GetWhatsappBusinessVerificationCodeResponse]:
        "Get WhatsApp Business verification code\n\nReturns the latest six-digit WhatsApp Business ownership code received by SMS for an active Photon VOIP number, but only when its provider timestamp is strictly newer than the required receivedAfter boundary. receivedAfter must be an RFC 3339 timestamp between this request's arrival time and two minutes before it; once it expires, restart Meta's verification flow with a new boundary. A missing newer code is a retryable 404 with Retry-After: 2. Poll after 2, 4, 8, then 10 seconds, applying ±20% jitter and capping later intervals at 10 seconds. Stop when the original boundary is two minutes old. Responses are never cached. Requires the platforms:write permission bound to the project resource in the path."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(
            _OP_GET_WHATSAPP_BUSINESS_VERIFICATION_CODE, payload, options
        )

    async def get_whatsapp_shared_line_assignment(
        self, input: GetWhatsappSharedLineAssignmentInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.SharedLineAssignment]:
        "Get WhatsApp shared line assignment\n\nReads one WhatsApp shared line assignment. Requires the platforms:read permission bound to the project resource in the path."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(
            _OP_GET_WHATSAPP_SHARED_LINE_ASSIGNMENT, payload, options
        )

    async def list_email_recommendations(
        self, input: ListEmailRecommendationsInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.EmailRecommendations]:
        "List email recommendations\n\nReads Photon guidance from stored sending policies, sending setup and domain checks. Project and Organization restrictions repeat on each page of domain observations. Follow nextPageToken until it is absent; domainObservations describe only the current page. Recommendations are advisory reads, never permission to send or resume. Reputation-rate guidance and supplementary delivery advice are explicitly unavailable until their sources are integrated. An empty list does not indicate healthy reputation or resolved findings. Requires platforms:read for the path Project."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_LIST_EMAIL_RECOMMENDATIONS, payload, options)

    async def list_filtered_verification_codes(
        self, input: ListFilteredVerificationCodesInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.FilteredVerificationCodePage]:
        "List filtered verification codes\n\nLists the verification codes Photon kept from this project's dedicated lines. Inbound messages that carry a one-time code are filtered before delivery; this is the record that they arrived, so a quiet line can be told apart from a broken one. It records the receiving line, its platform and when the code arrived — never the code itself. Each entry names the dedicated line (`resourceId`) that received it. Newest first, within an optional inclusive `receivedAfter`/`receivedBefore` window. A page may hold fewer than `pageSize` entries and still return a `nextPageToken`; only its absence means the end. Filter by `platform`; to read one line, use its own filtered-otp path. Requires the platforms:read permission bound to the project resource in the path."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_LIST_FILTERED_VERIFICATION_CODES, payload, options)

    async def list_number_area_codes(
        self, input: ListNumberAreaCodesInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ListNumberAreaCodesResponse]:
        "List number area codes\n\nLists current provider coverage for US local numbers, sorted and deduplicated. Coverage does not guarantee inventory carrying every required feature. New area-specific purchases must use a listed code; accepted purchases keep waiting if coverage later changes. Requires platforms:read for the path project."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_LIST_NUMBER_AREA_CODES, payload, options)

    async def list_number_countries(
        self, input: ListNumberCountriesInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ListNumberCountriesResponse]:
        "List number countries\n\nLists supported purchase countries independently of current provider inventory. Requires platforms:read for the path project."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_LIST_NUMBER_COUNTRIES, payload, options)

    async def list_operations(
        self, input: ListOperationsInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.OperationPage]:
        "List operations\n\nLists the project's operations using the same operation representation as creation and GET. The API includes detail.setupUrl only with platforms:write for this project. Results are oldest first — every provision and release it has ever asked for, including the ones still running. This is the entire in-flight view: a resource only appears once it is real, so nothing half-built shows up in the resource list and nothing in flight is missing from this one. Filter by `resourceId` to get one resource's whole history, which for a pooled line is every tenure this project has had on it. `state` is comma-separated; `type` accepts one operation type and an absent filter means everything, including failed and cancelled operations. `endedAfter` keeps only operations that finished after that instant, so what failed or was withdrawn recently is one short page. Requires the platforms:read permission bound to the project resource in the path."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_LIST_OPERATIONS, payload, options)

    async def list_project_platforms(
        self, input: ListProjectPlatformsInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ListProjectPlatformsResponse]:
        "List project platforms\n\nLists the platform types available to this project. Every project currently sees the same fixed public contract, answered in-process rather than forwarded, so the list survives an outage of the private service. The project binding exists so that answer can narrow per project without moving the route. Requires the platforms:read permission bound to the project resource in the path."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_LIST_PROJECT_PLATFORMS, payload, options)

    async def list_resource_filtered_verification_codes(
        self,
        input: ListResourceFilteredVerificationCodesInput,
        *,
        options: RequestOptions | None = None,
    ) -> RawResponse[models.FilteredVerificationCodePage]:
        "List a line's filtered verification codes\n\nLists the verification codes Photon kept from one dedicated line. Inbound messages that carry a one-time code are filtered before delivery; this is the record that they arrived, so a quiet line can be told apart from a broken one. It records the receiving line, its platform and when the code arrived — never the code itself. Each entry names the dedicated line (`resourceId`) that received it. Newest first, within an optional inclusive `receivedAfter`/`receivedBefore` window. A page may hold fewer than `pageSize` entries and still return a `nextPageToken`; only its absence means the end. Answers 404 unless the project holds the resource now. Codes from an earlier tenure stay in the project-wide list. Filter by `platform` — a dedicated line receives both iMessage and WhatsApp. Requires the platforms:read permission bound to the project resource in the path."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(
            _OP_LIST_RESOURCE_FILTERED_VERIFICATION_CODES, payload, options
        )

    async def list_resources(
        self, input: ListResourcesInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ResourcePage]:
        "List resources\n\nLists the project's resources, oldest first, including retired ones unless `state` filters them out. Filter by `type`, by enabled `ability` and by comma-separated `state`. Lifecycle states are unallocated, active and retired; active means owned and non-retired, not provider-confirmed readiness. Every VoIP resource includes detail.activationState: activating or active, defaulting to active without owner-matched saved state. state=active includes numbers still activating. Requires the platforms:read permission bound to the project resource in the path."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_LIST_RESOURCES, payload, options)

    async def list_voice_profiles(
        self, input: ListVoiceProfilesInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.VoiceProfilePage]:
        "List Voice profiles\n\nLists reusable Voice profiles in this project. Requires platforms:read bound to the path project."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_LIST_VOICE_PROFILES, payload, options)

    async def list_whatsapp_account_phone_numbers(
        self, input: ListWhatsappAccountPhoneNumbersInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ListWhatsappAccountPhoneNumbersResponse]:
        "List WhatsApp account phone numbers\n\nLists the connected WABA's phone numbers directly from Meta, including numbers whose Photon sender was disconnected. Ownership is photon for a number in this project's current Photon inventory and meta otherwise. Match a Photon SMS number by its E.164 phoneNumber and reuse its existing displayName when reconnecting. A null name is unavailable, not permission to choose a new name. A failed lookup returns an error rather than an empty list. Numbers are ordered by phoneNumberId and paged: follow nextPageToken until it is absent before concluding a number is not in the WABA. Requires platforms:read on the path project."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(
            _OP_LIST_WHATSAPP_ACCOUNT_PHONE_NUMBERS, payload, options
        )

    async def list_whatsapp_shared_line_assignments(
        self,
        input: ListWhatsappSharedLineAssignmentsInput,
        *,
        options: RequestOptions | None = None,
    ) -> RawResponse[models.SharedLineAssignmentPage]:
        "List WhatsApp shared line assignments\n\nLists the project's WhatsApp shared line assignments, oldest first. Released assignments are excluded unless includeReleased is set. Requires the platforms:read permission bound to the project resource in the path."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(
            _OP_LIST_WHATSAPP_SHARED_LINE_ASSIGNMENTS, payload, options
        )

    async def provision_imessage_dedicated_line(
        self, input: ProvisionImessageDedicatedLineInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.Operation]:
        "Provision dedicated iMessage line\n\nClaims one dedicated iMessage line for the project and enables iMessage on it. Always answers 202 with an operation: dedicated lines are allocated from available capacity, and unavailable capacity causes a wait rather than a failure — this can legitimately stay `running` for hours, which is exactly why the response is a handle to poll rather than a number. The project's messaging subscription must grant the dedicated iMessage lines entitlement (`imessage_dedicated_lines.can_purchase`), and that is checked before capacity is reserved. The line's own charge starts when a line is claimed; the subscription that grants the entitlement bills on its own terms, which cancelling a request does not change. Waiting requests are served first come, first served. One that is still waiting is cancelled with a `reason` if the project is deleted (`project_deleted`) or its plan stops selling dedicated lines (`entitlement_lost`); while the payer is restricted for overdue payment it keeps waiting. If you no longer want to wait, POST to the operation's cancel endpoint, which charges nothing for the line. Idempotency-Key is optional and permanent when supplied (retained permanently, exceeding the 24-hour non-sliding minimum): repeating it returns the same operation forever, and a further line needs a new key or no key, including while others are still waiting. An optional promotionCode is checked and claimed here, before the request waits for a line: a code that can't be used answers 409 PROMOTION_CODE_REJECTED and starts nothing. Requires the platforms:write permission bound to the project resource in the path. If the operation fails, its `error` is the problem of one of these codes: `CHARGE_REFUSED`, `ENTERPRISE_PLAN_REQUIRED`."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(
            _OP_PROVISION_IMESSAGE_DEDICATED_LINE, payload, options
        )

    async def provision_whatsapp_dedicated_line(
        self, input: ProvisionWhatsappDedicatedLineInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.Operation]:
        "Provision dedicated WhatsApp line\n\nProvisions one dedicated WhatsApp line with WhatsApp and shared Voice enabled. It attaches to an eligible iMessage line the project already owns when possible so both products keep the same number; otherwise it claims healthy, available WhatsApp-capable dedicated-line inventory. Always answers 202, because waiting when no inventory is available is not a failure. The product opens its own charge period after the abilities are enabled; Voice has no separate charge. Waiting requests are served first come, first served, and are cancelled with a `reason` exactly as for a dedicated iMessage line. Cancel the returned operation to stop waiting. An optional promotionCode is checked and claimed here, before the request waits for a line: a code that can't be used answers 409 PROMOTION_CODE_REJECTED and starts nothing. Idempotency-Key is optional and permanent when supplied (retained permanently, exceeding the 24-hour non-sliding minimum): repeating it returns the same operation forever. If the operation fails, its `error` is the problem of one of these codes: `CHARGE_REFUSED`, `ENTERPRISE_PLAN_REQUIRED`."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(
            _OP_PROVISION_WHATSAPP_DEDICATED_LINE, payload, options
        )

    async def purchase_sms_number(
        self, input: PurchaseSmsNumberInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.Operation]:
        'Purchase SMS number\n\nBuys one US local number from the provider and records it as a resource with SMS enabled. Requires countryCode (US) and accepts an optional three-digit geographic areaCode. The server selects an exact matching number. While inventory is empty the operation keeps searching, and the caller can cancel it until ordering begins; a search still empty one minute after the operation was created fails it with `NUMBER_INVENTORY_UNAVAILABLE`. Always answers 202 with an operation: the work runs behind the response, and the Location points at the operation to poll. New area-specific requests must appear in current provider coverage; discover it with GET /sms/numbers/area-codes?countryCode=US. Coverage and subscription checks run before operation creation. Billing follows delivery. Replays return the original operation without checking current coverage. Idempotency-Key is optional and permanent when supplied (retained permanently, exceeding the 24-hour non-sliding minimum): repeating it returns the same operation forever, never a second number. A further number needs a new key or no key, including while others are still running. An optional promotionCode is redeemed with the number\'s charge, which follows delivery: a code billing refuses hands the number back, and its release operation carries the refusal (`reason` `charge_refused`, with `detail.chargeRefusal` `{ code: "promotion_code_rejected", detail: <why> }`). Requires the platforms:write permission bound to the project resource in the path. If the operation fails, its `error` is the problem of one of these codes: `ENTITLEMENT_REQUIRED`, `NUMBER_INVENTORY_UNAVAILABLE`, `NUMBER_ORDER_FAILED`, `NUMBER_ORDER_RECONCILIATION_REQUIRED`, `NUMBER_SEARCH_FAILED`.'
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_PURCHASE_SMS_NUMBER, payload, options)

    async def release_imessage_dedicated_line(
        self, input: ReleaseImessageDedicatedLineInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.Operation]:
        "Release dedicated iMessage line\n\nRemoves only iMessage from one dedicated line. Shared Voice is removed only when WhatsApp is absent; if WhatsApp remains, Voice, the resource, ownership, and phone number are preserved. Usually finishes inside this request and answers 200; a slow workflow answers 202 with an operation to poll. Takes no Idempotency-Key because the open iMessage charge period identifies this product tenure. If the operation fails, its `error` is the problem of one of these codes: `RESOURCE_NOT_FOUND`."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_RELEASE_IMESSAGE_DEDICATED_LINE, payload, options)

    async def release_resource(
        self, input: ReleaseResourceInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.Operation]:
        "Release resource\n\nGives one resource back, whatever it is. What that means is the resource's own business: an SMS number goes back to the provider and is retired, a dedicated iMessage line goes back to the shared pool and stays in existence for someone else to claim. Either way the provider is contacted first where there is one, then a single transaction disables every ability, ends the project's hold and closes the charge period — so a provider that refuses leaves the resource exactly as it was, still owned and still billed. A WhatsApp Business sender is the exception: Meta never holds its release. A number on a Photon VoIP line is deregistered as a best effort, tried up to three times, a second or two apart, only while the failure is temporary; a number the customer brought is not sent to Meta at all; the sender is retired either way, and the number stays in the customer's WhatsApp Business Account. Usually finishes inside this request and answers 200; if the provider is slow it answers 202 and the Location points at the operation to poll. The decrement runs behind the answer either way, so the resource is gone when you are told it is. Takes no Idempotency-Key — releasing the same resource twice is the same request. Releasing one that is already gone answers 404. Requires the platforms:write permission bound to the project resource in the path. If the operation fails, its `error` is the problem of one of these codes: `EMAIL_DOMAIN_RELEASE_FAILED`, `NUMBER_RELEASE_FAILED`, `RESOURCE_NOT_FOUND`, `TELEGRAM_RELEASE_FAILED`, `WHATSAPP_SENDER_RELEASE_FAILED`."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_RELEASE_RESOURCE, payload, options)

    async def release_whatsapp_dedicated_line(
        self, input: ReleaseWhatsappDedicatedLineInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.Operation]:
        "Release dedicated WhatsApp line\n\nRemoves only WhatsApp from one dedicated line. Shared Voice is removed only when iMessage is absent; if iMessage remains, Voice, the resource, ownership, and phone number are preserved. Usually finishes inside this request and answers 200; a slow workflow answers 202 with an operation to poll. Takes no Idempotency-Key because the open WhatsApp charge period identifies this product tenure. If the operation fails, its `error` is the problem of one of these codes: `RESOURCE_NOT_FOUND`."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_RELEASE_WHATSAPP_DEDICATED_LINE, payload, options)

    async def release_whatsapp_shared_line_assignment(
        self,
        input: ReleaseWhatsappSharedLineAssignmentInput,
        *,
        options: RequestOptions | None = None,
    ) -> RawResponse[models.SharedLineAssignment]:
        "Release WhatsApp shared line assignment\n\nReleases a WhatsApp shared line assignment, freeing its seat for reassignment. The row is retained for audit and returned with releasedAt set, so repeating the call is safe. Requires the platforms:write permission bound to the project resource in the path."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(
            _OP_RELEASE_WHATSAPP_SHARED_LINE_ASSIGNMENT, payload, options
        )

    async def replace_voice_profile_inbound(
        self, input: ReplaceVoiceProfileInboundInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.VoiceProfileInboundConfiguration]:
        "Replace Voice inbound configuration\n\nCreates or fully replaces a profile's inbound destination when the shared profile version matches. The profileId may identify the default or an additional profile. Credentials are required and nullable; null removes destination authentication. A body that matches the stored destination and credentials changes nothing and keeps the profile version. Requires platforms:write bound to the path project."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_REPLACE_VOICE_PROFILE_INBOUND, payload, options)

    async def rotate_voice_profile_outbound_credential(
        self,
        input: RotateVoiceProfileOutboundCredentialInput,
        *,
        options: RequestOptions | None = None,
    ) -> RawResponse[models.RotateVoiceProfileOutboundCredentialResponse]:
        "Rotate Voice outbound credential\n\nRotates a SIP profile's outbound credential when expectedVersion matches. The profileId may identify the default or an additional profile. Normal rotation gives the previous credential one hour of grace; emergency rotation gives none. The new password is returned once and is never recoverable: an idempotent replay returns null for password, so if the initial response is lost the client must call this endpoint again with a new Idempotency-Key and the current expectedVersion to mint a new password. Idempotency-Key is optional and retained permanently per project and operation (exceeding the 24-hour non-sliding minimum). Requires platforms:write bound to the path project."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(
            _OP_ROTATE_VOICE_PROFILE_OUTBOUND_CREDENTIAL, payload, options
        )

    async def set_imessage_profile_sharing(
        self, input: SetImessageProfileSharingInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ImessageProfileSharing]:
        "Set iMessage profile sharing\n\nTurns automatic sharing of the iMessage contact profile on or off for the project's dedicated lines. Lines in none mode and shared lines never share. Writing the current value changes nothing, so a repeated request needs no Idempotency-Key. The setting does not change any line's resourceVersion. Requires platforms:write bound to the path project."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_SET_IMESSAGE_PROFILE_SHARING, payload, options)

    async def unassign_sms_line_campaign(
        self, input: UnassignSmsLineCampaignInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.Operation]:
        "Unassign SMS line campaign\n\nAny project writer, including a scoped API key, may detach the campaign. The number and campaign remain owned. Requires expectedVersion. Local eligibility is blocked immediately; provider detachment runs asynchronously. If the operation fails, its `error` is the problem of one of these codes: `SMS_CAMPAIGN_PROVIDER_REJECTED`, `SMS_CAMPAIGN_RECONCILIATION_REQUIRED`, `SMS_CAMPAIGN_REVOKED`."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_UNASSIGN_SMS_LINE_CAMPAIGN, payload, options)

    async def unassign_voice_line_profile(
        self, input: UnassignVoiceLineProfileInput, *, options: RequestOptions | None = None
    ) -> RawResponse[None]:
        "Unassign Voice line profile\n\nRemoves a line's explicit override when the resource version matches so the line follows the project default. Profiles and the pstn_voice ability are unchanged. Requires platforms:write bound to the path project."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_UNASSIGN_VOICE_LINE_PROFILE, payload, options)

    async def update_default_voice_profile(
        self, input: UpdateDefaultVoiceProfileInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.VoiceProfile]:
        "Update default Voice profile\n\nPatches the default profile's protocol or mediaEncryption when expectedVersion matches. Omitted fields are preserved. Its server-assigned name is immutable, and directional configuration addresses the profile by the id this resource returns. Requires platforms:write bound to the path project."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_UPDATE_DEFAULT_VOICE_PROFILE, payload, options)

    async def update_voice_profile(
        self, input: UpdateVoiceProfileInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.VoiceProfile]:
        "Update Voice profile\n\nPatches an additional profile's name, protocol, or mediaEncryption when expectedVersion matches. Omitted fields are preserved. The default profile's metadata changes only through PATCH /v1/projects/{projectId}/platforms/voice/profiles/default, so a name, protocol, or mediaEncryption patch addressed to its profileId is refused with 409. Directional configuration is managed through the profile's inbound and outbound endpoints. Requires platforms:write bound to the path project."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_UPDATE_VOICE_PROFILE, payload, options)

    async def update_voice_profile_inbound(
        self, input: UpdateVoiceProfileInboundInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.VoiceProfileInboundConfiguration]:
        "Update Voice inbound configuration\n\nUpdates selected fields of a profile's inbound destination when the shared profile version matches. The profileId may identify the default or an additional profile. At least one of destinationUri or credentials is required. Credential omission preserves destination authentication, null removes it, and an object replaces it atomically. A request whose fields all match what is stored changes nothing and keeps the profile version. Requires platforms:write bound to the path project."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_UPDATE_VOICE_PROFILE_INBOUND, payload, options)

    async def update_voice_profile_outbound_authentication(
        self,
        input: UpdateVoiceProfileOutboundAuthenticationInput,
        *,
        options: RequestOptions | None = None,
    ) -> RawResponse[models.UpdateVoiceProfileOutboundAuthenticationResponse]:
        "Update Voice outbound authentication\n\nChanges a SIP profile's outbound Digest algorithm when expectedVersion matches. The profileId may identify the default or an additional profile. This policy-only change preserves the password, username, and any previous-password grace deadline. SHA-256 is recommended; MD5 is a weaker legacy option. Returns non-secret outbound metadata and the profile version. Requires platforms:write bound to the path project."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(
            _OP_UPDATE_VOICE_PROFILE_OUTBOUND_AUTHENTICATION, payload, options
        )


class AsyncRawProjectsBillingResource:
    def __init__(self, transport: AsyncTransport) -> None:
        self._transport = transport

    async def change_project_subscription_plan(
        self, input: ChangeProjectSubscriptionPlanInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.BillingOperation]:
        "Change a project subscription's plan\n\nChanges the plan one of the project's subscriptions holds, redeeming promotionCode when given. Moving to a higher tier upgrades immediately; moving to a lower tier schedules a downgrade at period end. To leave a paid plan, change to the category's default plan (isDefault: true in listBillingPlans); to cancel a scheduledPlanChange, change to the plan currently held. Returns 202 Accepted with an ADS-0004 operation and a Location header to poll until succeeded or failed; replaying the request returns the same operation. Requires project:manage_billing. An Idempotency-Key header is optional; completed idempotency records are retained for at least 24 hours without sliding on retry."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_CHANGE_PROJECT_SUBSCRIPTION_PLAN, payload, options)

    async def get_billing_plan(
        self, input: GetBillingPlanInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.BillingPlan]:
        "Get a billing plan\n\nReturns a single published billing plan by its id. No authentication is required. Reading the catalog does not change billing."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_GET_BILLING_PLAN, payload, options)

    async def get_project_billing_operation(
        self, input: GetProjectBillingOperationInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.BillingOperation]:
        "Get project billing operation\n\nReturns the authoritative ADS-0004 state of an asynchronous project billing operation. Poll while status is pending or requires_action (honoring Retry-After) until succeeded or failed."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_GET_PROJECT_BILLING_OPERATION, payload, options)

    async def get_project_billing_usage(
        self, input: GetProjectBillingUsageInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.GetProjectBillingUsageResponse]:
        "Get project billing usage\n\nReturns the current billing-period metered usage of each subscription the project holds: its period, accrued cost, and usage per metric. Optionally filter by category. Requires project:read_usage. Does not modify billing."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_GET_PROJECT_BILLING_USAGE, payload, options)

    async def get_project_subscription(
        self, input: GetProjectSubscriptionInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.BillingSubscription]:
        "Get a project subscription\n\nReturns the authoritative live state of one of the project's subscriptions: the summary fields plus active plan terms, overrides, held fixed charges, coupons, billing period, and timeZone. Returns 404 SUBSCRIPTION_NOT_FOUND when the project holds no such subscription. Requires project:read_billing."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_GET_PROJECT_SUBSCRIPTION, payload, options)

    async def list_billing_plans(
        self, input: ListBillingPlansInput | None = None, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ListBillingPlansResponse]:
        "List billing plans\n\nLists published public billing plans. Optionally filter by category. No authentication is required. Reading the catalog does not change billing."
        payload = (input or ListBillingPlansInput()).model_dump(
            mode="json", by_alias=True, exclude_unset=True
        )
        return await self._transport.request(_OP_LIST_BILLING_PLANS, payload, options)

    async def list_project_subscriptions(
        self, input: ListProjectSubscriptionsInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ListProjectSubscriptionsResponse]:
        "List project subscriptions\n\nLists a summary of each subscription the project holds, from low-latency snapshots: the plan held, the feature entitlements in effect, the payer's standing, and a scheduled plan change. For pricing, held fixed charges, coupons, and the billing period, read the subscription by id with getProjectSubscription. Requires project:read_usage."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_LIST_PROJECT_SUBSCRIPTIONS, payload, options)

    async def preview_project_billing_change(
        self, input: PreviewProjectBillingChangeInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.BillingChangePreview]:
        "Preview a project billing change\n\nPreviews a plan change (type: plan_change) or fixed-charge quantity change (type: fixed_charge) on one of the project's subscriptions, named by subscriptionId, returning simulated dueNow, dueLater, upcomingInvoices, and nextCharge. Execute plan changes with changeProjectSubscriptionPlan; fixed-charge units (such as dedicated lines and phone numbers) are purchased or released via their owning product APIs. Including promotionCode requires project:manage_billing. Does not modify billing."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_PREVIEW_PROJECT_BILLING_CHANGE, payload, options)


class AsyncRawProjectsAgentProfileResource:
    def __init__(self, transport: AsyncTransport) -> None:
        self._transport = transport

    async def commit_avatar(
        self, input: CommitAgentProfileAvatarInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.AgentProfile]:
        "Commit agent avatar\n\nCommits an agent avatar previously uploaded through createAgentProfileAvatarUpload. Call this only after the direct multipart upload succeeds, using the uploadId from the same upload session. The service validates the temporary object's Project ownership, size, content type, image bytes, dimensions, encryption, and age before changing the agent profile."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_COMMIT_AGENT_PROFILE_AVATAR, payload, options)

    async def create_avatar_upload(
        self, input: CreateAgentProfileAvatarUploadInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.AgentProfileAvatarUpload]:
        "Create agent avatar upload\n\nCreates a ten-minute, Project-bound presigned S3 POST for a JPEG, PNG, or WebP agent avatar up to 5 MiB. Copy every returned formFields entry into a multipart/form-data request to uploadUrl, append the local file as the final form part, and upload it directly without sending Photon credentials. After the upload succeeds, call commitAgentProfileAvatar with the returned uploadId. Do not cache or log the upload URL or form fields."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(
            _OP_CREATE_AGENT_PROFILE_AVATAR_UPLOAD, payload, options
        )

    async def get(
        self, input: GetAgentProfileInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.AgentProfile]:
        "Get agent profile\n\nReturns the agent profile belonging to the identified project. The profile is project-scoped and is distinct from the authenticated account's personal profile. Use the dedicated avatar operations when uploading or removing an agent avatar."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_GET_AGENT_PROFILE, payload, options)

    async def reset_avatar(
        self, input: ResetAgentProfileAvatarInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.AgentProfile]:
        "Reset agent avatar\n\nReplaces the selected project's agent avatar with the project's default avatar, a generated planet image derived from the project ID, and returns the updated agent profile. The reset does not restore an earlier avatar: a custom avatar it replaces is discarded and must be uploaded and committed again to use it. When the default avatar is already in use, the profile is returned unchanged. This does not change the account's personal profile picture."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_RESET_AGENT_PROFILE_AVATAR, payload, options)

    async def update(
        self, input: UpdateAgentProfileInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.AgentProfile]:
        "Update agent profile\n\nUpdates the supplied firstName and lastName fields in the project's agent profile and returns the updated profile. Avatar upload, commit and reset are separate operations. The caller must be authorized to change configuration for the selected project."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_UPDATE_AGENT_PROFILE, payload, options)


class AsyncRawProjectsResource:
    def __init__(self, transport: AsyncTransport) -> None:
        self._transport = transport
        self.agent_profile = AsyncRawProjectsAgentProfileResource(transport)
        self.billing = AsyncRawProjectsBillingResource(transport)
        self.platforms = AsyncRawProjectsPlatformsResource(transport)

    async def add_space_participant(
        self, input: AddSpaceParticipantInput, *, options: RequestOptions | None = None
    ) -> RawResponse[None]:
        "Add a Space participant\n\nAdds a Project User to a Space that supports participant management. Returns 204 when the User already participates, or an empty 202 when accepted."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_ADD_SPACE_PARTICIPANT, payload, options)

    async def count_messages(
        self, input: CountMessagesInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.CountMessagesResponse]:
        "Count Messages\n\nCounts matching Messages before pagination. Delivery updates do not add Messages; results are eventually consistent."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_COUNT_MESSAGES, payload, options)

    async def count_spaces(
        self, input: CountSpacesInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.SpaceCount]:
        "Count Spaces\n\nCounts distinct Spaces matching the list filters; multiple matching Messages count once. Results are eventually consistent."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_COUNT_SPACES, payload, options)

    async def count_users(
        self, input: CountUsersInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.UserCount]:
        "Count Users\n\nCounts distinct Users matching the list filters, including incoming senders or outgoing recipients selected by Message filters. Results are eventually consistent."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_COUNT_USERS, payload, options)

    async def create_or_get_space(
        self, input: CreateOrGetSpaceInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.PlatformSpace | None]:
        "Create or get a Space\n\nCreates or returns a project Space. When supplied, Idempotency-Key binds the project, platform, unordered initial User IDs, and explicit actorId (when provided) for at least 24 hours after workflow completion; omitting it starts an independent request. Concurrent matching requests join the same operation; conflicting reuse returns 422 immediately, including while in flight. A new email key creates a new thread; direct Spaces and SMS groups converge by participants. Every creation and successful replay requires at least one currently project-owned Agent, or for iMessage a shared-line Agent in a direct Space whose peer has an active Assignment of this project on that line. When actorId is omitted, Photon infers the executing Agent line from the Space participants, selecting the earliest-created project line when multiple lines participate. For iMessage, an existing exact match is reused; otherwise the selected dedicated phone Agent creates the native direct chat or group. Multiple matching native groups return SPACE_AMBIGUOUS; incomplete group membership cannot establish an exact match. Replays return 200 and the current stored Space, with Idempotent-Replayed: true. A timeout does not cancel accepted work: retry the same key and input when Idempotency-Key was supplied; retrying without one starts a new request."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_CREATE_OR_GET_SPACE, payload, options)

    async def create_or_get_user(
        self, input: CreateOrGetUserInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.PlatformUser]:
        "Create or get a User\n\nCreates or reconciles a User by normalized handle. WhatsApp and iMessage phone classification uses line allocation and project ownership; New iMessage email handles start as Human without lookup; existing email identities retain their producer-observed classification and ownership. WhatsApp Business uses project ownership. These three platforms perform no provider profile or enrichment fetch. Shared Agents expose type=shared without ownership IDs; dedicated Agents expose resourceId for this project or pairwise managedBy for another project. Dedicated lines without an active owner are unavailable. SMS retains its existing ownership and phone number enrichment behavior. Email retains domain ownership resolution, lowercase ASCII domains and case-preserved local parts. Dependency failures fail before classification writes. The natural identity is the project path ID, platform, and handle. Retrying after a committed creation whose response was lost returns the same User with 200 rather than replaying 201."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_CREATE_OR_GET_USER, payload, options)

    async def create_project_api_key(
        self, input: CreateProjectApiKeyInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.CreateProjectApiKeyResponse]:
        "Create project API key\n\nCreates a key bound to the selected project using the supplied name, permissions and optional expiry. The secret is returned only in the initial 201 response; idempotent replays within the non-sliding 24-hour Idempotency-Key retention window return 201 with secret set to null and Idempotent-Replayed: true, and a client that lost the first response must recreate the key because other reads never return it. Store it securely. The key is scoped to this project and does not grant account-level access."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_CREATE_PROJECT_API_KEY, payload, options)

    async def create_webhook_destination(
        self, input: CreateWebhookDestinationInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.CreateWebhookDestinationResponse]:
        "Create webhook destination\n\nCreates a webhook destination for the selected project using its URL, payload API version, event selection and other documented settings. The initial 201 response includes the signing secret once, never in destination reads; store it securely for signature verification. Completed Idempotency-Key outcomes are retained for at least 24 hours from completion without extending expiry on retries: a retry with the same optional Idempotency-Key and request body within that window returns 201 with signingSecret set to null and Idempotent-Replayed: true without creating a second destination, and if the initial response is lost you must rotate the signing secret or recreate the destination. The API version must be selectable and selected event types must belong to that version's catalog."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_CREATE_WEBHOOK_DESTINATION, payload, options)

    async def delete(
        self, input: DeleteProjectInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.Project]:
        "Delete project\n\nStarts deletion of the identified project using a credential authorized for project management. Inspect the documented response and use getProjectClosureStatus with the organization and project identifiers to read closure progress. A project API key is not an accepted credential for this operation."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_DELETE_PROJECT, payload, options)

    async def delete_message(
        self, input: DeleteMessageInput, *, options: RequestOptions | None = None
    ) -> RawResponse[None]:
        "Delete a Message\n\nDeletes an outbound Message or withdraws an outbound reaction sent by a Project Agent line. Returns 204 when already deleted, or an empty 202 when accepted for asynchronous execution."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_DELETE_MESSAGE, payload, options)

    async def delete_webhook_destination(
        self, input: DeleteWebhookDestinationInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.WebhookDestination]:
        "Delete webhook destination\n\nDeletes the selected project's destination and returns its stable tombstone. Repeated deletion returns the deletion representation. This operation removes the destination configuration; it is separate from disabling a destination through an update."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_DELETE_WEBHOOK_DESTINATION, payload, options)

    async def download_attachment(
        self, input: DownloadAttachmentInput, *, options: RequestOptions | None = None
    ) -> RawResponse[bytes]:
        "Download attachment\n\nDownloads an Attachment's bytes. If unavailable after ten seconds, returns ATTACHMENT_NOT_READY with Retry-After: 5."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_DOWNLOAD_ATTACHMENT, payload, options)

    async def get(
        self, input: GetProjectInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.Project]:
        "Get project\n\nReturns the identified project's settings for an authorized caller. The credential must be allowed to access that project; possession of an unrelated project's key does not provide access. Missing and deleted projects are reported through the documented error responses."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_GET_PROJECT, payload, options)

    async def get_attachment(
        self, input: GetAttachmentInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.Attachment]:
        "Get attachment\n\nReturns an Attachment's metadata. Use the content endpoint to download its bytes. If its metadata is unavailable after ten seconds, returns ATTACHMENT_NOT_READY with Retry-After: 5."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_GET_ATTACHMENT, payload, options)

    async def get_developer_otel_query_schema(
        self, input: GetDeveloperOtelQuerySchemaInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.GetDeveloperOtelQuerySchemaResponse]:
        "Get the Developer OTel query schema\n\nReturns the logical tables and columns the advanced query endpoint can read, together with the supported SQL capabilities and request limits. Callers, especially agents, should read this schema instead of guessing column names."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_GET_DEVELOPER_OTEL_QUERY_SCHEMA, payload, options)

    async def get_developer_trace(
        self, input: GetDeveloperTraceInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.GetDeveloperTraceResponse]:
        "Get a Developer trace\n\nReturns the complete Project-visible stored OTLP trace without rewriting Span fields or attributes."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_GET_DEVELOPER_TRACE, payload, options)

    async def get_event_query_schema(
        self, input: GetEventQuerySchemaInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.GetEventQuerySchemaResponse]:
        "Get the Events SQL schema\n\nReturns the SQL schema of the change history tables (message_events, space_events, user_events, call_events), supported queries, and limits for the selected API version."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_GET_EVENT_QUERY_SCHEMA, payload, options)

    async def get_message(
        self, input: GetMessageInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.PlatformMessage | None]:
        "Get a Message\n\nReturns one stored Message by canonical Photon Message ID on any supported contract platform. The globally unique Message ID is resolved within the authorized Project. Unsupported platform Messages are outside this collection and return MESSAGE_NOT_FOUND."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_GET_MESSAGE, payload, options)

    async def get_project_api_key(
        self, input: GetProjectApiKeyInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ApiKey]:
        "Get project API key\n\nReturns the identified key on the selected project. Revoked and expired keys are returned too: revokedAt and expiresAt tell them apart from a live key. The response contains key metadata and permissions, never the secret value."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_GET_PROJECT_API_KEY, payload, options)

    async def get_space(
        self, input: GetSpaceInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.PlatformSpace | None]:
        "Get a Space\n\nReturns one stored Space by canonical Photon Space ID. A Space of a kind its platform does not support returns OPERATION_UNAVAILABLE."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_GET_SPACE, payload, options)

    async def get_space_participant(
        self, input: GetSpaceParticipantInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.PlatformUser | None]:
        "Get a Space participant\n\nReturns one User participating in the Space. Returns SPACE_NOT_FOUND when the Space does not exist, PARTICIPANT_NOT_FOUND when the User is not a participant in this Space, or USER_NOT_FOUND when the participant's User record cannot be read."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_GET_SPACE_PARTICIPANT, payload, options)

    async def get_user(
        self, input: GetUserInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.PlatformUser | None]:
        "Get an User\n\nReturns one User after refreshing its Human or Agent classification and project ownership where supported. iMessage email identities retain their producer-observed classification and ownership because no current email ownership lookup is available. WhatsApp, WhatsApp Business and iMessage perform no provider fetch; only SMS Human classifications perform a phone number lookup. Current-project Agents expose resourceId; external-project Agents expose only pairwise managedBy. Conditional response evaluation uses the post-reconciliation representation. Stored reads use each platform definition; projection requires adapter support."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_GET_USER, payload, options)

    async def get_webhook_destination(
        self, input: GetWebhookDestinationInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.WebhookDestination]:
        "Get webhook destination\n\nReturns the configuration of one webhook destination belonging to the selected project. Missing or deleted destinations are reported as errors. This read does not disclose the signing secret returned when the destination or a secret rotation was created."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_GET_WEBHOOK_DESTINATION, payload, options)

    async def get_webhook_event_schema(
        self, input: GetWebhookEventSchemaInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.WebhookEventSchema]:
        "Get webhook event schema\n\nReturns the published reader JSON Schema for eventType in the requested webhook apiVersion. Use it to interpret events for that exact payload version. The response media type is application/schema+json; an authorized conditional request may return 304 without a body. Unsupported event/version combinations are rejected."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_GET_WEBHOOK_EVENT_SCHEMA, payload, options)

    async def list_attachments(
        self, input: ListAttachmentsInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.AttachmentPage]:
        "List attachments\n\nLists the Project's Attachment metadata, with optional time filters. An Attachment can be absent until its upload finishes, which advances its updatedAt; follow changes with updatedSince."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_LIST_ATTACHMENTS, payload, options)

    async def list_developer_otel_logs(
        self, input: ListDeveloperOtelLogsInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ListDeveloperOtelLogsResponse]:
        "List Developer OTel log records\n\nReturns Project-visible Developer LogRecords in Timestamp, TraceId, SpanId descending order; records that tie on all three keep the same order on every call. The from/to range uses RFC 3339 timestamps at millisecond precision. To read the next page, send nextPageToken as pageToken with the same range and filters, until a response has no nextPageToken."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_LIST_DEVELOPER_OTEL_LOGS, payload, options)

    async def list_developer_traces(
        self, input: ListDeveloperTracesInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ListDeveloperTracesResponse]:
        "List Developer traces\n\nReturns root Span summaries in Timestamp and TraceId descending order. The from/to range uses RFC 3339 timestamps at millisecond precision. To read the next page, send nextPageToken as pageToken with the same range and filters, until a response has no nextPageToken."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_LIST_DEVELOPER_TRACES, payload, options)

    async def list_messages(
        self, input: ListMessagesInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.MessagePage]:
        "List Messages\n\nLists the Project's Messages, with optional resource, conversation, soft-delete, and time filters. Results are eventually consistent."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_LIST_MESSAGES, payload, options)

    async def list_project_api_keys(
        self, input: ListProjectApiKeysInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ListProjectApiKeysResponse]:
        "List project API keys\n\nLists the API keys on the selected project, ordered newest first. Revoked keys are not listed; expired keys stay listed until they are revoked. Entries contain key metadata and permissions, never secret values. Use the returned identifiers to manage an existing key; lost secrets cannot be recovered through this operation."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_LIST_PROJECT_API_KEYS, payload, options)

    async def list_spaces(
        self, input: ListSpacesInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.SpacePage]:
        "List Spaces\n\nLists the Project's stored Spaces, with optional participant and Message filters. Results are eventually consistent."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_LIST_SPACES, payload, options)

    async def list_users(
        self, input: ListUsersInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.UserPage]:
        "List Users\n\nLists stored Users without refreshing their classification; use Get User for current details. Message filters select incoming senders or outgoing recipients, excluding the Message's own endpoint."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_LIST_USERS, payload, options)

    async def list_webhook_api_versions(
        self, input: ListWebhookApiVersionsInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ListWebhookApiVersionsResponse]:
        "List webhook API versions\n\nLists the published webhook payload API versions and their lifecycle metadata. The list is the same for every project. Use the selectable indicator when choosing a version for a destination. These payload dates are separate from SDK package versions. An authorized conditional request may return 304 without a response body."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_LIST_WEBHOOK_API_VERSIONS, payload, options)

    async def list_webhook_destinations(
        self, input: ListWebhookDestinationsInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.WebhookDestinationPage]:
        "List webhook destinations\n\nReturns a cursor-paginated page of active webhook destinations configured for the selected project. Use pageSize and pageToken to navigate it. The listing returns destination configuration, never signing secrets."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_LIST_WEBHOOK_DESTINATIONS, payload, options)

    async def list_webhook_egress_addresses(
        self, input: ListWebhookEgressAddressesInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ListWebhookEgressAddressesResponse]:
        "List webhook egress addresses\n\nReturns the public network addresses from which this environment sends webhook deliveries. Use this information when configuring the receiving system's network allowlist. The result is environment-specific and does not describe the API service's ingress addresses."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_LIST_WEBHOOK_EGRESS_ADDRESSES, payload, options)

    async def list_webhook_event_types(
        self, input: ListWebhookEventTypesInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ListWebhookEventTypesResponse]:
        "List webhook event types\n\nLists the webhook event types available in the requested apiVersion, including their descriptions, audiences and reader-schema URLs. Use this versioned catalog when selecting a destination's enabledEvents. The response may include version-retirement information; an authorized conditional request can return 304 without a body."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_LIST_WEBHOOK_EVENT_TYPES, payload, options)

    async def mark_space_read(
        self, input: MarkSpaceReadInput, *, options: RequestOptions | None = None
    ) -> RawResponse[None]:
        "Mark a Space as read\n\nMarks a Space as read on platforms that support conversation-level read receipts. Returns 204 when no unread change remains, or an empty 202 when accepted; success is reported as space.reads.updated, failure as space.read.failed."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_MARK_SPACE_READ, payload, options)

    async def query_developer_otel(
        self, input: QueryDeveloperOtelInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.QueryDeveloperOtelResponse]:
        "Query Developer OTel data\n\nExecutes one parameterized, read-only ClickHouse SELECT statement against the current Project's telemetry tables (otel_logs, otel_traces) and hourly rollup views (otel_request_hours, otel_delivery_duration_hours, otel_delivery_count_hours), plus the cluster-wide otel_rollup_hours completion watermark view. Supports non-recursive CTEs, subqueries, JOINs, and UNION; SELECT without FROM remains disabled, as do GLOBAL, ASOF, and PASTE JOIN. Every tenant source is subject to the authorized Project's Row Policies; otel_rollup_hours carries no tenant data. This advanced endpoint supplements the basic resource endpoints."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_QUERY_DEVELOPER_OTEL, payload, options)

    async def query_events(
        self, input: QueryEventsInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.QueryEventsResponse]:
        "Query events\n\nRuns one read-only ClickHouse SQL SELECT statement over the Project's message_events, space_events, user_events, call_events tables, at most 65536 UTF-8 bytes. Get the SQL schema for supported columns, capabilities, and limits.\n\nparameters holds the values for the {name:Type} placeholders in sql, keyed by name and passed as strings. Placeholders take scalar types only, so pass a list as one delimited string. At most 64 parameters and 32768 UTF-8 bytes in total."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_QUERY_EVENTS, payload, options)

    async def remove_space_participant(
        self, input: RemoveSpaceParticipantInput, *, options: RequestOptions | None = None
    ) -> RawResponse[None]:
        "Remove a Space participant\n\nRemoves a participant User from a Space that supports participant management, or leaves the group when userId is the Agent line itself. Returns 204 when the User is already absent, or an empty 202 when accepted."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_REMOVE_SPACE_PARTICIPANT, payload, options)

    async def retry_webhook_delivery(
        self, input: RetryWebhookDeliveryInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.RetryWebhookDeliveryResponse]:
        "Retry webhook delivery\n\nRequests an immediate attempt of the selected delivery if it is still the waiting head for its destination and event type. This overrides the current backoff, including Retry-After, once. It preserves event identity and the retry budget. Delivered, active, disabled and dead-lettered deliveries cannot be retried. A 202 acknowledges the wake-up, not successful delivery."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_RETRY_WEBHOOK_DELIVERY, payload, options)

    async def revoke_project_api_key(
        self, input: RevokeProjectApiKeyInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ApiKey]:
        "Revoke project API key\n\nRevokes the identified key on the selected project and returns its revoked metadata. Repeating the deletion returns the same revokedAt value. This operation does not rotate the key or return a replacement secret. A key whose managedBy is set is revoked only by that service and returns 409 API_KEY_MANAGED."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_REVOKE_PROJECT_API_KEY, payload, options)

    async def rotate_webhook_signing_secret(
        self, input: RotateWebhookSigningSecretInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.RotateWebhookSigningSecretResponse]:
        "Rotate webhook signing secret\n\nRotates the signing secret for the selected project's webhook destination and returns the new secret once. The optional overlapSeconds controls the requested overlap with the previous secret according to the documented request constraints. Store the new secret securely and update the receiver's signature verification configuration; destination reads never return it. Completed Idempotency-Key outcomes are retained for at least 24 hours from completion without extending expiry on retries: a retry with the same optional Idempotency-Key and request body within that window returns 200 with signingSecret set to null and Idempotent-Replayed: true without rotating again, and if the initial response is lost you must rotate the secret again with a new key."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_ROTATE_WEBHOOK_SIGNING_SECRET, payload, options)

    async def send_message(
        self, input: SendMessageInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.SentMessage]:
        "Send a Message\n\nSends SMS, email, WhatsApp Personal, WhatsApp Business, iMessage, or Telegram text and image messages. A shared iMessage line sends only in direct Spaces, only to a peer with an active Assignment who has messaged it since that Assignment. SMS and MMS require current Platforms authorization for the sender and every recipient; campaign eligibility is required unless every recipient is in-network. Accepts an optional Idempotency-Key scoped to the Project and sendMessage operation, retaining deduplication records for at least 24 hours; omitting it sends a new Message."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_SEND_MESSAGE, payload, options)

    async def update(
        self, input: UpdateProjectInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.Project]:
        "Update project\n\nUpdates the identified project's name, slug, or both, and returns the updated project; an omitted field keeps its value. A slug is checked as createProject checks one: 422 for its shape, 400 INVALID_ARGUMENT when reserved, 409 SLUG_TAKEN when another live project holds it. The old slug is freed at once and does not redirect. Use an authorized account or organization service-identity credential; a project API key is not accepted."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_UPDATE_PROJECT, payload, options)

    async def update_project_api_key(
        self, input: UpdateProjectApiKeyInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ApiKey]:
        "Update project API key\n\nRenames the identified project key, replaces its permission list, or both, and returns the updated metadata. A supplied permission list replaces the whole list. Sending the name and permissions the key already has leaves it unchanged. This request does not create a new secret or change the key's expiry or project binding. A key whose managedBy is set is changed only by that service and returns 409 API_KEY_MANAGED."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_UPDATE_PROJECT_API_KEY, payload, options)

    async def update_space(
        self, input: UpdateSpaceInput, *, options: RequestOptions | None = None
    ) -> RawResponse[None]:
        "Update a Space\n\nUpdates Space metadata (name, avatar, or background) on a supported Space kind. Returns an empty 202 when accepted; subscribe to space.updated and space.update.failed for the outcome."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_UPDATE_SPACE, payload, options)

    async def update_webhook_destination(
        self, input: UpdateWebhookDestinationInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.WebhookDestination]:
        "Update webhook destination\n\nUpdates the supplied URL, name, description, status or enabledEvents fields on a project's webhook destination and returns its updated configuration. The payload API version is not a mutable field in this request. Event selections are checked against the destination's versioned catalog; signing-secret rotation is a separate operation."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_UPDATE_WEBHOOK_DESTINATION, payload, options)

    async def upload_attachment(
        self, input: UploadAttachmentInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.Attachment]:
        "Upload attachment\n\nUploads a file and returns its Attachment once ready to download. When supplied, Idempotency-Key deduplicates uploads within the Project over the declared metadata and file bytes, retaining completed records for at least 24 hours; omitting it starts an independent upload."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True, exclude={"body"})
        payload["body"] = input.body
        return await self._transport.request(_OP_UPLOAD_ATTACHMENT, payload, options)


class AsyncRawAccountResource:
    def __init__(self, transport: AsyncTransport) -> None:
        self._transport = transport

    async def commit_profile_picture(
        self, input: CommitAccountProfilePictureInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.Account]:
        "Commit profile picture\n\nCommits a profile picture previously uploaded through createAccountProfilePictureUpload. Call this only after the direct multipart upload succeeds, using the uploadId from the same upload session. The service validates the temporary object's ownership, size, content type, image bytes, dimensions, encryption, and age before changing the Account."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_COMMIT_ACCOUNT_PROFILE_PICTURE, payload, options)

    async def create_account_service_key(
        self, input: CreateAccountServiceKeyInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.CreateAccountServiceKeyResponse]:
        "Create Account Service Key\n\nCreates a service key for the authenticated account with the supplied name and optional expiresAt. Returns 201 with key metadata and a one-time credential on creation; store the credential securely because a replay with the same Idempotency-Key returns secret set to null, the listing endpoint never returns credentials, and a client that lost the first response—including when the initial request times out on the server after the key commits—must revoke or recreate the credential. Completed Idempotency-Key outcomes are retained for 24 hours from completion without sliding on retries. A same-key retry sent after the key's own expiresAt has passed returns 400 instead of the replayed 201, because expiresAt is validated before execution. These credentials act as the account and must not be distributed as project-scoped keys."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_CREATE_ACCOUNT_SERVICE_KEY, payload, options)

    async def create_profile_picture_upload(
        self,
        input: CreateAccountProfilePictureUploadInput,
        *,
        options: RequestOptions | None = None,
    ) -> RawResponse[models.ProfilePictureUpload]:
        "Create profile picture upload\n\nCreates a ten-minute, Account-bound presigned S3 POST for a JPEG, PNG, or WebP profile picture up to 5 MiB. Copy every returned formFields entry into a multipart/form-data request to uploadUrl, append the local file as the final form part, and upload it directly without sending Photon credentials. After the upload succeeds, call commitAccountProfilePicture with the returned uploadId. Do not cache or log the upload URL or form fields."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(
            _OP_CREATE_ACCOUNT_PROFILE_PICTURE_UPLOAD, payload, options
        )

    async def delete(
        self, input: DeleteAccountInput | None = None, *, options: RequestOptions | None = None
    ) -> RawResponse[models.Account]:
        "Delete account\n\nDeletes the authenticated account and returns its account tombstone. The operation is rejected while the account still owns organizations; transfer or close those organizations before retrying. This endpoint acts on the caller's account and does not accept another account's identifier."
        payload = (input or DeleteAccountInput()).model_dump(
            mode="json", by_alias=True, exclude_unset=True
        )
        return await self._transport.request(_OP_DELETE_ACCOUNT, payload, options)

    async def get(
        self, input: GetAccountInput | None = None, *, options: RequestOptions | None = None
    ) -> RawResponse[models.Account]:
        "Get account\n\nReturns the profile of the authenticated account. The account is selected from the credential rather than a request parameter. A missing or deleted account is reported as an error instead of an empty profile."
        payload = (input or GetAccountInput()).model_dump(
            mode="json", by_alias=True, exclude_unset=True
        )
        return await self._transport.request(_OP_GET_ACCOUNT, payload, options)

    async def get_oauth_grant(
        self, input: GetOAuthGrantInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.OAuthGrant]:
        "Get OAuth grant\n\nReturns one of the authenticated user's active grants. A revoked grant answers 404."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_GET_OAUTH_GRANT, payload, options)

    async def list_account_service_keys(
        self,
        input: ListAccountServiceKeysInput | None = None,
        *,
        options: RequestOptions | None = None,
    ) -> RawResponse[models.ListAccountServiceKeysResponse]:
        "List Account Service Keys\n\nReturns metadata for the authenticated account's unrevoked service keys, including expired keys, ordered newest first. Secret values are not returned; a key's credential is disclosed only when that key is created."
        payload = (input or ListAccountServiceKeysInput()).model_dump(
            mode="json", by_alias=True, exclude_unset=True
        )
        return await self._transport.request(_OP_LIST_ACCOUNT_SERVICE_KEYS, payload, options)

    async def list_oauth_grants(
        self, input: ListOAuthGrantsInput | None = None, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ListOAuthGrantsResponse]:
        "List OAuth grants\n\nLists the applications the authenticated user has connected: one grant per connection, each to one organization and to all or selected projects."
        payload = (input or ListOAuthGrantsInput()).model_dump(
            mode="json", by_alias=True, exclude_unset=True
        )
        return await self._transport.request(_OP_LIST_OAUTH_GRANTS, payload, options)

    async def reset_profile_picture(
        self,
        input: ResetAccountProfilePictureInput | None = None,
        *,
        options: RequestOptions | None = None,
    ) -> RawResponse[models.Account]:
        "Remove profile picture\n\nRemoves the authenticated account's custom profile picture and returns the account using its default picture. This operation does not upload a replacement; use the upload-and-commit operations when setting a new custom picture."
        payload = (input or ResetAccountProfilePictureInput()).model_dump(
            mode="json", by_alias=True, exclude_unset=True
        )
        return await self._transport.request(_OP_RESET_ACCOUNT_PROFILE_PICTURE, payload, options)

    async def revoke_account_service_key(
        self, input: RevokeAccountServiceKeyInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.RevokeAccountServiceKeyResponse]:
        "Revoke Account Service Key\n\nRevokes the account-owned service key identified by serviceKeyId and returns its revoked metadata. Repeating the revocation is stable. Revocation changes the credential's validity; it does not create a replacement key."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_REVOKE_ACCOUNT_SERVICE_KEY, payload, options)

    async def revoke_oauth_grant(
        self, input: RevokeOAuthGrantInput, *, options: RequestOptions | None = None
    ) -> RawResponse[None]:
        "Revoke OAuth grant\n\nRevokes one grant. Its tokens stop working at once and its refresh token ends; other grants of the same application are untouched. Safe to repeat."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_REVOKE_OAUTH_GRANT, payload, options)

    async def update(
        self, input: UpdateAccountInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.Account]:
        "Update account\n\nUpdates the supplied firstName and lastName fields on the authenticated account and returns the updated profile. Only the documented profile fields can be changed through this endpoint; profile-picture uploads and phone-number verification use their dedicated operations."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_UPDATE_ACCOUNT, payload, options)

    async def update_oauth_grant(
        self, input: UpdateOAuthGrantInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.OAuthGrant]:
        "Update OAuth grant projects\n\nReplaces the projects a grant covers. Takes effect on the application's next request."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_UPDATE_OAUTH_GRANT, payload, options)


class AsyncRawAuthDeviceResource:
    def __init__(self, transport: AsyncTransport) -> None:
        self._transport = transport

    async def authorize(
        self, input: DeviceAuthorizeInput | None = None, *, options: RequestOptions | None = None
    ) -> RawResponse[models.DeviceAuthorizeResponse]:
        "Start device authorization\n\nStarts the device authorization flow for a CLI or another device without a browser. Show the verification URL and user code, then poll the token endpoint at the returned interval. No request fields are required; any supplied body is ignored."
        payload = (input or DeviceAuthorizeInput()).model_dump(
            mode="json", by_alias=True, exclude_unset=True
        )
        return await self._transport.request(_OP_DEVICE_AUTHORIZE, payload, options)

    async def token(
        self, input: DeviceTokenInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.DeviceTokenResponse]:
        "Exchange device code or refresh token\n\nExchanges an authorized device code or a refresh token for an access token and rotating refresh token. Accepts JSON and form-encoded bodies. While polling, wait at least interval seconds and increase the interval on slow_down. Store the new refresh token after every successful grant.\n\nThis SDK method sends uncompressed JSON (application/json). Other request formats described above apply to direct HTTP requests."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_DEVICE_TOKEN, payload, options)


class AsyncRawAuthResource:
    def __init__(self, transport: AsyncTransport) -> None:
        self._transport = transport
        self.device = AsyncRawAuthDeviceResource(transport)

    async def create_organization_sso_portal_link(
        self, input: CreateOrganizationSsoPortalLinkInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.CreateOrganizationSsoPortalLinkResponse]:
        "Create organization setup portal link\n\nReturns an organization setup portal URL. Supply returnTo and optionally intent, either sso or domain_verification; sso is the default. Open the returned URL to complete the selected setup flow."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(
            _OP_CREATE_ORGANIZATION_SSO_PORTAL_LINK, payload, options
        )

    async def disable_organization_sso(
        self, input: DisableOrganizationSsoInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.OrganizationSsoConfiguration]:
        "Disable organization SSO\n\nDeletes the provider connection, releases the SSO requirement once the connection is gone, then unbinds the chosen domains. Retry with the same Idempotency-Key to resume or await the same run; completed outcomes are retained for a non-sliding 24-hour window."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_DISABLE_ORGANIZATION_SSO, payload, options)

    async def get_organization_connection_status(
        self, input: GetOrganizationConnectionStatusInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.OrganizationConnectionStatus]:
        "Get organization connection status\n\nRequires current human organization membership. Synchronization status does not attest SSO configuration or completed authorization."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(
            _OP_GET_ORGANIZATION_CONNECTION_STATUS, payload, options
        )

    async def get_organization_sso_configuration(
        self, input: GetOrganizationSsoConfigurationInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.OrganizationSsoConfiguration]:
        "Get organization SSO configuration\n\nReturns the selected organization’s SSO connection state, configuration version, and desired and effective policy settings. Read policySyncStatus alongside the enforcement fields to distinguish requested settings from synchronized settings."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(
            _OP_GET_ORGANIZATION_SSO_CONFIGURATION, payload, options
        )

    async def list_oauth_scopes(
        self, input: ListOAuthScopesInput | None = None, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ListOAuthScopesResponse]:
        "List OAuth scopes\n\nLists the business permissions available to OAuth applications."
        payload = (input or ListOAuthScopesInput()).model_dump(
            mode="json", by_alias=True, exclude_unset=True
        )
        return await self._transport.request(_OP_LIST_OAUTH_SCOPES, payload, options)

    async def refresh_organization_sso_connection(
        self, input: RefreshOrganizationSsoConnectionInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.OrganizationSsoConfiguration]:
        "Refresh organization SSO connection\n\nRefreshes the selected organization’s SSO connection and returns its current connection state, configuration version and policy synchronization status. This operation takes no request body."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(
            _OP_REFRESH_ORGANIZATION_SSO_CONNECTION, payload, options
        )

    async def retry_organization_connection_sync(
        self, input: RetryOrganizationConnectionSyncInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.OrganizationConnectionStatus]:
        "Retry organization connection sync\n\nReconciles existing local intent. Takes no body and cannot change membership, roles or authentication policy."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(
            _OP_RETRY_ORGANIZATION_CONNECTION_SYNC, payload, options
        )

    async def update_organization_sso_policy(
        self, input: UpdateOrganizationSsoPolicyInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.OrganizationSsoConfiguration]:
        "Update organization SSO policy\n\nUpdates whether SSO can admit new members automatically using ssoJitEnabled and the current expectedVersion. Returns the organization’s SSO configuration and policy synchronization status; a successful response does not mean every desired policy setting has finished synchronizing."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_UPDATE_ORGANIZATION_SSO_POLICY, payload, options)


class AsyncRawSystemResource:
    def __init__(self, transport: AsyncTransport) -> None:
        self._transport = transport

    async def get_event_type_schema(
        self, input: GetEventTypeSchemaInput, *, options: RequestOptions | None = None
    ) -> RawResponse[models.WebhookEventSchema]:
        "Get an event type's reader schema\n\nReturns the reader JSON Schema for an event and payload date. When apiVersion is omitted, the catalog selects its default document date. A matching If-None-Match returns 304 without a body."
        payload = input.model_dump(mode="json", by_alias=True, exclude_unset=True)
        return await self._transport.request(_OP_GET_EVENT_TYPE_SCHEMA, payload, options)

    async def list_event_types(
        self, input: ListEventTypesInput | None = None, *, options: RequestOptions | None = None
    ) -> RawResponse[models.ListEventTypesResponse]:
        "List event types\n\nLists the events for the selected payload date; GET /v1/event-types/{eventType}/schema returns each one's reader schema. When apiVersion is omitted, the catalog selects its default document date. Photon-Version selects the HTTP response contract independently. A matching If-None-Match returns 304 without a body."
        payload = (input or ListEventTypesInput()).model_dump(
            mode="json", by_alias=True, exclude_unset=True
        )
        return await self._transport.request(_OP_LIST_EVENT_TYPES, payload, options)


class AsyncOrganizationsProjectsResource:
    def __init__(self, transport: AsyncTransport) -> None:
        self._raw_resource = AsyncRawOrganizationsProjectsResource(transport)

    async def check_project_slug_availability(
        self, input: CheckProjectSlugAvailabilityInput, *, options: RequestOptions | None = None
    ) -> models.CheckProjectSlugAvailabilityResponse:
        "Check project slug availability\n\nReports whether createProject or updateProject would accept `slug` right now. Advisory: only the write itself takes the slug, so a caller must still handle SLUG_TAKEN. A slug they would refuse on shape, including one under 3 characters, is rejected with 422; a reserved slug and one a live project holds answer `available: false` with a reason. A deleted project's slug is available. A caller without a slug of its own omits it from createProject instead."
        return (
            await self._raw_resource.check_project_slug_availability(input, options=options)
        ).data

    async def count(
        self, input: CountProjectsInput, *, options: RequestOptions | None = None
    ) -> models.ProjectCount:
        "Count projects\n\nCounts the projects the same filter would list. The count is read from the primary, so it is authoritative rather than replica-lagged."
        return (await self._raw_resource.count(input, options=options)).data

    async def create(
        self, input: CreateProjectInput, *, options: RequestOptions | None = None
    ) -> models.Project:
        "Create project\n\nCreates in the authorized organization. In addition to account credentials, explicitly granted Service Identity API keys and M2M tokens may create projects. Project API keys cannot create projects. Caller identity and credential evidence come only from the trusted authorization context. The slug is optional: without one, it is derived from name, with a short suffix when that is taken. A sent slug is stored exactly as sent, must be 3 to 63 lowercase ASCII alphanumerics separated by single hyphens, and cannot be reserved or held by another live project. Either way it is globally unique among live projects, and updateProject can change it later. Completed Idempotency-Key outcomes are retained for a non-sliding 24-hour window."
        return (await self._raw_resource.create(input, options=options)).data

    async def get_project_closure_status(
        self, input: GetProjectClosureStatusInput, *, options: RequestOptions | None = None
    ) -> models.GetProjectClosureStatusResponse:
        "Get project closure status\n\nReturns closure progress for projectId within organizationId, including deletionOperationId, domain progress and ready. This read operation does not initiate deletion."
        return (await self._raw_resource.get_project_closure_status(input, options=options)).data

    async def list(
        self, input: ListProjectsInput, *, options: RequestOptions | None = None
    ) -> models.ProjectPage:
        "List projects\n\nReturns a cursor-paginated page of the active projects in organizationId. Filter using query and the documented creation-time bounds, and navigate with pageSize and pageToken. Project roles are not returned and role is not a supported filter."
        return (await self._raw_resource.list(input, options=options)).data


class AsyncOrganizationsBillingResource:
    def __init__(self, transport: AsyncTransport) -> None:
        self._raw_resource = AsyncRawOrganizationsBillingResource(transport)

    async def create_organization_invoice_payment_session(
        self,
        input: CreateOrganizationInvoicePaymentSessionInput,
        *,
        options: RequestOptions | None = None,
    ) -> models.BillingHostedSession:
        "Create an invoice payment session\n\nCreates a hosted payment session URL for an unpaid invoice (or an authentication URL when a payment awaits customer 3DS confirmation). Pass {} to use the default return URL, or { returnUrl } to override it. Direct the customer to the returned url to complete payment."
        return (
            await self._raw_resource.create_organization_invoice_payment_session(
                input, options=options
            )
        ).data

    async def create_organization_payment_method_session(
        self,
        input: CreateOrganizationPaymentMethodSessionInput,
        *,
        options: RequestOptions | None = None,
    ) -> models.BillingHostedSession:
        "Create payment method setup session\n\nCreates a hosted payment-method setup session URL for adding or replacing the organization's card (no request body; redirect target is configured on the payment connection). Direct the customer to url, then check getOrganizationPaymentMethod to verify capture. Supply an optional Idempotency-Key header for safe retries."
        return (
            await self._raw_resource.create_organization_payment_method_session(
                input, options=options
            )
        ).data

    async def get_organization_billing_account(
        self, input: GetOrganizationBillingAccountInput, *, options: RequestOptions | None = None
    ) -> models.OrganizationBillingAccount:
        "Get organization billing account\n\nReturns the organization's commercial billing account status: collectionMethod (charge_automatically or send_invoice), enterprise invoice agreement terms when applicable, dunning standing, purchaseEligibility, and billing timeZone. Does not modify billing."
        return (
            await self._raw_resource.get_organization_billing_account(input, options=options)
        ).data

    async def get_organization_billing_contact(
        self, input: GetOrganizationBillingContactInput, *, options: RequestOptions | None = None
    ) -> models.BillingContact:
        "Get organization billing email recipients\n\nReturns the organization's configured billing email recipients and currently resolved email addresses. Defaults to the organization Owner when unset."
        return (
            await self._raw_resource.get_organization_billing_contact(input, options=options)
        ).data

    async def get_organization_billing_current_period(
        self,
        input: GetOrganizationBillingCurrentPeriodInput,
        *,
        options: RequestOptions | None = None,
    ) -> models.OrganizationBillingPeriod:
        "Get organization current billing period\n\nReturns current open billing-period charges for send_invoice organizations. Returns 404 BILLING_PERIOD_NOT_FOUND when the organization uses charge_automatically or its subscriptions do not yet share a consolidated billing period. Check getOrganizationBillingAccount for collectionMethod. Does not change billing."
        return (
            await self._raw_resource.get_organization_billing_current_period(input, options=options)
        ).data

    async def get_organization_billing_details(
        self, input: GetOrganizationBillingDetailsInput, *, options: RequestOptions | None = None
    ) -> models.BillingDetails:
        "Get organization billing details\n\nReturns the organization's invoice billing details (legal name, registration number, tax ID, address, and contact) printed under Bill to on future invoices. Unset fields are null."
        return (
            await self._raw_resource.get_organization_billing_details(input, options=options)
        ).data

    async def get_organization_billing_operation(
        self, input: GetOrganizationBillingOperationInput, *, options: RequestOptions | None = None
    ) -> models.BillingOperation:
        "Get organization billing operation\n\nReturns the authoritative ADS-0004 state of an asynchronous organization billing operation (such as a one-off invoice or organization fixed-charge change). Poll while status is pending or requires_action (honoring Retry-After) until succeeded or failed."
        return (
            await self._raw_resource.get_organization_billing_operation(input, options=options)
        ).data

    async def get_organization_credit(
        self, input: GetOrganizationCreditInput, *, options: RequestOptions | None = None
    ) -> models.OrganizationBillingCredit:
        "Get organization credit\n\nReturns the organization's available credit balance across credit notes, credit grants, and prepayments. Automatically offsets future subscription invoices. Does not change credit."
        return (await self._raw_resource.get_organization_credit(input, options=options)).data

    async def get_organization_invoice(
        self, input: GetOrganizationInvoiceInput, *, options: RequestOptions | None = None
    ) -> models.BillingInvoice:
        "Get an organization invoice\n\nReturns a single invoice belonging to the selected organization. Does not make a payment."
        return (await self._raw_resource.get_organization_invoice(input, options=options)).data

    async def get_organization_payment_method(
        self, input: GetOrganizationPaymentMethodInput, *, options: RequestOptions | None = None
    ) -> models.OrganizationBillingPaymentMethod:
        "Get organization payment method\n\nReturns whether the selected organization has a default card on file and its non-sensitive card metadata. For collectionMethod, enterprise contract terms, standing, and purchase eligibility, call getOrganizationBillingAccount."
        return (
            await self._raw_resource.get_organization_payment_method(input, options=options)
        ).data

    async def get_organization_subscription(
        self, input: GetOrganizationSubscriptionInput, *, options: RequestOptions | None = None
    ) -> models.BillingSubscription:
        "Get organization subscription\n\nReturns authoritative live state for the organization's own subscription, including plan details, overrides, held fixed charges, coupons, billing period, scheduled plan changes, and timeZone. Returns 404 SUBSCRIPTION_NOT_FOUND when the organization holds no subscription. Does not change plans."
        return (await self._raw_resource.get_organization_subscription(input, options=options)).data

    async def list_organization_credit_transactions(
        self,
        input: ListOrganizationCreditTransactionsInput,
        *,
        options: RequestOptions | None = None,
    ) -> models.ListOrganizationCreditTransactionsResponse:
        "List organization credit transactions\n\nLists the organization's credit balance transactions, newest first, including credit notes issued, credit grants, invoice applications, restorations, and voids. Pass nextPageToken as pageToken to paginate. The ledger is append-only and read as a list: a transaction has no id and no route of its own, and a transaction recorded between two page reads can repeat the last row of the earlier page."
        return (
            await self._raw_resource.list_organization_credit_transactions(input, options=options)
        ).data

    async def list_organization_invoices(
        self, input: ListOrganizationInvoicesInput, *, options: RequestOptions | None = None
    ) -> models.ListOrganizationInvoicesResponse:
        "List organization invoices\n\nLists the organization's invoices, newest first, leaving out those that charge nothing. One not yet issued has status draft. Pass subject to filter to the organization or a single project, and nextPageToken as pageToken to paginate. Does not make a payment."
        return (await self._raw_resource.list_organization_invoices(input, options=options)).data

    async def list_organization_payment_actions(
        self, input: ListOrganizationPaymentActionsInput, *, options: RequestOptions | None = None
    ) -> models.ListOrganizationPaymentActionsResponse:
        "List organization payment actions\n\nReturns the selected organization's payments waiting on the customer's authentication (3DS), newest first, with what each pays for: a pending plan change, fixed-charge increase or one-off invoice, or an invoice such as a renewal. A plan change is not invoiced until it is paid, so its payment has no invoice number yet. Pass subject to list only the payments for the organization itself or one of its projects, and nextPageToken as pageToken to paginate. Pay an invoice to complete its payment; listing makes no payment."
        return (
            await self._raw_resource.list_organization_payment_actions(input, options=options)
        ).data

    async def preview_organization_billing_change(
        self, input: PreviewOrganizationBillingChangeInput, *, options: RequestOptions | None = None
    ) -> models.BillingChangePreview:
        "Preview an organization billing change\n\nPreviews a fixed-charge quantity change on the organization's own subscription (such as SSO or 10DLC), returning simulated dueNow, dueLater, upcomingInvoices, and nextCharge. Actual fixed-charge units are purchased or released via their owning product APIs. Including promotionCode requires billing:manage. Does not change billing."
        return (
            await self._raw_resource.preview_organization_billing_change(input, options=options)
        ).data

    async def set_organization_billing_contact(
        self, input: SetOrganizationBillingContactInput, *, options: RequestOptions | None = None
    ) -> models.BillingContact:
        "Set organization billing email recipients\n\nReplaces the organization's billing email recipients. Each item is discriminated by type (account or email). Pass an empty list to restore the default (the Owner)."
        return (
            await self._raw_resource.set_organization_billing_contact(input, options=options)
        ).data

    async def update_organization_billing_details(
        self, input: UpdateOrganizationBillingDetailsInput, *, options: RequestOptions | None = None
    ) -> models.BillingDetails:
        "Update organization billing details\n\nPartially updates the organization's billing details printed on future invoices. Omitted fields remain unchanged; null or empty string clears a field. Previously issued invoice PDFs are unchanged."
        return (
            await self._raw_resource.update_organization_billing_details(input, options=options)
        ).data


class AsyncOrganizationsResource:
    def __init__(self, transport: AsyncTransport) -> None:
        self._raw_resource = AsyncRawOrganizationsResource(transport)
        self.billing = AsyncOrganizationsBillingResource(transport)
        self.projects = AsyncOrganizationsProjectsResource(transport)

    async def accept_organization_invitation(
        self, input: AcceptOrganizationInvitationInput, *, options: RequestOptions | None = None
    ) -> models.AcceptOrganizationInvitationResponse:
        "Accept an invitation to all organization projects\n\nAccepts an invitation by its token and adds the signed-in account to the organization with the invited role. An existing member keeps their role, except a Viewer who joined through SSO just-in-time provisioning and whose role has never been changed, who takes the invited role; a removed member can rejoin only with an invitation created after the removal, else 409. The account's verified email must match the invited address, the invitation must be pending and unexpired, and its inviter must still be an Owner or Admin; in an organization that requires SSO it returns 403, because the invitee joins by signing in through that SSO instead. Call it with account credentials acting as the account itself and an optional Idempotency-Key header. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries."
        return (
            await self._raw_resource.accept_organization_invitation(input, options=options)
        ).data

    async def cancel_sso_subscription(
        self, input: CancelSsoSubscriptionInput, *, options: RequestOptions | None = None
    ) -> models.CancelSsoSubscriptionResponse:
        "Cancel the SSO subscription\n\nCancels the organization's SSO subscription at once, but only after SSO has been turned off: while SSO is still required it returns 409. The unused days become organization credit, and SSO setup closes. Only Owners and Admins can call it, with account credentials and an optional Idempotency-Key header. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries."
        return (await self._raw_resource.cancel_sso_subscription(input, options=options)).data

    async def check_organization_deletion(
        self, input: CheckOrganizationDeletionInput, *, options: RequestOptions | None = None
    ) -> models.CheckOrganizationDeletionResponse:
        "Check organization deletion prerequisites\n\nReports whether the organization can be deleted now (canDelete), the blockers to clear first, such as active projects or unpaid invoices, and the version to send to closeOrganization. The answer is advisory, because deletion checks again. Only the Owner can call it, with account credentials; in an organization that requires SSO, sign in through SSO, because Account Service Keys are refused."
        return (await self._raw_resource.check_organization_deletion(input, options=options)).data

    async def close_organization(
        self, input: CloseOrganizationInput, *, options: RequestOptions | None = None
    ) -> None:
        "Delete organization\n\nDeletes the organization: it leaves normal access when the call returns 204, and Photon then releases its app installations, registrations and billing subscriptions in the background. It cannot be undone and needs no active projects, nothing owed, and the expectedVersion from checkOrganizationDeletion; a blocked or stale request returns 409. Only the Owner can call it, with account credentials (in an organization that requires SSO, a session signed in through SSO)."
        return (await self._raw_resource.close_organization(input, options=options)).data

    async def commit_organization_avatar(
        self, input: CommitOrganizationAvatarInput, *, options: RequestOptions | None = None
    ) -> models.CommitOrganizationAvatarResponse:
        "Commit an organization avatar\n\nSets the organization's avatar to an image uploaded with createOrganizationAvatarUpload, after checking its size, type and contents, and discards the previous avatar; an invalid or expired upload is rejected. Owners and Admins can call it with account credentials. Send the current version as expectedVersion, because a stale version returns 409, and an optional Idempotency-Key header. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries."
        return (await self._raw_resource.commit_organization_avatar(input, options=options)).data

    async def create_organization(
        self, input: CreateOrganizationInput, *, options: RequestOptions | None = None
    ) -> models.CreateOrganizationResponse:
        "Create an organization\n\nCreates an organization with the supplied name and makes the calling account its Owner; SSO and just-in-time provisioning start disabled. Billing is set up after the response, so the 201 body has no billingInitialization; read it from getOrganization or listOrganizations to follow the setup. Call it with account credentials acting as the account itself and an optional Idempotency-Key header; an account that is closing gets 409. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries."
        return (await self._raw_resource.create_organization(input, options=options)).data

    async def create_organization_avatar_upload(
        self, input: CreateOrganizationAvatarUploadInput, *, options: RequestOptions | None = None
    ) -> models.CreateOrganizationAvatarUploadResponse:
        "Create an organization avatar upload\n\nUpload a JPEG, PNG, or WebP image up to 5 MiB with every returned form field and the file last. Upload directly without Photon credentials, then commit the uploadId. Do not log or cache upload URLs or fields."
        return (
            await self._raw_resource.create_organization_avatar_upload(input, options=options)
        ).data

    async def create_organization_invitation(
        self, input: CreateOrganizationInvitationInput, *, options: RequestOptions | None = None
    ) -> models.CreateOrganizationInvitationResponse:
        "Invite a Member or Viewer to all organization projects\n\nInvites an email address to the organization as a Member or Viewer and emails it a link that stays valid for 7 days; the Admin and Owner roles can't be invited. Owners and Admins can call it with account credentials and an optional Idempotency-Key header. Inviting an address that has a pending invitation for the same role resends it and a different role returns 409, while sending too often (twice within a minute, more than 30 an hour or 100 pending per organization) returns 429. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries."
        return (
            await self._raw_resource.create_organization_invitation(input, options=options)
        ).data

    async def create_organization_oauth_client(
        self, input: CreateOrganizationOauthClientInput, *, options: RequestOptions | None = None
    ) -> (
        models.CreateOrganizationOauthClientResponse
        | models.CreateOrganizationOauthClientCreatedResponse
    ):
        "Create an organization OAuth client\n\nCreates a third-party OAuth application with its first secret, which the 201 answer returns once as `secret`. Store it securely: it cannot be read again. Retrying with the same Idempotency-Key answers 200 with the same application and `secret: null`; without a key, a retry creates another application. A replay never returns the secret again, so a client that lost the 201 answer must rotate the secret or create a new application. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries."
        return (
            await self._raw_resource.create_organization_oauth_client(input, options=options)
        ).data

    async def create_service_identity(
        self, input: CreateServiceIdentityInput, *, options: RequestOptions | None = None
    ) -> models.CreateServiceIdentityResponse:
        "Create an organization Service Identity\n\nCreates an active Service Identity, a machine identity owned by the organization, with a name and a non-empty set of permissions from listServiceIdentityPermissions; it starts with no credentials. Owners and Admins can call it with account credentials and an optional Idempotency-Key header. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries."
        return (await self._raw_resource.create_service_identity(input, options=options)).data

    async def create_service_identity_api_key(
        self, input: CreateServiceIdentityApiKeyInput, *, options: RequestOptions | None = None
    ) -> (
        models.CreateServiceIdentityApiKeyResponse
        | models.CreateServiceIdentityApiKeyCreatedResponse
    ):
        "Create a Service Identity API key\n\nCreates an API key for an active Service Identity that no app installation manages; the key acts with the identity's current permissions. The 201 answer returns the key once as `secret`. Retrying with the same Idempotency-Key answers 200 with `secret: null`; without a key, a retry creates another. A replay never returns the key again, so a client that lost the 201 answer must delete it and create a new one. expectedIdentityVersion must match the identity's current version, else 409. Owners and Admins can call it with account credentials. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries."
        return (
            await self._raw_resource.create_service_identity_api_key(input, options=options)
        ).data

    async def create_service_identity_m2m_client(
        self, input: CreateServiceIdentityM2MClientInput, *, options: RequestOptions | None = None
    ) -> (
        models.CreateServiceIdentityM2MClientResponse
        | models.CreateServiceIdentityM2MClientCreatedResponse
    ):
        "Create a Service Identity M2M client\n\nCreates an M2M client for an active Service Identity that no app installation manages: its own `clientId` and a secret, returned once as `secret`, to exchange for access tokens by client credentials. Retrying with the same Idempotency-Key answers 200 with `secret: null`; without a key, a retry creates another. A replay never returns the secret again, so a client that lost the 201 answer must rotate the secret or delete the client and create a new one. expectedIdentityVersion must match the identity's current version, else 409. Owners and Admins can call it with account credentials. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries."
        return (
            await self._raw_resource.create_service_identity_m2m_client(input, options=options)
        ).data

    async def create_ten_dlc_brand(
        self, input: CreateTenDlcBrandInput, *, options: RequestOptions | None = None
    ) -> models.TenDlcBrand:
        "Register a brand\n\nRegisters an encrypted US 10DLC brand. Registration is free, but it is refused with 402 before anything is created when the organization has no payment method on file, or has an invoice overdue 7 days or more or a disputed payment. Registration starts immediately and consumes one of the organization's rolling registration slots; deleting the brand later does not return the slot. The response is redacted; EIN and phone are write-only and represented only by their last four characters. Poll the URL in Location while status is submitting or submitted. Idempotency-Key is optional: a retry with the same key and request within at least 24 hours of completion repeats nothing and answers the outcome of the first, and retries do not extend that window."
        return (await self._raw_resource.create_ten_dlc_brand(input, options=options)).data

    async def create_ten_dlc_campaign(
        self, input: CreateTenDlcCampaignInput, *, options: RequestOptions | None = None
    ) -> models.CreateTenDlcCampaignResponse:
        "Register a campaign\n\nCreates a campaign for an organization-owned brand, charges the non-refundable registration amount, and submits automatically after brand verification and qualification. The selected use cases are immutable after submission. Replay a pending request with the same body and Idempotency-Key; a request sent without a key can't be replayed, and sending it again registers another campaign. Idempotency-Key is optional: a retry with the same key and request within at least 24 hours of completion repeats nothing and answers the outcome of the first, and retries do not extend that window."
        return (await self._raw_resource.create_ten_dlc_campaign(input, options=options)).data

    async def delete_organization_oauth_client(
        self, input: DeleteOrganizationOauthClientInput, *, options: RequestOptions | None = None
    ) -> None:
        "Delete an organization OAuth client\n\nDeletes the application with every secret, ends every grant made to it, and stops its tokens. A later read or delete answers 404."
        return (
            await self._raw_resource.delete_organization_oauth_client(input, options=options)
        ).data

    async def delete_service_identity_credential(
        self, input: DeleteServiceIdentityCredentialInput, *, options: RequestOptions | None = None
    ) -> None:
        "Delete a Service Identity credential\n\nDeletes an API key or M2M client; this can't be undone. Its secrets stop working, and the tokens an M2M client obtained stop being accepted at once. A later read or delete answers 404."
        return (
            await self._raw_resource.delete_service_identity_credential(input, options=options)
        ).data

    async def delete_ten_dlc_brand(
        self, input: DeleteTenDlcBrandInput, *, options: RequestOptions | None = None
    ) -> None:
        "Delete an unverified brand registration\n\nDeletes a brand whose registration was never verified: one in status otp_required or action_required that has no campaigns. The deletion is final once this returns; the brand is no longer listed, and every route addressing its ID returns BRAND_NOT_FOUND. Deleting a brand that is already deleted also returns BRAND_NOT_FOUND, so a client that retries after a lost response can treat it as done. A deleted brand still counts toward the organization's rolling registration limit."
        return (await self._raw_resource.delete_ten_dlc_brand(input, options=options)).data

    async def get_current_organization(
        self,
        input: GetCurrentOrganizationInput | None = None,
        *,
        options: RequestOptions | None = None,
    ) -> models.GetCurrentOrganizationResponse:
        "Read the credential's organization\n\nReads the organization the credential is bound to: the organization an OAuth grant was consented for, or a Service Identity's own organization. Use it to discover which organization an integration acts for, and pass its organizationId to organization-scoped operations."
        return (await self._raw_resource.get_current_organization(input, options=options)).data

    async def get_organization(
        self, input: GetOrganizationInput, *, options: RequestOptions | None = None
    ) -> models.GetOrganizationResponse:
        "Read organization name and avatar\n\nReturns the organization's name, avatar URL, version and billing setup progress. Any member can read it with account credentials, and a Service Identity granted organization:read or an OAuth grant with the organization:read scope can read the organization it is bound to. Send version as expectedVersion when renaming the organization or changing its avatar."
        return (await self._raw_resource.get_organization(input, options=options)).data

    async def get_organization_oauth_client(
        self, input: GetOrganizationOauthClientInput, *, options: RequestOptions | None = None
    ) -> models.GetOrganizationOauthClientResponse:
        "Read an organization OAuth client\n\nReturns one third-party OAuth application the organization owns, with its secret's last characters but never the secret. Any member can call it with account credentials. The ETag response header is the value its writes take in If-Match."
        return (await self._raw_resource.get_organization_oauth_client(input, options=options)).data

    async def get_service_identity(
        self, input: GetServiceIdentityInput, *, options: RequestOptions | None = None
    ) -> models.GetServiceIdentityResponse:
        "Read a Service Identity\n\nReturns one Service Identity with its permissions, status and version. Any member can call it with account credentials. Send version as expectedVersion to updateServiceIdentity, or as expectedIdentityVersion when creating a credential."
        return (await self._raw_resource.get_service_identity(input, options=options)).data

    async def get_service_identity_credential(
        self, input: GetServiceIdentityCredentialInput, *, options: RequestOptions | None = None
    ) -> models.GetServiceIdentityCredentialResponse:
        "Read a Service Identity credential\n\nReturns one API key or M2M client of a Service Identity, with its secret's last characters but never the secret. The ETag response header is the value its writes take in If-Match."
        return (
            await self._raw_resource.get_service_identity_credential(input, options=options)
        ).data

    async def get_sso_subscription(
        self, input: GetSsoSubscriptionInput, *, options: RequestOptions | None = None
    ) -> models.GetSsoSubscriptionResponse:
        "Read SSO subscription\n\nReturns the organization's SSO subscription: its state, the current monthly price and billing period, whether a payment method must be added first, and whether SSO can be set up (canConfigure). Only Owners and Admins can call it, with account credentials. Send its amount, currency and currentPeriodEnd as the quote when subscribing."
        return (await self._raw_resource.get_sso_subscription(input, options=options)).data

    async def get_ten_dlc_brand(
        self, input: GetTenDlcBrandInput, *, options: RequestOptions | None = None
    ) -> models.TenDlcBrand:
        "Get a redacted brand\n\nReturns the redacted registration record for brandId within the selected organization. Use this representation to inspect registration state; it does not return every sensitive field originally submitted when the brand was registered. Supply organizationId for the organization that owns the registration."
        return (await self._raw_resource.get_ten_dlc_brand(input, options=options)).data

    async def get_ten_dlc_brand_otp(
        self, input: GetTenDlcBrandOtpInput, *, options: RequestOptions | None = None
    ) -> models.TenDlcBrandOtp:
        "Get sole-proprietor OTP status\n\nReturns the redacted one-time-password verification state for an organization-owned brand. OTP verification applies only to sole-proprietor brands. Reading this endpoint does not request another code or verify a supplied code; use the trigger and verification operations for those actions. Supply organizationId for the organization that owns the registration."
        return (await self._raw_resource.get_ten_dlc_brand_otp(input, options=options)).data

    async def get_ten_dlc_campaign(
        self, input: GetTenDlcCampaignInput, *, options: RequestOptions | None = None
    ) -> models.TenDlcCampaign:
        "Get a campaign\n\nReturns the registration record and current state of campaignId within the selected organization. This is the read operation for observing a campaign after registration or correction; a successful read does not itself indicate that registration has been approved. Supply organizationId for the organization that owns the registration."
        return (await self._raw_resource.get_ten_dlc_campaign(input, options=options)).data

    async def get_ten_dlc_campaign_fees(
        self, input: GetTenDlcCampaignFeesInput, *, options: RequestOptions | None = None
    ) -> models.GetTenDlcCampaignFeesResponse:
        "Get campaign fees\n\nReturns what registering a campaign bills the selected organization: the non-refundable registration fee, charged again on every resubmission, and this organization's monthly fee for each campaign, billed from carrier approval. Amounts are in cents and exclude tax. Show them before creating or resubmitting a campaign."
        return (await self._raw_resource.get_ten_dlc_campaign_fees(input, options=options)).data

    async def leave_organization(
        self, input: LeaveOrganizationInput, *, options: RequestOptions | None = None
    ) -> models.LeaveOrganizationResponse:
        "Leave an organization; Owners must transfer or close first\n\nRemoves the authenticated account's own membership. Nothing is revoked: the account's sessions, OAuth grants and Account Service Keys stop being accepted for the organization and its projects shortly after the call, and project API keys and Service Identity credentials it created keep working until they are revoked. Any member except the Owner can call it, with account credentials or an OAuth grant for this organization with the organization:read scope; the Owner gets 409 and must transfer ownership or delete the organization first. Send the caller's own membership version as expectedVersion, because a stale version returns 409, and an optional Idempotency-Key header. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries."
        return (await self._raw_resource.leave_organization(input, options=options)).data

    async def list_organization_invitations(
        self, input: ListOrganizationInvitationsInput, *, options: RequestOptions | None = None
    ) -> models.ListOrganizationInvitationsResponse:
        "List pending organization invitations\n\nLists the organization's pending, unexpired invitations, newest first, one page at a time: pageSize sets the page size, and nextPageToken, sent back as pageToken, reads the next page. Accepted, revoked and expired invitations are left out, and invitation links are never returned. Owners and Admins can call it with account credentials."
        return (await self._raw_resource.list_organization_invitations(input, options=options)).data

    async def list_organization_members(
        self, input: ListOrganizationMembersInput, *, options: RequestOptions | None = None
    ) -> models.ListOrganizationMembersResponse:
        "List current organization members\n\nLists the organization's active members, ordered by account ID, with each member's role, membership version and account profile (name, email and picture); a member whose account is missing or deleted has a null profile. Any member can call it with account credentials, or with an OAuth grant for this organization that has the organization:read scope. It returns one page at a time: pageSize sets the page size, and nextPageToken, sent back as pageToken, reads the next page."
        return (await self._raw_resource.list_organization_members(input, options=options)).data

    async def list_organization_oauth_clients(
        self, input: ListOrganizationOauthClientsInput, *, options: RequestOptions | None = None
    ) -> models.ListOrganizationOauthClientsResponse:
        "List organization OAuth clients\n\nLists the third-party OAuth applications the organization owns, never their secrets, in one unpaginated response: an organization has at most 10. Any member can call it with account credentials."
        return (
            await self._raw_resource.list_organization_oauth_clients(input, options=options)
        ).data

    async def list_organizations(
        self, input: ListOrganizationsInput | None = None, *, options: RequestOptions | None = None
    ) -> models.ListOrganizationsResponse:
        "List organizations\n\nLists the active organizations the authenticated account belongs to, oldest first, one page at a time: pageSize sets the page size, and nextPageToken, sent back as pageToken, reads the next page. ownedOrganizationIds marks the organizations on the page that the account owns. Call it with account credentials acting as the account itself; OAuth grants and Service Identities are refused."
        return (await self._raw_resource.list_organizations(input, options=options)).data

    async def list_service_identities(
        self, input: ListServiceIdentitiesInput, *, options: RequestOptions | None = None
    ) -> models.ListServiceIdentitiesResponse:
        "List organization Service Identities\n\nLists every Service Identity in the organization, oldest first, including disabled ones and those managed by app installations, one page at a time: pageSize sets the page size, and nextPageToken, sent back as pageToken, reads the next page. Any member can call it with account credentials. It returns identity metadata only, never credentials."
        return (await self._raw_resource.list_service_identities(input, options=options)).data

    async def list_service_identity_credentials(
        self, input: ListServiceIdentityCredentialsInput, *, options: RequestOptions | None = None
    ) -> models.ListServiceIdentityCredentialsResponse:
        "List Service Identity credentials\n\nLists a Service Identity's API keys and M2M clients, oldest first, never their secrets, in one unpaginated response: an identity holds at most 10. Only Owners and Admins can call it, with account credentials."
        return (
            await self._raw_resource.list_service_identity_credentials(input, options=options)
        ).data

    async def list_service_identity_permissions(
        self, input: ListServiceIdentityPermissionsInput, *, options: RequestOptions | None = None
    ) -> models.ListServiceIdentityPermissionsResponse:
        "List grantable Service Identity permissions\n\nThe permissions a Service Identity or installable app may be granted: the machine set of the current auth contract, sorted. Create, update, and app declarations accept exactly these values."
        return (
            await self._raw_resource.list_service_identity_permissions(input, options=options)
        ).data

    async def list_ten_dlc_brands(
        self, input: ListTenDlcBrandsInput, *, options: RequestOptions | None = None
    ) -> models.ListTenDlcBrandsResponse:
        "List brands\n\nLists the selected organization's 10DLC brands, a page at a time. Use status to filter the result, and pageSize and pageToken to page through it: pass the nextPageToken of one page as the pageToken of the next, until a page has no nextPageToken. Entries use a brand summary representation (identifier, display name, profile type, entity type when present, status and timestamps) rather than the full redacted brand; use getTenDlcBrand to read a brand's redacted registration details. Supply organizationId for the organization that owns the registration."
        return (await self._raw_resource.list_ten_dlc_brands(input, options=options)).data

    async def list_ten_dlc_campaign_review_history(
        self, input: ListTenDlcCampaignReviewHistoryInput, *, options: RequestOptions | None = None
    ) -> models.ListTenDlcCampaignReviewHistoryResponse:
        "List campaign review history\n\nReturns observed review-state changes for an organization-owned campaign, ordered newest first. Navigate the result with pageSize and pageToken. The history records changes already observed by Photon; it does not initiate a new review or resubmit the campaign. Supply organizationId for the organization that owns the registration."
        return (
            await self._raw_resource.list_ten_dlc_campaign_review_history(input, options=options)
        ).data

    async def list_ten_dlc_campaigns(
        self, input: ListTenDlcCampaignsInput, *, options: RequestOptions | None = None
    ) -> models.ListTenDlcCampaignsResponse:
        "List campaigns\n\nLists 10DLC campaigns visible within the selected organization. Filter by brandId, status or useCases, and use pageSize and pageToken to page through the result: pass the nextPageToken of one page as the pageToken of the next, until a page has no nextPageToken. The result describes campaign registration state; listing a campaign does not submit or modify it. Supply organizationId for the organization that owns the registration."
        return (await self._raw_resource.list_ten_dlc_campaigns(input, options=options)).data

    async def list_ten_dlc_campaign_use_cases(
        self, input: ListTenDlcCampaignUseCasesInput, *, options: RequestOptions | None = None
    ) -> models.ListTenDlcCampaignUseCasesResponse:
        "List campaign use cases\n\nReturns the selectable messaging purposes and the allowed selection count. Campaign registration types are derived automatically from the brand profile and selected purposes."
        return (
            await self._raw_resource.list_ten_dlc_campaign_use_cases(input, options=options)
        ).data

    async def preview_organization_invitation(
        self, input: PreviewOrganizationInvitationInput, *, options: RequestOptions | None = None
    ) -> models.PreviewOrganizationInvitationResponse:
        "Preview an organization invitation after sign-in\n\nReturns what an invitation offers to the signed-in account that holds its token: the organization, role, expiry, member count and inviter with masked email addresses, whether the account's verified email matches the invitation, and whether SSO is required to accept it. Call it with account credentials acting as the account itself; it changes nothing. An unknown token returns 404, and an expired or revoked invitation, or one accepted by another account, returns 409."
        return (
            await self._raw_resource.preview_organization_invitation(input, options=options)
        ).data

    async def remove_organization_avatar(
        self, input: RemoveOrganizationAvatarInput, *, options: RequestOptions | None = None
    ) -> models.RemoveOrganizationAvatarResponse:
        "Remove an organization avatar\n\nRemoves the organization's custom avatar, so avatarUrl becomes null, and returns the organization with its new version. Owners and Admins can call it with account credentials. Send the current version as expectedVersion, because a stale version returns 409."
        return (await self._raw_resource.remove_organization_avatar(input, options=options)).data

    async def remove_organization_member(
        self, input: RemoveOrganizationMemberInput, *, options: RequestOptions | None = None
    ) -> models.RemoveOrganizationMemberResponse:
        "Remove a member from the organization\n\nRemoves an active member from the organization. Nothing is revoked: their sessions, OAuth grants and Account Service Keys stop being accepted for the organization and its projects shortly after the call, and project API keys and Service Identity credentials they created or hold keep working until an Owner or Admin revokes them. Owners and Admins can call it with account credentials, but only the Owner can remove an Admin, and neither the Owner nor the caller can be removed here (409; leave with leaveOrganization). Send the member's current membership version as expectedVersion, because a stale version returns 409."
        return (await self._raw_resource.remove_organization_member(input, options=options)).data

    async def resend_organization_invitation(
        self, input: ResendOrganizationInvitationInput, *, options: RequestOptions | None = None
    ) -> models.ResendOrganizationInvitationResponse:
        "Resend an organization invitation\n\nEmails a pending invitation again with the same link and restarts its 7-day expiry. Owners and Admins can call it with account credentials and an optional Idempotency-Key header. An expired, revoked or accepted invitation returns 409, and a resend within 60 seconds of the last send, or past the organization's 30 sends an hour, returns 429. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries."
        return (
            await self._raw_resource.resend_organization_invitation(input, options=options)
        ).data

    async def resubmit_ten_dlc_campaign(
        self, input: ResubmitTenDlcCampaignInput, *, options: RequestOptions | None = None
    ) -> models.ResubmitTenDlcCampaignResponse:
        "Resubmit a rejected campaign\n\nResubmits saved campaign corrections, with an optional appeal explanation. An explanation is required when content has not changed. If-Match must carry the ETag from your latest read of the campaign. Each accepted resubmission incurs the existing non-refundable registration amount. Replay pending requests with the same body, If-Match and Idempotency-Key; a request sent without a key can't be replayed. Idempotency-Key is optional: a retry with the same key and request within at least 24 hours of completion repeats nothing and answers the outcome of the first, and retries do not extend that window."
        return (await self._raw_resource.resubmit_ten_dlc_campaign(input, options=options)).data

    async def revoke_organization_invitation(
        self, input: RevokeOrganizationInvitationInput, *, options: RequestOptions | None = None
    ) -> models.RevokeOrganizationInvitationResponse:
        "Revoke an organization invitation\n\nRevokes an invitation so its link can no longer be previewed or accepted; no email is sent, and an accepted invitation can't be revoked (409). Owners and Admins can call it with account credentials and an optional Idempotency-Key header. Revoking an invitation that is already revoked or expired succeeds. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries."
        return (
            await self._raw_resource.revoke_organization_invitation(input, options=options)
        ).data

    async def revoke_organization_oauth_client_previous_secret(
        self,
        input: RevokeOrganizationOauthClientPreviousSecretInput,
        *,
        options: RequestOptions | None = None,
    ) -> models.RevokeOrganizationOauthClientPreviousSecretResponse:
        "End an organization OAuth client's previous secret\n\nEnds the previous secret now, before the end its rotation chose. The current secret goes on working. Repeating it changes nothing."
        return (
            await self._raw_resource.revoke_organization_oauth_client_previous_secret(
                input, options=options
            )
        ).data

    async def revoke_service_identity_credential_previous_secret(
        self,
        input: RevokeServiceIdentityCredentialPreviousSecretInput,
        *,
        options: RequestOptions | None = None,
    ) -> models.RevokeServiceIdentityCredentialPreviousSecretResponse:
        "End a Service Identity M2M client's previous secret\n\nEnds an M2M client's previous secret now, before the end its rotation chose. The current secret goes on working. Repeating it changes nothing. An API key answers 409."
        return (
            await self._raw_resource.revoke_service_identity_credential_previous_secret(
                input, options=options
            )
        ).data

    async def rotate_organization_oauth_client_secret(
        self,
        input: RotateOrganizationOauthClientSecretInput,
        *,
        options: RequestOptions | None = None,
    ) -> models.RotateOrganizationOauthClientSecretResponse:
        "Rotate an organization OAuth client's secret\n\nGives the application a new secret, returned once as `secret`. The current one becomes the previous secret and keeps working for `expirePreviousSecretIn` seconds; a previous secret that still works ends at once. Send an Idempotency-Key and keep it across retries: a retry answers `secret: null`, while a new key or unkeyed retry rotates again and ends the secret it replaced. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries."
        return (
            await self._raw_resource.rotate_organization_oauth_client_secret(input, options=options)
        ).data

    async def rotate_service_identity_credential_secret(
        self,
        input: RotateServiceIdentityCredentialSecretInput,
        *,
        options: RequestOptions | None = None,
    ) -> models.RotateServiceIdentityCredentialSecretResponse:
        "Rotate a Service Identity M2M client's secret\n\nGives an M2M client a new secret, returned once as `secret`, and keeps its client ID. The current one becomes the previous secret and keeps working for `expirePreviousSecretIn` seconds; a previous secret that still works ends at once. Send an Idempotency-Key and keep it across retries: a retry answers `secret: null`, while a new key or unkeyed retry rotates again and ends the secret it replaced. An API key answers 409. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries."
        return (
            await self._raw_resource.rotate_service_identity_credential_secret(
                input, options=options
            )
        ).data

    async def subscribe_sso(
        self, input: SubscribeSsoInput, *, options: RequestOptions | None = None
    ) -> models.SubscribeSsoResponse:
        "Subscribe to organization SSO\n\nStarts the organization's SSO subscription, billed monthly in advance and prorated. Send the current quote from getSsoSubscription as expectedAmount, expectedCurrency and expectedCurrentPeriodEnd, because a changed price returns 409; the 202 means the request was accepted, and the charge and its outcome then show in the subscription's state. Only Owners and Admins can call it, with account credentials and an optional Idempotency-Key header. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries."
        return (await self._raw_resource.subscribe_sso(input, options=options)).data

    async def transfer_organization_ownership(
        self, input: TransferOrganizationOwnershipInput, *, options: RequestOptions | None = None
    ) -> models.TransferOrganizationOwnershipResponse:
        "Transfer organization ownership to an existing member\n\nMakes another active member the Owner and turns the current Owner into a Member. Only the Owner can call it, with account credentials and an optional Idempotency-Key header. Send the organization's current version, not a membership version, as expectedVersion; a stale version or naming yourself returns 409. Completed outcomes are kept for each Idempotency-Key for at least 24 hours from completion and not extended by retries."
        return (
            await self._raw_resource.transfer_organization_ownership(input, options=options)
        ).data

    async def trigger_ten_dlc_brand_otp(
        self, input: TriggerTenDlcBrandOtpInput, *, options: RequestOptions | None = None
    ) -> models.TenDlcBrandOtp:
        "Trigger sole-proprietor OTP\n\nRequests delivery of a verification code for an organization-owned sole-proprietor brand. A 202 response acknowledges the delivery request and does not mean the brand has been verified. Inspect the OTP status and submit the received code through verifyTenDlcBrandOtp. Requests may be rate limited. Idempotency-Key is optional: a retry with the same key and request within at least 24 hours of completion repeats nothing and answers the outcome of the first, and retries do not extend that window. Supply organizationId for the organization that owns the registration."
        return (await self._raw_resource.trigger_ten_dlc_brand_otp(input, options=options)).data

    async def update_organization(
        self, input: UpdateOrganizationInput, *, options: RequestOptions | None = None
    ) -> models.UpdateOrganizationResponse:
        "Change organization name\n\nRenames the organization and returns it with its new version. Owners and Admins can call it with account credentials. Send the current version as expectedVersion, because a stale version returns 409."
        return (await self._raw_resource.update_organization(input, options=options)).data

    async def update_organization_member_role(
        self, input: UpdateOrganizationMemberRoleInput, *, options: RequestOptions | None = None
    ) -> models.UpdateOrganizationMemberRoleResponse:
        "Change an organization member's role across all projects\n\nChanges an active member's role to admin, member or viewer. Owners and Admins can call it with account credentials, but only the Owner can make someone an Admin or change an Admin's role, and nobody can change the Owner's role or their own here (409). Send the member's current membership version as expectedVersion, because a stale version returns 409."
        return (
            await self._raw_resource.update_organization_member_role(input, options=options)
        ).data

    async def update_organization_oauth_client(
        self, input: UpdateOrganizationOauthClientInput, *, options: RequestOptions | None = None
    ) -> models.UpdateOrganizationOauthClientResponse:
        "Update an organization OAuth client\n\nRequires If-Match from the latest answer that returned the client. A stale value returns 412; a rotation makes earlier ETags stale too."
        return (
            await self._raw_resource.update_organization_oauth_client(input, options=options)
        ).data

    async def update_service_identity(
        self, input: UpdateServiceIdentityInput, *, options: RequestOptions | None = None
    ) -> models.UpdateServiceIdentityResponse:
        "Update a Service Identity\n\nChanges a Service Identity's name, its permissions (the list replaces the current one) or its status. Disabling an identity stops its API keys and M2M tokens from authorizing requests without revoking them, and an identity managed by an app installation can't be changed (409). Owners and Admins can call it with account credentials; send the current version as expectedVersion, because a stale version returns 409."
        return (await self._raw_resource.update_service_identity(input, options=options)).data

    async def update_ten_dlc_brand(
        self, input: UpdateTenDlcBrandInput, *, options: RequestOptions | None = None
    ) -> models.TenDlcBrand:
        "Correct a brand\n\nUpdates a brand with a JSON Merge Patch of its profile: the fields the body names change, address merges field by field, and the rest keep their values. A PATCH containing only supportEmail commits synchronously. Registry-facing and mixed changes use a durable correction: the complete revised profile becomes active atomically once the registry applies it, and if registration then fails the brand reports action_required with that profile and its failureReasons. On a brand whose registration was not accepted, the same PATCH fixes and resubmits it; resubmitting unchanged details returns REGISTRATION_DETAILS_UNCHANGED. A brand's profile type is immutable. Idempotency-Key is optional: a retry with the same key and request within at least 24 hours of completion repeats nothing and answers the outcome of the first, and retries do not extend that window."
        return (await self._raw_resource.update_ten_dlc_brand(input, options=options)).data

    async def update_ten_dlc_campaign(
        self, input: UpdateTenDlcCampaignInput, *, options: RequestOptions | None = None
    ) -> models.TenDlcCampaign:
        "Update a campaign\n\nUpdates the campaign fields the body names, as a JSON Merge Patch: an omitted field keeps its value, and null removes embeddedLinkSample. If-Match must carry the ETag from your latest read of the campaign. Name changes are local and allowed in every state. Eligible rejected campaigns save content locally until resubmit. Ready campaigns allow asynchronous sample changes. Other states lock campaign content. Idempotency-Key is optional: a retry with the same key and request within at least 24 hours of completion repeats nothing and answers the outcome of the first, and retries do not extend that window."
        return (await self._raw_resource.update_ten_dlc_campaign(input, options=options)).data

    async def verify_ten_dlc_brand_otp(
        self, input: VerifyTenDlcBrandOtpInput, *, options: RequestOptions | None = None
    ) -> models.TenDlcBrandOtp:
        "Verify sole-proprietor OTP\n\nSubmits otpPin for the selected organization-owned sole-proprietor brand and returns its updated, redacted verification state. A rejected code, a locked verification flow, or rate limiting is reported as an error; read the current OTP status before deciding whether to request another code. Idempotency-Key is optional: a retry with the same key and request within at least 24 hours of completion repeats nothing and answers the outcome of the first, and retries do not extend that window. Supply organizationId for the organization that owns the registration."
        return (await self._raw_resource.verify_ten_dlc_brand_otp(input, options=options)).data


class AsyncProjectsPlatformsImessageAssignmentsResource:
    def __init__(self, transport: AsyncTransport) -> None:
        self._raw_resource = AsyncRawProjectsPlatformsImessageAssignmentsResource(transport)

    async def create(
        self, input: CreateSharedLineAssignmentInput, *, options: RequestOptions | None = None
    ) -> models.SharedLineAssignment:
        "Create shared line assignment\n\nMaps an end user's iMessage handle — an E.164 phone number or an email address — onto one of the project's pooled shared iMessage lines, consuming a seat from the project's entitlement. The assigned number is allocated by the server. When an email address is supplied in `email` the user is sent an invite asynchronously to that address; it is never inferred from the handle, and the response never reports whether the send succeeded. Idempotency-Key is optional and retained for a non-sliding 24-hour window from completion. Requires the platforms:write permission bound to the project resource in the path."
        return (await self._raw_resource.create(input, options=options)).data

    async def get(
        self, input: GetSharedLineAssignmentInput, *, options: RequestOptions | None = None
    ) -> models.SharedLineAssignment:
        "Get shared line assignment\n\nReads one shared line assignment. Requires the platforms:read permission bound to the project resource in the path."
        return (await self._raw_resource.get(input, options=options)).data

    async def list(
        self, input: ListSharedLineAssignmentsInput, *, options: RequestOptions | None = None
    ) -> models.SharedLineAssignmentPage:
        "List shared line assignments\n\nLists the project's shared line assignments, oldest first. Released assignments are excluded unless includeReleased is set. Requires the platforms:read permission bound to the project resource in the path."
        return (await self._raw_resource.list(input, options=options)).data

    async def release(
        self, input: ReleaseSharedLineAssignmentInput, *, options: RequestOptions | None = None
    ) -> models.SharedLineAssignment:
        "Release shared line assignment\n\nReleases a shared line assignment, freeing both its seat and its handle for reassignment. The row is retained for audit and returned with releasedAt set, so repeating the call is safe. Requires the platforms:write permission bound to the project resource in the path."
        return (await self._raw_resource.release(input, options=options)).data


class AsyncProjectsPlatformsImessageResource:
    def __init__(self, transport: AsyncTransport) -> None:
        self._raw_resource = AsyncRawProjectsPlatformsImessageResource(transport)
        self.assignments = AsyncProjectsPlatformsImessageAssignmentsResource(transport)


class AsyncProjectsPlatformsResource:
    def __init__(self, transport: AsyncTransport) -> None:
        self._raw_resource = AsyncRawProjectsPlatformsResource(transport)
        self.imessage = AsyncProjectsPlatformsImessageResource(transport)

    async def assign_sms_line_campaign(
        self, input: AssignSmsLineCampaignInput, *, options: RequestOptions | None = None
    ) -> models.Operation:
        "Assign or replace SMS line campaign\n\nAttach a ready campaign from this project’s organization to its line. Requires platforms:write for the project; human and machine actors retain their authenticated identity. Requires the current assignment version. Provider provisioning runs asynchronously. If the operation fails, its `error` is the problem of one of these codes: `SMS_CAMPAIGN_PROVIDER_REJECTED`, `SMS_CAMPAIGN_RECONCILIATION_REQUIRED`, `SMS_CAMPAIGN_REVOKED`."
        return (await self._raw_resource.assign_sms_line_campaign(input, options=options)).data

    async def assign_voice_line_profile(
        self, input: AssignVoiceLineProfileInput, *, options: RequestOptions | None = None
    ) -> models.VoiceLineProfileAssignment:
        "Assign Voice line profile\n\nAssigns or replaces a line's explicit additional-profile override when the resource version matches. The current default cannot be assigned explicitly. The pstn_voice ability remains the admission source of truth. Requires platforms:write bound to the path project."
        return (await self._raw_resource.assign_voice_line_profile(input, options=options)).data

    async def batch_update_voice_line_profile_assignments(
        self,
        input: BatchUpdateVoiceLineProfileAssignmentsInput,
        *,
        options: RequestOptions | None = None,
    ) -> models.BatchUpdateVoiceLineProfileAssignmentsResponse:
        "Batch update Voice line assignments\n\nAtomically sets additional-profile overrides or switches lines back to the project default for up to 100 Voice-capable lines. A null profileId means use the default. Every expected resource version must match or no line changes. Requires platforms:write bound to the path project."
        return (
            await self._raw_resource.batch_update_voice_line_profile_assignments(
                input, options=options
            )
        ).data

    async def cancel_operation(
        self, input: CancelOperationInput, *, options: RequestOptions | None = None
    ) -> models.Operation:
        "Cancel operation\n\nWithdraws a provision that has not been fulfilled yet. This is an operations action rather than a DELETE, because there is nothing to delete: no resource exists until the work commits. Whether it is accepted depends on the resource type — a dedicated iMessage line may sit waiting on inventory for hours and withdrawing costs nothing, while an SMS number is cancellable during inventory waiting and answers 409 once the workflow commits to its first provider order. Campaign assignment and detachment operations cannot be cancelled in any state. Wait for completion before requesting another change; that new change is not a guaranteed rollback. The output-only `cancellable` field is a snapshot; the cancellation transaction always checks the current phase under a row lock. A cancel that loses the race against the work finishing also answers 409: the resource exists and is billed for, so what you want then is to release it. Nothing is charged for a cancelled provision — billing runs after the work, so there is never anything to refund. Requires the platforms:write permission bound to the project resource in the path."
        return (await self._raw_resource.cancel_operation(input, options=options)).data

    async def configure_voice_profile_outbound(
        self, input: ConfigureVoiceProfileOutboundInput, *, options: RequestOptions | None = None
    ) -> models.ConfigureVoiceProfileOutboundResponse:
        "Configure Voice outbound credential\n\nConfigures a SIP credential for outbound calls from a profile when the shared profile version matches. Outbound calls are paid usage, so the organization needs a payment method and no invoices overdue 7 days or more; otherwise this returns 402 ENTITLEMENT_REQUIRED with a reason. authentication.algorithm is required: SHA-256 is recommended, while MD5 is a weaker legacy option supported over UDP, TCP, and TLS; TLS is strongly recommended because UDP and TCP do not encrypt SIP signaling. The profileId may identify the default or an additional profile. The new password is returned once and is never recoverable: an idempotent replay returns null for authentication.password, so if the initial response is lost the client must call POST /v1/projects/{projectId}/platforms/voice/profiles/{profileId}/outbound/rotate to mint a new password. Idempotency-Key is optional and retained permanently per project and operation (exceeding the 24-hour non-sliding minimum). Requires platforms:write bound to the path project."
        return (
            await self._raw_resource.configure_voice_profile_outbound(input, options=options)
        ).data

    async def connect_email_domain(
        self, input: ConnectEmailDomainInput, *, options: RequestOptions | None = None
    ) -> models.Operation:
        "Connect email domain\n\nReserves a normalized DNS domain and starts its durable email-provider setup. The accepted provision consumes one email-domain entitlement slot until it fails, is cancelled, or becomes a live resource; the plan's email.max_email_domains value sets the project limit. The customer resource does not exist until provider identity and DNS setup reach READY; poll the returned operation for progress. A domain may have only one unfinished provision or live resource globally. Email domains have no additional per-domain charge. Idempotency-Key is optional and permanent when supplied (retained permanently, exceeding the 24-hour non-sliding minimum): replaying the same key and canonical domain returns the original operation forever. Requires the platforms:write permission bound to the project resource in the path. If the operation fails, its `error` is the problem of one of these codes: `EMAIL_DOMAIN_PROVIDER_REJECTED`, `EMAIL_DOMAIN_VERIFICATION_FAILED`, `EMAIL_DOMAIN_VERIFICATION_TIMED_OUT`, `EMAIL_TENANT_SETUP_TIMED_OUT`."
        return (await self._raw_resource.connect_email_domain(input, options=options)).data

    async def connect_telegram_bot(
        self, input: ConnectTelegramBotInput, *, options: RequestOptions | None = None
    ) -> models.Operation:
        "Connect Telegram bot\n\nStarts a free managed Telegram bot connection. Each project may own one current bot and have one unfinished Telegram provision, including user interaction and failure cleanup. Idempotency-Key is optional and permanent when supplied (retained permanently, exceeding the 24-hour non-sliding minimum): a matching key replays its original operation before either conflict check, even after completion or while a newer setup is active. Otherwise, an unfinished provision takes precedence over an existing bot and returns 409 TELEGRAM_PROVISION_IN_PROGRESS with its operationId and operationUrl; resume it, cancel it while cancellation is available, or wait for it to finish. Only when no provision is active does an existing non-retired bot return 409 TELEGRAM_BOT_ALREADY_CONNECTED with its resourceId; disconnect it before connecting another, even if messaging is disabled or disconnect is unfinished. Rejected keys remain reusable. Open detail.setupUrl to create a new bot, whose name and username are chosen in Telegram, or to connect an existing managed bot, then poll Location. The link remains usable while the operation is active and never expires. POST, GET and list share the same operation details. The API includes detail.setupUrl only for callers with platforms:write for the project; read-only callers receive the other details unchanged. If the operation fails, its `error` is the problem of one of these codes: `TELEGRAM_BOT_ALREADY_CONNECTED`, `TELEGRAM_CONFIGURATION_FAILED`."
        return (await self._raw_resource.connect_telegram_bot(input, options=options)).data

    async def count_filtered_verification_codes(
        self, input: CountFilteredVerificationCodesInput, *, options: RequestOptions | None = None
    ) -> models.FilteredVerificationCodeCount:
        "Count filtered verification codes\n\nCounts the verification codes Photon kept from this project's dedicated lines, optionally for one `platform`. Without `receivedAfter` and `receivedBefore` the window is the 30 days before the request; a window longer than 366 days is rejected. The response echoes the window it resolved, so the number always says which period it covers. Requires the platforms:read permission bound to the project resource in the path."
        return (
            await self._raw_resource.count_filtered_verification_codes(input, options=options)
        ).data

    async def count_resource_filtered_verification_codes(
        self,
        input: CountResourceFilteredVerificationCodesInput,
        *,
        options: RequestOptions | None = None,
    ) -> models.FilteredVerificationCodeCount:
        "Count a line's filtered verification codes\n\nCounts the verification codes Photon kept from one dedicated line. Without `receivedAfter` and `receivedBefore` the window is the 30 days before the request; a window longer than 366 days is rejected. The response echoes the window it resolved, so the number always says which period it covers. Answers 404 unless the project holds the resource now. Codes from an earlier tenure stay in the project-wide list. Filter by `platform` — a dedicated line receives both iMessage and WhatsApp. Requires the platforms:read permission bound to the project resource in the path."
        return (
            await self._raw_resource.count_resource_filtered_verification_codes(
                input, options=options
            )
        ).data

    async def create_default_voice_profile(
        self, input: CreateDefaultVoiceProfileInput, *, options: RequestOptions | None = None
    ) -> models.VoiceProfile:
        "Create default Voice profile\n\nCreates the project default Voice profile when absent. An identical replay returns the existing default without changing its version; a different existing default conflicts. Direction configuration is managed separately. Requires platforms:write bound to the path project."
        return (await self._raw_resource.create_default_voice_profile(input, options=options)).data

    async def create_voice_profile(
        self, input: CreateVoiceProfileInput, *, options: RequestOptions | None = None
    ) -> models.VoiceProfile:
        "Create Voice profile\n\nCreates a direction-neutral additional Voice profile. The project default must already exist. Requires platforms:write bound to the path project."
        return (await self._raw_resource.create_voice_profile(input, options=options)).data

    async def create_whatsapp_shared_line_assignment(
        self,
        input: CreateWhatsappSharedLineAssignmentInput,
        *,
        options: RequestOptions | None = None,
    ) -> models.SharedLineAssignment:
        "Create WhatsApp shared line assignment\n\nMaps an end user's phone number onto one of the project's pooled shared WhatsApp lines, consuming a seat from the project's WhatsApp entitlement. The assigned number is allocated by the server. When an email address is supplied the user is sent an invite asynchronously; the response never reports whether that succeeded. Idempotency-Key is optional and retained for a non-sliding 24-hour window from completion. Requires the platforms:write permission bound to the project resource in the path."
        return (
            await self._raw_resource.create_whatsapp_shared_line_assignment(input, options=options)
        ).data

    async def create_whatsapp_voip_sender(
        self, input: CreateWhatsappVoipSenderInput, *, options: RequestOptions | None = None
    ) -> models.Operation:
        "Create WhatsApp VoIP sender\n\nRegisters an active, SMS-capable Photon VoIP line on this project's connected WhatsApp Business Account. The account is resolved server-side; callers never select a WABA. The platform creates or reuses the Meta number, requests and consumes the SMS ownership code internally, verifies it, and registers the sender. displayName is optional; when omitted the project agent profile name is snapshotted before acceptance. The VoIP line remains a separate resource and never receives the whatsapp_business ability. Idempotency-Key is optional and permanent when supplied (retained permanently, exceeding the 24-hour non-sliding minimum): replaying the same key and request parameters returns the original operation forever. Requires the platforms:write permission bound to the project resource in the path. If the operation fails, its `error` is the problem of one of these codes: `WHATSAPP_AUTHORIZATION_REVOKED`, `WHATSAPP_DISPLAY_NAME_CONFLICT`, `WHATSAPP_NUMBER_ADD_REFUSED`, `WHATSAPP_NUMBER_LOOKUP_FAILED`, `WHATSAPP_REGISTRATION_REFUSED`, `WHATSAPP_VERIFICATION_REFUSED`, `WHATSAPP_VERIFICATION_REQUEST_REFUSED`, `WHATSAPP_VERIFICATION_TIMED_OUT`."
        return (await self._raw_resource.create_whatsapp_voip_sender(input, options=options)).data

    async def delete_voice_profile(
        self, input: DeleteVoiceProfileInput, *, options: RequestOptions | None = None
    ) -> None:
        "Delete Voice profile\n\nDeletes an additional profile when expectedVersion matches. Assigned profiles require force=true, which atomically removes every stored override so affected lines follow the default. The default can never be deleted. Requires platforms:write bound to the path project."
        return (await self._raw_resource.delete_voice_profile(input, options=options)).data

    async def delete_voice_profile_inbound(
        self, input: DeleteVoiceProfileInboundInput, *, options: RequestOptions | None = None
    ) -> models.VoiceProfileInboundConfiguration:
        "Delete Voice inbound configuration\n\nRemoves a profile's inbound destination when the shared profile version matches. The profileId may identify the default or an additional profile. The profile and its line assignments remain. Removing a destination that is already absent changes nothing and keeps the profile version. Requires platforms:write bound to the path project."
        return (await self._raw_resource.delete_voice_profile_inbound(input, options=options)).data

    async def delete_voice_profile_outbound(
        self, input: DeleteVoiceProfileOutboundInput, *, options: RequestOptions | None = None
    ) -> models.DeleteVoiceProfileOutboundResponse:
        "Revoke Voice outbound credential\n\nRevokes outbound calling for a profile when the shared profile version matches. The profileId may identify the default or an additional profile. The profile, inbound destination, and line assignments remain. Requires platforms:write bound to the path project."
        return (await self._raw_resource.delete_voice_profile_outbound(input, options=options)).data

    async def disconnect_whatsapp_business_account(
        self,
        input: DisconnectWhatsappBusinessAccountInput,
        *,
        options: RequestOptions | None = None,
    ) -> models.Operation:
        "Disconnect WhatsApp Business account\n\nDisconnects every attached WhatsApp sender, then unsubscribes our app and removes the project's business account connection. Photon VoIP lines and the numbers in Meta remain. Poll the returned operation. Meta's answers do not fail it: each sender is released as `DELETE /platforms/resources/:resourceId` does, and our app's unsubscribe is a best effort, tried up to three times, a second or two apart, only while the failure is temporary. New signups are blocked while disconnecting, and existing provisions must finish before this request can be accepted. If the operation fails, its `error` is the problem of one of these codes: `WHATSAPP_ACCOUNT_DISCONNECT_FAILED`."
        return (
            await self._raw_resource.disconnect_whatsapp_business_account(input, options=options)
        ).data

    async def get_default_voice_profile(
        self, input: GetDefaultVoiceProfileInput, *, options: RequestOptions | None = None
    ) -> models.VoiceProfile:
        "Get default Voice profile\n\nGets the profile currently selected as the project default, including its optional inbound delivery state. Requires platforms:read bound to the path project."
        return (await self._raw_resource.get_default_voice_profile(input, options=options)).data

    async def get_email_delivery_metrics(
        self, input: GetEmailDeliveryMetricsInput, *, options: RequestOptions | None = None
    ) -> models.EmailDeliveryMetrics:
        "Get email delivery metrics\n\nReads cached supplementary email series for the exact Project and rolling day or week. Coverage is eligible single-recipient messages; multi-recipient and simulator traffic is excluded. Observed complaints include reported feedback only. Missing data is distinct from zero. Original timestamps and availability are preserved; freshness describes retrieval, not complete event coverage. These series are not complete recipient totals, billing totals or Photon reputation rates. This read never queries the delivery provider or authorizes sending. Requires platforms:read for the path Project."
        return (await self._raw_resource.get_email_delivery_metrics(input, options=options)).data

    async def get_email_sending_policies(
        self, input: GetEmailSendingPoliciesInput, *, options: RequestOptions | None = None
    ) -> models.EmailSendingPolicies:
        "Get email sending policies\n\nReads Organization email recipient allowances shared across all its Projects, with rolling 60-second and 24-hour windows. Also returns Project and Organization review status and Photon policy pauses. Projects have no separate recipient quota. These limits are independent of subscription allowances. A policy pause blocks sending; an unpaused policy does not guarantee that every domain, suppression or account check permits a send. Requires platforms:read for the path Project."
        return (await self._raw_resource.get_email_sending_policies(input, options=options)).data

    async def get_imessage(
        self, input: GetProjectImessagePlatformInput, *, options: RequestOptions | None = None
    ) -> models.ProjectPlatformSettings:
        "Get project iMessage platform\n\nReports whether the project is on shared or dedicated iMessage lines, derived from its billing entitlements. Shared mode carries the seat cap. Both say whether a dedicated line requested now would be assigned without waiting. Requires the platforms:read permission bound to the project resource in the path."
        return (await self._raw_resource.get_imessage(input, options=options)).data

    async def get_imessage_profile_sharing(
        self, input: GetImessageProfileSharingInput, *, options: RequestOptions | None = None
    ) -> models.ImessageProfileSharing:
        "Get iMessage profile sharing\n\nReads whether the project's dedicated lines share their iMessage contact profile automatically. Off until set. Requires platforms:read bound to the path project."
        return (await self._raw_resource.get_imessage_profile_sharing(input, options=options)).data

    async def get_operation(
        self, input: GetOperationInput, *, options: RequestOptions | None = None
    ) -> models.GetOperationResponse:
        "Get operation\n\nReads one operation using the same operation representation as creation and list. The API includes detail.setupUrl only with platforms:write for this project. This is the polling endpoint every asynchronous request here points its Location at, and it resolves from the moment that request is accepted — an operation is committed before its work is dispatched, so there is no window in which the URL 404s. Poll until `state` is one of `succeeded`, `failed` or `cancelled`, pacing from the Retry-After the accepting response returned. While an email domain waits for DNS, `detail` always contains the manual records and may additionally contain `automaticSetup` with a signed provider URL to open separately. Once the operation has produced a resource, the response carries that resource too, so the poll that finishes is also the one that tells you what you got. `succeeded` means the work is done; billing runs behind it and is not something the caller waits on. Operations are never purged, so a 404 means the id was never this project's. Requires the platforms:read permission bound to the project resource in the path."
        return (await self._raw_resource.get_operation(input, options=options)).data

    async def get_project_whatsapp_platform(
        self, input: GetProjectWhatsappPlatformInput, *, options: RequestOptions | None = None
    ) -> models.ProjectPlatformSettings:
        "Get project WhatsApp platform\n\nReports whether the project is on shared or dedicated WhatsApp lines, derived from its billing entitlements. Shared mode carries the seat cap. Both say whether a dedicated line requested now would be assigned without waiting. Requires the platforms:read permission bound to the project resource in the path."
        return (await self._raw_resource.get_project_whatsapp_platform(input, options=options)).data

    async def get_resource(
        self, input: GetResourceInput, *, options: RequestOptions | None = None
    ) -> models.Resource:
        "Get resource\n\nReads one resource the project holds. A released number stays readable and reads `retired`, because it remains part of this project's history. A dedicated line given back does NOT: returning it to inventory is what makes it claimable by someone else, so it answers 404 and the operation that returned it is the record that this project once held it. Requires the platforms:read permission bound to the project resource in the path."
        return (await self._raw_resource.get_resource(input, options=options)).data

    async def get_sms_line_campaign_assignment(
        self, input: GetSmsLineCampaignAssignmentInput, *, options: RequestOptions | None = None
    ) -> models.GetSmsLineCampaignAssignmentResponse:
        "Get SMS line campaign assignment\n\nRead the last confirmed campaign and current eligibility. Follow changes through their operations. Eligibility is a control-plane assessment, not a delivery or recipient-consent guarantee."
        return (
            await self._raw_resource.get_sms_line_campaign_assignment(input, options=options)
        ).data

    async def get_voice_line_profile_assignment(
        self, input: GetVoiceLineProfileAssignmentInput, *, options: RequestOptions | None = None
    ) -> models.VoiceLineProfileAssignment:
        "Get Voice line profile assignment\n\nGets the explicit additional-profile override for an owned Voice-capable line. A line following the project default returns 200 without profileId. Requires platforms:read bound to the path project."
        return (
            await self._raw_resource.get_voice_line_profile_assignment(input, options=options)
        ).data

    async def get_voice_profile(
        self, input: GetVoiceProfileInput, *, options: RequestOptions | None = None
    ) -> models.VoiceProfile:
        "Get Voice profile\n\nGets one reusable Voice profile, including its optional inbound delivery state. Requires platforms:read bound to the path project."
        return (await self._raw_resource.get_voice_profile(input, options=options)).data

    async def get_whatsapp_business_account(
        self, input: GetWhatsappBusinessAccountInput, *, options: RequestOptions | None = None
    ) -> models.WhatsappBusinessAccount:
        "Get WhatsApp Business account\n\nGets the one WhatsApp Business Account this project has connected, with its number of live senders. Senders are resources and are listed by GET /platforms/resources?ability=whatsapp_business. The account is not a resource and carries no access token. Meta's retained numbers are listed separately by GET /platforms/whatsapp-business/account/phone-numbers. `subscribedAt` is absent until our app is attached to the account's webhooks. Requires the platforms:read permission bound to the project resource in the path."
        return (await self._raw_resource.get_whatsapp_business_account(input, options=options)).data

    async def get_whatsapp_business_verification_code(
        self,
        input: GetWhatsappBusinessVerificationCodeInput,
        *,
        options: RequestOptions | None = None,
    ) -> models.GetWhatsappBusinessVerificationCodeResponse:
        "Get WhatsApp Business verification code\n\nReturns the latest six-digit WhatsApp Business ownership code received by SMS for an active Photon VOIP number, but only when its provider timestamp is strictly newer than the required receivedAfter boundary. receivedAfter must be an RFC 3339 timestamp between this request's arrival time and two minutes before it; once it expires, restart Meta's verification flow with a new boundary. A missing newer code is a retryable 404 with Retry-After: 2. Poll after 2, 4, 8, then 10 seconds, applying ±20% jitter and capping later intervals at 10 seconds. Stop when the original boundary is two minutes old. Responses are never cached. Requires the platforms:write permission bound to the project resource in the path."
        return (
            await self._raw_resource.get_whatsapp_business_verification_code(input, options=options)
        ).data

    async def get_whatsapp_shared_line_assignment(
        self, input: GetWhatsappSharedLineAssignmentInput, *, options: RequestOptions | None = None
    ) -> models.SharedLineAssignment:
        "Get WhatsApp shared line assignment\n\nReads one WhatsApp shared line assignment. Requires the platforms:read permission bound to the project resource in the path."
        return (
            await self._raw_resource.get_whatsapp_shared_line_assignment(input, options=options)
        ).data

    async def list_email_recommendations(
        self, input: ListEmailRecommendationsInput, *, options: RequestOptions | None = None
    ) -> models.EmailRecommendations:
        "List email recommendations\n\nReads Photon guidance from stored sending policies, sending setup and domain checks. Project and Organization restrictions repeat on each page of domain observations. Follow nextPageToken until it is absent; domainObservations describe only the current page. Recommendations are advisory reads, never permission to send or resume. Reputation-rate guidance and supplementary delivery advice are explicitly unavailable until their sources are integrated. An empty list does not indicate healthy reputation or resolved findings. Requires platforms:read for the path Project."
        return (await self._raw_resource.list_email_recommendations(input, options=options)).data

    async def list_filtered_verification_codes(
        self, input: ListFilteredVerificationCodesInput, *, options: RequestOptions | None = None
    ) -> models.FilteredVerificationCodePage:
        "List filtered verification codes\n\nLists the verification codes Photon kept from this project's dedicated lines. Inbound messages that carry a one-time code are filtered before delivery; this is the record that they arrived, so a quiet line can be told apart from a broken one. It records the receiving line, its platform and when the code arrived — never the code itself. Each entry names the dedicated line (`resourceId`) that received it. Newest first, within an optional inclusive `receivedAfter`/`receivedBefore` window. A page may hold fewer than `pageSize` entries and still return a `nextPageToken`; only its absence means the end. Filter by `platform`; to read one line, use its own filtered-otp path. Requires the platforms:read permission bound to the project resource in the path."
        return (
            await self._raw_resource.list_filtered_verification_codes(input, options=options)
        ).data

    async def list_number_area_codes(
        self, input: ListNumberAreaCodesInput, *, options: RequestOptions | None = None
    ) -> models.ListNumberAreaCodesResponse:
        "List number area codes\n\nLists current provider coverage for US local numbers, sorted and deduplicated. Coverage does not guarantee inventory carrying every required feature. New area-specific purchases must use a listed code; accepted purchases keep waiting if coverage later changes. Requires platforms:read for the path project."
        return (await self._raw_resource.list_number_area_codes(input, options=options)).data

    async def list_number_countries(
        self, input: ListNumberCountriesInput, *, options: RequestOptions | None = None
    ) -> models.ListNumberCountriesResponse:
        "List number countries\n\nLists supported purchase countries independently of current provider inventory. Requires platforms:read for the path project."
        return (await self._raw_resource.list_number_countries(input, options=options)).data

    async def list_operations(
        self, input: ListOperationsInput, *, options: RequestOptions | None = None
    ) -> models.OperationPage:
        "List operations\n\nLists the project's operations using the same operation representation as creation and GET. The API includes detail.setupUrl only with platforms:write for this project. Results are oldest first — every provision and release it has ever asked for, including the ones still running. This is the entire in-flight view: a resource only appears once it is real, so nothing half-built shows up in the resource list and nothing in flight is missing from this one. Filter by `resourceId` to get one resource's whole history, which for a pooled line is every tenure this project has had on it. `state` is comma-separated; `type` accepts one operation type and an absent filter means everything, including failed and cancelled operations. `endedAfter` keeps only operations that finished after that instant, so what failed or was withdrawn recently is one short page. Requires the platforms:read permission bound to the project resource in the path."
        return (await self._raw_resource.list_operations(input, options=options)).data

    async def list_project_platforms(
        self, input: ListProjectPlatformsInput, *, options: RequestOptions | None = None
    ) -> models.ListProjectPlatformsResponse:
        "List project platforms\n\nLists the platform types available to this project. Every project currently sees the same fixed public contract, answered in-process rather than forwarded, so the list survives an outage of the private service. The project binding exists so that answer can narrow per project without moving the route. Requires the platforms:read permission bound to the project resource in the path."
        return (await self._raw_resource.list_project_platforms(input, options=options)).data

    async def list_resource_filtered_verification_codes(
        self,
        input: ListResourceFilteredVerificationCodesInput,
        *,
        options: RequestOptions | None = None,
    ) -> models.FilteredVerificationCodePage:
        "List a line's filtered verification codes\n\nLists the verification codes Photon kept from one dedicated line. Inbound messages that carry a one-time code are filtered before delivery; this is the record that they arrived, so a quiet line can be told apart from a broken one. It records the receiving line, its platform and when the code arrived — never the code itself. Each entry names the dedicated line (`resourceId`) that received it. Newest first, within an optional inclusive `receivedAfter`/`receivedBefore` window. A page may hold fewer than `pageSize` entries and still return a `nextPageToken`; only its absence means the end. Answers 404 unless the project holds the resource now. Codes from an earlier tenure stay in the project-wide list. Filter by `platform` — a dedicated line receives both iMessage and WhatsApp. Requires the platforms:read permission bound to the project resource in the path."
        return (
            await self._raw_resource.list_resource_filtered_verification_codes(
                input, options=options
            )
        ).data

    async def list_resources(
        self, input: ListResourcesInput, *, options: RequestOptions | None = None
    ) -> models.ResourcePage:
        "List resources\n\nLists the project's resources, oldest first, including retired ones unless `state` filters them out. Filter by `type`, by enabled `ability` and by comma-separated `state`. Lifecycle states are unallocated, active and retired; active means owned and non-retired, not provider-confirmed readiness. Every VoIP resource includes detail.activationState: activating or active, defaulting to active without owner-matched saved state. state=active includes numbers still activating. Requires the platforms:read permission bound to the project resource in the path."
        return (await self._raw_resource.list_resources(input, options=options)).data

    async def list_voice_profiles(
        self, input: ListVoiceProfilesInput, *, options: RequestOptions | None = None
    ) -> models.VoiceProfilePage:
        "List Voice profiles\n\nLists reusable Voice profiles in this project. Requires platforms:read bound to the path project."
        return (await self._raw_resource.list_voice_profiles(input, options=options)).data

    async def list_whatsapp_account_phone_numbers(
        self, input: ListWhatsappAccountPhoneNumbersInput, *, options: RequestOptions | None = None
    ) -> models.ListWhatsappAccountPhoneNumbersResponse:
        "List WhatsApp account phone numbers\n\nLists the connected WABA's phone numbers directly from Meta, including numbers whose Photon sender was disconnected. Ownership is photon for a number in this project's current Photon inventory and meta otherwise. Match a Photon SMS number by its E.164 phoneNumber and reuse its existing displayName when reconnecting. A null name is unavailable, not permission to choose a new name. A failed lookup returns an error rather than an empty list. Numbers are ordered by phoneNumberId and paged: follow nextPageToken until it is absent before concluding a number is not in the WABA. Requires platforms:read on the path project."
        return (
            await self._raw_resource.list_whatsapp_account_phone_numbers(input, options=options)
        ).data

    async def list_whatsapp_shared_line_assignments(
        self,
        input: ListWhatsappSharedLineAssignmentsInput,
        *,
        options: RequestOptions | None = None,
    ) -> models.SharedLineAssignmentPage:
        "List WhatsApp shared line assignments\n\nLists the project's WhatsApp shared line assignments, oldest first. Released assignments are excluded unless includeReleased is set. Requires the platforms:read permission bound to the project resource in the path."
        return (
            await self._raw_resource.list_whatsapp_shared_line_assignments(input, options=options)
        ).data

    async def provision_imessage_dedicated_line(
        self, input: ProvisionImessageDedicatedLineInput, *, options: RequestOptions | None = None
    ) -> models.Operation:
        "Provision dedicated iMessage line\n\nClaims one dedicated iMessage line for the project and enables iMessage on it. Always answers 202 with an operation: dedicated lines are allocated from available capacity, and unavailable capacity causes a wait rather than a failure — this can legitimately stay `running` for hours, which is exactly why the response is a handle to poll rather than a number. The project's messaging subscription must grant the dedicated iMessage lines entitlement (`imessage_dedicated_lines.can_purchase`), and that is checked before capacity is reserved. The line's own charge starts when a line is claimed; the subscription that grants the entitlement bills on its own terms, which cancelling a request does not change. Waiting requests are served first come, first served. One that is still waiting is cancelled with a `reason` if the project is deleted (`project_deleted`) or its plan stops selling dedicated lines (`entitlement_lost`); while the payer is restricted for overdue payment it keeps waiting. If you no longer want to wait, POST to the operation's cancel endpoint, which charges nothing for the line. Idempotency-Key is optional and permanent when supplied (retained permanently, exceeding the 24-hour non-sliding minimum): repeating it returns the same operation forever, and a further line needs a new key or no key, including while others are still waiting. An optional promotionCode is checked and claimed here, before the request waits for a line: a code that can't be used answers 409 PROMOTION_CODE_REJECTED and starts nothing. Requires the platforms:write permission bound to the project resource in the path. If the operation fails, its `error` is the problem of one of these codes: `CHARGE_REFUSED`, `ENTERPRISE_PLAN_REQUIRED`."
        return (
            await self._raw_resource.provision_imessage_dedicated_line(input, options=options)
        ).data

    async def provision_whatsapp_dedicated_line(
        self, input: ProvisionWhatsappDedicatedLineInput, *, options: RequestOptions | None = None
    ) -> models.Operation:
        "Provision dedicated WhatsApp line\n\nProvisions one dedicated WhatsApp line with WhatsApp and shared Voice enabled. It attaches to an eligible iMessage line the project already owns when possible so both products keep the same number; otherwise it claims healthy, available WhatsApp-capable dedicated-line inventory. Always answers 202, because waiting when no inventory is available is not a failure. The product opens its own charge period after the abilities are enabled; Voice has no separate charge. Waiting requests are served first come, first served, and are cancelled with a `reason` exactly as for a dedicated iMessage line. Cancel the returned operation to stop waiting. An optional promotionCode is checked and claimed here, before the request waits for a line: a code that can't be used answers 409 PROMOTION_CODE_REJECTED and starts nothing. Idempotency-Key is optional and permanent when supplied (retained permanently, exceeding the 24-hour non-sliding minimum): repeating it returns the same operation forever. If the operation fails, its `error` is the problem of one of these codes: `CHARGE_REFUSED`, `ENTERPRISE_PLAN_REQUIRED`."
        return (
            await self._raw_resource.provision_whatsapp_dedicated_line(input, options=options)
        ).data

    async def purchase_sms_number(
        self, input: PurchaseSmsNumberInput, *, options: RequestOptions | None = None
    ) -> models.Operation:
        'Purchase SMS number\n\nBuys one US local number from the provider and records it as a resource with SMS enabled. Requires countryCode (US) and accepts an optional three-digit geographic areaCode. The server selects an exact matching number. While inventory is empty the operation keeps searching, and the caller can cancel it until ordering begins; a search still empty one minute after the operation was created fails it with `NUMBER_INVENTORY_UNAVAILABLE`. Always answers 202 with an operation: the work runs behind the response, and the Location points at the operation to poll. New area-specific requests must appear in current provider coverage; discover it with GET /sms/numbers/area-codes?countryCode=US. Coverage and subscription checks run before operation creation. Billing follows delivery. Replays return the original operation without checking current coverage. Idempotency-Key is optional and permanent when supplied (retained permanently, exceeding the 24-hour non-sliding minimum): repeating it returns the same operation forever, never a second number. A further number needs a new key or no key, including while others are still running. An optional promotionCode is redeemed with the number\'s charge, which follows delivery: a code billing refuses hands the number back, and its release operation carries the refusal (`reason` `charge_refused`, with `detail.chargeRefusal` `{ code: "promotion_code_rejected", detail: <why> }`). Requires the platforms:write permission bound to the project resource in the path. If the operation fails, its `error` is the problem of one of these codes: `ENTITLEMENT_REQUIRED`, `NUMBER_INVENTORY_UNAVAILABLE`, `NUMBER_ORDER_FAILED`, `NUMBER_ORDER_RECONCILIATION_REQUIRED`, `NUMBER_SEARCH_FAILED`.'
        return (await self._raw_resource.purchase_sms_number(input, options=options)).data

    async def release_imessage_dedicated_line(
        self, input: ReleaseImessageDedicatedLineInput, *, options: RequestOptions | None = None
    ) -> models.Operation:
        "Release dedicated iMessage line\n\nRemoves only iMessage from one dedicated line. Shared Voice is removed only when WhatsApp is absent; if WhatsApp remains, Voice, the resource, ownership, and phone number are preserved. Usually finishes inside this request and answers 200; a slow workflow answers 202 with an operation to poll. Takes no Idempotency-Key because the open iMessage charge period identifies this product tenure. If the operation fails, its `error` is the problem of one of these codes: `RESOURCE_NOT_FOUND`."
        return (
            await self._raw_resource.release_imessage_dedicated_line(input, options=options)
        ).data

    async def release_resource(
        self, input: ReleaseResourceInput, *, options: RequestOptions | None = None
    ) -> models.Operation:
        "Release resource\n\nGives one resource back, whatever it is. What that means is the resource's own business: an SMS number goes back to the provider and is retired, a dedicated iMessage line goes back to the shared pool and stays in existence for someone else to claim. Either way the provider is contacted first where there is one, then a single transaction disables every ability, ends the project's hold and closes the charge period — so a provider that refuses leaves the resource exactly as it was, still owned and still billed. A WhatsApp Business sender is the exception: Meta never holds its release. A number on a Photon VoIP line is deregistered as a best effort, tried up to three times, a second or two apart, only while the failure is temporary; a number the customer brought is not sent to Meta at all; the sender is retired either way, and the number stays in the customer's WhatsApp Business Account. Usually finishes inside this request and answers 200; if the provider is slow it answers 202 and the Location points at the operation to poll. The decrement runs behind the answer either way, so the resource is gone when you are told it is. Takes no Idempotency-Key — releasing the same resource twice is the same request. Releasing one that is already gone answers 404. Requires the platforms:write permission bound to the project resource in the path. If the operation fails, its `error` is the problem of one of these codes: `EMAIL_DOMAIN_RELEASE_FAILED`, `NUMBER_RELEASE_FAILED`, `RESOURCE_NOT_FOUND`, `TELEGRAM_RELEASE_FAILED`, `WHATSAPP_SENDER_RELEASE_FAILED`."
        return (await self._raw_resource.release_resource(input, options=options)).data

    async def release_whatsapp_dedicated_line(
        self, input: ReleaseWhatsappDedicatedLineInput, *, options: RequestOptions | None = None
    ) -> models.Operation:
        "Release dedicated WhatsApp line\n\nRemoves only WhatsApp from one dedicated line. Shared Voice is removed only when iMessage is absent; if iMessage remains, Voice, the resource, ownership, and phone number are preserved. Usually finishes inside this request and answers 200; a slow workflow answers 202 with an operation to poll. Takes no Idempotency-Key because the open WhatsApp charge period identifies this product tenure. If the operation fails, its `error` is the problem of one of these codes: `RESOURCE_NOT_FOUND`."
        return (
            await self._raw_resource.release_whatsapp_dedicated_line(input, options=options)
        ).data

    async def release_whatsapp_shared_line_assignment(
        self,
        input: ReleaseWhatsappSharedLineAssignmentInput,
        *,
        options: RequestOptions | None = None,
    ) -> models.SharedLineAssignment:
        "Release WhatsApp shared line assignment\n\nReleases a WhatsApp shared line assignment, freeing its seat for reassignment. The row is retained for audit and returned with releasedAt set, so repeating the call is safe. Requires the platforms:write permission bound to the project resource in the path."
        return (
            await self._raw_resource.release_whatsapp_shared_line_assignment(input, options=options)
        ).data

    async def replace_voice_profile_inbound(
        self, input: ReplaceVoiceProfileInboundInput, *, options: RequestOptions | None = None
    ) -> models.VoiceProfileInboundConfiguration:
        "Replace Voice inbound configuration\n\nCreates or fully replaces a profile's inbound destination when the shared profile version matches. The profileId may identify the default or an additional profile. Credentials are required and nullable; null removes destination authentication. A body that matches the stored destination and credentials changes nothing and keeps the profile version. Requires platforms:write bound to the path project."
        return (await self._raw_resource.replace_voice_profile_inbound(input, options=options)).data

    async def rotate_voice_profile_outbound_credential(
        self,
        input: RotateVoiceProfileOutboundCredentialInput,
        *,
        options: RequestOptions | None = None,
    ) -> models.RotateVoiceProfileOutboundCredentialResponse:
        "Rotate Voice outbound credential\n\nRotates a SIP profile's outbound credential when expectedVersion matches. The profileId may identify the default or an additional profile. Normal rotation gives the previous credential one hour of grace; emergency rotation gives none. The new password is returned once and is never recoverable: an idempotent replay returns null for password, so if the initial response is lost the client must call this endpoint again with a new Idempotency-Key and the current expectedVersion to mint a new password. Idempotency-Key is optional and retained permanently per project and operation (exceeding the 24-hour non-sliding minimum). Requires platforms:write bound to the path project."
        return (
            await self._raw_resource.rotate_voice_profile_outbound_credential(
                input, options=options
            )
        ).data

    async def set_imessage_profile_sharing(
        self, input: SetImessageProfileSharingInput, *, options: RequestOptions | None = None
    ) -> models.ImessageProfileSharing:
        "Set iMessage profile sharing\n\nTurns automatic sharing of the iMessage contact profile on or off for the project's dedicated lines. Lines in none mode and shared lines never share. Writing the current value changes nothing, so a repeated request needs no Idempotency-Key. The setting does not change any line's resourceVersion. Requires platforms:write bound to the path project."
        return (await self._raw_resource.set_imessage_profile_sharing(input, options=options)).data

    async def unassign_sms_line_campaign(
        self, input: UnassignSmsLineCampaignInput, *, options: RequestOptions | None = None
    ) -> models.Operation:
        "Unassign SMS line campaign\n\nAny project writer, including a scoped API key, may detach the campaign. The number and campaign remain owned. Requires expectedVersion. Local eligibility is blocked immediately; provider detachment runs asynchronously. If the operation fails, its `error` is the problem of one of these codes: `SMS_CAMPAIGN_PROVIDER_REJECTED`, `SMS_CAMPAIGN_RECONCILIATION_REQUIRED`, `SMS_CAMPAIGN_REVOKED`."
        return (await self._raw_resource.unassign_sms_line_campaign(input, options=options)).data

    async def unassign_voice_line_profile(
        self, input: UnassignVoiceLineProfileInput, *, options: RequestOptions | None = None
    ) -> None:
        "Unassign Voice line profile\n\nRemoves a line's explicit override when the resource version matches so the line follows the project default. Profiles and the pstn_voice ability are unchanged. Requires platforms:write bound to the path project."
        return (await self._raw_resource.unassign_voice_line_profile(input, options=options)).data

    async def update_default_voice_profile(
        self, input: UpdateDefaultVoiceProfileInput, *, options: RequestOptions | None = None
    ) -> models.VoiceProfile:
        "Update default Voice profile\n\nPatches the default profile's protocol or mediaEncryption when expectedVersion matches. Omitted fields are preserved. Its server-assigned name is immutable, and directional configuration addresses the profile by the id this resource returns. Requires platforms:write bound to the path project."
        return (await self._raw_resource.update_default_voice_profile(input, options=options)).data

    async def update_voice_profile(
        self, input: UpdateVoiceProfileInput, *, options: RequestOptions | None = None
    ) -> models.VoiceProfile:
        "Update Voice profile\n\nPatches an additional profile's name, protocol, or mediaEncryption when expectedVersion matches. Omitted fields are preserved. The default profile's metadata changes only through PATCH /v1/projects/{projectId}/platforms/voice/profiles/default, so a name, protocol, or mediaEncryption patch addressed to its profileId is refused with 409. Directional configuration is managed through the profile's inbound and outbound endpoints. Requires platforms:write bound to the path project."
        return (await self._raw_resource.update_voice_profile(input, options=options)).data

    async def update_voice_profile_inbound(
        self, input: UpdateVoiceProfileInboundInput, *, options: RequestOptions | None = None
    ) -> models.VoiceProfileInboundConfiguration:
        "Update Voice inbound configuration\n\nUpdates selected fields of a profile's inbound destination when the shared profile version matches. The profileId may identify the default or an additional profile. At least one of destinationUri or credentials is required. Credential omission preserves destination authentication, null removes it, and an object replaces it atomically. A request whose fields all match what is stored changes nothing and keeps the profile version. Requires platforms:write bound to the path project."
        return (await self._raw_resource.update_voice_profile_inbound(input, options=options)).data

    async def update_voice_profile_outbound_authentication(
        self,
        input: UpdateVoiceProfileOutboundAuthenticationInput,
        *,
        options: RequestOptions | None = None,
    ) -> models.UpdateVoiceProfileOutboundAuthenticationResponse:
        "Update Voice outbound authentication\n\nChanges a SIP profile's outbound Digest algorithm when expectedVersion matches. The profileId may identify the default or an additional profile. This policy-only change preserves the password, username, and any previous-password grace deadline. SHA-256 is recommended; MD5 is a weaker legacy option. Returns non-secret outbound metadata and the profile version. Requires platforms:write bound to the path project."
        return (
            await self._raw_resource.update_voice_profile_outbound_authentication(
                input, options=options
            )
        ).data


class AsyncProjectsBillingResource:
    def __init__(self, transport: AsyncTransport) -> None:
        self._raw_resource = AsyncRawProjectsBillingResource(transport)

    async def change_project_subscription_plan(
        self, input: ChangeProjectSubscriptionPlanInput, *, options: RequestOptions | None = None
    ) -> models.BillingOperation:
        "Change a project subscription's plan\n\nChanges the plan one of the project's subscriptions holds, redeeming promotionCode when given. Moving to a higher tier upgrades immediately; moving to a lower tier schedules a downgrade at period end. To leave a paid plan, change to the category's default plan (isDefault: true in listBillingPlans); to cancel a scheduledPlanChange, change to the plan currently held. Returns 202 Accepted with an ADS-0004 operation and a Location header to poll until succeeded or failed; replaying the request returns the same operation. Requires project:manage_billing. An Idempotency-Key header is optional; completed idempotency records are retained for at least 24 hours without sliding on retry."
        return (
            await self._raw_resource.change_project_subscription_plan(input, options=options)
        ).data

    async def get_billing_plan(
        self, input: GetBillingPlanInput, *, options: RequestOptions | None = None
    ) -> models.BillingPlan:
        "Get a billing plan\n\nReturns a single published billing plan by its id. No authentication is required. Reading the catalog does not change billing."
        return (await self._raw_resource.get_billing_plan(input, options=options)).data

    async def get_project_billing_operation(
        self, input: GetProjectBillingOperationInput, *, options: RequestOptions | None = None
    ) -> models.BillingOperation:
        "Get project billing operation\n\nReturns the authoritative ADS-0004 state of an asynchronous project billing operation. Poll while status is pending or requires_action (honoring Retry-After) until succeeded or failed."
        return (await self._raw_resource.get_project_billing_operation(input, options=options)).data

    async def get_project_billing_usage(
        self, input: GetProjectBillingUsageInput, *, options: RequestOptions | None = None
    ) -> models.GetProjectBillingUsageResponse:
        "Get project billing usage\n\nReturns the current billing-period metered usage of each subscription the project holds: its period, accrued cost, and usage per metric. Optionally filter by category. Requires project:read_usage. Does not modify billing."
        return (await self._raw_resource.get_project_billing_usage(input, options=options)).data

    async def get_project_subscription(
        self, input: GetProjectSubscriptionInput, *, options: RequestOptions | None = None
    ) -> models.BillingSubscription:
        "Get a project subscription\n\nReturns the authoritative live state of one of the project's subscriptions: the summary fields plus active plan terms, overrides, held fixed charges, coupons, billing period, and timeZone. Returns 404 SUBSCRIPTION_NOT_FOUND when the project holds no such subscription. Requires project:read_billing."
        return (await self._raw_resource.get_project_subscription(input, options=options)).data

    async def list_billing_plans(
        self, input: ListBillingPlansInput | None = None, *, options: RequestOptions | None = None
    ) -> models.ListBillingPlansResponse:
        "List billing plans\n\nLists published public billing plans. Optionally filter by category. No authentication is required. Reading the catalog does not change billing."
        return (await self._raw_resource.list_billing_plans(input, options=options)).data

    async def list_project_subscriptions(
        self, input: ListProjectSubscriptionsInput, *, options: RequestOptions | None = None
    ) -> models.ListProjectSubscriptionsResponse:
        "List project subscriptions\n\nLists a summary of each subscription the project holds, from low-latency snapshots: the plan held, the feature entitlements in effect, the payer's standing, and a scheduled plan change. For pricing, held fixed charges, coupons, and the billing period, read the subscription by id with getProjectSubscription. Requires project:read_usage."
        return (await self._raw_resource.list_project_subscriptions(input, options=options)).data

    async def preview_project_billing_change(
        self, input: PreviewProjectBillingChangeInput, *, options: RequestOptions | None = None
    ) -> models.BillingChangePreview:
        "Preview a project billing change\n\nPreviews a plan change (type: plan_change) or fixed-charge quantity change (type: fixed_charge) on one of the project's subscriptions, named by subscriptionId, returning simulated dueNow, dueLater, upcomingInvoices, and nextCharge. Execute plan changes with changeProjectSubscriptionPlan; fixed-charge units (such as dedicated lines and phone numbers) are purchased or released via their owning product APIs. Including promotionCode requires project:manage_billing. Does not modify billing."
        return (
            await self._raw_resource.preview_project_billing_change(input, options=options)
        ).data


class AsyncProjectsAgentProfileResource:
    def __init__(self, transport: AsyncTransport) -> None:
        self._raw_resource = AsyncRawProjectsAgentProfileResource(transport)

    async def commit_avatar(
        self, input: CommitAgentProfileAvatarInput, *, options: RequestOptions | None = None
    ) -> models.AgentProfile:
        "Commit agent avatar\n\nCommits an agent avatar previously uploaded through createAgentProfileAvatarUpload. Call this only after the direct multipart upload succeeds, using the uploadId from the same upload session. The service validates the temporary object's Project ownership, size, content type, image bytes, dimensions, encryption, and age before changing the agent profile."
        return (await self._raw_resource.commit_avatar(input, options=options)).data

    async def create_avatar_upload(
        self, input: CreateAgentProfileAvatarUploadInput, *, options: RequestOptions | None = None
    ) -> models.AgentProfileAvatarUpload:
        "Create agent avatar upload\n\nCreates a ten-minute, Project-bound presigned S3 POST for a JPEG, PNG, or WebP agent avatar up to 5 MiB. Copy every returned formFields entry into a multipart/form-data request to uploadUrl, append the local file as the final form part, and upload it directly without sending Photon credentials. After the upload succeeds, call commitAgentProfileAvatar with the returned uploadId. Do not cache or log the upload URL or form fields."
        return (await self._raw_resource.create_avatar_upload(input, options=options)).data

    async def get(
        self, input: GetAgentProfileInput, *, options: RequestOptions | None = None
    ) -> models.AgentProfile:
        "Get agent profile\n\nReturns the agent profile belonging to the identified project. The profile is project-scoped and is distinct from the authenticated account's personal profile. Use the dedicated avatar operations when uploading or removing an agent avatar."
        return (await self._raw_resource.get(input, options=options)).data

    async def reset_avatar(
        self, input: ResetAgentProfileAvatarInput, *, options: RequestOptions | None = None
    ) -> models.AgentProfile:
        "Reset agent avatar\n\nReplaces the selected project's agent avatar with the project's default avatar, a generated planet image derived from the project ID, and returns the updated agent profile. The reset does not restore an earlier avatar: a custom avatar it replaces is discarded and must be uploaded and committed again to use it. When the default avatar is already in use, the profile is returned unchanged. This does not change the account's personal profile picture."
        return (await self._raw_resource.reset_avatar(input, options=options)).data

    async def update(
        self, input: UpdateAgentProfileInput, *, options: RequestOptions | None = None
    ) -> models.AgentProfile:
        "Update agent profile\n\nUpdates the supplied firstName and lastName fields in the project's agent profile and returns the updated profile. Avatar upload, commit and reset are separate operations. The caller must be authorized to change configuration for the selected project."
        return (await self._raw_resource.update(input, options=options)).data


class AsyncProjectsResource:
    def __init__(self, transport: AsyncTransport) -> None:
        self._raw_resource = AsyncRawProjectsResource(transport)
        self.agent_profile = AsyncProjectsAgentProfileResource(transport)
        self.billing = AsyncProjectsBillingResource(transport)
        self.platforms = AsyncProjectsPlatformsResource(transport)

    async def add_space_participant(
        self, input: AddSpaceParticipantInput, *, options: RequestOptions | None = None
    ) -> None:
        "Add a Space participant\n\nAdds a Project User to a Space that supports participant management. Returns 204 when the User already participates, or an empty 202 when accepted."
        return (await self._raw_resource.add_space_participant(input, options=options)).data

    async def count_messages(
        self, input: CountMessagesInput, *, options: RequestOptions | None = None
    ) -> models.CountMessagesResponse:
        "Count Messages\n\nCounts matching Messages before pagination. Delivery updates do not add Messages; results are eventually consistent."
        return (await self._raw_resource.count_messages(input, options=options)).data

    async def count_spaces(
        self, input: CountSpacesInput, *, options: RequestOptions | None = None
    ) -> models.SpaceCount:
        "Count Spaces\n\nCounts distinct Spaces matching the list filters; multiple matching Messages count once. Results are eventually consistent."
        return (await self._raw_resource.count_spaces(input, options=options)).data

    async def count_users(
        self, input: CountUsersInput, *, options: RequestOptions | None = None
    ) -> models.UserCount:
        "Count Users\n\nCounts distinct Users matching the list filters, including incoming senders or outgoing recipients selected by Message filters. Results are eventually consistent."
        return (await self._raw_resource.count_users(input, options=options)).data

    async def create_or_get_space(
        self, input: CreateOrGetSpaceInput, *, options: RequestOptions | None = None
    ) -> models.PlatformSpace | None:
        "Create or get a Space\n\nCreates or returns a project Space. When supplied, Idempotency-Key binds the project, platform, unordered initial User IDs, and explicit actorId (when provided) for at least 24 hours after workflow completion; omitting it starts an independent request. Concurrent matching requests join the same operation; conflicting reuse returns 422 immediately, including while in flight. A new email key creates a new thread; direct Spaces and SMS groups converge by participants. Every creation and successful replay requires at least one currently project-owned Agent, or for iMessage a shared-line Agent in a direct Space whose peer has an active Assignment of this project on that line. When actorId is omitted, Photon infers the executing Agent line from the Space participants, selecting the earliest-created project line when multiple lines participate. For iMessage, an existing exact match is reused; otherwise the selected dedicated phone Agent creates the native direct chat or group. Multiple matching native groups return SPACE_AMBIGUOUS; incomplete group membership cannot establish an exact match. Replays return 200 and the current stored Space, with Idempotent-Replayed: true. A timeout does not cancel accepted work: retry the same key and input when Idempotency-Key was supplied; retrying without one starts a new request."
        return (await self._raw_resource.create_or_get_space(input, options=options)).data

    async def create_or_get_user(
        self, input: CreateOrGetUserInput, *, options: RequestOptions | None = None
    ) -> models.PlatformUser:
        "Create or get a User\n\nCreates or reconciles a User by normalized handle. WhatsApp and iMessage phone classification uses line allocation and project ownership; New iMessage email handles start as Human without lookup; existing email identities retain their producer-observed classification and ownership. WhatsApp Business uses project ownership. These three platforms perform no provider profile or enrichment fetch. Shared Agents expose type=shared without ownership IDs; dedicated Agents expose resourceId for this project or pairwise managedBy for another project. Dedicated lines without an active owner are unavailable. SMS retains its existing ownership and phone number enrichment behavior. Email retains domain ownership resolution, lowercase ASCII domains and case-preserved local parts. Dependency failures fail before classification writes. The natural identity is the project path ID, platform, and handle. Retrying after a committed creation whose response was lost returns the same User with 200 rather than replaying 201."
        return (await self._raw_resource.create_or_get_user(input, options=options)).data

    async def create_project_api_key(
        self, input: CreateProjectApiKeyInput, *, options: RequestOptions | None = None
    ) -> models.CreateProjectApiKeyResponse:
        "Create project API key\n\nCreates a key bound to the selected project using the supplied name, permissions and optional expiry. The secret is returned only in the initial 201 response; idempotent replays within the non-sliding 24-hour Idempotency-Key retention window return 201 with secret set to null and Idempotent-Replayed: true, and a client that lost the first response must recreate the key because other reads never return it. Store it securely. The key is scoped to this project and does not grant account-level access."
        return (await self._raw_resource.create_project_api_key(input, options=options)).data

    async def create_webhook_destination(
        self, input: CreateWebhookDestinationInput, *, options: RequestOptions | None = None
    ) -> models.CreateWebhookDestinationResponse:
        "Create webhook destination\n\nCreates a webhook destination for the selected project using its URL, payload API version, event selection and other documented settings. The initial 201 response includes the signing secret once, never in destination reads; store it securely for signature verification. Completed Idempotency-Key outcomes are retained for at least 24 hours from completion without extending expiry on retries: a retry with the same optional Idempotency-Key and request body within that window returns 201 with signingSecret set to null and Idempotent-Replayed: true without creating a second destination, and if the initial response is lost you must rotate the signing secret or recreate the destination. The API version must be selectable and selected event types must belong to that version's catalog."
        return (await self._raw_resource.create_webhook_destination(input, options=options)).data

    async def delete(
        self, input: DeleteProjectInput, *, options: RequestOptions | None = None
    ) -> models.Project:
        "Delete project\n\nStarts deletion of the identified project using a credential authorized for project management. Inspect the documented response and use getProjectClosureStatus with the organization and project identifiers to read closure progress. A project API key is not an accepted credential for this operation."
        return (await self._raw_resource.delete(input, options=options)).data

    async def delete_message(
        self, input: DeleteMessageInput, *, options: RequestOptions | None = None
    ) -> None:
        "Delete a Message\n\nDeletes an outbound Message or withdraws an outbound reaction sent by a Project Agent line. Returns 204 when already deleted, or an empty 202 when accepted for asynchronous execution."
        return (await self._raw_resource.delete_message(input, options=options)).data

    async def delete_webhook_destination(
        self, input: DeleteWebhookDestinationInput, *, options: RequestOptions | None = None
    ) -> models.WebhookDestination:
        "Delete webhook destination\n\nDeletes the selected project's destination and returns its stable tombstone. Repeated deletion returns the deletion representation. This operation removes the destination configuration; it is separate from disabling a destination through an update."
        return (await self._raw_resource.delete_webhook_destination(input, options=options)).data

    async def download_attachment(
        self, input: DownloadAttachmentInput, *, options: RequestOptions | None = None
    ) -> bytes:
        "Download attachment\n\nDownloads an Attachment's bytes. If unavailable after ten seconds, returns ATTACHMENT_NOT_READY with Retry-After: 5."
        return (await self._raw_resource.download_attachment(input, options=options)).data

    async def get(
        self, input: GetProjectInput, *, options: RequestOptions | None = None
    ) -> models.Project:
        "Get project\n\nReturns the identified project's settings for an authorized caller. The credential must be allowed to access that project; possession of an unrelated project's key does not provide access. Missing and deleted projects are reported through the documented error responses."
        return (await self._raw_resource.get(input, options=options)).data

    async def get_attachment(
        self, input: GetAttachmentInput, *, options: RequestOptions | None = None
    ) -> models.Attachment:
        "Get attachment\n\nReturns an Attachment's metadata. Use the content endpoint to download its bytes. If its metadata is unavailable after ten seconds, returns ATTACHMENT_NOT_READY with Retry-After: 5."
        return (await self._raw_resource.get_attachment(input, options=options)).data

    async def get_developer_otel_query_schema(
        self, input: GetDeveloperOtelQuerySchemaInput, *, options: RequestOptions | None = None
    ) -> models.GetDeveloperOtelQuerySchemaResponse:
        "Get the Developer OTel query schema\n\nReturns the logical tables and columns the advanced query endpoint can read, together with the supported SQL capabilities and request limits. Callers, especially agents, should read this schema instead of guessing column names."
        return (
            await self._raw_resource.get_developer_otel_query_schema(input, options=options)
        ).data

    async def get_developer_trace(
        self, input: GetDeveloperTraceInput, *, options: RequestOptions | None = None
    ) -> models.GetDeveloperTraceResponse:
        "Get a Developer trace\n\nReturns the complete Project-visible stored OTLP trace without rewriting Span fields or attributes."
        return (await self._raw_resource.get_developer_trace(input, options=options)).data

    async def get_event_query_schema(
        self, input: GetEventQuerySchemaInput, *, options: RequestOptions | None = None
    ) -> models.GetEventQuerySchemaResponse:
        "Get the Events SQL schema\n\nReturns the SQL schema of the change history tables (message_events, space_events, user_events, call_events), supported queries, and limits for the selected API version."
        return (await self._raw_resource.get_event_query_schema(input, options=options)).data

    async def get_message(
        self, input: GetMessageInput, *, options: RequestOptions | None = None
    ) -> models.PlatformMessage | None:
        "Get a Message\n\nReturns one stored Message by canonical Photon Message ID on any supported contract platform. The globally unique Message ID is resolved within the authorized Project. Unsupported platform Messages are outside this collection and return MESSAGE_NOT_FOUND."
        return (await self._raw_resource.get_message(input, options=options)).data

    async def get_project_api_key(
        self, input: GetProjectApiKeyInput, *, options: RequestOptions | None = None
    ) -> models.ApiKey:
        "Get project API key\n\nReturns the identified key on the selected project. Revoked and expired keys are returned too: revokedAt and expiresAt tell them apart from a live key. The response contains key metadata and permissions, never the secret value."
        return (await self._raw_resource.get_project_api_key(input, options=options)).data

    async def get_space(
        self, input: GetSpaceInput, *, options: RequestOptions | None = None
    ) -> models.PlatformSpace | None:
        "Get a Space\n\nReturns one stored Space by canonical Photon Space ID. A Space of a kind its platform does not support returns OPERATION_UNAVAILABLE."
        return (await self._raw_resource.get_space(input, options=options)).data

    async def get_space_participant(
        self, input: GetSpaceParticipantInput, *, options: RequestOptions | None = None
    ) -> models.PlatformUser | None:
        "Get a Space participant\n\nReturns one User participating in the Space. Returns SPACE_NOT_FOUND when the Space does not exist, PARTICIPANT_NOT_FOUND when the User is not a participant in this Space, or USER_NOT_FOUND when the participant's User record cannot be read."
        return (await self._raw_resource.get_space_participant(input, options=options)).data

    async def get_user(
        self, input: GetUserInput, *, options: RequestOptions | None = None
    ) -> models.PlatformUser | None:
        "Get an User\n\nReturns one User after refreshing its Human or Agent classification and project ownership where supported. iMessage email identities retain their producer-observed classification and ownership because no current email ownership lookup is available. WhatsApp, WhatsApp Business and iMessage perform no provider fetch; only SMS Human classifications perform a phone number lookup. Current-project Agents expose resourceId; external-project Agents expose only pairwise managedBy. Conditional response evaluation uses the post-reconciliation representation. Stored reads use each platform definition; projection requires adapter support."
        return (await self._raw_resource.get_user(input, options=options)).data

    async def get_webhook_destination(
        self, input: GetWebhookDestinationInput, *, options: RequestOptions | None = None
    ) -> models.WebhookDestination:
        "Get webhook destination\n\nReturns the configuration of one webhook destination belonging to the selected project. Missing or deleted destinations are reported as errors. This read does not disclose the signing secret returned when the destination or a secret rotation was created."
        return (await self._raw_resource.get_webhook_destination(input, options=options)).data

    async def get_webhook_event_schema(
        self, input: GetWebhookEventSchemaInput, *, options: RequestOptions | None = None
    ) -> models.WebhookEventSchema:
        "Get webhook event schema\n\nReturns the published reader JSON Schema for eventType in the requested webhook apiVersion. Use it to interpret events for that exact payload version. The response media type is application/schema+json; an authorized conditional request may return 304 without a body. Unsupported event/version combinations are rejected."
        return (await self._raw_resource.get_webhook_event_schema(input, options=options)).data

    async def list_attachments(
        self, input: ListAttachmentsInput, *, options: RequestOptions | None = None
    ) -> models.AttachmentPage:
        "List attachments\n\nLists the Project's Attachment metadata, with optional time filters. An Attachment can be absent until its upload finishes, which advances its updatedAt; follow changes with updatedSince."
        return (await self._raw_resource.list_attachments(input, options=options)).data

    async def list_developer_otel_logs(
        self, input: ListDeveloperOtelLogsInput, *, options: RequestOptions | None = None
    ) -> models.ListDeveloperOtelLogsResponse:
        "List Developer OTel log records\n\nReturns Project-visible Developer LogRecords in Timestamp, TraceId, SpanId descending order; records that tie on all three keep the same order on every call. The from/to range uses RFC 3339 timestamps at millisecond precision. To read the next page, send nextPageToken as pageToken with the same range and filters, until a response has no nextPageToken."
        return (await self._raw_resource.list_developer_otel_logs(input, options=options)).data

    async def list_developer_traces(
        self, input: ListDeveloperTracesInput, *, options: RequestOptions | None = None
    ) -> models.ListDeveloperTracesResponse:
        "List Developer traces\n\nReturns root Span summaries in Timestamp and TraceId descending order. The from/to range uses RFC 3339 timestamps at millisecond precision. To read the next page, send nextPageToken as pageToken with the same range and filters, until a response has no nextPageToken."
        return (await self._raw_resource.list_developer_traces(input, options=options)).data

    async def list_messages(
        self, input: ListMessagesInput, *, options: RequestOptions | None = None
    ) -> models.MessagePage:
        "List Messages\n\nLists the Project's Messages, with optional resource, conversation, soft-delete, and time filters. Results are eventually consistent."
        return (await self._raw_resource.list_messages(input, options=options)).data

    async def list_project_api_keys(
        self, input: ListProjectApiKeysInput, *, options: RequestOptions | None = None
    ) -> models.ListProjectApiKeysResponse:
        "List project API keys\n\nLists the API keys on the selected project, ordered newest first. Revoked keys are not listed; expired keys stay listed until they are revoked. Entries contain key metadata and permissions, never secret values. Use the returned identifiers to manage an existing key; lost secrets cannot be recovered through this operation."
        return (await self._raw_resource.list_project_api_keys(input, options=options)).data

    async def list_spaces(
        self, input: ListSpacesInput, *, options: RequestOptions | None = None
    ) -> models.SpacePage:
        "List Spaces\n\nLists the Project's stored Spaces, with optional participant and Message filters. Results are eventually consistent."
        return (await self._raw_resource.list_spaces(input, options=options)).data

    async def list_users(
        self, input: ListUsersInput, *, options: RequestOptions | None = None
    ) -> models.UserPage:
        "List Users\n\nLists stored Users without refreshing their classification; use Get User for current details. Message filters select incoming senders or outgoing recipients, excluding the Message's own endpoint."
        return (await self._raw_resource.list_users(input, options=options)).data

    async def list_webhook_api_versions(
        self, input: ListWebhookApiVersionsInput, *, options: RequestOptions | None = None
    ) -> models.ListWebhookApiVersionsResponse:
        "List webhook API versions\n\nLists the published webhook payload API versions and their lifecycle metadata. The list is the same for every project. Use the selectable indicator when choosing a version for a destination. These payload dates are separate from SDK package versions. An authorized conditional request may return 304 without a response body."
        return (await self._raw_resource.list_webhook_api_versions(input, options=options)).data

    async def list_webhook_destinations(
        self, input: ListWebhookDestinationsInput, *, options: RequestOptions | None = None
    ) -> models.WebhookDestinationPage:
        "List webhook destinations\n\nReturns a cursor-paginated page of active webhook destinations configured for the selected project. Use pageSize and pageToken to navigate it. The listing returns destination configuration, never signing secrets."
        return (await self._raw_resource.list_webhook_destinations(input, options=options)).data

    async def list_webhook_egress_addresses(
        self, input: ListWebhookEgressAddressesInput, *, options: RequestOptions | None = None
    ) -> models.ListWebhookEgressAddressesResponse:
        "List webhook egress addresses\n\nReturns the public network addresses from which this environment sends webhook deliveries. Use this information when configuring the receiving system's network allowlist. The result is environment-specific and does not describe the API service's ingress addresses."
        return (await self._raw_resource.list_webhook_egress_addresses(input, options=options)).data

    async def list_webhook_event_types(
        self, input: ListWebhookEventTypesInput, *, options: RequestOptions | None = None
    ) -> models.ListWebhookEventTypesResponse:
        "List webhook event types\n\nLists the webhook event types available in the requested apiVersion, including their descriptions, audiences and reader-schema URLs. Use this versioned catalog when selecting a destination's enabledEvents. The response may include version-retirement information; an authorized conditional request can return 304 without a body."
        return (await self._raw_resource.list_webhook_event_types(input, options=options)).data

    async def mark_space_read(
        self, input: MarkSpaceReadInput, *, options: RequestOptions | None = None
    ) -> None:
        "Mark a Space as read\n\nMarks a Space as read on platforms that support conversation-level read receipts. Returns 204 when no unread change remains, or an empty 202 when accepted; success is reported as space.reads.updated, failure as space.read.failed."
        return (await self._raw_resource.mark_space_read(input, options=options)).data

    async def query_developer_otel(
        self, input: QueryDeveloperOtelInput, *, options: RequestOptions | None = None
    ) -> models.QueryDeveloperOtelResponse:
        "Query Developer OTel data\n\nExecutes one parameterized, read-only ClickHouse SELECT statement against the current Project's telemetry tables (otel_logs, otel_traces) and hourly rollup views (otel_request_hours, otel_delivery_duration_hours, otel_delivery_count_hours), plus the cluster-wide otel_rollup_hours completion watermark view. Supports non-recursive CTEs, subqueries, JOINs, and UNION; SELECT without FROM remains disabled, as do GLOBAL, ASOF, and PASTE JOIN. Every tenant source is subject to the authorized Project's Row Policies; otel_rollup_hours carries no tenant data. This advanced endpoint supplements the basic resource endpoints."
        return (await self._raw_resource.query_developer_otel(input, options=options)).data

    async def query_events(
        self, input: QueryEventsInput, *, options: RequestOptions | None = None
    ) -> models.QueryEventsResponse:
        "Query events\n\nRuns one read-only ClickHouse SQL SELECT statement over the Project's message_events, space_events, user_events, call_events tables, at most 65536 UTF-8 bytes. Get the SQL schema for supported columns, capabilities, and limits.\n\nparameters holds the values for the {name:Type} placeholders in sql, keyed by name and passed as strings. Placeholders take scalar types only, so pass a list as one delimited string. At most 64 parameters and 32768 UTF-8 bytes in total."
        return (await self._raw_resource.query_events(input, options=options)).data

    async def remove_space_participant(
        self, input: RemoveSpaceParticipantInput, *, options: RequestOptions | None = None
    ) -> None:
        "Remove a Space participant\n\nRemoves a participant User from a Space that supports participant management, or leaves the group when userId is the Agent line itself. Returns 204 when the User is already absent, or an empty 202 when accepted."
        return (await self._raw_resource.remove_space_participant(input, options=options)).data

    async def retry_webhook_delivery(
        self, input: RetryWebhookDeliveryInput, *, options: RequestOptions | None = None
    ) -> models.RetryWebhookDeliveryResponse:
        "Retry webhook delivery\n\nRequests an immediate attempt of the selected delivery if it is still the waiting head for its destination and event type. This overrides the current backoff, including Retry-After, once. It preserves event identity and the retry budget. Delivered, active, disabled and dead-lettered deliveries cannot be retried. A 202 acknowledges the wake-up, not successful delivery."
        return (await self._raw_resource.retry_webhook_delivery(input, options=options)).data

    async def revoke_project_api_key(
        self, input: RevokeProjectApiKeyInput, *, options: RequestOptions | None = None
    ) -> models.ApiKey:
        "Revoke project API key\n\nRevokes the identified key on the selected project and returns its revoked metadata. Repeating the deletion returns the same revokedAt value. This operation does not rotate the key or return a replacement secret. A key whose managedBy is set is revoked only by that service and returns 409 API_KEY_MANAGED."
        return (await self._raw_resource.revoke_project_api_key(input, options=options)).data

    async def rotate_webhook_signing_secret(
        self, input: RotateWebhookSigningSecretInput, *, options: RequestOptions | None = None
    ) -> models.RotateWebhookSigningSecretResponse:
        "Rotate webhook signing secret\n\nRotates the signing secret for the selected project's webhook destination and returns the new secret once. The optional overlapSeconds controls the requested overlap with the previous secret according to the documented request constraints. Store the new secret securely and update the receiver's signature verification configuration; destination reads never return it. Completed Idempotency-Key outcomes are retained for at least 24 hours from completion without extending expiry on retries: a retry with the same optional Idempotency-Key and request body within that window returns 200 with signingSecret set to null and Idempotent-Replayed: true without rotating again, and if the initial response is lost you must rotate the secret again with a new key."
        return (await self._raw_resource.rotate_webhook_signing_secret(input, options=options)).data

    async def send_message(
        self, input: SendMessageInput, *, options: RequestOptions | None = None
    ) -> models.SentMessage:
        "Send a Message\n\nSends SMS, email, WhatsApp Personal, WhatsApp Business, iMessage, or Telegram text and image messages. A shared iMessage line sends only in direct Spaces, only to a peer with an active Assignment who has messaged it since that Assignment. SMS and MMS require current Platforms authorization for the sender and every recipient; campaign eligibility is required unless every recipient is in-network. Accepts an optional Idempotency-Key scoped to the Project and sendMessage operation, retaining deduplication records for at least 24 hours; omitting it sends a new Message."
        return (await self._raw_resource.send_message(input, options=options)).data

    async def update(
        self, input: UpdateProjectInput, *, options: RequestOptions | None = None
    ) -> models.Project:
        "Update project\n\nUpdates the identified project's name, slug, or both, and returns the updated project; an omitted field keeps its value. A slug is checked as createProject checks one: 422 for its shape, 400 INVALID_ARGUMENT when reserved, 409 SLUG_TAKEN when another live project holds it. The old slug is freed at once and does not redirect. Use an authorized account or organization service-identity credential; a project API key is not accepted."
        return (await self._raw_resource.update(input, options=options)).data

    async def update_project_api_key(
        self, input: UpdateProjectApiKeyInput, *, options: RequestOptions | None = None
    ) -> models.ApiKey:
        "Update project API key\n\nRenames the identified project key, replaces its permission list, or both, and returns the updated metadata. A supplied permission list replaces the whole list. Sending the name and permissions the key already has leaves it unchanged. This request does not create a new secret or change the key's expiry or project binding. A key whose managedBy is set is changed only by that service and returns 409 API_KEY_MANAGED."
        return (await self._raw_resource.update_project_api_key(input, options=options)).data

    async def update_space(
        self, input: UpdateSpaceInput, *, options: RequestOptions | None = None
    ) -> None:
        "Update a Space\n\nUpdates Space metadata (name, avatar, or background) on a supported Space kind. Returns an empty 202 when accepted; subscribe to space.updated and space.update.failed for the outcome."
        return (await self._raw_resource.update_space(input, options=options)).data

    async def update_webhook_destination(
        self, input: UpdateWebhookDestinationInput, *, options: RequestOptions | None = None
    ) -> models.WebhookDestination:
        "Update webhook destination\n\nUpdates the supplied URL, name, description, status or enabledEvents fields on a project's webhook destination and returns its updated configuration. The payload API version is not a mutable field in this request. Event selections are checked against the destination's versioned catalog; signing-secret rotation is a separate operation."
        return (await self._raw_resource.update_webhook_destination(input, options=options)).data

    async def upload_attachment(
        self, input: UploadAttachmentInput, *, options: RequestOptions | None = None
    ) -> models.Attachment:
        "Upload attachment\n\nUploads a file and returns its Attachment once ready to download. When supplied, Idempotency-Key deduplicates uploads within the Project over the declared metadata and file bytes, retaining completed records for at least 24 hours; omitting it starts an independent upload."
        return (await self._raw_resource.upload_attachment(input, options=options)).data


class AsyncAccountResource:
    def __init__(self, transport: AsyncTransport) -> None:
        self._raw_resource = AsyncRawAccountResource(transport)

    async def commit_profile_picture(
        self, input: CommitAccountProfilePictureInput, *, options: RequestOptions | None = None
    ) -> models.Account:
        "Commit profile picture\n\nCommits a profile picture previously uploaded through createAccountProfilePictureUpload. Call this only after the direct multipart upload succeeds, using the uploadId from the same upload session. The service validates the temporary object's ownership, size, content type, image bytes, dimensions, encryption, and age before changing the Account."
        return (await self._raw_resource.commit_profile_picture(input, options=options)).data

    async def create_account_service_key(
        self, input: CreateAccountServiceKeyInput, *, options: RequestOptions | None = None
    ) -> models.CreateAccountServiceKeyResponse:
        "Create Account Service Key\n\nCreates a service key for the authenticated account with the supplied name and optional expiresAt. Returns 201 with key metadata and a one-time credential on creation; store the credential securely because a replay with the same Idempotency-Key returns secret set to null, the listing endpoint never returns credentials, and a client that lost the first response—including when the initial request times out on the server after the key commits—must revoke or recreate the credential. Completed Idempotency-Key outcomes are retained for 24 hours from completion without sliding on retries. A same-key retry sent after the key's own expiresAt has passed returns 400 instead of the replayed 201, because expiresAt is validated before execution. These credentials act as the account and must not be distributed as project-scoped keys."
        return (await self._raw_resource.create_account_service_key(input, options=options)).data

    async def create_profile_picture_upload(
        self,
        input: CreateAccountProfilePictureUploadInput,
        *,
        options: RequestOptions | None = None,
    ) -> models.ProfilePictureUpload:
        "Create profile picture upload\n\nCreates a ten-minute, Account-bound presigned S3 POST for a JPEG, PNG, or WebP profile picture up to 5 MiB. Copy every returned formFields entry into a multipart/form-data request to uploadUrl, append the local file as the final form part, and upload it directly without sending Photon credentials. After the upload succeeds, call commitAccountProfilePicture with the returned uploadId. Do not cache or log the upload URL or form fields."
        return (await self._raw_resource.create_profile_picture_upload(input, options=options)).data

    async def delete(
        self, input: DeleteAccountInput | None = None, *, options: RequestOptions | None = None
    ) -> models.Account:
        "Delete account\n\nDeletes the authenticated account and returns its account tombstone. The operation is rejected while the account still owns organizations; transfer or close those organizations before retrying. This endpoint acts on the caller's account and does not accept another account's identifier."
        return (await self._raw_resource.delete(input, options=options)).data

    async def get(
        self, input: GetAccountInput | None = None, *, options: RequestOptions | None = None
    ) -> models.Account:
        "Get account\n\nReturns the profile of the authenticated account. The account is selected from the credential rather than a request parameter. A missing or deleted account is reported as an error instead of an empty profile."
        return (await self._raw_resource.get(input, options=options)).data

    async def get_oauth_grant(
        self, input: GetOAuthGrantInput, *, options: RequestOptions | None = None
    ) -> models.OAuthGrant:
        "Get OAuth grant\n\nReturns one of the authenticated user's active grants. A revoked grant answers 404."
        return (await self._raw_resource.get_oauth_grant(input, options=options)).data

    async def list_account_service_keys(
        self,
        input: ListAccountServiceKeysInput | None = None,
        *,
        options: RequestOptions | None = None,
    ) -> models.ListAccountServiceKeysResponse:
        "List Account Service Keys\n\nReturns metadata for the authenticated account's unrevoked service keys, including expired keys, ordered newest first. Secret values are not returned; a key's credential is disclosed only when that key is created."
        return (await self._raw_resource.list_account_service_keys(input, options=options)).data

    async def list_oauth_grants(
        self, input: ListOAuthGrantsInput | None = None, *, options: RequestOptions | None = None
    ) -> models.ListOAuthGrantsResponse:
        "List OAuth grants\n\nLists the applications the authenticated user has connected: one grant per connection, each to one organization and to all or selected projects."
        return (await self._raw_resource.list_oauth_grants(input, options=options)).data

    async def reset_profile_picture(
        self,
        input: ResetAccountProfilePictureInput | None = None,
        *,
        options: RequestOptions | None = None,
    ) -> models.Account:
        "Remove profile picture\n\nRemoves the authenticated account's custom profile picture and returns the account using its default picture. This operation does not upload a replacement; use the upload-and-commit operations when setting a new custom picture."
        return (await self._raw_resource.reset_profile_picture(input, options=options)).data

    async def revoke_account_service_key(
        self, input: RevokeAccountServiceKeyInput, *, options: RequestOptions | None = None
    ) -> models.RevokeAccountServiceKeyResponse:
        "Revoke Account Service Key\n\nRevokes the account-owned service key identified by serviceKeyId and returns its revoked metadata. Repeating the revocation is stable. Revocation changes the credential's validity; it does not create a replacement key."
        return (await self._raw_resource.revoke_account_service_key(input, options=options)).data

    async def revoke_oauth_grant(
        self, input: RevokeOAuthGrantInput, *, options: RequestOptions | None = None
    ) -> None:
        "Revoke OAuth grant\n\nRevokes one grant. Its tokens stop working at once and its refresh token ends; other grants of the same application are untouched. Safe to repeat."
        return (await self._raw_resource.revoke_oauth_grant(input, options=options)).data

    async def update(
        self, input: UpdateAccountInput, *, options: RequestOptions | None = None
    ) -> models.Account:
        "Update account\n\nUpdates the supplied firstName and lastName fields on the authenticated account and returns the updated profile. Only the documented profile fields can be changed through this endpoint; profile-picture uploads and phone-number verification use their dedicated operations."
        return (await self._raw_resource.update(input, options=options)).data

    async def update_oauth_grant(
        self, input: UpdateOAuthGrantInput, *, options: RequestOptions | None = None
    ) -> models.OAuthGrant:
        "Update OAuth grant projects\n\nReplaces the projects a grant covers. Takes effect on the application's next request."
        return (await self._raw_resource.update_oauth_grant(input, options=options)).data


class AsyncAuthDeviceResource:
    def __init__(self, transport: AsyncTransport) -> None:
        self._raw_resource = AsyncRawAuthDeviceResource(transport)

    async def authorize(
        self, input: DeviceAuthorizeInput | None = None, *, options: RequestOptions | None = None
    ) -> models.DeviceAuthorizeResponse:
        "Start device authorization\n\nStarts the device authorization flow for a CLI or another device without a browser. Show the verification URL and user code, then poll the token endpoint at the returned interval. No request fields are required; any supplied body is ignored."
        return (await self._raw_resource.authorize(input, options=options)).data

    async def token(
        self, input: DeviceTokenInput, *, options: RequestOptions | None = None
    ) -> models.DeviceTokenResponse:
        "Exchange device code or refresh token\n\nExchanges an authorized device code or a refresh token for an access token and rotating refresh token. Accepts JSON and form-encoded bodies. While polling, wait at least interval seconds and increase the interval on slow_down. Store the new refresh token after every successful grant.\n\nThis SDK method sends uncompressed JSON (application/json). Other request formats described above apply to direct HTTP requests."
        return (await self._raw_resource.token(input, options=options)).data


class AsyncAuthResource:
    def __init__(self, transport: AsyncTransport) -> None:
        self._raw_resource = AsyncRawAuthResource(transport)
        self.device = AsyncAuthDeviceResource(transport)

    async def create_organization_sso_portal_link(
        self, input: CreateOrganizationSsoPortalLinkInput, *, options: RequestOptions | None = None
    ) -> models.CreateOrganizationSsoPortalLinkResponse:
        "Create organization setup portal link\n\nReturns an organization setup portal URL. Supply returnTo and optionally intent, either sso or domain_verification; sso is the default. Open the returned URL to complete the selected setup flow."
        return (
            await self._raw_resource.create_organization_sso_portal_link(input, options=options)
        ).data

    async def disable_organization_sso(
        self, input: DisableOrganizationSsoInput, *, options: RequestOptions | None = None
    ) -> models.OrganizationSsoConfiguration:
        "Disable organization SSO\n\nDeletes the provider connection, releases the SSO requirement once the connection is gone, then unbinds the chosen domains. Retry with the same Idempotency-Key to resume or await the same run; completed outcomes are retained for a non-sliding 24-hour window."
        return (await self._raw_resource.disable_organization_sso(input, options=options)).data

    async def get_organization_connection_status(
        self, input: GetOrganizationConnectionStatusInput, *, options: RequestOptions | None = None
    ) -> models.OrganizationConnectionStatus:
        "Get organization connection status\n\nRequires current human organization membership. Synchronization status does not attest SSO configuration or completed authorization."
        return (
            await self._raw_resource.get_organization_connection_status(input, options=options)
        ).data

    async def get_organization_sso_configuration(
        self, input: GetOrganizationSsoConfigurationInput, *, options: RequestOptions | None = None
    ) -> models.OrganizationSsoConfiguration:
        "Get organization SSO configuration\n\nReturns the selected organization’s SSO connection state, configuration version, and desired and effective policy settings. Read policySyncStatus alongside the enforcement fields to distinguish requested settings from synchronized settings."
        return (
            await self._raw_resource.get_organization_sso_configuration(input, options=options)
        ).data

    async def list_oauth_scopes(
        self, input: ListOAuthScopesInput | None = None, *, options: RequestOptions | None = None
    ) -> models.ListOAuthScopesResponse:
        "List OAuth scopes\n\nLists the business permissions available to OAuth applications."
        return (await self._raw_resource.list_oauth_scopes(input, options=options)).data

    async def refresh_organization_sso_connection(
        self, input: RefreshOrganizationSsoConnectionInput, *, options: RequestOptions | None = None
    ) -> models.OrganizationSsoConfiguration:
        "Refresh organization SSO connection\n\nRefreshes the selected organization’s SSO connection and returns its current connection state, configuration version and policy synchronization status. This operation takes no request body."
        return (
            await self._raw_resource.refresh_organization_sso_connection(input, options=options)
        ).data

    async def retry_organization_connection_sync(
        self, input: RetryOrganizationConnectionSyncInput, *, options: RequestOptions | None = None
    ) -> models.OrganizationConnectionStatus:
        "Retry organization connection sync\n\nReconciles existing local intent. Takes no body and cannot change membership, roles or authentication policy."
        return (
            await self._raw_resource.retry_organization_connection_sync(input, options=options)
        ).data

    async def update_organization_sso_policy(
        self, input: UpdateOrganizationSsoPolicyInput, *, options: RequestOptions | None = None
    ) -> models.OrganizationSsoConfiguration:
        "Update organization SSO policy\n\nUpdates whether SSO can admit new members automatically using ssoJitEnabled and the current expectedVersion. Returns the organization’s SSO configuration and policy synchronization status; a successful response does not mean every desired policy setting has finished synchronizing."
        return (
            await self._raw_resource.update_organization_sso_policy(input, options=options)
        ).data


class AsyncSystemResource:
    def __init__(self, transport: AsyncTransport) -> None:
        self._raw_resource = AsyncRawSystemResource(transport)

    async def get_event_type_schema(
        self, input: GetEventTypeSchemaInput, *, options: RequestOptions | None = None
    ) -> models.WebhookEventSchema:
        "Get an event type's reader schema\n\nReturns the reader JSON Schema for an event and payload date. When apiVersion is omitted, the catalog selects its default document date. A matching If-None-Match returns 304 without a body."
        return (await self._raw_resource.get_event_type_schema(input, options=options)).data

    async def list_event_types(
        self, input: ListEventTypesInput | None = None, *, options: RequestOptions | None = None
    ) -> models.ListEventTypesResponse:
        "List event types\n\nLists the events for the selected payload date; GET /v1/event-types/{eventType}/schema returns each one's reader schema. When apiVersion is omitted, the catalog selects its default document date. Photon-Version selects the HTTP response contract independently. A matching If-None-Match returns 304 without a body."
        return (await self._raw_resource.list_event_types(input, options=options)).data


class SyncRawRoot:
    def __init__(self, transport: SyncTransport) -> None:
        self.account = SyncRawAccountResource(transport)
        self.auth = SyncRawAuthResource(transport)
        self.organizations = SyncRawOrganizationsResource(transport)
        self.projects = SyncRawProjectsResource(transport)
        self.system = SyncRawSystemResource(transport)


class SyncRoot:
    def __init__(self, transport: SyncTransport) -> None:
        self.account = SyncAccountResource(transport)
        self.auth = SyncAuthResource(transport)
        self.organizations = SyncOrganizationsResource(transport)
        self.projects = SyncProjectsResource(transport)
        self.system = SyncSystemResource(transport)


class AsyncRawRoot:
    def __init__(self, transport: AsyncTransport) -> None:
        self.account = AsyncRawAccountResource(transport)
        self.auth = AsyncRawAuthResource(transport)
        self.organizations = AsyncRawOrganizationsResource(transport)
        self.projects = AsyncRawProjectsResource(transport)
        self.system = AsyncRawSystemResource(transport)


class AsyncRoot:
    def __init__(self, transport: AsyncTransport) -> None:
        self.account = AsyncAccountResource(transport)
        self.auth = AsyncAuthResource(transport)
        self.organizations = AsyncOrganizationsResource(transport)
        self.projects = AsyncProjectsResource(transport)
        self.system = AsyncSystemResource(transport)
