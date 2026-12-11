import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import Hero from "@/components/template/Hero"
import { SiteHeader } from "@/components/layout/site-header"
import { SiteFooter } from "@/components/layout/site-footer"
import { getCompanyProfile } from "@/lib/supabase/queries"
import { services } from "@/components/marketing/service-directory"

export default async function HomePage() {
  const company=await getCompanyProfile()
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company?.company_name ?? "D&M Garments Ghana Limited",
    url: siteUrl,
    logo: "https://otscslkmvhunzlxfrqse.supabase.co/storage/v1/object/public/media/branding/dm-logo.png",
    ...(company?.address ? { address: { "@type": "PostalAddress", streetAddress: company.address } } : {}),
    ...(company?.phone_primary ? { telephone: company.phone_primary } : {}),
    ...(company?.email ? { email: company.email } : {}),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c") }}
      />
      <SiteHeader />
      <main><Hero/>
        <section id="services" aria-labelledby="services-title" className="dm-wrap dm-home-services">
          <div className="dm-section-intro"><h2 id="services-title">Manufacturing &amp; branding services</h2><p>Choose the garment, print or finish you need. Each service has its own project enquiry form.</p>
            <Link href="/services" className="dm-text-link">View services <ArrowRight size={16}/></Link></div>
          <div className="dm-index">{services.map(s=><Link key={s.slug} href={"/services#"+s.slug}><Image src={s.photo} alt="" width={72} height={56}/><span>{s.name}</span><ArrowUpRight size={19}/></Link>)}</div>
        </section>
        <section className="dm-shop-band"><div className="dm-wrap dm-shop-feature">
          <div className="dm-feature-img"><Image src="/store/schoolwear-editorial.webp" alt="Schoolwear design mock-up of a white shirt with green piping and matching green shorts" fill sizes="(min-width:760px) 50vw, 100vw"/></div>
          <div><h2>School uniforms</h2><p>Browse school shirts and matching shorts. Select a style and quantity, and our team will confirm the details with you.</p>
          <Link className="dm-action" href="/shop">Browse the shop <ArrowRight size={17}/></Link></div>
        </div></section>
        <section className="dm-wrap dm-contact-line"><div><h2>Planning a custom order?</h2><p>{company?.no_moq ? "No minimum order quantity. " : ""}Send your design, sizes and preferred deadline.</p></div><Link className="dm-action" href="/order">Request a quote <ArrowUpRight size={16}/></Link></section>
      </main><SiteFooter company={company}/></>
  )
}
