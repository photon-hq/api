// This file is generated from openapi/rpc-manifest.json. Do not edit.
import * as z from "zod";
import * as GeneratedZod from "./generated/zod.gen.js";
import type * as WireTypes from "./generated/types.gen.js";

/** Response schema for each documented success status (`2XX` for a range). */
type OutputSchemas<Output> = Readonly<Record<string, z.ZodType<Output>>>;

export const AcceptOrganizationInvitationInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zAcceptOrganizationInvitationBody,
    headers: z.strictObject({
        idempotencyKey: GeneratedZod.zAcceptOrganizationInvitationHeaders.shape["Idempotency-Key"],
    }).optional(),
}))();
export type AcceptOrganizationInvitationInput = {
    body: WireTypes.AcceptOrganizationInvitationData["body"];
    headers?: {
        idempotencyKey?: NonNullable<WireTypes.AcceptOrganizationInvitationData["headers"]>["Idempotency-Key"];
    };
};

export const AcceptOrganizationInvitationOutputSchema = GeneratedZod.zAcceptOrganizationInvitationResponse;
export type AcceptOrganizationInvitationOutput = z.output<typeof AcceptOrganizationInvitationOutputSchema>;
export const AcceptOrganizationInvitationOutputSchemas: OutputSchemas<AcceptOrganizationInvitationOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zAcceptOrganizationInvitationResponse,
}))();

export const AddSpaceParticipantInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zAddSpaceParticipantBody,
    path: GeneratedZod.zAddSpaceParticipantPath.strict(),
    query: GeneratedZod.zAddSpaceParticipantQuery.strict().optional(),
    headers: z.strictObject({
        idempotencyKey: GeneratedZod.zAddSpaceParticipantHeaders.shape["Idempotency-Key"],
    }).optional(),
}))();
export type AddSpaceParticipantInput = {
    body: WireTypes.AddSpaceParticipantData["body"];
    path: NonNullable<WireTypes.AddSpaceParticipantData["path"]>;
    query?: NonNullable<WireTypes.AddSpaceParticipantData["query"]>;
    headers?: {
        idempotencyKey?: NonNullable<WireTypes.AddSpaceParticipantData["headers"]>["Idempotency-Key"];
    };
};

export const AddSpaceParticipantOutputSchema = z.undefined();
export type AddSpaceParticipantOutput = z.output<typeof AddSpaceParticipantOutputSchema>;
export const AddSpaceParticipantOutputSchemas: OutputSchemas<AddSpaceParticipantOutput> = /* @__PURE__ */ (() => ({
    "202": z.undefined(),
    "204": z.undefined(),
}))();

export const AssignSmsLineCampaignInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zAssignSmsLineCampaignBody,
    path: GeneratedZod.zAssignSmsLineCampaignPath.strict(),
}))();
export type AssignSmsLineCampaignInput = {
    body: WireTypes.AssignSmsLineCampaignData["body"];
    path: NonNullable<WireTypes.AssignSmsLineCampaignData["path"]>;
};

export const AssignSmsLineCampaignOutputSchema = GeneratedZod.zOperation;
export type AssignSmsLineCampaignOutput = z.output<typeof AssignSmsLineCampaignOutputSchema>;
export const AssignSmsLineCampaignOutputSchemas: OutputSchemas<AssignSmsLineCampaignOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zOperation,
    "202": GeneratedZod.zOperation,
}))();

export const AssignVoiceLineProfileInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zAssignVoiceLineProfileBody,
    path: GeneratedZod.zAssignVoiceLineProfilePath.strict(),
}))();
export type AssignVoiceLineProfileInput = {
    body: WireTypes.AssignVoiceLineProfileData["body"];
    path: NonNullable<WireTypes.AssignVoiceLineProfileData["path"]>;
};

export const AssignVoiceLineProfileOutputSchema = GeneratedZod.zVoiceLineProfileAssignment;
export type AssignVoiceLineProfileOutput = z.output<typeof AssignVoiceLineProfileOutputSchema>;
export const AssignVoiceLineProfileOutputSchemas: OutputSchemas<AssignVoiceLineProfileOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zVoiceLineProfileAssignment,
}))();

export const BatchUpdateVoiceLineProfileAssignmentsInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zBatchUpdateVoiceLineProfileAssignmentsBody,
    path: GeneratedZod.zBatchUpdateVoiceLineProfileAssignmentsPath.strict(),
}))();
export type BatchUpdateVoiceLineProfileAssignmentsInput = {
    body: WireTypes.BatchUpdateVoiceLineProfileAssignmentsData["body"];
    path: NonNullable<WireTypes.BatchUpdateVoiceLineProfileAssignmentsData["path"]>;
};

export const BatchUpdateVoiceLineProfileAssignmentsOutputSchema = GeneratedZod.zBatchUpdateVoiceLineProfileAssignmentsResponse;
export type BatchUpdateVoiceLineProfileAssignmentsOutput = z.output<typeof BatchUpdateVoiceLineProfileAssignmentsOutputSchema>;
export const BatchUpdateVoiceLineProfileAssignmentsOutputSchemas: OutputSchemas<BatchUpdateVoiceLineProfileAssignmentsOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zBatchUpdateVoiceLineProfileAssignmentsResponse,
}))();

export const CancelOperationInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zCancelOperationPath.strict(),
}))();
export type CancelOperationInput = {
    path: NonNullable<WireTypes.CancelOperationData["path"]>;
};

export const CancelOperationOutputSchema = GeneratedZod.zOperation;
export type CancelOperationOutput = z.output<typeof CancelOperationOutputSchema>;
export const CancelOperationOutputSchemas: OutputSchemas<CancelOperationOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zOperation,
}))();

export const CancelSsoSubscriptionInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zCancelSsoSubscriptionPath.strict(),
    headers: z.strictObject({
        idempotencyKey: GeneratedZod.zCancelSsoSubscriptionHeaders.shape["Idempotency-Key"],
    }).optional(),
}))();
export type CancelSsoSubscriptionInput = {
    path: NonNullable<WireTypes.CancelSsoSubscriptionData["path"]>;
    headers?: {
        idempotencyKey?: NonNullable<WireTypes.CancelSsoSubscriptionData["headers"]>["Idempotency-Key"];
    };
};

export const CancelSsoSubscriptionOutputSchema = GeneratedZod.zCancelSsoSubscriptionResponse;
export type CancelSsoSubscriptionOutput = z.output<typeof CancelSsoSubscriptionOutputSchema>;
export const CancelSsoSubscriptionOutputSchemas: OutputSchemas<CancelSsoSubscriptionOutput> = /* @__PURE__ */ (() => ({
    "202": GeneratedZod.zCancelSsoSubscriptionResponse,
}))();

export const ChangeProjectSubscriptionPlanInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zChangeProjectSubscriptionPlanBody,
    path: GeneratedZod.zChangeProjectSubscriptionPlanPath.strict(),
    headers: z.strictObject({
        idempotencyKey: GeneratedZod.zChangeProjectSubscriptionPlanHeaders.shape["Idempotency-Key"],
    }).optional(),
}))();
export type ChangeProjectSubscriptionPlanInput = {
    body: WireTypes.ChangeProjectSubscriptionPlanData["body"];
    path: NonNullable<WireTypes.ChangeProjectSubscriptionPlanData["path"]>;
    headers?: {
        idempotencyKey?: NonNullable<WireTypes.ChangeProjectSubscriptionPlanData["headers"]>["Idempotency-Key"];
    };
};

export const ChangeProjectSubscriptionPlanOutputSchema = GeneratedZod.zBillingOperation;
export type ChangeProjectSubscriptionPlanOutput = z.output<typeof ChangeProjectSubscriptionPlanOutputSchema>;
export const ChangeProjectSubscriptionPlanOutputSchemas: OutputSchemas<ChangeProjectSubscriptionPlanOutput> = /* @__PURE__ */ (() => ({
    "202": GeneratedZod.zBillingOperation,
}))();

export const CheckOrganizationDeletionInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zCheckOrganizationDeletionPath.strict(),
}))();
export type CheckOrganizationDeletionInput = {
    path: NonNullable<WireTypes.CheckOrganizationDeletionData["path"]>;
};

export const CheckOrganizationDeletionOutputSchema = GeneratedZod.zCheckOrganizationDeletionResponse;
export type CheckOrganizationDeletionOutput = z.output<typeof CheckOrganizationDeletionOutputSchema>;
export const CheckOrganizationDeletionOutputSchemas: OutputSchemas<CheckOrganizationDeletionOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zCheckOrganizationDeletionResponse,
}))();

export const CheckProjectSlugAvailabilityInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zCheckProjectSlugAvailabilityPath.strict(),
    query: GeneratedZod.zCheckProjectSlugAvailabilityQuery.strict(),
}))();
export type CheckProjectSlugAvailabilityInput = {
    path: NonNullable<WireTypes.CheckProjectSlugAvailabilityData["path"]>;
    query: NonNullable<WireTypes.CheckProjectSlugAvailabilityData["query"]>;
};

export const CheckProjectSlugAvailabilityOutputSchema = GeneratedZod.zCheckProjectSlugAvailabilityResponse;
export type CheckProjectSlugAvailabilityOutput = z.output<typeof CheckProjectSlugAvailabilityOutputSchema>;
export const CheckProjectSlugAvailabilityOutputSchemas: OutputSchemas<CheckProjectSlugAvailabilityOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zCheckProjectSlugAvailabilityResponse,
}))();

export const CloseOrganizationInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zCloseOrganizationBody,
    path: GeneratedZod.zCloseOrganizationPath.strict(),
}))();
export type CloseOrganizationInput = {
    body: WireTypes.CloseOrganizationData["body"];
    path: NonNullable<WireTypes.CloseOrganizationData["path"]>;
};

export const CloseOrganizationOutputSchema = z.undefined();
export type CloseOrganizationOutput = z.output<typeof CloseOrganizationOutputSchema>;
export const CloseOrganizationOutputSchemas: OutputSchemas<CloseOrganizationOutput> = /* @__PURE__ */ (() => ({
    "204": z.undefined(),
}))();

export const CommitAccountProfilePictureInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zCommitAccountProfilePictureBody,
}))();
export type CommitAccountProfilePictureInput = {
    body: WireTypes.CommitAccountProfilePictureData["body"];
};

export const CommitAccountProfilePictureOutputSchema = GeneratedZod.zAccount;
export type CommitAccountProfilePictureOutput = z.output<typeof CommitAccountProfilePictureOutputSchema>;
export const CommitAccountProfilePictureOutputSchemas: OutputSchemas<CommitAccountProfilePictureOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zAccount,
}))();

export const CommitAgentProfileAvatarInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zCommitAgentProfileAvatarBody,
    path: GeneratedZod.zCommitAgentProfileAvatarPath.strict(),
}))();
export type CommitAgentProfileAvatarInput = {
    body: WireTypes.CommitAgentProfileAvatarData["body"];
    path: NonNullable<WireTypes.CommitAgentProfileAvatarData["path"]>;
};

export const CommitAgentProfileAvatarOutputSchema = GeneratedZod.zAgentProfile;
export type CommitAgentProfileAvatarOutput = z.output<typeof CommitAgentProfileAvatarOutputSchema>;
export const CommitAgentProfileAvatarOutputSchemas: OutputSchemas<CommitAgentProfileAvatarOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zAgentProfile,
}))();

export const CommitOrganizationAvatarInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zCommitOrganizationAvatarBody,
    path: GeneratedZod.zCommitOrganizationAvatarPath.strict(),
    headers: z.strictObject({
        idempotencyKey: GeneratedZod.zCommitOrganizationAvatarHeaders.shape["Idempotency-Key"],
    }).optional(),
}))();
export type CommitOrganizationAvatarInput = {
    body: WireTypes.CommitOrganizationAvatarData["body"];
    path: NonNullable<WireTypes.CommitOrganizationAvatarData["path"]>;
    headers?: {
        idempotencyKey?: NonNullable<WireTypes.CommitOrganizationAvatarData["headers"]>["Idempotency-Key"];
    };
};

export const CommitOrganizationAvatarOutputSchema = GeneratedZod.zCommitOrganizationAvatarResponse;
export type CommitOrganizationAvatarOutput = z.output<typeof CommitOrganizationAvatarOutputSchema>;
export const CommitOrganizationAvatarOutputSchemas: OutputSchemas<CommitOrganizationAvatarOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zCommitOrganizationAvatarResponse,
}))();

export const CommitWhatsappLineProfilePictureInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zCommitWhatsappLineProfilePictureBody,
    path: GeneratedZod.zCommitWhatsappLineProfilePicturePath.strict(),
    headers: z.strictObject({
        "If-Match": GeneratedZod.zCommitWhatsappLineProfilePictureHeaders.shape["If-Match"],
    }).optional(),
}))();
export type CommitWhatsappLineProfilePictureInput = {
    body: WireTypes.CommitWhatsappLineProfilePictureData["body"];
    path: NonNullable<WireTypes.CommitWhatsappLineProfilePictureData["path"]>;
    headers?: {
        "If-Match"?: NonNullable<WireTypes.CommitWhatsappLineProfilePictureData["headers"]>["If-Match"];
    };
};

export const CommitWhatsappLineProfilePictureOutputSchema = GeneratedZod.zWhatsappLineProfilePicture;
export type CommitWhatsappLineProfilePictureOutput = z.output<typeof CommitWhatsappLineProfilePictureOutputSchema>;
export const CommitWhatsappLineProfilePictureOutputSchemas: OutputSchemas<CommitWhatsappLineProfilePictureOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zWhatsappLineProfilePicture,
}))();

export const ConfigureVoiceProfileOutboundInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zConfigureVoiceProfileOutboundBody,
    path: GeneratedZod.zConfigureVoiceProfileOutboundPath.strict(),
    headers: z.strictObject({
        idempotencyKey: GeneratedZod.zConfigureVoiceProfileOutboundHeaders.shape["Idempotency-Key"],
    }).optional(),
}))();
export type ConfigureVoiceProfileOutboundInput = {
    body: WireTypes.ConfigureVoiceProfileOutboundData["body"];
    path: NonNullable<WireTypes.ConfigureVoiceProfileOutboundData["path"]>;
    headers?: {
        idempotencyKey?: NonNullable<WireTypes.ConfigureVoiceProfileOutboundData["headers"]>["Idempotency-Key"];
    };
};

export const ConfigureVoiceProfileOutboundOutputSchema = GeneratedZod.zConfigureVoiceProfileOutboundResponse;
export type ConfigureVoiceProfileOutboundOutput = z.output<typeof ConfigureVoiceProfileOutboundOutputSchema>;
export const ConfigureVoiceProfileOutboundOutputSchemas: OutputSchemas<ConfigureVoiceProfileOutboundOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zConfigureVoiceProfileOutboundResponse,
    "201": GeneratedZod.zConfigureVoiceProfileOutboundResponse,
}))();

export const ConnectEmailDomainInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zConnectEmailDomainBody,
    path: GeneratedZod.zConnectEmailDomainPath.strict(),
    headers: z.strictObject({
        idempotencyKey: GeneratedZod.zConnectEmailDomainHeaders.shape["Idempotency-Key"],
    }).optional(),
}))();
export type ConnectEmailDomainInput = {
    body: WireTypes.ConnectEmailDomainData["body"];
    path: NonNullable<WireTypes.ConnectEmailDomainData["path"]>;
    headers?: {
        idempotencyKey?: NonNullable<WireTypes.ConnectEmailDomainData["headers"]>["Idempotency-Key"];
    };
};

export const ConnectEmailDomainOutputSchema = GeneratedZod.zOperation;
export type ConnectEmailDomainOutput = z.output<typeof ConnectEmailDomainOutputSchema>;
export const ConnectEmailDomainOutputSchemas: OutputSchemas<ConnectEmailDomainOutput> = /* @__PURE__ */ (() => ({
    "202": GeneratedZod.zOperation,
}))();

export const ConnectTelegramBotInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zConnectTelegramBotBody,
    path: GeneratedZod.zConnectTelegramBotPath.strict(),
    headers: z.strictObject({
        idempotencyKey: GeneratedZod.zConnectTelegramBotHeaders.shape["Idempotency-Key"],
    }).optional(),
}))();
export type ConnectTelegramBotInput = {
    body: WireTypes.ConnectTelegramBotData["body"];
    path: NonNullable<WireTypes.ConnectTelegramBotData["path"]>;
    headers?: {
        idempotencyKey?: NonNullable<WireTypes.ConnectTelegramBotData["headers"]>["Idempotency-Key"];
    };
};

export const ConnectTelegramBotOutputSchema = GeneratedZod.zOperation;
export type ConnectTelegramBotOutput = z.output<typeof ConnectTelegramBotOutputSchema>;
export const ConnectTelegramBotOutputSchemas: OutputSchemas<ConnectTelegramBotOutput> = /* @__PURE__ */ (() => ({
    "202": GeneratedZod.zOperation,
}))();

export const CountFilteredVerificationCodesInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zCountFilteredVerificationCodesPath.strict(),
    query: GeneratedZod.zCountFilteredVerificationCodesQuery.strict().optional(),
}))();
export type CountFilteredVerificationCodesInput = {
    path: NonNullable<WireTypes.CountFilteredVerificationCodesData["path"]>;
    query?: NonNullable<WireTypes.CountFilteredVerificationCodesData["query"]>;
};

export const CountFilteredVerificationCodesOutputSchema = GeneratedZod.zFilteredVerificationCodeCount;
export type CountFilteredVerificationCodesOutput = z.output<typeof CountFilteredVerificationCodesOutputSchema>;
export const CountFilteredVerificationCodesOutputSchemas: OutputSchemas<CountFilteredVerificationCodesOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zFilteredVerificationCodeCount,
}))();

export const CountMessagesInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zCountMessagesPath.strict(),
    query: GeneratedZod.zCountMessagesQuery.strict().optional(),
}))();
export type CountMessagesInput = {
    path: NonNullable<WireTypes.CountMessagesData["path"]>;
    query?: NonNullable<WireTypes.CountMessagesData["query"]>;
};

export const CountMessagesOutputSchema = GeneratedZod.zCountMessagesResponse;
export type CountMessagesOutput = z.output<typeof CountMessagesOutputSchema>;
export const CountMessagesOutputSchemas: OutputSchemas<CountMessagesOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zCountMessagesResponse,
}))();

export const CountProjectsInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zCountProjectsPath.strict(),
    query: GeneratedZod.zCountProjectsQuery.strict().optional(),
}))();
export type CountProjectsInput = {
    path: NonNullable<WireTypes.CountProjectsData["path"]>;
    query?: NonNullable<WireTypes.CountProjectsData["query"]>;
};

export const CountProjectsOutputSchema = GeneratedZod.zProjectCount;
export type CountProjectsOutput = z.output<typeof CountProjectsOutputSchema>;
export const CountProjectsOutputSchemas: OutputSchemas<CountProjectsOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zProjectCount,
}))();

export const CountResourceFilteredVerificationCodesInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zCountResourceFilteredVerificationCodesPath.strict(),
    query: GeneratedZod.zCountResourceFilteredVerificationCodesQuery.strict().optional(),
}))();
export type CountResourceFilteredVerificationCodesInput = {
    path: NonNullable<WireTypes.CountResourceFilteredVerificationCodesData["path"]>;
    query?: NonNullable<WireTypes.CountResourceFilteredVerificationCodesData["query"]>;
};

export const CountResourceFilteredVerificationCodesOutputSchema = GeneratedZod.zFilteredVerificationCodeCount;
export type CountResourceFilteredVerificationCodesOutput = z.output<typeof CountResourceFilteredVerificationCodesOutputSchema>;
export const CountResourceFilteredVerificationCodesOutputSchemas: OutputSchemas<CountResourceFilteredVerificationCodesOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zFilteredVerificationCodeCount,
}))();

export const CountSpacesInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zCountSpacesPath.strict(),
    query: GeneratedZod.zCountSpacesQuery.strict().optional(),
}))();
export type CountSpacesInput = {
    path: NonNullable<WireTypes.CountSpacesData["path"]>;
    query?: NonNullable<WireTypes.CountSpacesData["query"]>;
};

export const CountSpacesOutputSchema = GeneratedZod.zSpaceCount;
export type CountSpacesOutput = z.output<typeof CountSpacesOutputSchema>;
export const CountSpacesOutputSchemas: OutputSchemas<CountSpacesOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zSpaceCount,
}))();

export const CountUsersInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zCountUsersPath.strict(),
    query: GeneratedZod.zCountUsersQuery.strict().optional(),
}))();
export type CountUsersInput = {
    path: NonNullable<WireTypes.CountUsersData["path"]>;
    query?: NonNullable<WireTypes.CountUsersData["query"]>;
};

export const CountUsersOutputSchema = GeneratedZod.zUserCount;
export type CountUsersOutput = z.output<typeof CountUsersOutputSchema>;
export const CountUsersOutputSchemas: OutputSchemas<CountUsersOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zUserCount,
}))();

export const CreateAccountProfilePictureUploadInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zCreateAccountProfilePictureUploadBody,
}))();
export type CreateAccountProfilePictureUploadInput = {
    body: WireTypes.CreateAccountProfilePictureUploadData["body"];
};

export const CreateAccountProfilePictureUploadOutputSchema = GeneratedZod.zProfilePictureUpload;
export type CreateAccountProfilePictureUploadOutput = z.output<typeof CreateAccountProfilePictureUploadOutputSchema>;
export const CreateAccountProfilePictureUploadOutputSchemas: OutputSchemas<CreateAccountProfilePictureUploadOutput> = /* @__PURE__ */ (() => ({
    "201": GeneratedZod.zProfilePictureUpload,
}))();

export const CreateAccountServiceKeyInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zCreateAccountServiceKeyBody,
    headers: z.strictObject({
        idempotencyKey: GeneratedZod.zCreateAccountServiceKeyHeaders.shape["Idempotency-Key"],
    }).optional(),
}))();
export type CreateAccountServiceKeyInput = {
    body: WireTypes.CreateAccountServiceKeyData["body"];
    headers?: {
        idempotencyKey?: NonNullable<WireTypes.CreateAccountServiceKeyData["headers"]>["Idempotency-Key"];
    };
};

export const CreateAccountServiceKeyOutputSchema = GeneratedZod.zCreateAccountServiceKeyResponse;
export type CreateAccountServiceKeyOutput = z.output<typeof CreateAccountServiceKeyOutputSchema>;
export const CreateAccountServiceKeyOutputSchemas: OutputSchemas<CreateAccountServiceKeyOutput> = /* @__PURE__ */ (() => ({
    "201": GeneratedZod.zCreateAccountServiceKeyResponse,
}))();

export const CreateAgentProfileAvatarUploadInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zCreateAgentProfileAvatarUploadBody,
    path: GeneratedZod.zCreateAgentProfileAvatarUploadPath.strict(),
}))();
export type CreateAgentProfileAvatarUploadInput = {
    body: WireTypes.CreateAgentProfileAvatarUploadData["body"];
    path: NonNullable<WireTypes.CreateAgentProfileAvatarUploadData["path"]>;
};

export const CreateAgentProfileAvatarUploadOutputSchema = GeneratedZod.zAgentProfileAvatarUpload;
export type CreateAgentProfileAvatarUploadOutput = z.output<typeof CreateAgentProfileAvatarUploadOutputSchema>;
export const CreateAgentProfileAvatarUploadOutputSchemas: OutputSchemas<CreateAgentProfileAvatarUploadOutput> = /* @__PURE__ */ (() => ({
    "201": GeneratedZod.zAgentProfileAvatarUpload,
}))();

export const CreateDefaultVoiceProfileInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zCreateDefaultVoiceProfileBody,
    path: GeneratedZod.zCreateDefaultVoiceProfilePath.strict(),
    headers: z.strictObject({
        idempotencyKey: GeneratedZod.zCreateDefaultVoiceProfileHeaders.shape["Idempotency-Key"],
    }).optional(),
}))();
export type CreateDefaultVoiceProfileInput = {
    body: WireTypes.CreateDefaultVoiceProfileData["body"];
    path: NonNullable<WireTypes.CreateDefaultVoiceProfileData["path"]>;
    headers?: {
        idempotencyKey?: NonNullable<WireTypes.CreateDefaultVoiceProfileData["headers"]>["Idempotency-Key"];
    };
};

export const CreateDefaultVoiceProfileOutputSchema = GeneratedZod.zVoiceProfile;
export type CreateDefaultVoiceProfileOutput = z.output<typeof CreateDefaultVoiceProfileOutputSchema>;
export const CreateDefaultVoiceProfileOutputSchemas: OutputSchemas<CreateDefaultVoiceProfileOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zVoiceProfile,
    "201": GeneratedZod.zVoiceProfile,
}))();

export const CreateDeveloperOtelExportDestinationInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zCreateDeveloperOtelExportDestinationBody,
    path: GeneratedZod.zCreateDeveloperOtelExportDestinationPath.strict(),
    headers: z.strictObject({
        idempotencyKey: GeneratedZod.zCreateDeveloperOtelExportDestinationHeaders.shape["Idempotency-Key"],
    }).optional(),
}))();
export type CreateDeveloperOtelExportDestinationInput = {
    body: WireTypes.CreateDeveloperOtelExportDestinationData["body"];
    path: NonNullable<WireTypes.CreateDeveloperOtelExportDestinationData["path"]>;
    headers?: {
        idempotencyKey?: NonNullable<WireTypes.CreateDeveloperOtelExportDestinationData["headers"]>["Idempotency-Key"];
    };
};

export const CreateDeveloperOtelExportDestinationOutputSchema = GeneratedZod.zDeveloperOtelExportDestination;
export type CreateDeveloperOtelExportDestinationOutput = z.output<typeof CreateDeveloperOtelExportDestinationOutputSchema>;
export const CreateDeveloperOtelExportDestinationOutputSchemas: OutputSchemas<CreateDeveloperOtelExportDestinationOutput> = /* @__PURE__ */ (() => ({
    "201": GeneratedZod.zDeveloperOtelExportDestination,
}))();

export const CreateEmailInboxInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zCreateEmailInboxBody,
    path: GeneratedZod.zCreateEmailInboxPath.strict(),
    headers: z.strictObject({
        idempotencyKey: GeneratedZod.zCreateEmailInboxHeaders.shape["Idempotency-Key"],
    }).optional(),
}))();
export type CreateEmailInboxInput = {
    body: WireTypes.CreateEmailInboxData["body"];
    path: NonNullable<WireTypes.CreateEmailInboxData["path"]>;
    headers?: {
        idempotencyKey?: NonNullable<WireTypes.CreateEmailInboxData["headers"]>["Idempotency-Key"];
    };
};

export const CreateEmailInboxOutputSchema = GeneratedZod.zEmailInboxOperation;
export type CreateEmailInboxOutput = z.output<typeof CreateEmailInboxOutputSchema>;
export const CreateEmailInboxOutputSchemas: OutputSchemas<CreateEmailInboxOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zEmailInboxOperation,
    "202": GeneratedZod.zEmailInboxOperation,
}))();

export const CreateOrganizationInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zCreateOrganizationBody,
    headers: z.strictObject({
        idempotencyKey: GeneratedZod.zCreateOrganizationHeaders.shape["Idempotency-Key"],
    }).optional(),
}))();
export type CreateOrganizationInput = {
    body: WireTypes.CreateOrganizationData["body"];
    headers?: {
        idempotencyKey?: NonNullable<WireTypes.CreateOrganizationData["headers"]>["Idempotency-Key"];
    };
};

export const CreateOrganizationOutputSchema = GeneratedZod.zCreateOrganizationResponse;
export type CreateOrganizationOutput = z.output<typeof CreateOrganizationOutputSchema>;
export const CreateOrganizationOutputSchemas: OutputSchemas<CreateOrganizationOutput> = /* @__PURE__ */ (() => ({
    "201": GeneratedZod.zCreateOrganizationResponse,
}))();

export const CreateOrganizationAvatarUploadInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zCreateOrganizationAvatarUploadBody,
    path: GeneratedZod.zCreateOrganizationAvatarUploadPath.strict(),
}))();
export type CreateOrganizationAvatarUploadInput = {
    body: WireTypes.CreateOrganizationAvatarUploadData["body"];
    path: NonNullable<WireTypes.CreateOrganizationAvatarUploadData["path"]>;
};

export const CreateOrganizationAvatarUploadOutputSchema = GeneratedZod.zCreateOrganizationAvatarUploadResponse;
export type CreateOrganizationAvatarUploadOutput = z.output<typeof CreateOrganizationAvatarUploadOutputSchema>;
export const CreateOrganizationAvatarUploadOutputSchemas: OutputSchemas<CreateOrganizationAvatarUploadOutput> = /* @__PURE__ */ (() => ({
    "201": GeneratedZod.zCreateOrganizationAvatarUploadResponse,
}))();

export const CreateOrganizationInvitationInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zCreateOrganizationInvitationBody,
    path: GeneratedZod.zCreateOrganizationInvitationPath.strict(),
    headers: z.strictObject({
        idempotencyKey: GeneratedZod.zCreateOrganizationInvitationHeaders.shape["Idempotency-Key"],
    }).optional(),
}))();
export type CreateOrganizationInvitationInput = {
    body: WireTypes.CreateOrganizationInvitationData["body"];
    path: NonNullable<WireTypes.CreateOrganizationInvitationData["path"]>;
    headers?: {
        idempotencyKey?: NonNullable<WireTypes.CreateOrganizationInvitationData["headers"]>["Idempotency-Key"];
    };
};

export const CreateOrganizationInvitationOutputSchema = GeneratedZod.zCreateOrganizationInvitationResponse;
export type CreateOrganizationInvitationOutput = z.output<typeof CreateOrganizationInvitationOutputSchema>;
export const CreateOrganizationInvitationOutputSchemas: OutputSchemas<CreateOrganizationInvitationOutput> = /* @__PURE__ */ (() => ({
    "201": GeneratedZod.zCreateOrganizationInvitationResponse,
}))();

export const CreateOrganizationInvoicePaymentSessionInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zCreateOrganizationInvoicePaymentSessionBody.optional(),
    path: GeneratedZod.zCreateOrganizationInvoicePaymentSessionPath.strict(),
}))();
export type CreateOrganizationInvoicePaymentSessionInput = {
    body?: NonNullable<WireTypes.CreateOrganizationInvoicePaymentSessionData["body"]>;
    path: NonNullable<WireTypes.CreateOrganizationInvoicePaymentSessionData["path"]>;
};

export const CreateOrganizationInvoicePaymentSessionOutputSchema = GeneratedZod.zBillingHostedSession;
export type CreateOrganizationInvoicePaymentSessionOutput = z.output<typeof CreateOrganizationInvoicePaymentSessionOutputSchema>;
export const CreateOrganizationInvoicePaymentSessionOutputSchemas: OutputSchemas<CreateOrganizationInvoicePaymentSessionOutput> = /* @__PURE__ */ (() => ({
    "201": GeneratedZod.zBillingHostedSession,
}))();

export const CreateOrganizationOauthClientInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zCreateOrganizationOauthClientBody,
    path: GeneratedZod.zCreateOrganizationOauthClientPath.strict(),
    headers: z.strictObject({
        idempotencyKey: GeneratedZod.zCreateOrganizationOauthClientHeaders.shape["Idempotency-Key"],
    }).optional(),
}))();
export type CreateOrganizationOauthClientInput = {
    body: WireTypes.CreateOrganizationOauthClientData["body"];
    path: NonNullable<WireTypes.CreateOrganizationOauthClientData["path"]>;
    headers?: {
        idempotencyKey?: NonNullable<WireTypes.CreateOrganizationOauthClientData["headers"]>["Idempotency-Key"];
    };
};

export const CreateOrganizationOauthClientOutputSchema = /* @__PURE__ */ (() => z.union([GeneratedZod.zCreateOrganizationOauthClientResponse, GeneratedZod.zCreateOrganizationOauthClientCreatedResponse]))();
export type CreateOrganizationOauthClientOutput = z.output<typeof CreateOrganizationOauthClientOutputSchema>;
export const CreateOrganizationOauthClientOutputSchemas: OutputSchemas<CreateOrganizationOauthClientOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zCreateOrganizationOauthClientResponse,
    "201": GeneratedZod.zCreateOrganizationOauthClientCreatedResponse,
}))();

export const CreateOrganizationPaymentMethodSessionInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zCreateOrganizationPaymentMethodSessionPath.strict(),
    headers: z.strictObject({
        idempotencyKey: GeneratedZod.zCreateOrganizationPaymentMethodSessionHeaders.shape["Idempotency-Key"],
    }).optional(),
}))();
export type CreateOrganizationPaymentMethodSessionInput = {
    path: NonNullable<WireTypes.CreateOrganizationPaymentMethodSessionData["path"]>;
    headers?: {
        idempotencyKey?: NonNullable<WireTypes.CreateOrganizationPaymentMethodSessionData["headers"]>["Idempotency-Key"];
    };
};

export const CreateOrganizationPaymentMethodSessionOutputSchema = GeneratedZod.zBillingHostedSession;
export type CreateOrganizationPaymentMethodSessionOutput = z.output<typeof CreateOrganizationPaymentMethodSessionOutputSchema>;
export const CreateOrganizationPaymentMethodSessionOutputSchemas: OutputSchemas<CreateOrganizationPaymentMethodSessionOutput> = /* @__PURE__ */ (() => ({
    "201": GeneratedZod.zBillingHostedSession,
}))();

export const CreateOrganizationSsoPortalLinkInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zCreateOrganizationSsoPortalLinkBody,
    path: GeneratedZod.zCreateOrganizationSsoPortalLinkPath.strict(),
}))();
export type CreateOrganizationSsoPortalLinkInput = {
    body: WireTypes.CreateOrganizationSsoPortalLinkData["body"];
    path: NonNullable<WireTypes.CreateOrganizationSsoPortalLinkData["path"]>;
};

export const CreateOrganizationSsoPortalLinkOutputSchema = GeneratedZod.zCreateOrganizationSsoPortalLinkResponse;
export type CreateOrganizationSsoPortalLinkOutput = z.output<typeof CreateOrganizationSsoPortalLinkOutputSchema>;
export const CreateOrganizationSsoPortalLinkOutputSchemas: OutputSchemas<CreateOrganizationSsoPortalLinkOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zCreateOrganizationSsoPortalLinkResponse,
}))();

export const CreateOrGetSpaceInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zCreateOrGetSpaceBody,
    path: GeneratedZod.zCreateOrGetSpacePath.strict(),
    query: GeneratedZod.zCreateOrGetSpaceQuery.strict().optional(),
    headers: z.strictObject({
        idempotencyKey: GeneratedZod.zCreateOrGetSpaceHeaders.shape["Idempotency-Key"],
    }).optional(),
}))();
export type CreateOrGetSpaceInput = {
    body: WireTypes.CreateOrGetSpaceData["body"];
    path: NonNullable<WireTypes.CreateOrGetSpaceData["path"]>;
    query?: NonNullable<WireTypes.CreateOrGetSpaceData["query"]>;
    headers?: {
        idempotencyKey?: NonNullable<WireTypes.CreateOrGetSpaceData["headers"]>["Idempotency-Key"];
    };
};

export const CreateOrGetSpaceOutputSchema = /* @__PURE__ */ (() => z.union([GeneratedZod.zPlatformSpace, z.undefined()]))();
export type CreateOrGetSpaceOutput = z.output<typeof CreateOrGetSpaceOutputSchema>;
export const CreateOrGetSpaceOutputSchemas: OutputSchemas<CreateOrGetSpaceOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zPlatformSpace,
    "201": GeneratedZod.zPlatformSpace,
    "202": z.undefined(),
}))();

export const CreateOrGetUserInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zCreateOrGetUserBody,
    path: GeneratedZod.zCreateOrGetUserPath.strict(),
}))();
export type CreateOrGetUserInput = {
    body: WireTypes.CreateOrGetUserData["body"];
    path: NonNullable<WireTypes.CreateOrGetUserData["path"]>;
};

export const CreateOrGetUserOutputSchema = GeneratedZod.zPlatformUser;
export type CreateOrGetUserOutput = z.output<typeof CreateOrGetUserOutputSchema>;
export const CreateOrGetUserOutputSchemas: OutputSchemas<CreateOrGetUserOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zPlatformUser,
    "201": GeneratedZod.zPlatformUser,
}))();

export const CreateProjectInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zCreateProjectBody,
    path: GeneratedZod.zCreateProjectPath.strict(),
    headers: z.strictObject({
        idempotencyKey: GeneratedZod.zCreateProjectHeaders.shape["Idempotency-Key"],
    }).optional(),
}))();
export type CreateProjectInput = {
    body: WireTypes.CreateProjectData["body"];
    path: NonNullable<WireTypes.CreateProjectData["path"]>;
    headers?: {
        idempotencyKey?: NonNullable<WireTypes.CreateProjectData["headers"]>["Idempotency-Key"];
    };
};

export const CreateProjectOutputSchema = GeneratedZod.zProject;
export type CreateProjectOutput = z.output<typeof CreateProjectOutputSchema>;
export const CreateProjectOutputSchemas: OutputSchemas<CreateProjectOutput> = /* @__PURE__ */ (() => ({
    "201": GeneratedZod.zProject,
    "202": GeneratedZod.zProject,
}))();

export const CreateProjectApiKeyInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zCreateProjectApiKeyBody,
    path: GeneratedZod.zCreateProjectApiKeyPath.strict(),
    headers: z.strictObject({
        idempotencyKey: GeneratedZod.zCreateProjectApiKeyHeaders.shape["Idempotency-Key"],
    }).optional(),
}))();
export type CreateProjectApiKeyInput = {
    body: WireTypes.CreateProjectApiKeyData["body"];
    path: NonNullable<WireTypes.CreateProjectApiKeyData["path"]>;
    headers?: {
        idempotencyKey?: NonNullable<WireTypes.CreateProjectApiKeyData["headers"]>["Idempotency-Key"];
    };
};

export const CreateProjectApiKeyOutputSchema = GeneratedZod.zCreateProjectApiKeyResponse;
export type CreateProjectApiKeyOutput = z.output<typeof CreateProjectApiKeyOutputSchema>;
export const CreateProjectApiKeyOutputSchemas: OutputSchemas<CreateProjectApiKeyOutput> = /* @__PURE__ */ (() => ({
    "201": GeneratedZod.zCreateProjectApiKeyResponse,
}))();

export const CreateServiceIdentityInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zCreateServiceIdentityBody,
    path: GeneratedZod.zCreateServiceIdentityPath.strict(),
    headers: z.strictObject({
        idempotencyKey: GeneratedZod.zCreateServiceIdentityHeaders.shape["Idempotency-Key"],
    }).optional(),
}))();
export type CreateServiceIdentityInput = {
    body: WireTypes.CreateServiceIdentityData["body"];
    path: NonNullable<WireTypes.CreateServiceIdentityData["path"]>;
    headers?: {
        idempotencyKey?: NonNullable<WireTypes.CreateServiceIdentityData["headers"]>["Idempotency-Key"];
    };
};

export const CreateServiceIdentityOutputSchema = GeneratedZod.zCreateServiceIdentityResponse;
export type CreateServiceIdentityOutput = z.output<typeof CreateServiceIdentityOutputSchema>;
export const CreateServiceIdentityOutputSchemas: OutputSchemas<CreateServiceIdentityOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zCreateServiceIdentityResponse,
}))();

export const CreateServiceIdentityApiKeyInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zCreateServiceIdentityApiKeyBody,
    path: GeneratedZod.zCreateServiceIdentityApiKeyPath.strict(),
    headers: z.strictObject({
        idempotencyKey: GeneratedZod.zCreateServiceIdentityApiKeyHeaders.shape["Idempotency-Key"],
    }).optional(),
}))();
export type CreateServiceIdentityApiKeyInput = {
    body: WireTypes.CreateServiceIdentityApiKeyData["body"];
    path: NonNullable<WireTypes.CreateServiceIdentityApiKeyData["path"]>;
    headers?: {
        idempotencyKey?: NonNullable<WireTypes.CreateServiceIdentityApiKeyData["headers"]>["Idempotency-Key"];
    };
};

export const CreateServiceIdentityApiKeyOutputSchema = /* @__PURE__ */ (() => z.union([GeneratedZod.zCreateServiceIdentityApiKeyResponse, GeneratedZod.zCreateServiceIdentityApiKeyCreatedResponse]))();
export type CreateServiceIdentityApiKeyOutput = z.output<typeof CreateServiceIdentityApiKeyOutputSchema>;
export const CreateServiceIdentityApiKeyOutputSchemas: OutputSchemas<CreateServiceIdentityApiKeyOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zCreateServiceIdentityApiKeyResponse,
    "201": GeneratedZod.zCreateServiceIdentityApiKeyCreatedResponse,
}))();

export const CreateServiceIdentityM2MClientInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zCreateServiceIdentityM2MClientBody,
    path: GeneratedZod.zCreateServiceIdentityM2MClientPath.strict(),
    headers: z.strictObject({
        idempotencyKey: GeneratedZod.zCreateServiceIdentityM2MClientHeaders.shape["Idempotency-Key"],
    }).optional(),
}))();
export type CreateServiceIdentityM2MClientInput = {
    body: WireTypes.CreateServiceIdentityM2MClientData["body"];
    path: NonNullable<WireTypes.CreateServiceIdentityM2MClientData["path"]>;
    headers?: {
        idempotencyKey?: NonNullable<WireTypes.CreateServiceIdentityM2MClientData["headers"]>["Idempotency-Key"];
    };
};

export const CreateServiceIdentityM2MClientOutputSchema = /* @__PURE__ */ (() => z.union([GeneratedZod.zCreateServiceIdentityM2MClientResponse, GeneratedZod.zCreateServiceIdentityM2MClientCreatedResponse]))();
export type CreateServiceIdentityM2MClientOutput = z.output<typeof CreateServiceIdentityM2MClientOutputSchema>;
export const CreateServiceIdentityM2MClientOutputSchemas: OutputSchemas<CreateServiceIdentityM2MClientOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zCreateServiceIdentityM2MClientResponse,
    "201": GeneratedZod.zCreateServiceIdentityM2MClientCreatedResponse,
}))();

export const CreateSharedLineAssignmentInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zCreateSharedLineAssignmentBody,
    path: GeneratedZod.zCreateSharedLineAssignmentPath.strict(),
    headers: z.strictObject({
        idempotencyKey: GeneratedZod.zCreateSharedLineAssignmentHeaders.shape["Idempotency-Key"],
    }).optional(),
}))();
export type CreateSharedLineAssignmentInput = {
    body: WireTypes.CreateSharedLineAssignmentData["body"];
    path: NonNullable<WireTypes.CreateSharedLineAssignmentData["path"]>;
    headers?: {
        idempotencyKey?: NonNullable<WireTypes.CreateSharedLineAssignmentData["headers"]>["Idempotency-Key"];
    };
};

export const CreateSharedLineAssignmentOutputSchema = GeneratedZod.zSharedLineAssignment;
export type CreateSharedLineAssignmentOutput = z.output<typeof CreateSharedLineAssignmentOutputSchema>;
export const CreateSharedLineAssignmentOutputSchemas: OutputSchemas<CreateSharedLineAssignmentOutput> = /* @__PURE__ */ (() => ({
    "201": GeneratedZod.zSharedLineAssignment,
}))();

export const CreateTenDlcBrandInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zCreateTenDlcBrandBody,
    path: GeneratedZod.zCreateTenDlcBrandPath.strict(),
    headers: z.strictObject({
        idempotencyKey: GeneratedZod.zCreateTenDlcBrandHeaders.shape["Idempotency-Key"],
    }).optional(),
}))();
export type CreateTenDlcBrandInput = {
    body: WireTypes.CreateTenDlcBrandData["body"];
    path: NonNullable<WireTypes.CreateTenDlcBrandData["path"]>;
    headers?: {
        idempotencyKey?: NonNullable<WireTypes.CreateTenDlcBrandData["headers"]>["Idempotency-Key"];
    };
};

export const CreateTenDlcBrandOutputSchema = GeneratedZod.zTenDlcBrand;
export type CreateTenDlcBrandOutput = z.output<typeof CreateTenDlcBrandOutputSchema>;
export const CreateTenDlcBrandOutputSchemas: OutputSchemas<CreateTenDlcBrandOutput> = /* @__PURE__ */ (() => ({
    "202": GeneratedZod.zTenDlcBrand,
}))();

export const CreateTenDlcCampaignInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zCreateTenDlcCampaignBody,
    path: GeneratedZod.zCreateTenDlcCampaignPath.strict(),
    headers: z.strictObject({
        idempotencyKey: GeneratedZod.zCreateTenDlcCampaignHeaders.shape["Idempotency-Key"],
    }).optional(),
}))();
export type CreateTenDlcCampaignInput = {
    body: WireTypes.CreateTenDlcCampaignData["body"];
    path: NonNullable<WireTypes.CreateTenDlcCampaignData["path"]>;
    headers?: {
        idempotencyKey?: NonNullable<WireTypes.CreateTenDlcCampaignData["headers"]>["Idempotency-Key"];
    };
};

export const CreateTenDlcCampaignOutputSchema = GeneratedZod.zCreateTenDlcCampaignResponse;
export type CreateTenDlcCampaignOutput = z.output<typeof CreateTenDlcCampaignOutputSchema>;
export const CreateTenDlcCampaignOutputSchemas: OutputSchemas<CreateTenDlcCampaignOutput> = /* @__PURE__ */ (() => ({
    "202": GeneratedZod.zCreateTenDlcCampaignResponse,
}))();

export const CreateVoiceProfileInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zCreateVoiceProfileBody,
    path: GeneratedZod.zCreateVoiceProfilePath.strict(),
    headers: z.strictObject({
        idempotencyKey: GeneratedZod.zCreateVoiceProfileHeaders.shape["Idempotency-Key"],
    }).optional(),
}))();
export type CreateVoiceProfileInput = {
    body: WireTypes.CreateVoiceProfileData["body"];
    path: NonNullable<WireTypes.CreateVoiceProfileData["path"]>;
    headers?: {
        idempotencyKey?: NonNullable<WireTypes.CreateVoiceProfileData["headers"]>["Idempotency-Key"];
    };
};

export const CreateVoiceProfileOutputSchema = GeneratedZod.zVoiceProfile;
export type CreateVoiceProfileOutput = z.output<typeof CreateVoiceProfileOutputSchema>;
export const CreateVoiceProfileOutputSchemas: OutputSchemas<CreateVoiceProfileOutput> = /* @__PURE__ */ (() => ({
    "201": GeneratedZod.zVoiceProfile,
}))();

export const CreateWebhookDestinationInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zCreateWebhookDestinationBody,
    path: GeneratedZod.zCreateWebhookDestinationPath.strict(),
    headers: z.strictObject({
        idempotencyKey: GeneratedZod.zCreateWebhookDestinationHeaders.shape["Idempotency-Key"],
    }).optional(),
}))();
export type CreateWebhookDestinationInput = {
    body: WireTypes.CreateWebhookDestinationData["body"];
    path: NonNullable<WireTypes.CreateWebhookDestinationData["path"]>;
    headers?: {
        idempotencyKey?: NonNullable<WireTypes.CreateWebhookDestinationData["headers"]>["Idempotency-Key"];
    };
};

export const CreateWebhookDestinationOutputSchema = GeneratedZod.zCreateWebhookDestinationResponse;
export type CreateWebhookDestinationOutput = z.output<typeof CreateWebhookDestinationOutputSchema>;
export const CreateWebhookDestinationOutputSchemas: OutputSchemas<CreateWebhookDestinationOutput> = /* @__PURE__ */ (() => ({
    "201": GeneratedZod.zCreateWebhookDestinationResponse,
}))();

export const CreateWhatsappLineProfilePictureUploadInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zCreateWhatsappLineProfilePictureUploadBody,
    path: GeneratedZod.zCreateWhatsappLineProfilePictureUploadPath.strict(),
}))();
export type CreateWhatsappLineProfilePictureUploadInput = {
    body: WireTypes.CreateWhatsappLineProfilePictureUploadData["body"];
    path: NonNullable<WireTypes.CreateWhatsappLineProfilePictureUploadData["path"]>;
};

export const CreateWhatsappLineProfilePictureUploadOutputSchema = GeneratedZod.zWhatsappLineProfilePictureUpload;
export type CreateWhatsappLineProfilePictureUploadOutput = z.output<typeof CreateWhatsappLineProfilePictureUploadOutputSchema>;
export const CreateWhatsappLineProfilePictureUploadOutputSchemas: OutputSchemas<CreateWhatsappLineProfilePictureUploadOutput> = /* @__PURE__ */ (() => ({
    "201": GeneratedZod.zWhatsappLineProfilePictureUpload,
}))();

export const CreateWhatsappSharedLineAssignmentInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zCreateWhatsappSharedLineAssignmentBody,
    path: GeneratedZod.zCreateWhatsappSharedLineAssignmentPath.strict(),
    headers: z.strictObject({
        idempotencyKey: GeneratedZod.zCreateWhatsappSharedLineAssignmentHeaders.shape["Idempotency-Key"],
    }).optional(),
}))();
export type CreateWhatsappSharedLineAssignmentInput = {
    body: WireTypes.CreateWhatsappSharedLineAssignmentData["body"];
    path: NonNullable<WireTypes.CreateWhatsappSharedLineAssignmentData["path"]>;
    headers?: {
        idempotencyKey?: NonNullable<WireTypes.CreateWhatsappSharedLineAssignmentData["headers"]>["Idempotency-Key"];
    };
};

export const CreateWhatsappSharedLineAssignmentOutputSchema = GeneratedZod.zSharedLineAssignment;
export type CreateWhatsappSharedLineAssignmentOutput = z.output<typeof CreateWhatsappSharedLineAssignmentOutputSchema>;
export const CreateWhatsappSharedLineAssignmentOutputSchemas: OutputSchemas<CreateWhatsappSharedLineAssignmentOutput> = /* @__PURE__ */ (() => ({
    "201": GeneratedZod.zSharedLineAssignment,
}))();

export const CreateWhatsappVoipSenderInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zCreateWhatsappVoipSenderBody,
    path: GeneratedZod.zCreateWhatsappVoipSenderPath.strict(),
    headers: z.strictObject({
        idempotencyKey: GeneratedZod.zCreateWhatsappVoipSenderHeaders.shape["Idempotency-Key"],
    }).optional(),
}))();
export type CreateWhatsappVoipSenderInput = {
    body: WireTypes.CreateWhatsappVoipSenderData["body"];
    path: NonNullable<WireTypes.CreateWhatsappVoipSenderData["path"]>;
    headers?: {
        idempotencyKey?: NonNullable<WireTypes.CreateWhatsappVoipSenderData["headers"]>["Idempotency-Key"];
    };
};

export const CreateWhatsappVoipSenderOutputSchema = GeneratedZod.zOperation;
export type CreateWhatsappVoipSenderOutput = z.output<typeof CreateWhatsappVoipSenderOutputSchema>;
export const CreateWhatsappVoipSenderOutputSchemas: OutputSchemas<CreateWhatsappVoipSenderOutput> = /* @__PURE__ */ (() => ({
    "202": GeneratedZod.zOperation,
}))();

export const DeleteAccountInputSchema = /* @__PURE__ */ (() => z.strictObject({

}))();
export type DeleteAccountInput = Record<string, never>;

export const DeleteAccountOutputSchema = GeneratedZod.zAccount;
export type DeleteAccountOutput = z.output<typeof DeleteAccountOutputSchema>;
export const DeleteAccountOutputSchemas: OutputSchemas<DeleteAccountOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zAccount,
}))();

export const DeleteDeveloperOtelExportDestinationInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zDeleteDeveloperOtelExportDestinationPath.strict(),
}))();
export type DeleteDeveloperOtelExportDestinationInput = {
    path: NonNullable<WireTypes.DeleteDeveloperOtelExportDestinationData["path"]>;
};

export const DeleteDeveloperOtelExportDestinationOutputSchema = z.undefined();
export type DeleteDeveloperOtelExportDestinationOutput = z.output<typeof DeleteDeveloperOtelExportDestinationOutputSchema>;
export const DeleteDeveloperOtelExportDestinationOutputSchemas: OutputSchemas<DeleteDeveloperOtelExportDestinationOutput> = /* @__PURE__ */ (() => ({
    "204": z.undefined(),
}))();

export const DeleteEmailInboxInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zDeleteEmailInboxPath.strict(),
}))();
export type DeleteEmailInboxInput = {
    path: NonNullable<WireTypes.DeleteEmailInboxData["path"]>;
};

export const DeleteEmailInboxOutputSchema = GeneratedZod.zEmailInboxOperation;
export type DeleteEmailInboxOutput = z.output<typeof DeleteEmailInboxOutputSchema>;
export const DeleteEmailInboxOutputSchemas: OutputSchemas<DeleteEmailInboxOutput> = /* @__PURE__ */ (() => ({
    "202": GeneratedZod.zEmailInboxOperation,
}))();

export const DeleteMessageInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zDeleteMessagePath.strict(),
}))();
export type DeleteMessageInput = {
    path: NonNullable<WireTypes.DeleteMessageData["path"]>;
};

export const DeleteMessageOutputSchema = z.undefined();
export type DeleteMessageOutput = z.output<typeof DeleteMessageOutputSchema>;
export const DeleteMessageOutputSchemas: OutputSchemas<DeleteMessageOutput> = /* @__PURE__ */ (() => ({
    "202": z.undefined(),
    "204": z.undefined(),
}))();

export const DeleteOrganizationOauthClientInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zDeleteOrganizationOauthClientPath.strict(),
    headers: z.strictObject({
        "if-match": GeneratedZod.zDeleteOrganizationOauthClientHeaders.shape["if-match"],
    }).optional(),
}))();
export type DeleteOrganizationOauthClientInput = {
    path: NonNullable<WireTypes.DeleteOrganizationOauthClientData["path"]>;
    headers?: {
        "if-match"?: NonNullable<WireTypes.DeleteOrganizationOauthClientData["headers"]>["if-match"];
    };
};

export const DeleteOrganizationOauthClientOutputSchema = z.undefined();
export type DeleteOrganizationOauthClientOutput = z.output<typeof DeleteOrganizationOauthClientOutputSchema>;
export const DeleteOrganizationOauthClientOutputSchemas: OutputSchemas<DeleteOrganizationOauthClientOutput> = /* @__PURE__ */ (() => ({
    "204": z.undefined(),
}))();

export const DeleteProjectInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zDeleteProjectPath.strict(),
}))();
export type DeleteProjectInput = {
    path: NonNullable<WireTypes.DeleteProjectData["path"]>;
};

export const DeleteProjectOutputSchema = z.undefined();
export type DeleteProjectOutput = z.output<typeof DeleteProjectOutputSchema>;
export const DeleteProjectOutputSchemas: OutputSchemas<DeleteProjectOutput> = /* @__PURE__ */ (() => ({
    "204": z.undefined(),
}))();

export const DeleteServiceIdentityCredentialInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zDeleteServiceIdentityCredentialPath.strict(),
    headers: z.strictObject({
        "if-match": GeneratedZod.zDeleteServiceIdentityCredentialHeaders.shape["if-match"],
    }).optional(),
}))();
export type DeleteServiceIdentityCredentialInput = {
    path: NonNullable<WireTypes.DeleteServiceIdentityCredentialData["path"]>;
    headers?: {
        "if-match"?: NonNullable<WireTypes.DeleteServiceIdentityCredentialData["headers"]>["if-match"];
    };
};

export const DeleteServiceIdentityCredentialOutputSchema = z.undefined();
export type DeleteServiceIdentityCredentialOutput = z.output<typeof DeleteServiceIdentityCredentialOutputSchema>;
export const DeleteServiceIdentityCredentialOutputSchemas: OutputSchemas<DeleteServiceIdentityCredentialOutput> = /* @__PURE__ */ (() => ({
    "204": z.undefined(),
}))();

export const DeleteTenDlcBrandInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zDeleteTenDlcBrandPath.strict(),
}))();
export type DeleteTenDlcBrandInput = {
    path: NonNullable<WireTypes.DeleteTenDlcBrandData["path"]>;
};

export const DeleteTenDlcBrandOutputSchema = z.undefined();
export type DeleteTenDlcBrandOutput = z.output<typeof DeleteTenDlcBrandOutputSchema>;
export const DeleteTenDlcBrandOutputSchemas: OutputSchemas<DeleteTenDlcBrandOutput> = /* @__PURE__ */ (() => ({
    "204": z.undefined(),
}))();

export const DeleteVoiceProfileInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zDeleteVoiceProfilePath.strict(),
    query: GeneratedZod.zDeleteVoiceProfileQuery.strict(),
}))();
export type DeleteVoiceProfileInput = {
    path: NonNullable<WireTypes.DeleteVoiceProfileData["path"]>;
    query: NonNullable<WireTypes.DeleteVoiceProfileData["query"]>;
};

export const DeleteVoiceProfileOutputSchema = z.undefined();
export type DeleteVoiceProfileOutput = z.output<typeof DeleteVoiceProfileOutputSchema>;
export const DeleteVoiceProfileOutputSchemas: OutputSchemas<DeleteVoiceProfileOutput> = /* @__PURE__ */ (() => ({
    "204": z.undefined(),
}))();

export const DeleteVoiceProfileInboundInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zDeleteVoiceProfileInboundPath.strict(),
    query: GeneratedZod.zDeleteVoiceProfileInboundQuery.strict(),
}))();
export type DeleteVoiceProfileInboundInput = {
    path: NonNullable<WireTypes.DeleteVoiceProfileInboundData["path"]>;
    query: NonNullable<WireTypes.DeleteVoiceProfileInboundData["query"]>;
};

export const DeleteVoiceProfileInboundOutputSchema = GeneratedZod.zVoiceProfileInboundConfiguration;
export type DeleteVoiceProfileInboundOutput = z.output<typeof DeleteVoiceProfileInboundOutputSchema>;
export const DeleteVoiceProfileInboundOutputSchemas: OutputSchemas<DeleteVoiceProfileInboundOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zVoiceProfileInboundConfiguration,
}))();

export const DeleteVoiceProfileOutboundInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zDeleteVoiceProfileOutboundPath.strict(),
    query: GeneratedZod.zDeleteVoiceProfileOutboundQuery.strict(),
}))();
export type DeleteVoiceProfileOutboundInput = {
    path: NonNullable<WireTypes.DeleteVoiceProfileOutboundData["path"]>;
    query: NonNullable<WireTypes.DeleteVoiceProfileOutboundData["query"]>;
};

export const DeleteVoiceProfileOutboundOutputSchema = GeneratedZod.zDeleteVoiceProfileOutboundResponse;
export type DeleteVoiceProfileOutboundOutput = z.output<typeof DeleteVoiceProfileOutboundOutputSchema>;
export const DeleteVoiceProfileOutboundOutputSchemas: OutputSchemas<DeleteVoiceProfileOutboundOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zDeleteVoiceProfileOutboundResponse,
}))();

export const DeleteWebhookDestinationInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zDeleteWebhookDestinationPath.strict(),
}))();
export type DeleteWebhookDestinationInput = {
    path: NonNullable<WireTypes.DeleteWebhookDestinationData["path"]>;
};

export const DeleteWebhookDestinationOutputSchema = GeneratedZod.zWebhookDestination;
export type DeleteWebhookDestinationOutput = z.output<typeof DeleteWebhookDestinationOutputSchema>;
export const DeleteWebhookDestinationOutputSchemas: OutputSchemas<DeleteWebhookDestinationOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zWebhookDestination,
}))();

export const DeviceAuthorizeInputSchema = /* @__PURE__ */ (() => z.strictObject({

}))();
export type DeviceAuthorizeInput = Record<string, never>;

export const DeviceAuthorizeOutputSchema = GeneratedZod.zDeviceAuthorizeResponse;
export type DeviceAuthorizeOutput = z.output<typeof DeviceAuthorizeOutputSchema>;
export const DeviceAuthorizeOutputSchemas: OutputSchemas<DeviceAuthorizeOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zDeviceAuthorizeResponse,
}))();

export const DeviceTokenInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zDeviceTokenBody,
}))();
export type DeviceTokenInput = {
    body: WireTypes.DeviceTokenData["body"];
};

export const DeviceTokenOutputSchema = GeneratedZod.zDeviceTokenResponse;
export type DeviceTokenOutput = z.output<typeof DeviceTokenOutputSchema>;
export const DeviceTokenOutputSchemas: OutputSchemas<DeviceTokenOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zDeviceTokenResponse,
}))();

export const DisableOrganizationSsoInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zDisableOrganizationSsoBody,
    path: GeneratedZod.zDisableOrganizationSsoPath.strict(),
    headers: z.strictObject({
        idempotencyKey: GeneratedZod.zDisableOrganizationSsoHeaders.shape["Idempotency-Key"],
    }).optional(),
}))();
export type DisableOrganizationSsoInput = {
    body: WireTypes.DisableOrganizationSsoData["body"];
    path: NonNullable<WireTypes.DisableOrganizationSsoData["path"]>;
    headers?: {
        idempotencyKey?: NonNullable<WireTypes.DisableOrganizationSsoData["headers"]>["Idempotency-Key"];
    };
};

export const DisableOrganizationSsoOutputSchema = GeneratedZod.zOrganizationSsoConfiguration;
export type DisableOrganizationSsoOutput = z.output<typeof DisableOrganizationSsoOutputSchema>;
export const DisableOrganizationSsoOutputSchemas: OutputSchemas<DisableOrganizationSsoOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zOrganizationSsoConfiguration,
}))();

export const DisconnectWhatsappBusinessAccountInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zDisconnectWhatsappBusinessAccountPath.strict(),
}))();
export type DisconnectWhatsappBusinessAccountInput = {
    path: NonNullable<WireTypes.DisconnectWhatsappBusinessAccountData["path"]>;
};

export const DisconnectWhatsappBusinessAccountOutputSchema = GeneratedZod.zOperation;
export type DisconnectWhatsappBusinessAccountOutput = z.output<typeof DisconnectWhatsappBusinessAccountOutputSchema>;
export const DisconnectWhatsappBusinessAccountOutputSchemas: OutputSchemas<DisconnectWhatsappBusinessAccountOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zOperation,
    "202": GeneratedZod.zOperation,
}))();

export const DownloadAttachmentInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zDownloadAttachmentPath.strict(),
}))();
export type DownloadAttachmentInput = {
    path: NonNullable<WireTypes.DownloadAttachmentData["path"]>;
};

export const DownloadAttachmentOutputSchema = z.instanceof(Blob);
export type DownloadAttachmentOutput = z.output<typeof DownloadAttachmentOutputSchema>;
export const DownloadAttachmentOutputSchemas: OutputSchemas<DownloadAttachmentOutput> = /* @__PURE__ */ (() => ({
    "200": z.instanceof(Blob),
}))();

export const GetAccountInputSchema = /* @__PURE__ */ (() => z.strictObject({

}))();
export type GetAccountInput = Record<string, never>;

export const GetAccountOutputSchema = GeneratedZod.zAccount;
export type GetAccountOutput = z.output<typeof GetAccountOutputSchema>;
export const GetAccountOutputSchemas: OutputSchemas<GetAccountOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zAccount,
}))();

export const GetAgentProfileInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zGetAgentProfilePath.strict(),
}))();
export type GetAgentProfileInput = {
    path: NonNullable<WireTypes.GetAgentProfileData["path"]>;
};

export const GetAgentProfileOutputSchema = GeneratedZod.zAgentProfile;
export type GetAgentProfileOutput = z.output<typeof GetAgentProfileOutputSchema>;
export const GetAgentProfileOutputSchemas: OutputSchemas<GetAgentProfileOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zAgentProfile,
}))();

export const GetAttachmentInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zGetAttachmentPath.strict(),
}))();
export type GetAttachmentInput = {
    path: NonNullable<WireTypes.GetAttachmentData["path"]>;
};

export const GetAttachmentOutputSchema = GeneratedZod.zAttachment;
export type GetAttachmentOutput = z.output<typeof GetAttachmentOutputSchema>;
export const GetAttachmentOutputSchemas: OutputSchemas<GetAttachmentOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zAttachment,
}))();

export const GetBillingPlanInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zGetBillingPlanPath.strict(),
}))();
export type GetBillingPlanInput = {
    path: NonNullable<WireTypes.GetBillingPlanData["path"]>;
};

export const GetBillingPlanOutputSchema = GeneratedZod.zBillingPlan;
export type GetBillingPlanOutput = z.output<typeof GetBillingPlanOutputSchema>;
export const GetBillingPlanOutputSchemas: OutputSchemas<GetBillingPlanOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zBillingPlan,
}))();

export const GetCurrentOrganizationInputSchema = /* @__PURE__ */ (() => z.strictObject({

}))();
export type GetCurrentOrganizationInput = Record<string, never>;

export const GetCurrentOrganizationOutputSchema = GeneratedZod.zGetCurrentOrganizationResponse;
export type GetCurrentOrganizationOutput = z.output<typeof GetCurrentOrganizationOutputSchema>;
export const GetCurrentOrganizationOutputSchemas: OutputSchemas<GetCurrentOrganizationOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zGetCurrentOrganizationResponse,
}))();

export const GetDefaultVoiceProfileInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zGetDefaultVoiceProfilePath.strict(),
}))();
export type GetDefaultVoiceProfileInput = {
    path: NonNullable<WireTypes.GetDefaultVoiceProfileData["path"]>;
};

export const GetDefaultVoiceProfileOutputSchema = GeneratedZod.zVoiceProfile;
export type GetDefaultVoiceProfileOutput = z.output<typeof GetDefaultVoiceProfileOutputSchema>;
export const GetDefaultVoiceProfileOutputSchemas: OutputSchemas<GetDefaultVoiceProfileOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zVoiceProfile,
}))();

export const GetDeveloperOtelExportDestinationInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zGetDeveloperOtelExportDestinationPath.strict(),
}))();
export type GetDeveloperOtelExportDestinationInput = {
    path: NonNullable<WireTypes.GetDeveloperOtelExportDestinationData["path"]>;
};

export const GetDeveloperOtelExportDestinationOutputSchema = GeneratedZod.zDeveloperOtelExportDestination;
export type GetDeveloperOtelExportDestinationOutput = z.output<typeof GetDeveloperOtelExportDestinationOutputSchema>;
export const GetDeveloperOtelExportDestinationOutputSchemas: OutputSchemas<GetDeveloperOtelExportDestinationOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zDeveloperOtelExportDestination,
}))();

export const GetDeveloperOtelQuerySchemaInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zGetDeveloperOtelQuerySchemaPath.strict(),
}))();
export type GetDeveloperOtelQuerySchemaInput = {
    path: NonNullable<WireTypes.GetDeveloperOtelQuerySchemaData["path"]>;
};

export const GetDeveloperOtelQuerySchemaOutputSchema = GeneratedZod.zGetDeveloperOtelQuerySchemaResponse;
export type GetDeveloperOtelQuerySchemaOutput = z.output<typeof GetDeveloperOtelQuerySchemaOutputSchema>;
export const GetDeveloperOtelQuerySchemaOutputSchemas: OutputSchemas<GetDeveloperOtelQuerySchemaOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zGetDeveloperOtelQuerySchemaResponse,
}))();

export const GetDeveloperTraceInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zGetDeveloperTracePath.strict(),
}))();
export type GetDeveloperTraceInput = {
    path: NonNullable<WireTypes.GetDeveloperTraceData["path"]>;
};

export const GetDeveloperTraceOutputSchema = GeneratedZod.zGetDeveloperTraceResponse;
export type GetDeveloperTraceOutput = z.output<typeof GetDeveloperTraceOutputSchema>;
export const GetDeveloperTraceOutputSchemas: OutputSchemas<GetDeveloperTraceOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zGetDeveloperTraceResponse,
}))();

export const GetEmailDeliveryMetricsInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zGetEmailDeliveryMetricsPath.strict(),
    query: GeneratedZod.zGetEmailDeliveryMetricsQuery.strict().optional(),
}))();
export type GetEmailDeliveryMetricsInput = {
    path: NonNullable<WireTypes.GetEmailDeliveryMetricsData["path"]>;
    query?: NonNullable<WireTypes.GetEmailDeliveryMetricsData["query"]>;
};

export const GetEmailDeliveryMetricsOutputSchema = GeneratedZod.zEmailDeliveryMetrics;
export type GetEmailDeliveryMetricsOutput = z.output<typeof GetEmailDeliveryMetricsOutputSchema>;
export const GetEmailDeliveryMetricsOutputSchemas: OutputSchemas<GetEmailDeliveryMetricsOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zEmailDeliveryMetrics,
}))();

export const GetEmailInboxInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zGetEmailInboxPath.strict(),
}))();
export type GetEmailInboxInput = {
    path: NonNullable<WireTypes.GetEmailInboxData["path"]>;
};

export const GetEmailInboxOutputSchema = GeneratedZod.zResource;
export type GetEmailInboxOutput = z.output<typeof GetEmailInboxOutputSchema>;
export const GetEmailInboxOutputSchemas: OutputSchemas<GetEmailInboxOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zResource,
}))();

export const GetEmailInboxOperationInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zGetEmailInboxOperationPath.strict(),
}))();
export type GetEmailInboxOperationInput = {
    path: NonNullable<WireTypes.GetEmailInboxOperationData["path"]>;
};

export const GetEmailInboxOperationOutputSchema = GeneratedZod.zEmailInboxOperation;
export type GetEmailInboxOperationOutput = z.output<typeof GetEmailInboxOperationOutputSchema>;
export const GetEmailInboxOperationOutputSchemas: OutputSchemas<GetEmailInboxOperationOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zEmailInboxOperation,
}))();

export const GetEmailReputationInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zGetEmailReputationPath.strict(),
}))();
export type GetEmailReputationInput = {
    path: NonNullable<WireTypes.GetEmailReputationData["path"]>;
};

export const GetEmailReputationOutputSchema = GeneratedZod.zEmailReputation;
export type GetEmailReputationOutput = z.output<typeof GetEmailReputationOutputSchema>;
export const GetEmailReputationOutputSchemas: OutputSchemas<GetEmailReputationOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zEmailReputation,
}))();

export const GetEmailSendingPoliciesInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zGetEmailSendingPoliciesPath.strict(),
}))();
export type GetEmailSendingPoliciesInput = {
    path: NonNullable<WireTypes.GetEmailSendingPoliciesData["path"]>;
};

export const GetEmailSendingPoliciesOutputSchema = GeneratedZod.zEmailSendingPolicies;
export type GetEmailSendingPoliciesOutput = z.output<typeof GetEmailSendingPoliciesOutputSchema>;
export const GetEmailSendingPoliciesOutputSchemas: OutputSchemas<GetEmailSendingPoliciesOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zEmailSendingPolicies,
}))();

export const GetEventQuerySchemaInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zGetEventQuerySchemaPath.strict(),
}))();
export type GetEventQuerySchemaInput = {
    path: NonNullable<WireTypes.GetEventQuerySchemaData["path"]>;
};

export const GetEventQuerySchemaOutputSchema = GeneratedZod.zGetEventQuerySchemaResponse;
export type GetEventQuerySchemaOutput = z.output<typeof GetEventQuerySchemaOutputSchema>;
export const GetEventQuerySchemaOutputSchemas: OutputSchemas<GetEventQuerySchemaOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zGetEventQuerySchemaResponse,
}))();

export const GetEventTypeSchemaInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zGetEventTypeSchemaPath.strict(),
    query: GeneratedZod.zGetEventTypeSchemaQuery.strict(),
}))();
export type GetEventTypeSchemaInput = {
    path: NonNullable<WireTypes.GetEventTypeSchemaData["path"]>;
    query: NonNullable<WireTypes.GetEventTypeSchemaData["query"]>;
};

export const GetEventTypeSchemaOutputSchema = GeneratedZod.zWebhookEventDefinition;
export type GetEventTypeSchemaOutput = z.output<typeof GetEventTypeSchemaOutputSchema>;
export const GetEventTypeSchemaOutputSchemas: OutputSchemas<GetEventTypeSchemaOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zWebhookEventDefinition,
}))();

export const GetImessageFallbackMessageInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zGetImessageFallbackMessagePath.strict(),
}))();
export type GetImessageFallbackMessageInput = {
    path: NonNullable<WireTypes.GetImessageFallbackMessageData["path"]>;
};

export const GetImessageFallbackMessageOutputSchema = GeneratedZod.zImessageFallbackMessage;
export type GetImessageFallbackMessageOutput = z.output<typeof GetImessageFallbackMessageOutputSchema>;
export const GetImessageFallbackMessageOutputSchemas: OutputSchemas<GetImessageFallbackMessageOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zImessageFallbackMessage,
}))();

export const GetImessageProfileSharingInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zGetImessageProfileSharingPath.strict(),
}))();
export type GetImessageProfileSharingInput = {
    path: NonNullable<WireTypes.GetImessageProfileSharingData["path"]>;
};

export const GetImessageProfileSharingOutputSchema = GeneratedZod.zImessageProfileSharing;
export type GetImessageProfileSharingOutput = z.output<typeof GetImessageProfileSharingOutputSchema>;
export const GetImessageProfileSharingOutputSchemas: OutputSchemas<GetImessageProfileSharingOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zImessageProfileSharing,
}))();

export const GetMessageInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zGetMessagePath.strict(),
    headers: z.strictObject({
        "if-none-match": GeneratedZod.zGetMessageHeaders.shape["if-none-match"],
    }).optional(),
}))();
export type GetMessageInput = {
    path: NonNullable<WireTypes.GetMessageData["path"]>;
    headers?: {
        "if-none-match"?: NonNullable<WireTypes.GetMessageData["headers"]>["if-none-match"];
    };
};

export const GetMessageOutputSchema = /* @__PURE__ */ (() => z.union([GeneratedZod.zPlatformMessage, z.undefined()]))();
export type GetMessageOutput = z.output<typeof GetMessageOutputSchema>;
export const GetMessageOutputSchemas: OutputSchemas<GetMessageOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zPlatformMessage,
    "304": z.undefined(),
}))();

export const GetOAuthGrantInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zGetOAuthGrantPath.strict(),
}))();
export type GetOAuthGrantInput = {
    path: NonNullable<WireTypes.GetOAuthGrantData["path"]>;
};

export const GetOAuthGrantOutputSchema = GeneratedZod.zOAuthGrant;
export type GetOAuthGrantOutput = z.output<typeof GetOAuthGrantOutputSchema>;
export const GetOAuthGrantOutputSchemas: OutputSchemas<GetOAuthGrantOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zOAuthGrant,
}))();

export const GetOperationInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zGetOperationPath.strict(),
}))();
export type GetOperationInput = {
    path: NonNullable<WireTypes.GetOperationData["path"]>;
};

