"use server"

import { revalidatePath } from "next/cache"
import { createAdminClient } from "@/lib/supabase/admin"
import { requireStaff } from "@/lib/auth/require-staff"
import type { Database } from "@/types/database"

type StaffRole = Database["public"]["Enums"]["staff_role"]

function generateTempPassword(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(18))
  return btoa(String.fromCharCode(...bytes)).replace(/[+/=]/g, "").slice(0, 16)
}

export async function inviteStaff(fullName: string, email: string, role: StaffRole) {
  await requireStaff(true)
  const admin = createAdminClient()

  const tempPassword = generateTempPassword()

  const { data: created, error: createError } = await admin.auth.admin.createUser({
    email,
    password: tempPassword,
    email_confirm: true,
  })

  if (createError || !created.user) {
    throw new Error(createError?.message ?? "Failed to create staff account")
  }

  const { error: profileError } = await admin.from("profiles").insert({
    id: created.user.id,
    full_name: fullName,
    role,
    active: true,
  })

  if (profileError) {
    await admin.auth.admin.deleteUser(created.user.id)
    throw new Error(profileError.message)
  }

  revalidatePath("/admin/staff")
  return { email, tempPassword }
}

export async function updateStaffRole(staffId: string, role: StaffRole) {
  const { supabase } = await requireStaff(true)
  const { error } = await supabase.from("profiles").update({ role }).eq("id", staffId)
  if (error) throw new Error(error.message)
  revalidatePath("/admin/staff")
}

export async function toggleStaffActive(staffId: string, active: boolean) {
  const { supabase } = await requireStaff(true)
  const { error } = await supabase.from("profiles").update({ active }).eq("id", staffId)
  if (error) throw new Error(error.message)
  revalidatePath("/admin/staff")
}
