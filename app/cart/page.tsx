import type { Metadata } from "next"
import { PageShell } from "@/components/marketing/page-shell"
import { getCompanyProfile } from "@/lib/supabase/queries"
import { RequestBasket } from "@/components/store/basket"

export const metadata: Metadata = { title: "Your request list", robots: { index: false } }

export default async function Page() {
  return <PageShell company={await getCompanyProfile()} title="Your request list" description="Review the garments and quantities you want D&M to quote.">
    <RequestBasket />
  </PageShell>
}
