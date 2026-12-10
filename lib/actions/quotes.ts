"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { requireStaff } from "@/lib/auth/require-staff"

export interface QuoteItemInput {
  description: string
  quantity: number
  unit_price: number
}

export async function createQuote(
  orderId: string,
  items: QuoteItemInput[],
  validityDays: number,
  notes: string | null
) {
  const { supabase } = await requireStaff()
  const { data: quoteId, error } = await supabase.rpc("create_staff_quote", {
    p_order: orderId, p_items: items.map(item => ({ ...item })), p_validity: validityDays, p_notes: notes,
  })
  if (error || !quoteId) throw new Error(error?.message ?? "Could not create quotation.")

  revalidatePath(`/admin/orders/${orderId}`)
  revalidatePath("/admin/quotes")
  redirect(`/admin/quotes/${quoteId}`)
}

export async function updateQuoteStatus(quoteId: string, status: "draft" | "sent" | "accepted" | "rejected" | "expired") {
  const { supabase } = await requireStaff()
  const { data: orderId, error } = await supabase.rpc("change_staff_quote_status", {
    p_quote: quoteId, p_status: status,
  })
  if (error) throw new Error(error.message)
  revalidatePath(`/admin/orders/${orderId}`)
  revalidatePath("/admin/orders")
  revalidatePath(`/admin/quotes/${quoteId}`)
  revalidatePath("/admin/quotes")
}
