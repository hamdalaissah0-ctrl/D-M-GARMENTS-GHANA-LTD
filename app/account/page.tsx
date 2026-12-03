import type { Metadata } from "next"
import { PageShell } from "@/components/marketing/page-shell"
import { getCompanyProfile } from "@/lib/supabase/queries"
import { TrackOrderForm } from "@/components/order/track-order-form"

export const metadata: Metadata = { title: "Customer order desk", robots: { index: false } }

export default async function Page() {
  return <PageShell company={await getCompanyProfile()} title="Customer order desk" description="Use your request number and phone number to see the latest workshop update.">
    <div className="mx-auto max-w-xl"><TrackOrderForm /></div>
  </PageShell>
}
