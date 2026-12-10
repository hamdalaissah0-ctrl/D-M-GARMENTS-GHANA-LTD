"use server"

import { revalidatePath } from "next/cache"
import { requireStaff } from "@/lib/auth/require-staff"

export async function setContactHandled(id: string, handled: boolean) {
  const { supabase, userId } = await requireStaff()
  const { error } = await supabase
    .from("contact_submissions")
    .update({ handled, handled_by: handled ? userId : null })
    .eq("id", id)
  if (error) throw new Error(error.message)
  revalidatePath("/admin/messages")
  revalidatePath("/admin")
}
