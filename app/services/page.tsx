import { SiteHeader } from "@/components/layout/site-header"
import { SiteFooter } from "@/components/layout/site-footer"
import { ServiceDirectory } from "@/components/marketing/service-directory"
import { getCompanyProfile } from "@/lib/supabase/queries"
export const metadata = { title:"Manufacturing & branding services", description:"Explore D&M's uniforms, PPE, embroidery, DTF transfers, fabric printing, promotional branding and printed exercise books." }
export default async function ServicesPage() {
  const company=await getCompanyProfile()
  return <><SiteHeader/><main className="dm-wrap dm-page"><header className="dm-page-title"><h1>Our services</h1><p>Choose a finish, garment or printed item. Our Accra team will review your artwork, quantities and specifications.</p></header><ServiceDirectory/></main><SiteFooter company={company}/></>
}