export const GetOperationOutputSchema = GeneratedZod.zGetOperationResponse;
export type GetOperationOutput = z.output<typeof GetOperationOutputSchema>;
export const GetOperationOutputSchemas: OutputSchemas<GetOperationOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zGetOperationResponse,
}))();

export const GetOrganizationInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zGetOrganizationPath.strict(),
}))();
export type GetOrganizationInput = {
    path: NonNullable<WireTypes.GetOrganizationData["path"]>;
};

export const GetOrganizationOutputSchema = GeneratedZod.zGetOrganizationResponse;
export type GetOrganizationOutput = z.output<typeof GetOrganizationOutputSchema>;
export const GetOrganizationOutputSchemas: OutputSchemas<GetOrganizationOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zGetOrganizationResponse,
}))();

export const GetOrganizationBillingAccountInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zGetOrganizationBillingAccountPath.strict(),
}))();
export type GetOrganizationBillingAccountInput = {
    path: NonNullable<WireTypes.GetOrganizationBillingAccountData["path"]>;
};

export const GetOrganizationBillingAccountOutputSchema = GeneratedZod.zOrganizationBillingAccount;
export type GetOrganizationBillingAccountOutput = z.output<typeof GetOrganizationBillingAccountOutputSchema>;
export const GetOrganizationBillingAccountOutputSchemas: OutputSchemas<GetOrganizationBillingAccountOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zOrganizationBillingAccount,
}))();

export const GetOrganizationBillingContactInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zGetOrganizationBillingContactPath.strict(),
}))();
export type GetOrganizationBillingContactInput = {
    path: NonNullable<WireTypes.GetOrganizationBillingContactData["path"]>;
};

export const GetOrganizationBillingContactOutputSchema = GeneratedZod.zBillingContact;
export type GetOrganizationBillingContactOutput = z.output<typeof GetOrganizationBillingContactOutputSchema>;
export const GetOrganizationBillingContactOutputSchemas: OutputSchemas<GetOrganizationBillingContactOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zBillingContact,
}))();

export const GetOrganizationBillingCurrentPeriodInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zGetOrganizationBillingCurrentPeriodPath.strict(),
}))();
export type GetOrganizationBillingCurrentPeriodInput = {
    path: NonNullable<WireTypes.GetOrganizationBillingCurrentPeriodData["path"]>;
};

export const GetOrganizationBillingCurrentPeriodOutputSchema = GeneratedZod.zOrganizationBillingPeriod;
export type GetOrganizationBillingCurrentPeriodOutput = z.output<typeof GetOrganizationBillingCurrentPeriodOutputSchema>;
export const GetOrganizationBillingCurrentPeriodOutputSchemas: OutputSchemas<GetOrganizationBillingCurrentPeriodOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zOrganizationBillingPeriod,
}))();

export const GetOrganizationBillingDetailsInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zGetOrganizationBillingDetailsPath.strict(),
}))();
export type GetOrganizationBillingDetailsInput = {
    path: NonNullable<WireTypes.GetOrganizationBillingDetailsData["path"]>;
};

export const GetOrganizationBillingDetailsOutputSchema = GeneratedZod.zBillingDetails;
export type GetOrganizationBillingDetailsOutput = z.output<typeof GetOrganizationBillingDetailsOutputSchema>;
export const GetOrganizationBillingDetailsOutputSchemas: OutputSchemas<GetOrganizationBillingDetailsOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zBillingDetails,
}))();

export const GetOrganizationBillingOperationInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zGetOrganizationBillingOperationPath.strict(),
}))();
export type GetOrganizationBillingOperationInput = {
    path: NonNullable<WireTypes.GetOrganizationBillingOperationData["path"]>;
};

export const GetOrganizationBillingOperationOutputSchema = GeneratedZod.zBillingOperation;
export type GetOrganizationBillingOperationOutput = z.output<typeof GetOrganizationBillingOperationOutputSchema>;
export const GetOrganizationBillingOperationOutputSchemas: OutputSchemas<GetOrganizationBillingOperationOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zBillingOperation,
}))();

export const GetOrganizationConnectionStatusInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zGetOrganizationConnectionStatusPath.strict(),
}))();
export type GetOrganizationConnectionStatusInput = {
    path: NonNullable<WireTypes.GetOrganizationConnectionStatusData["path"]>;
};

export const GetOrganizationConnectionStatusOutputSchema = GeneratedZod.zOrganizationConnectionStatus;
export type GetOrganizationConnectionStatusOutput = z.output<typeof GetOrganizationConnectionStatusOutputSchema>;
export const GetOrganizationConnectionStatusOutputSchemas: OutputSchemas<GetOrganizationConnectionStatusOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zOrganizationConnectionStatus,
}))();

export const GetOrganizationCreditInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zGetOrganizationCreditPath.strict(),
}))();
export type GetOrganizationCreditInput = {
    path: NonNullable<WireTypes.GetOrganizationCreditData["path"]>;
};

export const GetOrganizationCreditOutputSchema = GeneratedZod.zOrganizationBillingCredit;
export type GetOrganizationCreditOutput = z.output<typeof GetOrganizationCreditOutputSchema>;
export const GetOrganizationCreditOutputSchemas: OutputSchemas<GetOrganizationCreditOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zOrganizationBillingCredit,
}))();

export const GetOrganizationInvoiceInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zGetOrganizationInvoicePath.strict(),
}))();
export type GetOrganizationInvoiceInput = {
    path: NonNullable<WireTypes.GetOrganizationInvoiceData["path"]>;
};

export const GetOrganizationInvoiceOutputSchema = GeneratedZod.zBillingInvoice;
export type GetOrganizationInvoiceOutput = z.output<typeof GetOrganizationInvoiceOutputSchema>;
export const GetOrganizationInvoiceOutputSchemas: OutputSchemas<GetOrganizationInvoiceOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zBillingInvoice,
}))();

export const GetOrganizationOauthClientInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zGetOrganizationOauthClientPath.strict(),
}))();
export type GetOrganizationOauthClientInput = {
    path: NonNullable<WireTypes.GetOrganizationOauthClientData["path"]>;
};

export const GetOrganizationOauthClientOutputSchema = GeneratedZod.zGetOrganizationOauthClientResponse;
export type GetOrganizationOauthClientOutput = z.output<typeof GetOrganizationOauthClientOutputSchema>;
export const GetOrganizationOauthClientOutputSchemas: OutputSchemas<GetOrganizationOauthClientOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zGetOrganizationOauthClientResponse,
}))();

export const GetOrganizationPaymentMethodInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zGetOrganizationPaymentMethodPath.strict(),
}))();
export type GetOrganizationPaymentMethodInput = {
    path: NonNullable<WireTypes.GetOrganizationPaymentMethodData["path"]>;
};

export const GetOrganizationPaymentMethodOutputSchema = GeneratedZod.zOrganizationBillingPaymentMethod;
export type GetOrganizationPaymentMethodOutput = z.output<typeof GetOrganizationPaymentMethodOutputSchema>;
export const GetOrganizationPaymentMethodOutputSchemas: OutputSchemas<GetOrganizationPaymentMethodOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zOrganizationBillingPaymentMethod,
}))();

export const GetOrganizationSsoConfigurationInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zGetOrganizationSsoConfigurationPath.strict(),
}))();
export type GetOrganizationSsoConfigurationInput = {
    path: NonNullable<WireTypes.GetOrganizationSsoConfigurationData["path"]>;
};

export const GetOrganizationSsoConfigurationOutputSchema = GeneratedZod.zOrganizationSsoConfiguration;
export type GetOrganizationSsoConfigurationOutput = z.output<typeof GetOrganizationSsoConfigurationOutputSchema>;
export const GetOrganizationSsoConfigurationOutputSchemas: OutputSchemas<GetOrganizationSsoConfigurationOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zOrganizationSsoConfiguration,
}))();

export const GetOrganizationSubscriptionInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zGetOrganizationSubscriptionPath.strict(),
}))();
export type GetOrganizationSubscriptionInput = {
    path: NonNullable<WireTypes.GetOrganizationSubscriptionData["path"]>;
};

export const GetOrganizationSubscriptionOutputSchema = GeneratedZod.zBillingSubscription;
export type GetOrganizationSubscriptionOutput = z.output<typeof GetOrganizationSubscriptionOutputSchema>;
export const GetOrganizationSubscriptionOutputSchemas: OutputSchemas<GetOrganizationSubscriptionOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zBillingSubscription,
}))();

export const GetProjectInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zGetProjectPath.strict(),
}))();
export type GetProjectInput = {
    path: NonNullable<WireTypes.GetProjectData["path"]>;
};

export const GetProjectOutputSchema = GeneratedZod.zProject;
export type GetProjectOutput = z.output<typeof GetProjectOutputSchema>;
export const GetProjectOutputSchemas: OutputSchemas<GetProjectOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zProject,
}))();

export const GetProjectApiKeyInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zGetProjectApiKeyPath.strict(),
}))();
export type GetProjectApiKeyInput = {
    path: NonNullable<WireTypes.GetProjectApiKeyData["path"]>;
};

export const GetProjectApiKeyOutputSchema = GeneratedZod.zApiKey;
export type GetProjectApiKeyOutput = z.output<typeof GetProjectApiKeyOutputSchema>;
export const GetProjectApiKeyOutputSchemas: OutputSchemas<GetProjectApiKeyOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zApiKey,
}))();

export const GetProjectBillingOperationInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zGetProjectBillingOperationPath.strict(),
}))();
export type GetProjectBillingOperationInput = {
    path: NonNullable<WireTypes.GetProjectBillingOperationData["path"]>;
};

export const GetProjectBillingOperationOutputSchema = GeneratedZod.zBillingOperation;
export type GetProjectBillingOperationOutput = z.output<typeof GetProjectBillingOperationOutputSchema>;
export const GetProjectBillingOperationOutputSchemas: OutputSchemas<GetProjectBillingOperationOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zBillingOperation,
}))();

export const GetProjectBillingUsageInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zGetProjectBillingUsagePath.strict(),
    query: GeneratedZod.zGetProjectBillingUsageQuery.strict().optional(),
}))();
export type GetProjectBillingUsageInput = {
    path: NonNullable<WireTypes.GetProjectBillingUsageData["path"]>;
    query?: NonNullable<WireTypes.GetProjectBillingUsageData["query"]>;
};

export const GetProjectBillingUsageOutputSchema = GeneratedZod.zGetProjectBillingUsageResponse;
export type GetProjectBillingUsageOutput = z.output<typeof GetProjectBillingUsageOutputSchema>;
export const GetProjectBillingUsageOutputSchemas: OutputSchemas<GetProjectBillingUsageOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zGetProjectBillingUsageResponse,
}))();

export const GetProjectClosureStatusInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zGetProjectClosureStatusPath.strict(),
    query: GeneratedZod.zGetProjectClosureStatusQuery.strict(),
}))();
export type GetProjectClosureStatusInput = {
    path: NonNullable<WireTypes.GetProjectClosureStatusData["path"]>;
    query: NonNullable<WireTypes.GetProjectClosureStatusData["query"]>;
};

export const GetProjectClosureStatusOutputSchema = GeneratedZod.zGetProjectClosureStatusResponse;
export type GetProjectClosureStatusOutput = z.output<typeof GetProjectClosureStatusOutputSchema>;
export const GetProjectClosureStatusOutputSchemas: OutputSchemas<GetProjectClosureStatusOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zGetProjectClosureStatusResponse,
}))();

export const GetProjectEmailPlatformInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zGetProjectEmailPlatformPath.strict(),
}))();
export type GetProjectEmailPlatformInput = {
    path: NonNullable<WireTypes.GetProjectEmailPlatformData["path"]>;
};

export const GetProjectEmailPlatformOutputSchema = GeneratedZod.zEmailPlatform;
export type GetProjectEmailPlatformOutput = z.output<typeof GetProjectEmailPlatformOutputSchema>;
export const GetProjectEmailPlatformOutputSchemas: OutputSchemas<GetProjectEmailPlatformOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zEmailPlatform,
}))();

export const GetProjectImessagePlatformInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zGetProjectImessagePlatformPath.strict(),
}))();
export type GetProjectImessagePlatformInput = {
    path: NonNullable<WireTypes.GetProjectImessagePlatformData["path"]>;
};

export const GetProjectImessagePlatformOutputSchema = GeneratedZod.zProjectPlatformSettings;
export type GetProjectImessagePlatformOutput = z.output<typeof GetProjectImessagePlatformOutputSchema>;
export const GetProjectImessagePlatformOutputSchemas: OutputSchemas<GetProjectImessagePlatformOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zProjectPlatformSettings,
}))();

export const GetProjectSubscriptionInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zGetProjectSubscriptionPath.strict(),
}))();
export type GetProjectSubscriptionInput = {
    path: NonNullable<WireTypes.GetProjectSubscriptionData["path"]>;
};

export const GetProjectSubscriptionOutputSchema = GeneratedZod.zBillingSubscription;
export type GetProjectSubscriptionOutput = z.output<typeof GetProjectSubscriptionOutputSchema>;
export const GetProjectSubscriptionOutputSchemas: OutputSchemas<GetProjectSubscriptionOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zBillingSubscription,
}))();

export const GetProjectWhatsappPlatformInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zGetProjectWhatsappPlatformPath.strict(),
}))();
export type GetProjectWhatsappPlatformInput = {
    path: NonNullable<WireTypes.GetProjectWhatsappPlatformData["path"]>;
};

export const GetProjectWhatsappPlatformOutputSchema = GeneratedZod.zProjectPlatformSettings;
export type GetProjectWhatsappPlatformOutput = z.output<typeof GetProjectWhatsappPlatformOutputSchema>;
export const GetProjectWhatsappPlatformOutputSchemas: OutputSchemas<GetProjectWhatsappPlatformOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zProjectPlatformSettings,
}))();

export const GetResourceInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zGetResourcePath.strict(),
}))();
export type GetResourceInput = {
    path: NonNullable<WireTypes.GetResourceData["path"]>;
};

export const GetResourceOutputSchema = GeneratedZod.zResource;
export type GetResourceOutput = z.output<typeof GetResourceOutputSchema>;
export const GetResourceOutputSchemas: OutputSchemas<GetResourceOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zResource,
}))();

export const GetServiceIdentityInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zGetServiceIdentityPath.strict(),
}))();
export type GetServiceIdentityInput = {
    path: NonNullable<WireTypes.GetServiceIdentityData["path"]>;
};

export const GetServiceIdentityOutputSchema = GeneratedZod.zGetServiceIdentityResponse;
export type GetServiceIdentityOutput = z.output<typeof GetServiceIdentityOutputSchema>;
export const GetServiceIdentityOutputSchemas: OutputSchemas<GetServiceIdentityOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zGetServiceIdentityResponse,
}))();

export const GetServiceIdentityCredentialInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zGetServiceIdentityCredentialPath.strict(),
}))();
export type GetServiceIdentityCredentialInput = {
    path: NonNullable<WireTypes.GetServiceIdentityCredentialData["path"]>;
};

export const GetServiceIdentityCredentialOutputSchema = GeneratedZod.zGetServiceIdentityCredentialResponse;
export type GetServiceIdentityCredentialOutput = z.output<typeof GetServiceIdentityCredentialOutputSchema>;
export const GetServiceIdentityCredentialOutputSchemas: OutputSchemas<GetServiceIdentityCredentialOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zGetServiceIdentityCredentialResponse,
}))();

export const GetSharedLineAssignmentInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zGetSharedLineAssignmentPath.strict(),
}))();
export type GetSharedLineAssignmentInput = {
    path: NonNullable<WireTypes.GetSharedLineAssignmentData["path"]>;
};

export const GetSharedLineAssignmentOutputSchema = GeneratedZod.zSharedLineAssignment;
export type GetSharedLineAssignmentOutput = z.output<typeof GetSharedLineAssignmentOutputSchema>;
export const GetSharedLineAssignmentOutputSchemas: OutputSchemas<GetSharedLineAssignmentOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zSharedLineAssignment,
}))();

export const GetSmsLineCampaignAssignmentInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zGetSmsLineCampaignAssignmentPath.strict(),
}))();
export type GetSmsLineCampaignAssignmentInput = {
    path: NonNullable<WireTypes.GetSmsLineCampaignAssignmentData["path"]>;
};

export const GetSmsLineCampaignAssignmentOutputSchema = GeneratedZod.zGetSmsLineCampaignAssignmentResponse;
export type GetSmsLineCampaignAssignmentOutput = z.output<typeof GetSmsLineCampaignAssignmentOutputSchema>;
export const GetSmsLineCampaignAssignmentOutputSchemas: OutputSchemas<GetSmsLineCampaignAssignmentOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zGetSmsLineCampaignAssignmentResponse,
}))();

export const GetSpaceInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zGetSpacePath.strict(),
    headers: z.strictObject({
        "if-none-match": GeneratedZod.zGetSpaceHeaders.shape["if-none-match"],
    }).optional(),
}))();
export type GetSpaceInput = {
    path: NonNullable<WireTypes.GetSpaceData["path"]>;
    headers?: {
        "if-none-match"?: NonNullable<WireTypes.GetSpaceData["headers"]>["if-none-match"];
    };
};

export const GetSpaceOutputSchema = /* @__PURE__ */ (() => z.union([GeneratedZod.zPlatformSpace, z.undefined()]))();
export type GetSpaceOutput = z.output<typeof GetSpaceOutputSchema>;
export const GetSpaceOutputSchemas: OutputSchemas<GetSpaceOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zPlatformSpace,
    "304": z.undefined(),
}))();

export const GetSpaceParticipantInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zGetSpaceParticipantPath.strict(),
    headers: z.strictObject({
        "if-none-match": GeneratedZod.zGetSpaceParticipantHeaders.shape["if-none-match"],
    }).optional(),
}))();
export type GetSpaceParticipantInput = {
    path: NonNullable<WireTypes.GetSpaceParticipantData["path"]>;
    headers?: {
        "if-none-match"?: NonNullable<WireTypes.GetSpaceParticipantData["headers"]>["if-none-match"];
    };
};

export const GetSpaceParticipantOutputSchema = /* @__PURE__ */ (() => z.union([GeneratedZod.zPlatformUser, z.undefined()]))();
export type GetSpaceParticipantOutput = z.output<typeof GetSpaceParticipantOutputSchema>;
export const GetSpaceParticipantOutputSchemas: OutputSchemas<GetSpaceParticipantOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zPlatformUser,
    "304": z.undefined(),
}))();

export const GetSsoSubscriptionInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zGetSsoSubscriptionPath.strict(),
}))();
export type GetSsoSubscriptionInput = {
    path: NonNullable<WireTypes.GetSsoSubscriptionData["path"]>;
};

export const GetSsoSubscriptionOutputSchema = GeneratedZod.zGetSsoSubscriptionResponse;
export type GetSsoSubscriptionOutput = z.output<typeof GetSsoSubscriptionOutputSchema>;
export const GetSsoSubscriptionOutputSchemas: OutputSchemas<GetSsoSubscriptionOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zGetSsoSubscriptionResponse,
}))();

export const GetTenDlcBrandInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zGetTenDlcBrandPath.strict(),
}))();
export type GetTenDlcBrandInput = {
    path: NonNullable<WireTypes.GetTenDlcBrandData["path"]>;
};

export const GetTenDlcBrandOutputSchema = GeneratedZod.zTenDlcBrand;
export type GetTenDlcBrandOutput = z.output<typeof GetTenDlcBrandOutputSchema>;
export const GetTenDlcBrandOutputSchemas: OutputSchemas<GetTenDlcBrandOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zTenDlcBrand,
}))();

export const GetTenDlcBrandOtpInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zGetTenDlcBrandOtpPath.strict(),
}))();
export type GetTenDlcBrandOtpInput = {
    path: NonNullable<WireTypes.GetTenDlcBrandOtpData["path"]>;
};

export const GetTenDlcBrandOtpOutputSchema = GeneratedZod.zTenDlcBrandOtp;
export type GetTenDlcBrandOtpOutput = z.output<typeof GetTenDlcBrandOtpOutputSchema>;
export const GetTenDlcBrandOtpOutputSchemas: OutputSchemas<GetTenDlcBrandOtpOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zTenDlcBrandOtp,
}))();

export const GetTenDlcCampaignInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zGetTenDlcCampaignPath.strict(),
}))();
export type GetTenDlcCampaignInput = {
    path: NonNullable<WireTypes.GetTenDlcCampaignData["path"]>;
};

export const GetTenDlcCampaignOutputSchema = GeneratedZod.zTenDlcCampaign;
export type GetTenDlcCampaignOutput = z.output<typeof GetTenDlcCampaignOutputSchema>;
export const GetTenDlcCampaignOutputSchemas: OutputSchemas<GetTenDlcCampaignOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zTenDlcCampaign,
}))();

export const GetTenDlcCampaignFeesInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zGetTenDlcCampaignFeesPath.strict(),
}))();
export type GetTenDlcCampaignFeesInput = {
    path: NonNullable<WireTypes.GetTenDlcCampaignFeesData["path"]>;
};

export const GetTenDlcCampaignFeesOutputSchema = GeneratedZod.zGetTenDlcCampaignFeesResponse;
export type GetTenDlcCampaignFeesOutput = z.output<typeof GetTenDlcCampaignFeesOutputSchema>;
export const GetTenDlcCampaignFeesOutputSchemas: OutputSchemas<GetTenDlcCampaignFeesOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zGetTenDlcCampaignFeesResponse,
}))();

export const GetUserInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zGetUserPath.strict(),
    headers: z.strictObject({
        "if-none-match": GeneratedZod.zGetUserHeaders.shape["if-none-match"],
    }).optional(),
}))();
export type GetUserInput = {
    path: NonNullable<WireTypes.GetUserData["path"]>;
    headers?: {
        "if-none-match"?: NonNullable<WireTypes.GetUserData["headers"]>["if-none-match"];
    };
};

export const GetUserOutputSchema = /* @__PURE__ */ (() => z.union([GeneratedZod.zPlatformUser, z.undefined()]))();
export type GetUserOutput = z.output<typeof GetUserOutputSchema>;
export const GetUserOutputSchemas: OutputSchemas<GetUserOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zPlatformUser,
    "304": z.undefined(),
}))();

export const GetUserLocationInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zGetUserLocationPath.strict(),
    query: GeneratedZod.zGetUserLocationQuery.strict(),
}))();
export type GetUserLocationInput = {
    path: NonNullable<WireTypes.GetUserLocationData["path"]>;
    query: NonNullable<WireTypes.GetUserLocationData["query"]>;
};

export const GetUserLocationOutputSchema = GeneratedZod.zUserLocation;
export type GetUserLocationOutput = z.output<typeof GetUserLocationOutputSchema>;
export const GetUserLocationOutputSchemas: OutputSchemas<GetUserLocationOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zUserLocation,
}))();

export const GetUserNotificationStatusInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zGetUserNotificationStatusPath.strict(),
    query: GeneratedZod.zGetUserNotificationStatusQuery.strict(),
}))();
export type GetUserNotificationStatusInput = {
    path: NonNullable<WireTypes.GetUserNotificationStatusData["path"]>;
    query: NonNullable<WireTypes.GetUserNotificationStatusData["query"]>;
};

export const GetUserNotificationStatusOutputSchema = GeneratedZod.zUserNotificationStatus;
export type GetUserNotificationStatusOutput = z.output<typeof GetUserNotificationStatusOutputSchema>;
export const GetUserNotificationStatusOutputSchemas: OutputSchemas<GetUserNotificationStatusOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zUserNotificationStatus,
}))();

export const GetVoiceLineProfileAssignmentInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zGetVoiceLineProfileAssignmentPath.strict(),
}))();
export type GetVoiceLineProfileAssignmentInput = {
    path: NonNullable<WireTypes.GetVoiceLineProfileAssignmentData["path"]>;
};

export const GetVoiceLineProfileAssignmentOutputSchema = GeneratedZod.zVoiceLineProfileAssignment;
export type GetVoiceLineProfileAssignmentOutput = z.output<typeof GetVoiceLineProfileAssignmentOutputSchema>;
export const GetVoiceLineProfileAssignmentOutputSchemas: OutputSchemas<GetVoiceLineProfileAssignmentOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zVoiceLineProfileAssignment,
}))();

export const GetVoiceProfileInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zGetVoiceProfilePath.strict(),
}))();
export type GetVoiceProfileInput = {
    path: NonNullable<WireTypes.GetVoiceProfileData["path"]>;
};

export const GetVoiceProfileOutputSchema = GeneratedZod.zVoiceProfile;
export type GetVoiceProfileOutput = z.output<typeof GetVoiceProfileOutputSchema>;
export const GetVoiceProfileOutputSchemas: OutputSchemas<GetVoiceProfileOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zVoiceProfile,
}))();

export const GetWebhookDestinationInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zGetWebhookDestinationPath.strict(),
}))();
export type GetWebhookDestinationInput = {
    path: NonNullable<WireTypes.GetWebhookDestinationData["path"]>;
};

