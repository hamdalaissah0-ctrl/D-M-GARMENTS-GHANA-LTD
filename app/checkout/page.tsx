import type { Metadata } from "next"
import { PageShell } from "@/components/marketing/page-shell"
import { getCompanyProfile } from "@/lib/supabase/queries"
import { RequestBasket } from "@/components/store/basket"

export const metadata: Metadata = { title: "Order details", robots: { index: false } }

export default async function Page() {
  return <PageShell company={await getCompanyProfile()} title="Order details" description="Add sizes, branding and your contact details. D&M will follow up with a quotation. No payment is required.">
    <RequestBasket checkout />
  </PageShell>
}
