// Requires operations: sendMessage
export const PROJECT_ID = "pho_prj_00000000000000000000000001";
export const SPACE_ID = "pho_spc_00000000000000000000000001";
export const SENDER_ID = "pho_usr_00000000000000000000000001";
export const MESSAGE_ID = "pho_msg_00000000000000000000000001";

export const SEND_INPUT = {
  path: { id: PROJECT_ID },
  headers: { idempotencyKey: "send-telemetry-test" },
  body: {
    spaceId: SPACE_ID,
    senderId: SENDER_ID,
    content: { type: "text" as const, format: "plain" as const, text: "Hello" },
  },
};

export function sentMessageResponse(id = MESSAGE_ID): Response {
  return Response.json(
    {
      content: { format: "plain", text: "Hello", type: "text" },
      createdAt: "2026-01-01T00:00:00.000Z",
      deletedAt: null,
      id,
      metadata: {},
      platform: "whatsapp",
      projectId: PROJECT_ID,
      sentBy: {
        details: {
          resourceId: "pho_res_00000000000000000000000001",
          type: "dedicated",
        },
        handle: "+14155550123",
        id: SENDER_ID,
        kind: "agent",
        metadata: {},
        platform: "whatsapp",
        projectId: PROJECT_ID,
      },
      space: {
        details: {},
        id: SPACE_ID,
        kind: "direct",
        metadata: {},
        participantIds: [SENDER_ID, "pho_usr_00000000000000000000000002"],
        platform: "whatsapp",
        projectId: PROJECT_ID,
      },
      status: "dispatched",
      timestamps: { dispatchedAt: "2026-01-01T00:00:00.000Z" },
      updatedAt: "2026-01-01T00:00:00.000Z",
    },
    { status: 202, headers: { "x-request-id": "req_send_1" } },
  );
}