export const GetWebhookDestinationOutputSchema = GeneratedZod.zWebhookDestination;
export type GetWebhookDestinationOutput = z.output<typeof GetWebhookDestinationOutputSchema>;
export const GetWebhookDestinationOutputSchemas: OutputSchemas<GetWebhookDestinationOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zWebhookDestination,
}))();

export const GetWebhookEventSchemaInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zGetWebhookEventSchemaPath.strict(),
    query: GeneratedZod.zGetWebhookEventSchemaQuery.strict(),
}))();
export type GetWebhookEventSchemaInput = {
    path: NonNullable<WireTypes.GetWebhookEventSchemaData["path"]>;
    query: NonNullable<WireTypes.GetWebhookEventSchemaData["query"]>;
};

export const GetWebhookEventSchemaOutputSchema = GeneratedZod.zWebhookEventDefinition;
export type GetWebhookEventSchemaOutput = z.output<typeof GetWebhookEventSchemaOutputSchema>;
export const GetWebhookEventSchemaOutputSchemas: OutputSchemas<GetWebhookEventSchemaOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zWebhookEventDefinition,
}))();

export const GetWhatsappBusinessAccountInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zGetWhatsappBusinessAccountPath.strict(),
}))();
export type GetWhatsappBusinessAccountInput = {
    path: NonNullable<WireTypes.GetWhatsappBusinessAccountData["path"]>;
};

export const GetWhatsappBusinessAccountOutputSchema = GeneratedZod.zWhatsappBusinessAccount;
export type GetWhatsappBusinessAccountOutput = z.output<typeof GetWhatsappBusinessAccountOutputSchema>;
export const GetWhatsappBusinessAccountOutputSchemas: OutputSchemas<GetWhatsappBusinessAccountOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zWhatsappBusinessAccount,
}))();

export const GetWhatsappBusinessVerificationCodeInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zGetWhatsappBusinessVerificationCodePath.strict(),
    query: GeneratedZod.zGetWhatsappBusinessVerificationCodeQuery.strict(),
}))();
export type GetWhatsappBusinessVerificationCodeInput = {
    path: NonNullable<WireTypes.GetWhatsappBusinessVerificationCodeData["path"]>;
    query: NonNullable<WireTypes.GetWhatsappBusinessVerificationCodeData["query"]>;
};

export const GetWhatsappBusinessVerificationCodeOutputSchema = GeneratedZod.zGetWhatsappBusinessVerificationCodeResponse;
export type GetWhatsappBusinessVerificationCodeOutput = z.output<typeof GetWhatsappBusinessVerificationCodeOutputSchema>;
export const GetWhatsappBusinessVerificationCodeOutputSchemas: OutputSchemas<GetWhatsappBusinessVerificationCodeOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zGetWhatsappBusinessVerificationCodeResponse,
}))();

export const GetWhatsappLineProfileInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zGetWhatsappLineProfilePath.strict(),
}))();
export type GetWhatsappLineProfileInput = {
    path: NonNullable<WireTypes.GetWhatsappLineProfileData["path"]>;
};

export const GetWhatsappLineProfileOutputSchema = GeneratedZod.zWhatsappLineProfile;
export type GetWhatsappLineProfileOutput = z.output<typeof GetWhatsappLineProfileOutputSchema>;
export const GetWhatsappLineProfileOutputSchemas: OutputSchemas<GetWhatsappLineProfileOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zWhatsappLineProfile,
}))();

export const GetWhatsappLineProfilePictureInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zGetWhatsappLineProfilePicturePath.strict(),
}))();
export type GetWhatsappLineProfilePictureInput = {
    path: NonNullable<WireTypes.GetWhatsappLineProfilePictureData["path"]>;
};

export const GetWhatsappLineProfilePictureOutputSchema = GeneratedZod.zWhatsappLineProfilePicture;
export type GetWhatsappLineProfilePictureOutput = z.output<typeof GetWhatsappLineProfilePictureOutputSchema>;
export const GetWhatsappLineProfilePictureOutputSchemas: OutputSchemas<GetWhatsappLineProfilePictureOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zWhatsappLineProfilePicture,
}))();

export const GetWhatsappSharedLineAssignmentInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zGetWhatsappSharedLineAssignmentPath.strict(),
}))();
export type GetWhatsappSharedLineAssignmentInput = {
    path: NonNullable<WireTypes.GetWhatsappSharedLineAssignmentData["path"]>;
};

export const GetWhatsappSharedLineAssignmentOutputSchema = GeneratedZod.zSharedLineAssignment;
export type GetWhatsappSharedLineAssignmentOutput = z.output<typeof GetWhatsappSharedLineAssignmentOutputSchema>;
export const GetWhatsappSharedLineAssignmentOutputSchemas: OutputSchemas<GetWhatsappSharedLineAssignmentOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zSharedLineAssignment,
}))();

export const LeaveOrganizationInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zLeaveOrganizationBody,
    path: GeneratedZod.zLeaveOrganizationPath.strict(),
    headers: z.strictObject({
        idempotencyKey: GeneratedZod.zLeaveOrganizationHeaders.shape["Idempotency-Key"],
    }).optional(),
}))();
export type LeaveOrganizationInput = {
    body: WireTypes.LeaveOrganizationData["body"];
    path: NonNullable<WireTypes.LeaveOrganizationData["path"]>;
    headers?: {
        idempotencyKey?: NonNullable<WireTypes.LeaveOrganizationData["headers"]>["Idempotency-Key"];
    };
};

export const LeaveOrganizationOutputSchema = GeneratedZod.zLeaveOrganizationResponse;
export type LeaveOrganizationOutput = z.output<typeof LeaveOrganizationOutputSchema>;
export const LeaveOrganizationOutputSchemas: OutputSchemas<LeaveOrganizationOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zLeaveOrganizationResponse,
}))();

export const ListAccountServiceKeysInputSchema = /* @__PURE__ */ (() => z.strictObject({

}))();
export type ListAccountServiceKeysInput = Record<string, never>;

export const ListAccountServiceKeysOutputSchema = GeneratedZod.zListAccountServiceKeysResponse;
export type ListAccountServiceKeysOutput = z.output<typeof ListAccountServiceKeysOutputSchema>;
export const ListAccountServiceKeysOutputSchemas: OutputSchemas<ListAccountServiceKeysOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zListAccountServiceKeysResponse,
}))();

export const ListAttachmentsInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zListAttachmentsPath.strict(),
    query: GeneratedZod.zListAttachmentsQuery.strict().optional(),
}))();
export type ListAttachmentsInput = {
    path: NonNullable<WireTypes.ListAttachmentsData["path"]>;
    query?: NonNullable<WireTypes.ListAttachmentsData["query"]>;
};

export const ListAttachmentsOutputSchema = GeneratedZod.zAttachmentPage;
export type ListAttachmentsOutput = z.output<typeof ListAttachmentsOutputSchema>;
export const ListAttachmentsOutputSchemas: OutputSchemas<ListAttachmentsOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zAttachmentPage,
}))();

export const ListBillingPlansInputSchema = /* @__PURE__ */ (() => z.strictObject({
    query: GeneratedZod.zListBillingPlansQuery.strict().optional(),
}))();
export type ListBillingPlansInput = {
    query?: NonNullable<WireTypes.ListBillingPlansData["query"]>;
};

export const ListBillingPlansOutputSchema = GeneratedZod.zListBillingPlansResponse;
export type ListBillingPlansOutput = z.output<typeof ListBillingPlansOutputSchema>;
export const ListBillingPlansOutputSchemas: OutputSchemas<ListBillingPlansOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zListBillingPlansResponse,
}))();

export const ListDeveloperOtelExportDestinationsInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zListDeveloperOtelExportDestinationsPath.strict(),
}))();
export type ListDeveloperOtelExportDestinationsInput = {
    path: NonNullable<WireTypes.ListDeveloperOtelExportDestinationsData["path"]>;
};

export const ListDeveloperOtelExportDestinationsOutputSchema = GeneratedZod.zDeveloperOtelExportDestinationList;
export type ListDeveloperOtelExportDestinationsOutput = z.output<typeof ListDeveloperOtelExportDestinationsOutputSchema>;
export const ListDeveloperOtelExportDestinationsOutputSchemas: OutputSchemas<ListDeveloperOtelExportDestinationsOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zDeveloperOtelExportDestinationList,
}))();

export const ListDeveloperOtelLogsInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zListDeveloperOtelLogsPath.strict(),
    query: GeneratedZod.zListDeveloperOtelLogsQuery.strict(),
}))();
export type ListDeveloperOtelLogsInput = {
    path: NonNullable<WireTypes.ListDeveloperOtelLogsData["path"]>;
    query: NonNullable<WireTypes.ListDeveloperOtelLogsData["query"]>;
};

export const ListDeveloperOtelLogsOutputSchema = GeneratedZod.zListDeveloperOtelLogsResponse;
export type ListDeveloperOtelLogsOutput = z.output<typeof ListDeveloperOtelLogsOutputSchema>;
export const ListDeveloperOtelLogsOutputSchemas: OutputSchemas<ListDeveloperOtelLogsOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zListDeveloperOtelLogsResponse,
}))();

export const ListDeveloperTracesInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zListDeveloperTracesPath.strict(),
    query: GeneratedZod.zListDeveloperTracesQuery.strict(),
}))();
export type ListDeveloperTracesInput = {
    path: NonNullable<WireTypes.ListDeveloperTracesData["path"]>;
    query: NonNullable<WireTypes.ListDeveloperTracesData["query"]>;
};

export const ListDeveloperTracesOutputSchema = GeneratedZod.zListDeveloperTracesResponse;
export type ListDeveloperTracesOutput = z.output<typeof ListDeveloperTracesOutputSchema>;
export const ListDeveloperTracesOutputSchemas: OutputSchemas<ListDeveloperTracesOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zListDeveloperTracesResponse,
}))();

export const ListEmailRecommendationsInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zListEmailRecommendationsPath.strict(),
    query: GeneratedZod.zListEmailRecommendationsQuery.strict().optional(),
}))();
export type ListEmailRecommendationsInput = {
    path: NonNullable<WireTypes.ListEmailRecommendationsData["path"]>;
    query?: NonNullable<WireTypes.ListEmailRecommendationsData["query"]>;
};

export const ListEmailRecommendationsOutputSchema = GeneratedZod.zEmailRecommendations;
export type ListEmailRecommendationsOutput = z.output<typeof ListEmailRecommendationsOutputSchema>;
export const ListEmailRecommendationsOutputSchemas: OutputSchemas<ListEmailRecommendationsOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zEmailRecommendations,
}))();

export const ListEventTypesInputSchema = /* @__PURE__ */ (() => z.strictObject({
    query: GeneratedZod.zListEventTypesQuery.strict(),
}))();
export type ListEventTypesInput = {
    query: NonNullable<WireTypes.ListEventTypesData["query"]>;
};

export const ListEventTypesOutputSchema = GeneratedZod.zListEventTypesResponse;
export type ListEventTypesOutput = z.output<typeof ListEventTypesOutputSchema>;
export const ListEventTypesOutputSchemas: OutputSchemas<ListEventTypesOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zListEventTypesResponse,
}))();

export const ListFilteredVerificationCodesInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zListFilteredVerificationCodesPath.strict(),
    query: GeneratedZod.zListFilteredVerificationCodesQuery.strict().optional(),
}))();
export type ListFilteredVerificationCodesInput = {
    path: NonNullable<WireTypes.ListFilteredVerificationCodesData["path"]>;
    query?: NonNullable<WireTypes.ListFilteredVerificationCodesData["query"]>;
};

export const ListFilteredVerificationCodesOutputSchema = GeneratedZod.zFilteredVerificationCodePage;
export type ListFilteredVerificationCodesOutput = z.output<typeof ListFilteredVerificationCodesOutputSchema>;
export const ListFilteredVerificationCodesOutputSchemas: OutputSchemas<ListFilteredVerificationCodesOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zFilteredVerificationCodePage,
}))();

export const ListMessagesInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zListMessagesPath.strict(),
    query: GeneratedZod.zListMessagesQuery.strict().optional(),
}))();
export type ListMessagesInput = {
    path: NonNullable<WireTypes.ListMessagesData["path"]>;
    query?: NonNullable<WireTypes.ListMessagesData["query"]>;
};

export const ListMessagesOutputSchema = GeneratedZod.zMessagePage;
export type ListMessagesOutput = z.output<typeof ListMessagesOutputSchema>;
export const ListMessagesOutputSchemas: OutputSchemas<ListMessagesOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zMessagePage,
}))();

export const ListNumberAreaCodesInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zListNumberAreaCodesPath.strict(),
    query: GeneratedZod.zListNumberAreaCodesQuery.strict(),
}))();
export type ListNumberAreaCodesInput = {
    path: NonNullable<WireTypes.ListNumberAreaCodesData["path"]>;
    query: NonNullable<WireTypes.ListNumberAreaCodesData["query"]>;
};

export const ListNumberAreaCodesOutputSchema = GeneratedZod.zListNumberAreaCodesResponse;
export type ListNumberAreaCodesOutput = z.output<typeof ListNumberAreaCodesOutputSchema>;
export const ListNumberAreaCodesOutputSchemas: OutputSchemas<ListNumberAreaCodesOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zListNumberAreaCodesResponse,
}))();

export const ListNumberCountriesInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zListNumberCountriesPath.strict(),
}))();
export type ListNumberCountriesInput = {
    path: NonNullable<WireTypes.ListNumberCountriesData["path"]>;
};

export const ListNumberCountriesOutputSchema = GeneratedZod.zListNumberCountriesResponse;
export type ListNumberCountriesOutput = z.output<typeof ListNumberCountriesOutputSchema>;
export const ListNumberCountriesOutputSchemas: OutputSchemas<ListNumberCountriesOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zListNumberCountriesResponse,
}))();

export const ListOAuthGrantsInputSchema = /* @__PURE__ */ (() => z.strictObject({
    query: GeneratedZod.zListOAuthGrantsQuery.strict().optional(),
}))();
export type ListOAuthGrantsInput = {
    query?: NonNullable<WireTypes.ListOAuthGrantsData["query"]>;
};

export const ListOAuthGrantsOutputSchema = GeneratedZod.zListOAuthGrantsResponse;
export type ListOAuthGrantsOutput = z.output<typeof ListOAuthGrantsOutputSchema>;
export const ListOAuthGrantsOutputSchemas: OutputSchemas<ListOAuthGrantsOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zListOAuthGrantsResponse,
}))();

export const ListOAuthScopesInputSchema = /* @__PURE__ */ (() => z.strictObject({

}))();
export type ListOAuthScopesInput = Record<string, never>;

export const ListOAuthScopesOutputSchema = GeneratedZod.zListOAuthScopesResponse;
export type ListOAuthScopesOutput = z.output<typeof ListOAuthScopesOutputSchema>;
export const ListOAuthScopesOutputSchemas: OutputSchemas<ListOAuthScopesOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zListOAuthScopesResponse,
}))();

export const ListOperationsInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zListOperationsPath.strict(),
    query: GeneratedZod.zListOperationsQuery.strict().optional(),
}))();
export type ListOperationsInput = {
    path: NonNullable<WireTypes.ListOperationsData["path"]>;
    query?: NonNullable<WireTypes.ListOperationsData["query"]>;
};

export const ListOperationsOutputSchema = GeneratedZod.zOperationPage;
export type ListOperationsOutput = z.output<typeof ListOperationsOutputSchema>;
export const ListOperationsOutputSchemas: OutputSchemas<ListOperationsOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zOperationPage,
}))();

export const ListOrganizationCreditTransactionsInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zListOrganizationCreditTransactionsPath.strict(),
    query: GeneratedZod.zListOrganizationCreditTransactionsQuery.strict().optional(),
}))();
export type ListOrganizationCreditTransactionsInput = {
    path: NonNullable<WireTypes.ListOrganizationCreditTransactionsData["path"]>;
    query?: NonNullable<WireTypes.ListOrganizationCreditTransactionsData["query"]>;
};

export const ListOrganizationCreditTransactionsOutputSchema = GeneratedZod.zListOrganizationCreditTransactionsResponse;
export type ListOrganizationCreditTransactionsOutput = z.output<typeof ListOrganizationCreditTransactionsOutputSchema>;
export const ListOrganizationCreditTransactionsOutputSchemas: OutputSchemas<ListOrganizationCreditTransactionsOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zListOrganizationCreditTransactionsResponse,
}))();

export const ListOrganizationInvitationsInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zListOrganizationInvitationsPath.strict(),
    query: GeneratedZod.zListOrganizationInvitationsQuery.strict().optional(),
}))();
export type ListOrganizationInvitationsInput = {
    path: NonNullable<WireTypes.ListOrganizationInvitationsData["path"]>;
    query?: NonNullable<WireTypes.ListOrganizationInvitationsData["query"]>;
};

export const ListOrganizationInvitationsOutputSchema = GeneratedZod.zListOrganizationInvitationsResponse;
export type ListOrganizationInvitationsOutput = z.output<typeof ListOrganizationInvitationsOutputSchema>;
export const ListOrganizationInvitationsOutputSchemas: OutputSchemas<ListOrganizationInvitationsOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zListOrganizationInvitationsResponse,
}))();

export const ListOrganizationInvoicesInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zListOrganizationInvoicesPath.strict(),
    query: GeneratedZod.zListOrganizationInvoicesQuery.strict().optional(),
}))();
export type ListOrganizationInvoicesInput = {
    path: NonNullable<WireTypes.ListOrganizationInvoicesData["path"]>;
    query?: NonNullable<WireTypes.ListOrganizationInvoicesData["query"]>;
};

export const ListOrganizationInvoicesOutputSchema = GeneratedZod.zListOrganizationInvoicesResponse;
export type ListOrganizationInvoicesOutput = z.output<typeof ListOrganizationInvoicesOutputSchema>;
export const ListOrganizationInvoicesOutputSchemas: OutputSchemas<ListOrganizationInvoicesOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zListOrganizationInvoicesResponse,
}))();

export const ListOrganizationMembersInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zListOrganizationMembersPath.strict(),
    query: GeneratedZod.zListOrganizationMembersQuery.strict().optional(),
}))();
export type ListOrganizationMembersInput = {
    path: NonNullable<WireTypes.ListOrganizationMembersData["path"]>;
    query?: NonNullable<WireTypes.ListOrganizationMembersData["query"]>;
};

export const ListOrganizationMembersOutputSchema = GeneratedZod.zListOrganizationMembersResponse;
export type ListOrganizationMembersOutput = z.output<typeof ListOrganizationMembersOutputSchema>;
export const ListOrganizationMembersOutputSchemas: OutputSchemas<ListOrganizationMembersOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zListOrganizationMembersResponse,
}))();

export const ListOrganizationOauthClientsInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zListOrganizationOauthClientsPath.strict(),
}))();
export type ListOrganizationOauthClientsInput = {
    path: NonNullable<WireTypes.ListOrganizationOauthClientsData["path"]>;
};

export const ListOrganizationOauthClientsOutputSchema = GeneratedZod.zListOrganizationOauthClientsResponse;
export type ListOrganizationOauthClientsOutput = z.output<typeof ListOrganizationOauthClientsOutputSchema>;
export const ListOrganizationOauthClientsOutputSchemas: OutputSchemas<ListOrganizationOauthClientsOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zListOrganizationOauthClientsResponse,
}))();

export const ListOrganizationPaymentActionsInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zListOrganizationPaymentActionsPath.strict(),
    query: GeneratedZod.zListOrganizationPaymentActionsQuery.strict().optional(),
}))();
export type ListOrganizationPaymentActionsInput = {
    path: NonNullable<WireTypes.ListOrganizationPaymentActionsData["path"]>;
    query?: NonNullable<WireTypes.ListOrganizationPaymentActionsData["query"]>;
};

export const ListOrganizationPaymentActionsOutputSchema = GeneratedZod.zListOrganizationPaymentActionsResponse;
export type ListOrganizationPaymentActionsOutput = z.output<typeof ListOrganizationPaymentActionsOutputSchema>;
export const ListOrganizationPaymentActionsOutputSchemas: OutputSchemas<ListOrganizationPaymentActionsOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zListOrganizationPaymentActionsResponse,
}))();

export const ListOrganizationsInputSchema = /* @__PURE__ */ (() => z.strictObject({
    query: GeneratedZod.zListOrganizationsQuery.strict().optional(),
}))();
export type ListOrganizationsInput = {
    query?: NonNullable<WireTypes.ListOrganizationsData["query"]>;
};

export const ListOrganizationsOutputSchema = GeneratedZod.zListOrganizationsResponse;
export type ListOrganizationsOutput = z.output<typeof ListOrganizationsOutputSchema>;
export const ListOrganizationsOutputSchemas: OutputSchemas<ListOrganizationsOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zListOrganizationsResponse,
}))();

export const ListProjectApiKeysInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zListProjectApiKeysPath.strict(),
}))();
export type ListProjectApiKeysInput = {
    path: NonNullable<WireTypes.ListProjectApiKeysData["path"]>;
};

export const ListProjectApiKeysOutputSchema = GeneratedZod.zListProjectApiKeysResponse;
export type ListProjectApiKeysOutput = z.output<typeof ListProjectApiKeysOutputSchema>;
export const ListProjectApiKeysOutputSchemas: OutputSchemas<ListProjectApiKeysOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zListProjectApiKeysResponse,
}))();

export const ListProjectPlatformsInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zListProjectPlatformsPath.strict(),
}))();
export type ListProjectPlatformsInput = {
    path: NonNullable<WireTypes.ListProjectPlatformsData["path"]>;
};

export const ListProjectPlatformsOutputSchema = GeneratedZod.zListProjectPlatformsResponse;
export type ListProjectPlatformsOutput = z.output<typeof ListProjectPlatformsOutputSchema>;
export const ListProjectPlatformsOutputSchemas: OutputSchemas<ListProjectPlatformsOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zListProjectPlatformsResponse,
}))();

export const ListProjectsInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zListProjectsPath.strict(),
    query: GeneratedZod.zListProjectsQuery.strict().optional(),
}))();
export type ListProjectsInput = {
    path: NonNullable<WireTypes.ListProjectsData["path"]>;
    query?: NonNullable<WireTypes.ListProjectsData["query"]>;
};

export const ListProjectsOutputSchema = GeneratedZod.zProjectPage;
export type ListProjectsOutput = z.output<typeof ListProjectsOutputSchema>;
export const ListProjectsOutputSchemas: OutputSchemas<ListProjectsOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zProjectPage,
}))();

export const ListProjectSubscriptionsInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zListProjectSubscriptionsPath.strict(),
}))();
export type ListProjectSubscriptionsInput = {
    path: NonNullable<WireTypes.ListProjectSubscriptionsData["path"]>;
};

export const ListProjectSubscriptionsOutputSchema = GeneratedZod.zListProjectSubscriptionsResponse;
export type ListProjectSubscriptionsOutput = z.output<typeof ListProjectSubscriptionsOutputSchema>;
export const ListProjectSubscriptionsOutputSchemas: OutputSchemas<ListProjectSubscriptionsOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zListProjectSubscriptionsResponse,
}))();

export const ListResourceFilteredVerificationCodesInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zListResourceFilteredVerificationCodesPath.strict(),
    query: GeneratedZod.zListResourceFilteredVerificationCodesQuery.strict().optional(),
}))();
export type ListResourceFilteredVerificationCodesInput = {
    path: NonNullable<WireTypes.ListResourceFilteredVerificationCodesData["path"]>;
    query?: NonNullable<WireTypes.ListResourceFilteredVerificationCodesData["query"]>;
};

export const ListResourceFilteredVerificationCodesOutputSchema = GeneratedZod.zFilteredVerificationCodePage;
export type ListResourceFilteredVerificationCodesOutput = z.output<typeof ListResourceFilteredVerificationCodesOutputSchema>;
export const ListResourceFilteredVerificationCodesOutputSchemas: OutputSchemas<ListResourceFilteredVerificationCodesOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zFilteredVerificationCodePage,
}))();

export const ListResourcesInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zListResourcesPath.strict(),
    query: GeneratedZod.zListResourcesQuery.strict().optional(),
}))();
export type ListResourcesInput = {
    path: NonNullable<WireTypes.ListResourcesData["path"]>;
    query?: NonNullable<WireTypes.ListResourcesData["query"]>;
};

export const ListResourcesOutputSchema = GeneratedZod.zResourcePage;
export type ListResourcesOutput = z.output<typeof ListResourcesOutputSchema>;
export const ListResourcesOutputSchemas: OutputSchemas<ListResourcesOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zResourcePage,
}))();

export const ListServiceIdentitiesInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zListServiceIdentitiesPath.strict(),
    query: GeneratedZod.zListServiceIdentitiesQuery.strict().optional(),
}))();
export type ListServiceIdentitiesInput = {
    path: NonNullable<WireTypes.ListServiceIdentitiesData["path"]>;
    query?: NonNullable<WireTypes.ListServiceIdentitiesData["query"]>;
};

export const ListServiceIdentitiesOutputSchema = GeneratedZod.zListServiceIdentitiesResponse;
export type ListServiceIdentitiesOutput = z.output<typeof ListServiceIdentitiesOutputSchema>;
export const ListServiceIdentitiesOutputSchemas: OutputSchemas<ListServiceIdentitiesOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zListServiceIdentitiesResponse,
}))();

export const ListServiceIdentityCredentialsInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zListServiceIdentityCredentialsPath.strict(),
}))();
export type ListServiceIdentityCredentialsInput = {
    path: NonNullable<WireTypes.ListServiceIdentityCredentialsData["path"]>;
};

export const ListServiceIdentityCredentialsOutputSchema = GeneratedZod.zListServiceIdentityCredentialsResponse;
export type ListServiceIdentityCredentialsOutput = z.output<typeof ListServiceIdentityCredentialsOutputSchema>;
export const ListServiceIdentityCredentialsOutputSchemas: OutputSchemas<ListServiceIdentityCredentialsOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zListServiceIdentityCredentialsResponse,
}))();

export const ListServiceIdentityPermissionsInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zListServiceIdentityPermissionsPath.strict(),
}))();
export type ListServiceIdentityPermissionsInput = {
    path: NonNullable<WireTypes.ListServiceIdentityPermissionsData["path"]>;
};

export const ListServiceIdentityPermissionsOutputSchema = GeneratedZod.zListServiceIdentityPermissionsResponse;
export type ListServiceIdentityPermissionsOutput = z.output<typeof ListServiceIdentityPermissionsOutputSchema>;
export const ListServiceIdentityPermissionsOutputSchemas: OutputSchemas<ListServiceIdentityPermissionsOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zListServiceIdentityPermissionsResponse,
}))();

export const ListSharedLineAssignmentsInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zListSharedLineAssignmentsPath.strict(),
    query: GeneratedZod.zListSharedLineAssignmentsQuery.strict().optional(),
}))();
export type ListSharedLineAssignmentsInput = {
    path: NonNullable<WireTypes.ListSharedLineAssignmentsData["path"]>;
    query?: NonNullable<WireTypes.ListSharedLineAssignmentsData["query"]>;
};

export const ListSharedLineAssignmentsOutputSchema = GeneratedZod.zSharedLineAssignmentPage;
export type ListSharedLineAssignmentsOutput = z.output<typeof ListSharedLineAssignmentsOutputSchema>;
export const ListSharedLineAssignmentsOutputSchemas: OutputSchemas<ListSharedLineAssignmentsOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zSharedLineAssignmentPage,
}))();

export const ListSpaceLocationsInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zListSpaceLocationsPath.strict(),
    query: GeneratedZod.zListSpaceLocationsQuery.strict().optional(),
}))();
export type ListSpaceLocationsInput = {
    path: NonNullable<WireTypes.ListSpaceLocationsData["path"]>;
    query?: NonNullable<WireTypes.ListSpaceLocationsData["query"]>;
};

export const ListSpaceLocationsOutputSchema = GeneratedZod.zSpaceLocations;
export type ListSpaceLocationsOutput = z.output<typeof ListSpaceLocationsOutputSchema>;
export const ListSpaceLocationsOutputSchemas: OutputSchemas<ListSpaceLocationsOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zSpaceLocations,
}))();

export const ListSpacesInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zListSpacesPath.strict(),
    query: GeneratedZod.zListSpacesQuery.strict().optional(),
}))();
export type ListSpacesInput = {
    path: NonNullable<WireTypes.ListSpacesData["path"]>;
    query?: NonNullable<WireTypes.ListSpacesData["query"]>;
};

export const ListSpacesOutputSchema = GeneratedZod.zSpacePage;
export type ListSpacesOutput = z.output<typeof ListSpacesOutputSchema>;
export const ListSpacesOutputSchemas: OutputSchemas<ListSpacesOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zSpacePage,
}))();

export const ListTenDlcBrandsInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zListTenDlcBrandsPath.strict(),
    query: GeneratedZod.zListTenDlcBrandsQuery.strict().optional(),
}))();
export type ListTenDlcBrandsInput = {
    path: NonNullable<WireTypes.ListTenDlcBrandsData["path"]>;
    query?: NonNullable<WireTypes.ListTenDlcBrandsData["query"]>;
};

export const ListTenDlcBrandsOutputSchema = GeneratedZod.zListTenDlcBrandsResponse;
export type ListTenDlcBrandsOutput = z.output<typeof ListTenDlcBrandsOutputSchema>;
export const ListTenDlcBrandsOutputSchemas: OutputSchemas<ListTenDlcBrandsOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zListTenDlcBrandsResponse,
}))();

export const ListTenDlcCampaignReviewHistoryInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zListTenDlcCampaignReviewHistoryPath.strict(),
    query: GeneratedZod.zListTenDlcCampaignReviewHistoryQuery.strict().optional(),
}))();
export type ListTenDlcCampaignReviewHistoryInput = {
    path: NonNullable<WireTypes.ListTenDlcCampaignReviewHistoryData["path"]>;
    query?: NonNullable<WireTypes.ListTenDlcCampaignReviewHistoryData["query"]>;
};

export const ListTenDlcCampaignReviewHistoryOutputSchema = GeneratedZod.zListTenDlcCampaignReviewHistoryResponse;
export type ListTenDlcCampaignReviewHistoryOutput = z.output<typeof ListTenDlcCampaignReviewHistoryOutputSchema>;
export const ListTenDlcCampaignReviewHistoryOutputSchemas: OutputSchemas<ListTenDlcCampaignReviewHistoryOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zListTenDlcCampaignReviewHistoryResponse,
}))();

export const ListTenDlcCampaignsInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zListTenDlcCampaignsPath.strict(),
    query: GeneratedZod.zListTenDlcCampaignsQuery.strict().optional(),
}))();
export type ListTenDlcCampaignsInput = {
    path: NonNullable<WireTypes.ListTenDlcCampaignsData["path"]>;
    query?: NonNullable<WireTypes.ListTenDlcCampaignsData["query"]>;
};

export const ListTenDlcCampaignsOutputSchema = GeneratedZod.zListTenDlcCampaignsResponse;
export type ListTenDlcCampaignsOutput = z.output<typeof ListTenDlcCampaignsOutputSchema>;
export const ListTenDlcCampaignsOutputSchemas: OutputSchemas<ListTenDlcCampaignsOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zListTenDlcCampaignsResponse,
}))();

export const ListTenDlcCampaignUseCasesInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zListTenDlcCampaignUseCasesPath.strict(),
}))();
export type ListTenDlcCampaignUseCasesInput = {
    path: NonNullable<WireTypes.ListTenDlcCampaignUseCasesData["path"]>;
};

export const ListTenDlcCampaignUseCasesOutputSchema = GeneratedZod.zListTenDlcCampaignUseCasesResponse;
export type ListTenDlcCampaignUseCasesOutput = z.output<typeof ListTenDlcCampaignUseCasesOutputSchema>;
export const ListTenDlcCampaignUseCasesOutputSchemas: OutputSchemas<ListTenDlcCampaignUseCasesOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zListTenDlcCampaignUseCasesResponse,
}))();

export const ListUsersInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zListUsersPath.strict(),
    query: GeneratedZod.zListUsersQuery.strict().optional(),
}))();
export type ListUsersInput = {
    path: NonNullable<WireTypes.ListUsersData["path"]>;
    query?: NonNullable<WireTypes.ListUsersData["query"]>;
};

export const ListUsersOutputSchema = GeneratedZod.zUserPage;
export type ListUsersOutput = z.output<typeof ListUsersOutputSchema>;
export const ListUsersOutputSchemas: OutputSchemas<ListUsersOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zUserPage,
}))();

export const ListVoiceProfilesInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zListVoiceProfilesPath.strict(),
    query: GeneratedZod.zListVoiceProfilesQuery.strict().optional(),
}))();
export type ListVoiceProfilesInput = {
    path: NonNullable<WireTypes.ListVoiceProfilesData["path"]>;
    query?: NonNullable<WireTypes.ListVoiceProfilesData["query"]>;
};

export const ListVoiceProfilesOutputSchema = GeneratedZod.zVoiceProfilePage;
export type ListVoiceProfilesOutput = z.output<typeof ListVoiceProfilesOutputSchema>;
export const ListVoiceProfilesOutputSchemas: OutputSchemas<ListVoiceProfilesOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zVoiceProfilePage,
}))();

export const ListWebhookApiVersionsInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zListWebhookApiVersionsPath.strict(),
}))();
export type ListWebhookApiVersionsInput = {
    path: NonNullable<WireTypes.ListWebhookApiVersionsData["path"]>;
};

export const ListWebhookApiVersionsOutputSchema = GeneratedZod.zListWebhookApiVersionsResponse;
export type ListWebhookApiVersionsOutput = z.output<typeof ListWebhookApiVersionsOutputSchema>;
export const ListWebhookApiVersionsOutputSchemas: OutputSchemas<ListWebhookApiVersionsOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zListWebhookApiVersionsResponse,
}))();

export const ListWebhookDestinationsInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zListWebhookDestinationsPath.strict(),
    query: GeneratedZod.zListWebhookDestinationsQuery.strict().optional(),
}))();
export type ListWebhookDestinationsInput = {
    path: NonNullable<WireTypes.ListWebhookDestinationsData["path"]>;
    query?: NonNullable<WireTypes.ListWebhookDestinationsData["query"]>;
};

export const ListWebhookDestinationsOutputSchema = GeneratedZod.zWebhookDestinationPage;
export type ListWebhookDestinationsOutput = z.output<typeof ListWebhookDestinationsOutputSchema>;
export const ListWebhookDestinationsOutputSchemas: OutputSchemas<ListWebhookDestinationsOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zWebhookDestinationPage,
}))();

export const ListWebhookEgressAddressesInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zListWebhookEgressAddressesPath.strict(),
}))();
export type ListWebhookEgressAddressesInput = {
    path: NonNullable<WireTypes.ListWebhookEgressAddressesData["path"]>;
};

export const ListWebhookEgressAddressesOutputSchema = GeneratedZod.zListWebhookEgressAddressesResponse;
export type ListWebhookEgressAddressesOutput = z.output<typeof ListWebhookEgressAddressesOutputSchema>;
export const ListWebhookEgressAddressesOutputSchemas: OutputSchemas<ListWebhookEgressAddressesOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zListWebhookEgressAddressesResponse,
}))();

export const ListWebhookEventTypesInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zListWebhookEventTypesPath.strict(),
    query: GeneratedZod.zListWebhookEventTypesQuery.strict(),
}))();
export type ListWebhookEventTypesInput = {
    path: NonNullable<WireTypes.ListWebhookEventTypesData["path"]>;
    query: NonNullable<WireTypes.ListWebhookEventTypesData["query"]>;
};

export const ListWebhookEventTypesOutputSchema = GeneratedZod.zListWebhookEventTypesResponse;
export type ListWebhookEventTypesOutput = z.output<typeof ListWebhookEventTypesOutputSchema>;
export const ListWebhookEventTypesOutputSchemas: OutputSchemas<ListWebhookEventTypesOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zListWebhookEventTypesResponse,
}))();

export const ListWhatsappAccountPhoneNumbersInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zListWhatsappAccountPhoneNumbersPath.strict(),
    query: GeneratedZod.zListWhatsappAccountPhoneNumbersQuery.strict().optional(),
}))();
export type ListWhatsappAccountPhoneNumbersInput = {
    path: NonNullable<WireTypes.ListWhatsappAccountPhoneNumbersData["path"]>;
    query?: NonNullable<WireTypes.ListWhatsappAccountPhoneNumbersData["query"]>;
};

export const ListWhatsappAccountPhoneNumbersOutputSchema = GeneratedZod.zListWhatsappAccountPhoneNumbersResponse;
export type ListWhatsappAccountPhoneNumbersOutput = z.output<typeof ListWhatsappAccountPhoneNumbersOutputSchema>;
export const ListWhatsappAccountPhoneNumbersOutputSchemas: OutputSchemas<ListWhatsappAccountPhoneNumbersOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zListWhatsappAccountPhoneNumbersResponse,
}))();

export const ListWhatsappSharedLineAssignmentsInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zListWhatsappSharedLineAssignmentsPath.strict(),
    query: GeneratedZod.zListWhatsappSharedLineAssignmentsQuery.strict().optional(),
}))();
export type ListWhatsappSharedLineAssignmentsInput = {
    path: NonNullable<WireTypes.ListWhatsappSharedLineAssignmentsData["path"]>;
    query?: NonNullable<WireTypes.ListWhatsappSharedLineAssignmentsData["query"]>;
};

export const ListWhatsappSharedLineAssignmentsOutputSchema = GeneratedZod.zSharedLineAssignmentPage;
export type ListWhatsappSharedLineAssignmentsOutput = z.output<typeof ListWhatsappSharedLineAssignmentsOutputSchema>;
export const ListWhatsappSharedLineAssignmentsOutputSchemas: OutputSchemas<ListWhatsappSharedLineAssignmentsOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zSharedLineAssignmentPage,
}))();

export const MarkSpaceReadInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zMarkSpaceReadPath.strict(),
    query: GeneratedZod.zMarkSpaceReadQuery.strict().optional(),
    headers: z.strictObject({
        idempotencyKey: GeneratedZod.zMarkSpaceReadHeaders.shape["Idempotency-Key"],
    }).optional(),
}))();
export type MarkSpaceReadInput = {
    path: NonNullable<WireTypes.MarkSpaceReadData["path"]>;
    query?: NonNullable<WireTypes.MarkSpaceReadData["query"]>;
    headers?: {
        idempotencyKey?: NonNullable<WireTypes.MarkSpaceReadData["headers"]>["Idempotency-Key"];
    };
};

export const MarkSpaceReadOutputSchema = z.undefined();
export type MarkSpaceReadOutput = z.output<typeof MarkSpaceReadOutputSchema>;
export const MarkSpaceReadOutputSchemas: OutputSchemas<MarkSpaceReadOutput> = /* @__PURE__ */ (() => ({
    "202": z.undefined(),
    "204": z.undefined(),
}))();

export const NotifyMessageInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zNotifyMessagePath.strict(),
    headers: z.strictObject({
        idempotencyKey: GeneratedZod.zNotifyMessageHeaders.shape["Idempotency-Key"],
    }).optional(),
}))();
export type NotifyMessageInput = {
    path: NonNullable<WireTypes.NotifyMessageData["path"]>;
    headers?: {
        idempotencyKey?: NonNullable<WireTypes.NotifyMessageData["headers"]>["Idempotency-Key"];
    };
};

export const NotifyMessageOutputSchema = z.undefined();
export type NotifyMessageOutput = z.output<typeof NotifyMessageOutputSchema>;
export const NotifyMessageOutputSchemas: OutputSchemas<NotifyMessageOutput> = /* @__PURE__ */ (() => ({
    "202": z.undefined(),
}))();

export const PingWebhookDestinationInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zPingWebhookDestinationPath.strict(),
}))();
export type PingWebhookDestinationInput = {
    path: NonNullable<WireTypes.PingWebhookDestinationData["path"]>;
};

export const PingWebhookDestinationOutputSchema = GeneratedZod.zPingWebhookDestinationResponse;
export type PingWebhookDestinationOutput = z.output<typeof PingWebhookDestinationOutputSchema>;
export const PingWebhookDestinationOutputSchemas: OutputSchemas<PingWebhookDestinationOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zPingWebhookDestinationResponse,
}))();

export const PreviewOrganizationBillingChangeInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zPreviewOrganizationBillingChangeBody,
    path: GeneratedZod.zPreviewOrganizationBillingChangePath.strict(),
}))();
export type PreviewOrganizationBillingChangeInput = {
    body: WireTypes.PreviewOrganizationBillingChangeData["body"];
    path: NonNullable<WireTypes.PreviewOrganizationBillingChangeData["path"]>;
};

export const PreviewOrganizationBillingChangeOutputSchema = GeneratedZod.zBillingChangePreview;
export type PreviewOrganizationBillingChangeOutput = z.output<typeof PreviewOrganizationBillingChangeOutputSchema>;
export const PreviewOrganizationBillingChangeOutputSchemas: OutputSchemas<PreviewOrganizationBillingChangeOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zBillingChangePreview,
}))();

export const PreviewOrganizationInvitationInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zPreviewOrganizationInvitationBody,
}))();
export type PreviewOrganizationInvitationInput = {
    body: WireTypes.PreviewOrganizationInvitationData["body"];
};

export const PreviewOrganizationInvitationOutputSchema = GeneratedZod.zPreviewOrganizationInvitationResponse;
export type PreviewOrganizationInvitationOutput = z.output<typeof PreviewOrganizationInvitationOutputSchema>;
export const PreviewOrganizationInvitationOutputSchemas: OutputSchemas<PreviewOrganizationInvitationOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zPreviewOrganizationInvitationResponse,
}))();

export const PreviewProjectBillingChangeInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zPreviewProjectBillingChangeBody,
    path: GeneratedZod.zPreviewProjectBillingChangePath.strict(),
}))();
export type PreviewProjectBillingChangeInput = {
    body: WireTypes.PreviewProjectBillingChangeData["body"];
    path: NonNullable<WireTypes.PreviewProjectBillingChangeData["path"]>;
};

export const PreviewProjectBillingChangeOutputSchema = GeneratedZod.zBillingChangePreview;
export type PreviewProjectBillingChangeOutput = z.output<typeof PreviewProjectBillingChangeOutputSchema>;
export const PreviewProjectBillingChangeOutputSchemas: OutputSchemas<PreviewProjectBillingChangeOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zBillingChangePreview,
}))();

export const ProvisionImessageDedicatedLineInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zProvisionImessageDedicatedLineBody,
    path: GeneratedZod.zProvisionImessageDedicatedLinePath.strict(),
    headers: z.strictObject({
        idempotencyKey: GeneratedZod.zProvisionImessageDedicatedLineHeaders.shape["Idempotency-Key"],
    }).optional(),
}))();
export type ProvisionImessageDedicatedLineInput = {
    body: WireTypes.ProvisionImessageDedicatedLineData["body"];
    path: NonNullable<WireTypes.ProvisionImessageDedicatedLineData["path"]>;
    headers?: {
        idempotencyKey?: NonNullable<WireTypes.ProvisionImessageDedicatedLineData["headers"]>["Idempotency-Key"];
    };
};

export const ProvisionImessageDedicatedLineOutputSchema = GeneratedZod.zOperation;
export type ProvisionImessageDedicatedLineOutput = z.output<typeof ProvisionImessageDedicatedLineOutputSchema>;
export const ProvisionImessageDedicatedLineOutputSchemas: OutputSchemas<ProvisionImessageDedicatedLineOutput> = /* @__PURE__ */ (() => ({
    "202": GeneratedZod.zOperation,
}))();

export const ProvisionWhatsappDedicatedLineInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zProvisionWhatsappDedicatedLineBody,
    path: GeneratedZod.zProvisionWhatsappDedicatedLinePath.strict(),
    headers: z.strictObject({
        idempotencyKey: GeneratedZod.zProvisionWhatsappDedicatedLineHeaders.shape["Idempotency-Key"],
    }).optional(),
}))();
export type ProvisionWhatsappDedicatedLineInput = {
    body: WireTypes.ProvisionWhatsappDedicatedLineData["body"];
    path: NonNullable<WireTypes.ProvisionWhatsappDedicatedLineData["path"]>;
    headers?: {
        idempotencyKey?: NonNullable<WireTypes.ProvisionWhatsappDedicatedLineData["headers"]>["Idempotency-Key"];
    };
};

export const ProvisionWhatsappDedicatedLineOutputSchema = GeneratedZod.zOperation;
export type ProvisionWhatsappDedicatedLineOutput = z.output<typeof ProvisionWhatsappDedicatedLineOutputSchema>;
export const ProvisionWhatsappDedicatedLineOutputSchemas: OutputSchemas<ProvisionWhatsappDedicatedLineOutput> = /* @__PURE__ */ (() => ({
    "202": GeneratedZod.zOperation,
}))();

export const PurchaseSmsNumberInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zPurchaseSmsNumberBody,
    path: GeneratedZod.zPurchaseSmsNumberPath.strict(),
    headers: z.strictObject({
        idempotencyKey: GeneratedZod.zPurchaseSmsNumberHeaders.shape["Idempotency-Key"],
    }).optional(),
}))();
export type PurchaseSmsNumberInput = {
    body: WireTypes.PurchaseSmsNumberData["body"];
    path: NonNullable<WireTypes.PurchaseSmsNumberData["path"]>;
    headers?: {
        idempotencyKey?: NonNullable<WireTypes.PurchaseSmsNumberData["headers"]>["Idempotency-Key"];
    };
};

export const PurchaseSmsNumberOutputSchema = GeneratedZod.zOperation;
export type PurchaseSmsNumberOutput = z.output<typeof PurchaseSmsNumberOutputSchema>;
export const PurchaseSmsNumberOutputSchemas: OutputSchemas<PurchaseSmsNumberOutput> = /* @__PURE__ */ (() => ({
    "202": GeneratedZod.zOperation,
}))();

export const QueryDeveloperOtelInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zQueryDeveloperOtelBody,
    path: GeneratedZod.zQueryDeveloperOtelPath.strict(),
}))();
export type QueryDeveloperOtelInput = {
    body: WireTypes.QueryDeveloperOtelData["body"];
    path: NonNullable<WireTypes.QueryDeveloperOtelData["path"]>;
};

export const QueryDeveloperOtelOutputSchema = GeneratedZod.zQueryDeveloperOtelResponse;
export type QueryDeveloperOtelOutput = z.output<typeof QueryDeveloperOtelOutputSchema>;
export const QueryDeveloperOtelOutputSchemas: OutputSchemas<QueryDeveloperOtelOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zQueryDeveloperOtelResponse,
}))();

export const QueryEventsInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zQueryEventsBody,
    path: GeneratedZod.zQueryEventsPath.strict(),
}))();
export type QueryEventsInput = {
    body: WireTypes.QueryEventsData["body"];
    path: NonNullable<WireTypes.QueryEventsData["path"]>;
};

export const QueryEventsOutputSchema = GeneratedZod.zQueryEventsResponse;
export type QueryEventsOutput = z.output<typeof QueryEventsOutputSchema>;
export const QueryEventsOutputSchemas: OutputSchemas<QueryEventsOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zQueryEventsResponse,
}))();

export const RefreshOrganizationSsoConnectionInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zRefreshOrganizationSsoConnectionPath.strict(),
}))();
export type RefreshOrganizationSsoConnectionInput = {
    path: NonNullable<WireTypes.RefreshOrganizationSsoConnectionData["path"]>;
};

export const RefreshOrganizationSsoConnectionOutputSchema = GeneratedZod.zOrganizationSsoConfiguration;
export type RefreshOrganizationSsoConnectionOutput = z.output<typeof RefreshOrganizationSsoConnectionOutputSchema>;
export const RefreshOrganizationSsoConnectionOutputSchemas: OutputSchemas<RefreshOrganizationSsoConnectionOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zOrganizationSsoConfiguration,
}))();

export const ReleaseImessageDedicatedLineInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zReleaseImessageDedicatedLinePath.strict(),
}))();
export type ReleaseImessageDedicatedLineInput = {
    path: NonNullable<WireTypes.ReleaseImessageDedicatedLineData["path"]>;
};

export const ReleaseImessageDedicatedLineOutputSchema = GeneratedZod.zOperation;
export type ReleaseImessageDedicatedLineOutput = z.output<typeof ReleaseImessageDedicatedLineOutputSchema>;
export const ReleaseImessageDedicatedLineOutputSchemas: OutputSchemas<ReleaseImessageDedicatedLineOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zOperation,
    "202": GeneratedZod.zOperation,
}))();

export const ReleaseResourceInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zReleaseResourcePath.strict(),
}))();
export type ReleaseResourceInput = {
    path: NonNullable<WireTypes.ReleaseResourceData["path"]>;
};

export const ReleaseResourceOutputSchema = GeneratedZod.zOperation;
export type ReleaseResourceOutput = z.output<typeof ReleaseResourceOutputSchema>;
export const ReleaseResourceOutputSchemas: OutputSchemas<ReleaseResourceOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zOperation,
    "202": GeneratedZod.zOperation,
}))();

export const ReleaseSharedLineAssignmentInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zReleaseSharedLineAssignmentPath.strict(),
}))();
export type ReleaseSharedLineAssignmentInput = {
    path: NonNullable<WireTypes.ReleaseSharedLineAssignmentData["path"]>;
};

export const ReleaseSharedLineAssignmentOutputSchema = GeneratedZod.zSharedLineAssignment;
export type ReleaseSharedLineAssignmentOutput = z.output<typeof ReleaseSharedLineAssignmentOutputSchema>;
export const ReleaseSharedLineAssignmentOutputSchemas: OutputSchemas<ReleaseSharedLineAssignmentOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zSharedLineAssignment,
}))();

export const ReleaseWhatsappDedicatedLineInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zReleaseWhatsappDedicatedLinePath.strict(),
}))();
export type ReleaseWhatsappDedicatedLineInput = {
    path: NonNullable<WireTypes.ReleaseWhatsappDedicatedLineData["path"]>;
};

