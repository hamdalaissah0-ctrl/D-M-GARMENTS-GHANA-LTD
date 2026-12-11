// RFQ submission entry point. Called directly from the public website with
// the anon key; all privileged work (writing customers/orders, dispatching
// notifications) happens here, server-side, with the service-role key.
// See spec §15 (submission protection / idempotency) and §02.3 (public
// order submission security).

import { createClient } from "jsr:@supabase/supabase-js@2"
import { corsHeaders, handleOptions } from "../_shared/cors.ts"
import { createNotificationProvider } from "../_shared/notifications.ts"
import { verifyTurnstile } from "../_shared/turnstile.ts"
import { checkRateLimit } from "../_shared/rate-limit.ts"

interface OrderItemInput {
  product_id?: string
  product_name?: string
  product_description?: string
  quantity: number
  options?: Record<string, unknown>
}

interface UploadedFileInput {
  storage_path: string
  original_filename: string
  mime_type: string
  size_bytes: number
}

interface SubmitOrderBody {
  idempotency_key: string
  full_name: string
  phone: string
  whatsapp_phone?: string
  email?: string
  company_name?: string
  location?: string
  items: OrderItemInput[]
  customer_description?: string
  preferred_deadline?: string
  delivery_location?: string
  uploaded_files?: UploadedFileInput[]
  turnstile_token?: string
}

const MAX_FILES = 10

const MAX_ITEMS = 20
const MAX_DESCRIPTION_LENGTH = 4000

function isValidBody(body: unknown): body is SubmitOrderBody {
  if (typeof body !== "object" || body === null) return false
  const b = body as Record<string, unknown>

  if (typeof b.idempotency_key !== "string" || b.idempotency_key.length < 8) {
    return false
  }
  if (typeof b.full_name !== "string" || b.full_name.trim().length === 0) {
    return false
  }
  if (typeof b.phone !== "string" || b.phone.trim().length < 6) {
    return false
  }
  if (!Array.isArray(b.items) || b.items.length === 0 || b.items.length > MAX_ITEMS) {
    return false
  }
  for (const item of b.items) {
    if (typeof item !== "object" || item === null) return false
    const i = item as Record<string, unknown>
    if (typeof i.quantity !== "number" || !Number.isSafeInteger(i.quantity) || i.quantity <= 0 || i.quantity > 1_000_000) {
      return false
    }
  }
  if (
    typeof b.customer_description === "string" &&
    b.customer_description.length > MAX_DESCRIPTION_LENGTH
  ) {
    return false
  }
  if (b.uploaded_files !== undefined) {
    if (!Array.isArray(b.uploaded_files) || b.uploaded_files.length > MAX_FILES) {
      return false
    }
    for (const file of b.uploaded_files) {
      if (typeof file !== "object" || file === null) return false
      const f = file as Record<string, unknown>
      if (
        typeof f.storage_path !== "string" ||
        !f.storage_path.startsWith(`pending/${b.idempotency_key}/`) ||
        f.storage_path.includes("..") ||
        typeof f.original_filename !== "string" ||
        typeof f.mime_type !== "string" ||
        typeof f.size_bytes !== "number" || !Number.isSafeInteger(f.size_bytes) ||
        f.size_bytes <= 0 || f.size_bytes > 15 * 1024 * 1024 ||
        !["image/jpeg", "image/png", "image/webp", "application/pdf", "video/mp4"].includes(f.mime_type)
      ) {
        return false
      }
    }
  }

  return true
}

Deno.serve(async (req) => {
  const optionsResponse = handleOptions(req)
  if (optionsResponse) return optionsResponse

  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    })
  }

  let body: unknown
  try {
    body = await req.json()
  } catch {
    return new Response(JSON.stringify({ error: "Invalid JSON body" }), {
      status: 400,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    })
  }

  if (!isValidBody(body)) {
    return new Response(
      JSON.stringify({ error: "Request failed validation" }),
      { status: 422, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    )
  }

  const clientIp = req.headers.get("cf-connecting-ip") ?? req.headers.get("x-forwarded-for")

  const supabase = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
  )

  const rateLimitOk = await checkRateLimit(supabase, `submit-order:${clientIp ?? "unknown"}`, 5, 600)
  if (!rateLimitOk) {
    return new Response(
      JSON.stringify({ error: "Too many requests. Please wait a few minutes and try again." }),
      { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    )
  }

  const turnstileOk = await verifyTurnstile(body.turnstile_token, clientIp)
  if (!turnstileOk) {
    return new Response(
      JSON.stringify({ error: "Verification failed. Please reload and try again." }),
      { status: 403, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    )
  }

  const request = { ...body }
  delete request.turnstile_token
  const { data, error } = await supabase.rpc("submit_workshop_request", { p_request: request })

  if (error) {
    console.error("submit_order_request failed", error)
    return new Response(
      JSON.stringify({ error: "We couldn't submit your request right now." }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    )
  }

  const result = Array.isArray(data) ? data[0] : data

  // Best-effort SMS notify — failure here must never fail the order itself.
  try {
    const { data: pending, error: queueError } = await supabase
      .from("notification_events")
      .select("id, recipient, payload, attempt_count, created_at")
      .eq("channel", "sms")
      .eq("template", "new_order_internal")
      .eq("order_id", result.order_id)
      .eq("status", "pending")

    if (queueError) throw queueError
    if (pending && pending.length > 0) {
      const { data: savedOrder, error: orderError } = await supabase.from("orders")
        .select("customers(phone), order_items(quantity)").eq("id", result.order_id).single()
      if (orderError) throw orderError
      const customer = Array.isArray(savedOrder.customers) ? savedOrder.customers[0] : savedOrder.customers
      const units = savedOrder.order_items.reduce((total: number, item: { quantity: number }) => total + item.quantity, 0)
      const provider = createNotificationProvider()
      for (const event of pending) {
        const payload = event.payload as { order_number?: string; customer_name?: string }
        const message = `NEW D&M ORDER\nOrder: ${payload.order_number}\nCustomer: ${payload.customer_name}\nPhone: ${customer?.phone ?? "See order details"}\nItems: ${savedOrder.order_items.length} lines, ${units} units\nSubmitted: ${event.created_at}`

        const { data: claimed, error: claimError } = await supabase.from("notification_events")
          .update({ status: "retrying", attempt_count: event.attempt_count + 1, last_attempt_at: new Date().toISOString() })
          .eq("id", event.id).eq("status", "pending").select("id").maybeSingle()
        if (claimError) throw claimError
        if (!claimed) continue
        const result2 = await provider.sendSMS(event.recipient, message)

        const { error: recordError } = await supabase
          .from("notification_events")
          .update({
            status: result2.ok ? "sent" : "failed",
            provider_message_id: result2.ok ? result2.providerMessageId ?? null : null,
            last_attempt_at: new Date().toISOString(),
            error_message: result2.ok ? null : result2.error,
          })
          .eq("id", event.id)
        if (recordError) throw recordError
      }
    }
  } catch (notifyErr) {
    console.error("notification dispatch failed", notifyErr)
  }

  return new Response(
    JSON.stringify({
      order_id: result.order_id,
      order_number: result.order_number,
    }),
    { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
  )
})
