/** An OpenTelemetry `messaging.operation.name` for a `sendMessage`, or `from_parts`. */
export type MessagingOperation =
  | "send"
  | "react"
  | "vote"
  | "mark_read"
  | "delete"
  | "typing"
  | "share_profile"
  | "from_parts";

/**
 * What a `sendMessage` with each content `type` does: `send` for content people
 * read as a message, the action otherwise, and `from_parts` for content that
 * groups other content in `parts`, which takes its operation from them.
 *
 * Generation fails when `sendMessage` accepts a content type missing here, so
 * add the entry with the contract change. A new type that acts on a Message or
 * the Space is never `send`.
 */
export const SEND_CONTENT_OPERATIONS: Readonly<Record<string, MessagingOperation>> = {
  text: "send",
  attachment: "send",
  voice: "send",
  sticker: "send",
  app: "send",
  "location.request": "send",
  poll: "send",
  reaction: "react",
  "poll.vote": "vote",
  "message.read": "mark_read",
  "message.delete": "delete",
  typing: "typing",
  profile: "share_profile",
  group: "from_parts",
};
