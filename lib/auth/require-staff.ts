import "server-only"
import { createClient } from "@/lib/supabase/server"

export async function requireStaff(adminOnly = false) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error("Sign in to continue.")

  const { data: profile } = await supabase.from("profiles")
    .select("active, role").eq("id", user.id).single()
  if (!profile?.active) throw new Error("An active staff account is required.")
  if (adminOnly && profile.role !== "super_admin" && profile.role !== "admin") {
    throw new Error("Administrator access is required.")
  }
  return { supabase, userId: user.id }
}
