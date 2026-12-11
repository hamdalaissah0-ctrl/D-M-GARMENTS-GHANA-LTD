import type { Tables } from "@/types/database"

export const notificationStatusLabels = {
  pending: "Queued",
  retrying: "Awaiting confirmation",
  sent: "Provider accepted",
  failed: "SMS failed",
} satisfies Record<Tables<"notification_events">["status"], string>