export const ReleaseWhatsappDedicatedLineOutputSchema = GeneratedZod.zOperation;
export type ReleaseWhatsappDedicatedLineOutput = z.output<typeof ReleaseWhatsappDedicatedLineOutputSchema>;
export const ReleaseWhatsappDedicatedLineOutputSchemas: OutputSchemas<ReleaseWhatsappDedicatedLineOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zOperation,
    "202": GeneratedZod.zOperation,
}))();

export const ReleaseWhatsappSharedLineAssignmentInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zReleaseWhatsappSharedLineAssignmentPath.strict(),
}))();
export type ReleaseWhatsappSharedLineAssignmentInput = {
    path: NonNullable<WireTypes.ReleaseWhatsappSharedLineAssignmentData["path"]>;
};

export const ReleaseWhatsappSharedLineAssignmentOutputSchema = GeneratedZod.zSharedLineAssignment;
export type ReleaseWhatsappSharedLineAssignmentOutput = z.output<typeof ReleaseWhatsappSharedLineAssignmentOutputSchema>;
export const ReleaseWhatsappSharedLineAssignmentOutputSchemas: OutputSchemas<ReleaseWhatsappSharedLineAssignmentOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zSharedLineAssignment,
}))();

export const RemoveOrganizationAvatarInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zRemoveOrganizationAvatarBody,
    path: GeneratedZod.zRemoveOrganizationAvatarPath.strict(),
}))();
export type RemoveOrganizationAvatarInput = {
    body: WireTypes.RemoveOrganizationAvatarData["body"];
    path: NonNullable<WireTypes.RemoveOrganizationAvatarData["path"]>;
};

export const RemoveOrganizationAvatarOutputSchema = GeneratedZod.zRemoveOrganizationAvatarResponse;
export type RemoveOrganizationAvatarOutput = z.output<typeof RemoveOrganizationAvatarOutputSchema>;
export const RemoveOrganizationAvatarOutputSchemas: OutputSchemas<RemoveOrganizationAvatarOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zRemoveOrganizationAvatarResponse,
}))();

export const RemoveOrganizationMemberInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zRemoveOrganizationMemberBody,
    path: GeneratedZod.zRemoveOrganizationMemberPath.strict(),
}))();
export type RemoveOrganizationMemberInput = {
    body: WireTypes.RemoveOrganizationMemberData["body"];
    path: NonNullable<WireTypes.RemoveOrganizationMemberData["path"]>;
};

export const RemoveOrganizationMemberOutputSchema = GeneratedZod.zRemoveOrganizationMemberResponse;
export type RemoveOrganizationMemberOutput = z.output<typeof RemoveOrganizationMemberOutputSchema>;
export const RemoveOrganizationMemberOutputSchemas: OutputSchemas<RemoveOrganizationMemberOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zRemoveOrganizationMemberResponse,
}))();

export const RemoveSpaceParticipantInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zRemoveSpaceParticipantPath.strict(),
    query: GeneratedZod.zRemoveSpaceParticipantQuery.strict().optional(),
}))();
export type RemoveSpaceParticipantInput = {
    path: NonNullable<WireTypes.RemoveSpaceParticipantData["path"]>;
    query?: NonNullable<WireTypes.RemoveSpaceParticipantData["query"]>;
};

export const RemoveSpaceParticipantOutputSchema = z.undefined();
export type RemoveSpaceParticipantOutput = z.output<typeof RemoveSpaceParticipantOutputSchema>;
export const RemoveSpaceParticipantOutputSchemas: OutputSchemas<RemoveSpaceParticipantOutput> = /* @__PURE__ */ (() => ({
    "202": z.undefined(),
    "204": z.undefined(),
}))();

export const RemoveWhatsappLineProfilePictureInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zRemoveWhatsappLineProfilePicturePath.strict(),
    headers: z.strictObject({
        "If-Match": GeneratedZod.zRemoveWhatsappLineProfilePictureHeaders.shape["If-Match"],
    }).optional(),
}))();
export type RemoveWhatsappLineProfilePictureInput = {
    path: NonNullable<WireTypes.RemoveWhatsappLineProfilePictureData["path"]>;
    headers?: {
        "If-Match"?: NonNullable<WireTypes.RemoveWhatsappLineProfilePictureData["headers"]>["If-Match"];
    };
};

export const RemoveWhatsappLineProfilePictureOutputSchema = z.undefined();
export type RemoveWhatsappLineProfilePictureOutput = z.output<typeof RemoveWhatsappLineProfilePictureOutputSchema>;
export const RemoveWhatsappLineProfilePictureOutputSchemas: OutputSchemas<RemoveWhatsappLineProfilePictureOutput> = /* @__PURE__ */ (() => ({
    "204": z.undefined(),
}))();

export const ResendOrganizationInvitationInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zResendOrganizationInvitationPath.strict(),
    headers: z.strictObject({
        idempotencyKey: GeneratedZod.zResendOrganizationInvitationHeaders.shape["Idempotency-Key"],
    }).optional(),
}))();
export type ResendOrganizationInvitationInput = {
    path: NonNullable<WireTypes.ResendOrganizationInvitationData["path"]>;
    headers?: {
        idempotencyKey?: NonNullable<WireTypes.ResendOrganizationInvitationData["headers"]>["Idempotency-Key"];
    };
};

export const ResendOrganizationInvitationOutputSchema = GeneratedZod.zResendOrganizationInvitationResponse;
export type ResendOrganizationInvitationOutput = z.output<typeof ResendOrganizationInvitationOutputSchema>;
export const ResendOrganizationInvitationOutputSchemas: OutputSchemas<ResendOrganizationInvitationOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zResendOrganizationInvitationResponse,
}))();

export const ResetAccountProfilePictureInputSchema = /* @__PURE__ */ (() => z.strictObject({

}))();
export type ResetAccountProfilePictureInput = Record<string, never>;

export const ResetAccountProfilePictureOutputSchema = GeneratedZod.zAccount;
export type ResetAccountProfilePictureOutput = z.output<typeof ResetAccountProfilePictureOutputSchema>;
export const ResetAccountProfilePictureOutputSchemas: OutputSchemas<ResetAccountProfilePictureOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zAccount,
}))();

export const ResetAgentProfileAvatarInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zResetAgentProfileAvatarPath.strict(),
}))();
export type ResetAgentProfileAvatarInput = {
    path: NonNullable<WireTypes.ResetAgentProfileAvatarData["path"]>;
};

export const ResetAgentProfileAvatarOutputSchema = GeneratedZod.zAgentProfile;
export type ResetAgentProfileAvatarOutput = z.output<typeof ResetAgentProfileAvatarOutputSchema>;
export const ResetAgentProfileAvatarOutputSchemas: OutputSchemas<ResetAgentProfileAvatarOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zAgentProfile,
}))();

export const ResubmitTenDlcCampaignInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zResubmitTenDlcCampaignBody,
    path: GeneratedZod.zResubmitTenDlcCampaignPath.strict(),
    headers: z.strictObject({
        idempotencyKey: GeneratedZod.zResubmitTenDlcCampaignHeaders.shape["Idempotency-Key"],
        "If-Match": GeneratedZod.zResubmitTenDlcCampaignHeaders.shape["If-Match"],
    }),
}))();
export type ResubmitTenDlcCampaignInput = {
    body: WireTypes.ResubmitTenDlcCampaignData["body"];
    path: NonNullable<WireTypes.ResubmitTenDlcCampaignData["path"]>;
    headers: {
        idempotencyKey?: NonNullable<WireTypes.ResubmitTenDlcCampaignData["headers"]>["Idempotency-Key"];
        "If-Match": NonNullable<WireTypes.ResubmitTenDlcCampaignData["headers"]>["If-Match"];
    };
};

export const ResubmitTenDlcCampaignOutputSchema = GeneratedZod.zResubmitTenDlcCampaignResponse;
export type ResubmitTenDlcCampaignOutput = z.output<typeof ResubmitTenDlcCampaignOutputSchema>;
export const ResubmitTenDlcCampaignOutputSchemas: OutputSchemas<ResubmitTenDlcCampaignOutput> = /* @__PURE__ */ (() => ({
    "202": GeneratedZod.zResubmitTenDlcCampaignResponse,
}))();

export const RetryOrganizationConnectionSyncInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zRetryOrganizationConnectionSyncPath.strict(),
}))();
export type RetryOrganizationConnectionSyncInput = {
    path: NonNullable<WireTypes.RetryOrganizationConnectionSyncData["path"]>;
};

export const RetryOrganizationConnectionSyncOutputSchema = GeneratedZod.zOrganizationConnectionStatus;
export type RetryOrganizationConnectionSyncOutput = z.output<typeof RetryOrganizationConnectionSyncOutputSchema>;
export const RetryOrganizationConnectionSyncOutputSchemas: OutputSchemas<RetryOrganizationConnectionSyncOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zOrganizationConnectionStatus,
}))();

export const RetryWebhookDeliveryInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zRetryWebhookDeliveryBody,
    path: GeneratedZod.zRetryWebhookDeliveryPath.strict(),
}))();
export type RetryWebhookDeliveryInput = {
    body: WireTypes.RetryWebhookDeliveryData["body"];
    path: NonNullable<WireTypes.RetryWebhookDeliveryData["path"]>;
};

export const RetryWebhookDeliveryOutputSchema = GeneratedZod.zRetryWebhookDeliveryResponse;
export type RetryWebhookDeliveryOutput = z.output<typeof RetryWebhookDeliveryOutputSchema>;
export const RetryWebhookDeliveryOutputSchemas: OutputSchemas<RetryWebhookDeliveryOutput> = /* @__PURE__ */ (() => ({
    "202": GeneratedZod.zRetryWebhookDeliveryResponse,
}))();

export const RevokeAccountServiceKeyInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zRevokeAccountServiceKeyPath.strict(),
}))();
export type RevokeAccountServiceKeyInput = {
    path: NonNullable<WireTypes.RevokeAccountServiceKeyData["path"]>;
};

export const RevokeAccountServiceKeyOutputSchema = GeneratedZod.zRevokeAccountServiceKeyResponse;
export type RevokeAccountServiceKeyOutput = z.output<typeof RevokeAccountServiceKeyOutputSchema>;
export const RevokeAccountServiceKeyOutputSchemas: OutputSchemas<RevokeAccountServiceKeyOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zRevokeAccountServiceKeyResponse,
}))();

export const RevokeOAuthGrantInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zRevokeOAuthGrantPath.strict(),
}))();
export type RevokeOAuthGrantInput = {
    path: NonNullable<WireTypes.RevokeOAuthGrantData["path"]>;
};

export const RevokeOAuthGrantOutputSchema = z.undefined();
export type RevokeOAuthGrantOutput = z.output<typeof RevokeOAuthGrantOutputSchema>;
export const RevokeOAuthGrantOutputSchemas: OutputSchemas<RevokeOAuthGrantOutput> = /* @__PURE__ */ (() => ({
    "204": z.undefined(),
}))();

export const RevokeOrganizationInvitationInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zRevokeOrganizationInvitationPath.strict(),
    headers: z.strictObject({
        idempotencyKey: GeneratedZod.zRevokeOrganizationInvitationHeaders.shape["Idempotency-Key"],
    }).optional(),
}))();
export type RevokeOrganizationInvitationInput = {
    path: NonNullable<WireTypes.RevokeOrganizationInvitationData["path"]>;
    headers?: {
        idempotencyKey?: NonNullable<WireTypes.RevokeOrganizationInvitationData["headers"]>["Idempotency-Key"];
    };
};

export const RevokeOrganizationInvitationOutputSchema = GeneratedZod.zRevokeOrganizationInvitationResponse;
export type RevokeOrganizationInvitationOutput = z.output<typeof RevokeOrganizationInvitationOutputSchema>;
export const RevokeOrganizationInvitationOutputSchemas: OutputSchemas<RevokeOrganizationInvitationOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zRevokeOrganizationInvitationResponse,
}))();

export const RevokeOrganizationOauthClientPreviousSecretInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zRevokeOrganizationOauthClientPreviousSecretPath.strict(),
    headers: z.strictObject({
        "if-match": GeneratedZod.zRevokeOrganizationOauthClientPreviousSecretHeaders.shape["if-match"],
    }).optional(),
}))();
export type RevokeOrganizationOauthClientPreviousSecretInput = {
    path: NonNullable<WireTypes.RevokeOrganizationOauthClientPreviousSecretData["path"]>;
    headers?: {
        "if-match"?: NonNullable<WireTypes.RevokeOrganizationOauthClientPreviousSecretData["headers"]>["if-match"];
    };
};

export const RevokeOrganizationOauthClientPreviousSecretOutputSchema = GeneratedZod.zRevokeOrganizationOauthClientPreviousSecretResponse;
export type RevokeOrganizationOauthClientPreviousSecretOutput = z.output<typeof RevokeOrganizationOauthClientPreviousSecretOutputSchema>;
export const RevokeOrganizationOauthClientPreviousSecretOutputSchemas: OutputSchemas<RevokeOrganizationOauthClientPreviousSecretOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zRevokeOrganizationOauthClientPreviousSecretResponse,
}))();

export const RevokeProjectApiKeyInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zRevokeProjectApiKeyPath.strict(),
}))();
export type RevokeProjectApiKeyInput = {
    path: NonNullable<WireTypes.RevokeProjectApiKeyData["path"]>;
};

export const RevokeProjectApiKeyOutputSchema = GeneratedZod.zApiKey;
export type RevokeProjectApiKeyOutput = z.output<typeof RevokeProjectApiKeyOutputSchema>;
export const RevokeProjectApiKeyOutputSchemas: OutputSchemas<RevokeProjectApiKeyOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zApiKey,
}))();

export const RevokeServiceIdentityCredentialPreviousSecretInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zRevokeServiceIdentityCredentialPreviousSecretPath.strict(),
    headers: z.strictObject({
        "if-match": GeneratedZod.zRevokeServiceIdentityCredentialPreviousSecretHeaders.shape["if-match"],
    }).optional(),
}))();
export type RevokeServiceIdentityCredentialPreviousSecretInput = {
    path: NonNullable<WireTypes.RevokeServiceIdentityCredentialPreviousSecretData["path"]>;
    headers?: {
        "if-match"?: NonNullable<WireTypes.RevokeServiceIdentityCredentialPreviousSecretData["headers"]>["if-match"];
    };
};

export const RevokeServiceIdentityCredentialPreviousSecretOutputSchema = GeneratedZod.zRevokeServiceIdentityCredentialPreviousSecretResponse;
export type RevokeServiceIdentityCredentialPreviousSecretOutput = z.output<typeof RevokeServiceIdentityCredentialPreviousSecretOutputSchema>;
export const RevokeServiceIdentityCredentialPreviousSecretOutputSchemas: OutputSchemas<RevokeServiceIdentityCredentialPreviousSecretOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zRevokeServiceIdentityCredentialPreviousSecretResponse,
}))();

export const RotateOrganizationOauthClientSecretInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zRotateOrganizationOauthClientSecretBody,
    path: GeneratedZod.zRotateOrganizationOauthClientSecretPath.strict(),
    headers: z.strictObject({
        idempotencyKey: GeneratedZod.zRotateOrganizationOauthClientSecretHeaders.shape["Idempotency-Key"],
        "if-match": GeneratedZod.zRotateOrganizationOauthClientSecretHeaders.shape["if-match"],
    }).optional(),
}))();
export type RotateOrganizationOauthClientSecretInput = {
    body: WireTypes.RotateOrganizationOauthClientSecretData["body"];
    path: NonNullable<WireTypes.RotateOrganizationOauthClientSecretData["path"]>;
    headers?: {
        idempotencyKey?: NonNullable<WireTypes.RotateOrganizationOauthClientSecretData["headers"]>["Idempotency-Key"];
        "if-match"?: NonNullable<WireTypes.RotateOrganizationOauthClientSecretData["headers"]>["if-match"];
    };
};

export const RotateOrganizationOauthClientSecretOutputSchema = GeneratedZod.zRotateOrganizationOauthClientSecretResponse;
export type RotateOrganizationOauthClientSecretOutput = z.output<typeof RotateOrganizationOauthClientSecretOutputSchema>;
export const RotateOrganizationOauthClientSecretOutputSchemas: OutputSchemas<RotateOrganizationOauthClientSecretOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zRotateOrganizationOauthClientSecretResponse,
}))();

export const RotateServiceIdentityCredentialSecretInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zRotateServiceIdentityCredentialSecretBody,
    path: GeneratedZod.zRotateServiceIdentityCredentialSecretPath.strict(),
    headers: z.strictObject({
        idempotencyKey: GeneratedZod.zRotateServiceIdentityCredentialSecretHeaders.shape["Idempotency-Key"],
        "if-match": GeneratedZod.zRotateServiceIdentityCredentialSecretHeaders.shape["if-match"],
    }).optional(),
}))();
export type RotateServiceIdentityCredentialSecretInput = {
    body: WireTypes.RotateServiceIdentityCredentialSecretData["body"];
    path: NonNullable<WireTypes.RotateServiceIdentityCredentialSecretData["path"]>;
    headers?: {
        idempotencyKey?: NonNullable<WireTypes.RotateServiceIdentityCredentialSecretData["headers"]>["Idempotency-Key"];
        "if-match"?: NonNullable<WireTypes.RotateServiceIdentityCredentialSecretData["headers"]>["if-match"];
    };
};

export const RotateServiceIdentityCredentialSecretOutputSchema = GeneratedZod.zRotateServiceIdentityCredentialSecretResponse;
export type RotateServiceIdentityCredentialSecretOutput = z.output<typeof RotateServiceIdentityCredentialSecretOutputSchema>;
export const RotateServiceIdentityCredentialSecretOutputSchemas: OutputSchemas<RotateServiceIdentityCredentialSecretOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zRotateServiceIdentityCredentialSecretResponse,
}))();

export const RotateVoiceProfileOutboundCredentialInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zRotateVoiceProfileOutboundCredentialBody,
    path: GeneratedZod.zRotateVoiceProfileOutboundCredentialPath.strict(),
    headers: z.strictObject({
        idempotencyKey: GeneratedZod.zRotateVoiceProfileOutboundCredentialHeaders.shape["Idempotency-Key"],
    }).optional(),
}))();
export type RotateVoiceProfileOutboundCredentialInput = {
    body: WireTypes.RotateVoiceProfileOutboundCredentialData["body"];
    path: NonNullable<WireTypes.RotateVoiceProfileOutboundCredentialData["path"]>;
    headers?: {
        idempotencyKey?: NonNullable<WireTypes.RotateVoiceProfileOutboundCredentialData["headers"]>["Idempotency-Key"];
    };
};

export const RotateVoiceProfileOutboundCredentialOutputSchema = GeneratedZod.zRotateVoiceProfileOutboundCredentialResponse;
export type RotateVoiceProfileOutboundCredentialOutput = z.output<typeof RotateVoiceProfileOutboundCredentialOutputSchema>;
export const RotateVoiceProfileOutboundCredentialOutputSchemas: OutputSchemas<RotateVoiceProfileOutboundCredentialOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zRotateVoiceProfileOutboundCredentialResponse,
}))();

export const RotateWebhookSigningSecretInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zRotateWebhookSigningSecretBody,
    path: GeneratedZod.zRotateWebhookSigningSecretPath.strict(),
    headers: z.strictObject({
        idempotencyKey: GeneratedZod.zRotateWebhookSigningSecretHeaders.shape["Idempotency-Key"],
    }).optional(),
}))();
export type RotateWebhookSigningSecretInput = {
    body: WireTypes.RotateWebhookSigningSecretData["body"];
    path: NonNullable<WireTypes.RotateWebhookSigningSecretData["path"]>;
    headers?: {
        idempotencyKey?: NonNullable<WireTypes.RotateWebhookSigningSecretData["headers"]>["Idempotency-Key"];
    };
};

export const RotateWebhookSigningSecretOutputSchema = GeneratedZod.zRotateWebhookSigningSecretResponse;
export type RotateWebhookSigningSecretOutput = z.output<typeof RotateWebhookSigningSecretOutputSchema>;
export const RotateWebhookSigningSecretOutputSchemas: OutputSchemas<RotateWebhookSigningSecretOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zRotateWebhookSigningSecretResponse,
}))();

export const SendMessageInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zSendMessageBody,
    path: GeneratedZod.zSendMessagePath.strict(),
    headers: z.strictObject({
        idempotencyKey: GeneratedZod.zSendMessageHeaders.shape["Idempotency-Key"],
    }).optional(),
}))();
export type SendMessageInput = {
    body: WireTypes.SendMessageData["body"];
    path: NonNullable<WireTypes.SendMessageData["path"]>;
    headers?: {
        idempotencyKey?: NonNullable<WireTypes.SendMessageData["headers"]>["Idempotency-Key"];
    };
};

export const SendMessageOutputSchema = GeneratedZod.zSentMessage;
export type SendMessageOutput = z.output<typeof SendMessageOutputSchema>;
export const SendMessageOutputSchemas: OutputSchemas<SendMessageOutput> = /* @__PURE__ */ (() => ({
    "202": GeneratedZod.zSentMessage,
}))();

export const SetImessageFallbackMessageInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zSetImessageFallbackMessageBody,
    path: GeneratedZod.zSetImessageFallbackMessagePath.strict(),
}))();
export type SetImessageFallbackMessageInput = {
    body: WireTypes.SetImessageFallbackMessageData["body"];
    path: NonNullable<WireTypes.SetImessageFallbackMessageData["path"]>;
};

export const SetImessageFallbackMessageOutputSchema = GeneratedZod.zImessageFallbackMessage;
export type SetImessageFallbackMessageOutput = z.output<typeof SetImessageFallbackMessageOutputSchema>;
export const SetImessageFallbackMessageOutputSchemas: OutputSchemas<SetImessageFallbackMessageOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zImessageFallbackMessage,
}))();

export const SetImessageProfileSharingInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zSetImessageProfileSharingBody,
    path: GeneratedZod.zSetImessageProfileSharingPath.strict(),
}))();
export type SetImessageProfileSharingInput = {
    body: WireTypes.SetImessageProfileSharingData["body"];
    path: NonNullable<WireTypes.SetImessageProfileSharingData["path"]>;
};

export const SetImessageProfileSharingOutputSchema = GeneratedZod.zImessageProfileSharing;
export type SetImessageProfileSharingOutput = z.output<typeof SetImessageProfileSharingOutputSchema>;
export const SetImessageProfileSharingOutputSchemas: OutputSchemas<SetImessageProfileSharingOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zImessageProfileSharing,
}))();

export const SetOrganizationBillingContactInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zSetOrganizationBillingContactBody,
    path: GeneratedZod.zSetOrganizationBillingContactPath.strict(),
}))();
export type SetOrganizationBillingContactInput = {
    body: WireTypes.SetOrganizationBillingContactData["body"];
    path: NonNullable<WireTypes.SetOrganizationBillingContactData["path"]>;
};

export const SetOrganizationBillingContactOutputSchema = GeneratedZod.zBillingContact;
export type SetOrganizationBillingContactOutput = z.output<typeof SetOrganizationBillingContactOutputSchema>;
export const SetOrganizationBillingContactOutputSchemas: OutputSchemas<SetOrganizationBillingContactOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zBillingContact,
}))();

export const SetWhatsappLineProfileInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zSetWhatsappLineProfileBody,
    path: GeneratedZod.zSetWhatsappLineProfilePath.strict(),
    headers: z.strictObject({
        "If-Match": GeneratedZod.zSetWhatsappLineProfileHeaders.shape["If-Match"],
    }).optional(),
}))();
export type SetWhatsappLineProfileInput = {
    body: WireTypes.SetWhatsappLineProfileData["body"];
    path: NonNullable<WireTypes.SetWhatsappLineProfileData["path"]>;
    headers?: {
        "If-Match"?: NonNullable<WireTypes.SetWhatsappLineProfileData["headers"]>["If-Match"];
    };
};

export const SetWhatsappLineProfileOutputSchema = GeneratedZod.zWhatsappLineProfile;
export type SetWhatsappLineProfileOutput = z.output<typeof SetWhatsappLineProfileOutputSchema>;
export const SetWhatsappLineProfileOutputSchemas: OutputSchemas<SetWhatsappLineProfileOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zWhatsappLineProfile,
}))();

export const SubscribeSsoInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zSubscribeSsoBody,
    path: GeneratedZod.zSubscribeSsoPath.strict(),
    headers: z.strictObject({
        idempotencyKey: GeneratedZod.zSubscribeSsoHeaders.shape["Idempotency-Key"],
    }).optional(),
}))();
export type SubscribeSsoInput = {
    body: WireTypes.SubscribeSsoData["body"];
    path: NonNullable<WireTypes.SubscribeSsoData["path"]>;
    headers?: {
        idempotencyKey?: NonNullable<WireTypes.SubscribeSsoData["headers"]>["Idempotency-Key"];
    };
};

export const SubscribeSsoOutputSchema = GeneratedZod.zSubscribeSsoResponse;
export type SubscribeSsoOutput = z.output<typeof SubscribeSsoOutputSchema>;
export const SubscribeSsoOutputSchemas: OutputSchemas<SubscribeSsoOutput> = /* @__PURE__ */ (() => ({
    "202": GeneratedZod.zSubscribeSsoResponse,
}))();

export const TestDeveloperOtelExportDestinationInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zTestDeveloperOtelExportDestinationPath.strict(),
}))();
export type TestDeveloperOtelExportDestinationInput = {
    path: NonNullable<WireTypes.TestDeveloperOtelExportDestinationData["path"]>;
};

export const TestDeveloperOtelExportDestinationOutputSchema = GeneratedZod.zDeveloperOtelExportDestinationTestResult;
export type TestDeveloperOtelExportDestinationOutput = z.output<typeof TestDeveloperOtelExportDestinationOutputSchema>;
export const TestDeveloperOtelExportDestinationOutputSchemas: OutputSchemas<TestDeveloperOtelExportDestinationOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zDeveloperOtelExportDestinationTestResult,
}))();

export const TransferOrganizationOwnershipInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zTransferOrganizationOwnershipBody,
    path: GeneratedZod.zTransferOrganizationOwnershipPath.strict(),
    headers: z.strictObject({
        idempotencyKey: GeneratedZod.zTransferOrganizationOwnershipHeaders.shape["Idempotency-Key"],
    }).optional(),
}))();
export type TransferOrganizationOwnershipInput = {
    body: WireTypes.TransferOrganizationOwnershipData["body"];
    path: NonNullable<WireTypes.TransferOrganizationOwnershipData["path"]>;
    headers?: {
        idempotencyKey?: NonNullable<WireTypes.TransferOrganizationOwnershipData["headers"]>["Idempotency-Key"];
    };
};

export const TransferOrganizationOwnershipOutputSchema = GeneratedZod.zTransferOrganizationOwnershipResponse;
export type TransferOrganizationOwnershipOutput = z.output<typeof TransferOrganizationOwnershipOutputSchema>;
export const TransferOrganizationOwnershipOutputSchemas: OutputSchemas<TransferOrganizationOwnershipOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zTransferOrganizationOwnershipResponse,
}))();

export const TriggerTenDlcBrandOtpInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zTriggerTenDlcBrandOtpPath.strict(),
    headers: z.strictObject({
        idempotencyKey: GeneratedZod.zTriggerTenDlcBrandOtpHeaders.shape["Idempotency-Key"],
    }).optional(),
}))();
export type TriggerTenDlcBrandOtpInput = {
    path: NonNullable<WireTypes.TriggerTenDlcBrandOtpData["path"]>;
    headers?: {
        idempotencyKey?: NonNullable<WireTypes.TriggerTenDlcBrandOtpData["headers"]>["Idempotency-Key"];
    };
};

export const TriggerTenDlcBrandOtpOutputSchema = GeneratedZod.zTenDlcBrandOtp;
export type TriggerTenDlcBrandOtpOutput = z.output<typeof TriggerTenDlcBrandOtpOutputSchema>;
export const TriggerTenDlcBrandOtpOutputSchemas: OutputSchemas<TriggerTenDlcBrandOtpOutput> = /* @__PURE__ */ (() => ({
    "202": GeneratedZod.zTenDlcBrandOtp,
}))();

export const UnassignSmsLineCampaignInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zUnassignSmsLineCampaignPath.strict(),
    query: GeneratedZod.zUnassignSmsLineCampaignQuery.strict(),
}))();
export type UnassignSmsLineCampaignInput = {
    path: NonNullable<WireTypes.UnassignSmsLineCampaignData["path"]>;
    query: NonNullable<WireTypes.UnassignSmsLineCampaignData["query"]>;
};

export const UnassignSmsLineCampaignOutputSchema = GeneratedZod.zOperation;
export type UnassignSmsLineCampaignOutput = z.output<typeof UnassignSmsLineCampaignOutputSchema>;
export const UnassignSmsLineCampaignOutputSchemas: OutputSchemas<UnassignSmsLineCampaignOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zOperation,
    "202": GeneratedZod.zOperation,
}))();

export const UnassignVoiceLineProfileInputSchema = /* @__PURE__ */ (() => z.strictObject({
    path: GeneratedZod.zUnassignVoiceLineProfilePath.strict(),
    query: GeneratedZod.zUnassignVoiceLineProfileQuery.strict(),
}))();
export type UnassignVoiceLineProfileInput = {
    path: NonNullable<WireTypes.UnassignVoiceLineProfileData["path"]>;
    query: NonNullable<WireTypes.UnassignVoiceLineProfileData["query"]>;
};

export const UnassignVoiceLineProfileOutputSchema = z.undefined();
export type UnassignVoiceLineProfileOutput = z.output<typeof UnassignVoiceLineProfileOutputSchema>;
export const UnassignVoiceLineProfileOutputSchemas: OutputSchemas<UnassignVoiceLineProfileOutput> = /* @__PURE__ */ (() => ({
    "204": z.undefined(),
}))();

export const UpdateAccountInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zUpdateAccountBody,
}))();
export type UpdateAccountInput = {
    body: WireTypes.UpdateAccountData["body"];
};

export const UpdateAccountOutputSchema = GeneratedZod.zAccount;
export type UpdateAccountOutput = z.output<typeof UpdateAccountOutputSchema>;
export const UpdateAccountOutputSchemas: OutputSchemas<UpdateAccountOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zAccount,
}))();

export const UpdateAgentProfileInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zUpdateAgentProfileBody,
    path: GeneratedZod.zUpdateAgentProfilePath.strict(),
}))();
export type UpdateAgentProfileInput = {
    body: WireTypes.UpdateAgentProfileData["body"];
    path: NonNullable<WireTypes.UpdateAgentProfileData["path"]>;
};

export const UpdateAgentProfileOutputSchema = GeneratedZod.zAgentProfile;
export type UpdateAgentProfileOutput = z.output<typeof UpdateAgentProfileOutputSchema>;
export const UpdateAgentProfileOutputSchemas: OutputSchemas<UpdateAgentProfileOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zAgentProfile,
}))();

export const UpdateDefaultVoiceProfileInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zUpdateDefaultVoiceProfileBody,
    path: GeneratedZod.zUpdateDefaultVoiceProfilePath.strict(),
}))();
export type UpdateDefaultVoiceProfileInput = {
    body: WireTypes.UpdateDefaultVoiceProfileData["body"];
    path: NonNullable<WireTypes.UpdateDefaultVoiceProfileData["path"]>;
};

export const UpdateDefaultVoiceProfileOutputSchema = GeneratedZod.zVoiceProfile;
export type UpdateDefaultVoiceProfileOutput = z.output<typeof UpdateDefaultVoiceProfileOutputSchema>;
export const UpdateDefaultVoiceProfileOutputSchemas: OutputSchemas<UpdateDefaultVoiceProfileOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zVoiceProfile,
}))();

export const UpdateDeveloperOtelExportDestinationInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zUpdateDeveloperOtelExportDestinationBody,
    path: GeneratedZod.zUpdateDeveloperOtelExportDestinationPath.strict(),
    headers: z.strictObject({
        "If-Match": GeneratedZod.zUpdateDeveloperOtelExportDestinationHeaders.shape["If-Match"],
    }).optional(),
}))();
export type UpdateDeveloperOtelExportDestinationInput = {
    body: WireTypes.UpdateDeveloperOtelExportDestinationData["body"];
    path: NonNullable<WireTypes.UpdateDeveloperOtelExportDestinationData["path"]>;
    headers?: {
        "If-Match"?: NonNullable<WireTypes.UpdateDeveloperOtelExportDestinationData["headers"]>["If-Match"];
    };
};

export const UpdateDeveloperOtelExportDestinationOutputSchema = GeneratedZod.zDeveloperOtelExportDestination;
export type UpdateDeveloperOtelExportDestinationOutput = z.output<typeof UpdateDeveloperOtelExportDestinationOutputSchema>;
export const UpdateDeveloperOtelExportDestinationOutputSchemas: OutputSchemas<UpdateDeveloperOtelExportDestinationOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zDeveloperOtelExportDestination,
}))();

export const UpdateMessageInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zUpdateMessageBody,
    path: GeneratedZod.zUpdateMessagePath.strict(),
    headers: z.strictObject({
        idempotencyKey: GeneratedZod.zUpdateMessageHeaders.shape["Idempotency-Key"],
    }).optional(),
}))();
export type UpdateMessageInput = {
    body: WireTypes.UpdateMessageData["body"];
    path: NonNullable<WireTypes.UpdateMessageData["path"]>;
    headers?: {
        idempotencyKey?: NonNullable<WireTypes.UpdateMessageData["headers"]>["Idempotency-Key"];
    };
};

export const UpdateMessageOutputSchema = z.undefined();
export type UpdateMessageOutput = z.output<typeof UpdateMessageOutputSchema>;
export const UpdateMessageOutputSchemas: OutputSchemas<UpdateMessageOutput> = /* @__PURE__ */ (() => ({
    "202": z.undefined(),
}))();

export const UpdateOAuthGrantInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zUpdateOAuthGrantBody,
    path: GeneratedZod.zUpdateOAuthGrantPath.strict(),
}))();
export type UpdateOAuthGrantInput = {
    body: WireTypes.UpdateOAuthGrantData["body"];
    path: NonNullable<WireTypes.UpdateOAuthGrantData["path"]>;
};

export const UpdateOAuthGrantOutputSchema = GeneratedZod.zOAuthGrant;
export type UpdateOAuthGrantOutput = z.output<typeof UpdateOAuthGrantOutputSchema>;
export const UpdateOAuthGrantOutputSchemas: OutputSchemas<UpdateOAuthGrantOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zOAuthGrant,
}))();

export const UpdateOrganizationInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zUpdateOrganizationBody,
    path: GeneratedZod.zUpdateOrganizationPath.strict(),
}))();
export type UpdateOrganizationInput = {
    body: WireTypes.UpdateOrganizationData["body"];
    path: NonNullable<WireTypes.UpdateOrganizationData["path"]>;
};

export const UpdateOrganizationOutputSchema = GeneratedZod.zUpdateOrganizationResponse;
export type UpdateOrganizationOutput = z.output<typeof UpdateOrganizationOutputSchema>;
export const UpdateOrganizationOutputSchemas: OutputSchemas<UpdateOrganizationOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zUpdateOrganizationResponse,
}))();

export const UpdateOrganizationBillingDetailsInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zUpdateOrganizationBillingDetailsBody,
    path: GeneratedZod.zUpdateOrganizationBillingDetailsPath.strict(),
}))();
export type UpdateOrganizationBillingDetailsInput = {
    body: WireTypes.UpdateOrganizationBillingDetailsData["body"];
    path: NonNullable<WireTypes.UpdateOrganizationBillingDetailsData["path"]>;
};

export const UpdateOrganizationBillingDetailsOutputSchema = GeneratedZod.zBillingDetails;
export type UpdateOrganizationBillingDetailsOutput = z.output<typeof UpdateOrganizationBillingDetailsOutputSchema>;
export const UpdateOrganizationBillingDetailsOutputSchemas: OutputSchemas<UpdateOrganizationBillingDetailsOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zBillingDetails,
}))();

export const UpdateOrganizationMemberRoleInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zUpdateOrganizationMemberRoleBody,
    path: GeneratedZod.zUpdateOrganizationMemberRolePath.strict(),
}))();
export type UpdateOrganizationMemberRoleInput = {
    body: WireTypes.UpdateOrganizationMemberRoleData["body"];
    path: NonNullable<WireTypes.UpdateOrganizationMemberRoleData["path"]>;
};

export const UpdateOrganizationMemberRoleOutputSchema = GeneratedZod.zUpdateOrganizationMemberRoleResponse;
export type UpdateOrganizationMemberRoleOutput = z.output<typeof UpdateOrganizationMemberRoleOutputSchema>;
export const UpdateOrganizationMemberRoleOutputSchemas: OutputSchemas<UpdateOrganizationMemberRoleOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zUpdateOrganizationMemberRoleResponse,
}))();

export const UpdateOrganizationOauthClientInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zUpdateOrganizationOauthClientBody,
    path: GeneratedZod.zUpdateOrganizationOauthClientPath.strict(),
    headers: z.strictObject({
        "if-match": GeneratedZod.zUpdateOrganizationOauthClientHeaders.shape["if-match"],
    }),
}))();
export type UpdateOrganizationOauthClientInput = {
    body: WireTypes.UpdateOrganizationOauthClientData["body"];
    path: NonNullable<WireTypes.UpdateOrganizationOauthClientData["path"]>;
    headers: {
        "if-match": NonNullable<WireTypes.UpdateOrganizationOauthClientData["headers"]>["if-match"];
    };
};

export const UpdateOrganizationOauthClientOutputSchema = GeneratedZod.zUpdateOrganizationOauthClientResponse;
export type UpdateOrganizationOauthClientOutput = z.output<typeof UpdateOrganizationOauthClientOutputSchema>;
export const UpdateOrganizationOauthClientOutputSchemas: OutputSchemas<UpdateOrganizationOauthClientOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zUpdateOrganizationOauthClientResponse,
}))();

export const UpdateOrganizationSsoPolicyInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zUpdateOrganizationSsoPolicyBody,
    path: GeneratedZod.zUpdateOrganizationSsoPolicyPath.strict(),
}))();
export type UpdateOrganizationSsoPolicyInput = {
    body: WireTypes.UpdateOrganizationSsoPolicyData["body"];
    path: NonNullable<WireTypes.UpdateOrganizationSsoPolicyData["path"]>;
};

export const UpdateOrganizationSsoPolicyOutputSchema = GeneratedZod.zOrganizationSsoConfiguration;
export type UpdateOrganizationSsoPolicyOutput = z.output<typeof UpdateOrganizationSsoPolicyOutputSchema>;
export const UpdateOrganizationSsoPolicyOutputSchemas: OutputSchemas<UpdateOrganizationSsoPolicyOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zOrganizationSsoConfiguration,
}))();

export const UpdateProjectInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zUpdateProjectBody,
    path: GeneratedZod.zUpdateProjectPath.strict(),
}))();
export type UpdateProjectInput = {
    body: WireTypes.UpdateProjectData["body"];
    path: NonNullable<WireTypes.UpdateProjectData["path"]>;
};

export const UpdateProjectOutputSchema = GeneratedZod.zProject;
export type UpdateProjectOutput = z.output<typeof UpdateProjectOutputSchema>;
export const UpdateProjectOutputSchemas: OutputSchemas<UpdateProjectOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zProject,
}))();

export const UpdateProjectApiKeyInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zUpdateProjectApiKeyBody,
    path: GeneratedZod.zUpdateProjectApiKeyPath.strict(),
}))();
export type UpdateProjectApiKeyInput = {
    body: WireTypes.UpdateProjectApiKeyData["body"];
    path: NonNullable<WireTypes.UpdateProjectApiKeyData["path"]>;
};

export const UpdateProjectApiKeyOutputSchema = GeneratedZod.zApiKey;
export type UpdateProjectApiKeyOutput = z.output<typeof UpdateProjectApiKeyOutputSchema>;
export const UpdateProjectApiKeyOutputSchemas: OutputSchemas<UpdateProjectApiKeyOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zApiKey,
}))();

export const UpdateServiceIdentityInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zUpdateServiceIdentityBody,
    path: GeneratedZod.zUpdateServiceIdentityPath.strict(),
}))();
export type UpdateServiceIdentityInput = {
    body: WireTypes.UpdateServiceIdentityData["body"];
    path: NonNullable<WireTypes.UpdateServiceIdentityData["path"]>;
};

export const UpdateServiceIdentityOutputSchema = GeneratedZod.zUpdateServiceIdentityResponse;
export type UpdateServiceIdentityOutput = z.output<typeof UpdateServiceIdentityOutputSchema>;
export const UpdateServiceIdentityOutputSchemas: OutputSchemas<UpdateServiceIdentityOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zUpdateServiceIdentityResponse,
}))();

export const UpdateSpaceInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zUpdateSpaceBody,
    path: GeneratedZod.zUpdateSpacePath.strict(),
    query: GeneratedZod.zUpdateSpaceQuery.strict().optional(),
    headers: z.strictObject({
        idempotencyKey: GeneratedZod.zUpdateSpaceHeaders.shape["Idempotency-Key"],
    }).optional(),
}))();
export type UpdateSpaceInput = {
    body: WireTypes.UpdateSpaceData["body"];
    path: NonNullable<WireTypes.UpdateSpaceData["path"]>;
    query?: NonNullable<WireTypes.UpdateSpaceData["query"]>;
    headers?: {
        idempotencyKey?: NonNullable<WireTypes.UpdateSpaceData["headers"]>["Idempotency-Key"];
    };
};

export const UpdateSpaceOutputSchema = z.undefined();
export type UpdateSpaceOutput = z.output<typeof UpdateSpaceOutputSchema>;
export const UpdateSpaceOutputSchemas: OutputSchemas<UpdateSpaceOutput> = /* @__PURE__ */ (() => ({
    "202": z.undefined(),
}))();

export const UpdateTenDlcBrandInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zUpdateTenDlcBrandBody,
    path: GeneratedZod.zUpdateTenDlcBrandPath.strict(),
    headers: z.strictObject({
        idempotencyKey: GeneratedZod.zUpdateTenDlcBrandHeaders.shape["Idempotency-Key"],
    }).optional(),
}))();
export type UpdateTenDlcBrandInput = {
    body: WireTypes.UpdateTenDlcBrandData["body"];
    path: NonNullable<WireTypes.UpdateTenDlcBrandData["path"]>;
    headers?: {
        idempotencyKey?: NonNullable<WireTypes.UpdateTenDlcBrandData["headers"]>["Idempotency-Key"];
    };
};

export const UpdateTenDlcBrandOutputSchema = GeneratedZod.zTenDlcBrand;
export type UpdateTenDlcBrandOutput = z.output<typeof UpdateTenDlcBrandOutputSchema>;
export const UpdateTenDlcBrandOutputSchemas: OutputSchemas<UpdateTenDlcBrandOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zTenDlcBrand,
    "202": GeneratedZod.zTenDlcBrand,
}))();

export const UpdateTenDlcCampaignInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zUpdateTenDlcCampaignBody,
    path: GeneratedZod.zUpdateTenDlcCampaignPath.strict(),
    headers: z.strictObject({
        idempotencyKey: GeneratedZod.zUpdateTenDlcCampaignHeaders.shape["Idempotency-Key"],
        "If-Match": GeneratedZod.zUpdateTenDlcCampaignHeaders.shape["If-Match"],
    }),
}))();
export type UpdateTenDlcCampaignInput = {
    body: WireTypes.UpdateTenDlcCampaignData["body"];
    path: NonNullable<WireTypes.UpdateTenDlcCampaignData["path"]>;
    headers: {
        idempotencyKey?: NonNullable<WireTypes.UpdateTenDlcCampaignData["headers"]>["Idempotency-Key"];
        "If-Match": NonNullable<WireTypes.UpdateTenDlcCampaignData["headers"]>["If-Match"];
    };
};

export const UpdateTenDlcCampaignOutputSchema = GeneratedZod.zTenDlcCampaign;
export type UpdateTenDlcCampaignOutput = z.output<typeof UpdateTenDlcCampaignOutputSchema>;
export const UpdateTenDlcCampaignOutputSchemas: OutputSchemas<UpdateTenDlcCampaignOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zTenDlcCampaign,
    "202": GeneratedZod.zTenDlcCampaign,
}))();

export const UpdateVoiceProfileInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zUpdateVoiceProfileBody,
    path: GeneratedZod.zUpdateVoiceProfilePath.strict(),
}))();
export type UpdateVoiceProfileInput = {
    body: WireTypes.UpdateVoiceProfileData["body"];
    path: NonNullable<WireTypes.UpdateVoiceProfileData["path"]>;
};

export const UpdateVoiceProfileOutputSchema = GeneratedZod.zVoiceProfile;
export type UpdateVoiceProfileOutput = z.output<typeof UpdateVoiceProfileOutputSchema>;
export const UpdateVoiceProfileOutputSchemas: OutputSchemas<UpdateVoiceProfileOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zVoiceProfile,
}))();

export const UpdateVoiceProfileInboundInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zUpdateVoiceProfileInboundBody,
    path: GeneratedZod.zUpdateVoiceProfileInboundPath.strict(),
}))();
export type UpdateVoiceProfileInboundInput = {
    body: WireTypes.UpdateVoiceProfileInboundData["body"];
    path: NonNullable<WireTypes.UpdateVoiceProfileInboundData["path"]>;
};

export const UpdateVoiceProfileInboundOutputSchema = GeneratedZod.zVoiceProfileInboundConfiguration;
export type UpdateVoiceProfileInboundOutput = z.output<typeof UpdateVoiceProfileInboundOutputSchema>;
export const UpdateVoiceProfileInboundOutputSchemas: OutputSchemas<UpdateVoiceProfileInboundOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zVoiceProfileInboundConfiguration,
}))();

export const UpdateVoiceProfileOutboundAuthenticationInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zUpdateVoiceProfileOutboundAuthenticationBody,
    path: GeneratedZod.zUpdateVoiceProfileOutboundAuthenticationPath.strict(),
}))();
export type UpdateVoiceProfileOutboundAuthenticationInput = {
    body: WireTypes.UpdateVoiceProfileOutboundAuthenticationData["body"];
    path: NonNullable<WireTypes.UpdateVoiceProfileOutboundAuthenticationData["path"]>;
};

export const UpdateVoiceProfileOutboundAuthenticationOutputSchema = GeneratedZod.zUpdateVoiceProfileOutboundAuthenticationResponse;
export type UpdateVoiceProfileOutboundAuthenticationOutput = z.output<typeof UpdateVoiceProfileOutboundAuthenticationOutputSchema>;
export const UpdateVoiceProfileOutboundAuthenticationOutputSchemas: OutputSchemas<UpdateVoiceProfileOutboundAuthenticationOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zUpdateVoiceProfileOutboundAuthenticationResponse,
}))();

export const UpdateWebhookDestinationInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zUpdateWebhookDestinationBody,
    path: GeneratedZod.zUpdateWebhookDestinationPath.strict(),
}))();
export type UpdateWebhookDestinationInput = {
    body: WireTypes.UpdateWebhookDestinationData["body"];
    path: NonNullable<WireTypes.UpdateWebhookDestinationData["path"]>;
};

export const UpdateWebhookDestinationOutputSchema = GeneratedZod.zWebhookDestination;
export type UpdateWebhookDestinationOutput = z.output<typeof UpdateWebhookDestinationOutputSchema>;
export const UpdateWebhookDestinationOutputSchemas: OutputSchemas<UpdateWebhookDestinationOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zWebhookDestination,
}))();

export const UploadAttachmentInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zUploadAttachmentBody,
    metadata: z.record(z.string(), z.unknown()).optional(),
    path: GeneratedZod.zUploadAttachmentPath.strict(),
    headers: z.strictObject({
        idempotencyKey: GeneratedZod.zUploadAttachmentHeaders.shape["Idempotency-Key"],
    }).optional(),
}))();
export type UploadAttachmentInput = {
    body: WireTypes.UploadAttachmentData["body"];
    /** JSON the API stores with the file. An empty object sends none. */
    metadata?: { [key: string]: unknown };
    path: NonNullable<WireTypes.UploadAttachmentData["path"]>;
    headers?: {
        idempotencyKey?: NonNullable<WireTypes.UploadAttachmentData["headers"]>["Idempotency-Key"];
    };
};

export const UploadAttachmentOutputSchema = GeneratedZod.zAttachment;
export type UploadAttachmentOutput = z.output<typeof UploadAttachmentOutputSchema>;
export const UploadAttachmentOutputSchemas: OutputSchemas<UploadAttachmentOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zAttachment,
    "201": GeneratedZod.zAttachment,
}))();

export const VerifyTenDlcBrandOtpInputSchema = /* @__PURE__ */ (() => z.strictObject({
    body: GeneratedZod.zVerifyTenDlcBrandOtpBody,
    path: GeneratedZod.zVerifyTenDlcBrandOtpPath.strict(),
    headers: z.strictObject({
        idempotencyKey: GeneratedZod.zVerifyTenDlcBrandOtpHeaders.shape["Idempotency-Key"],
    }).optional(),
}))();
export type VerifyTenDlcBrandOtpInput = {
    body: WireTypes.VerifyTenDlcBrandOtpData["body"];
    path: NonNullable<WireTypes.VerifyTenDlcBrandOtpData["path"]>;
    headers?: {
        idempotencyKey?: NonNullable<WireTypes.VerifyTenDlcBrandOtpData["headers"]>["Idempotency-Key"];
    };
};

export const VerifyTenDlcBrandOtpOutputSchema = GeneratedZod.zTenDlcBrandOtp;
export type VerifyTenDlcBrandOtpOutput = z.output<typeof VerifyTenDlcBrandOtpOutputSchema>;
export const VerifyTenDlcBrandOtpOutputSchemas: OutputSchemas<VerifyTenDlcBrandOtpOutput> = /* @__PURE__ */ (() => ({
    "200": GeneratedZod.zTenDlcBrandOtp,
}))();
