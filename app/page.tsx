import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { SchoolwearGallery } from "@/components/marketing/schoolwear-gallery"
import { ShopBanner, ShopCollection } from "@/components/store/shop-collection"
import { shopProducts } from "@/lib/shop-catalogue"
import Hero from "@/components/template/Hero"
import { SiteHeader } from "@/components/layout/site-header"
import { SiteFooter } from "@/components/layout/site-footer"
import { getCompanyProfile } from "@/lib/supabase/queries"
import { services, serviceSamples } from "@/lib/service-catalogue"

export default async function HomePage() {
  const [company, featured] = await Promise.all([getCompanyProfile(), shopProducts("", 1, 6, true)])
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
        <section className="dm-wrap dm-production" aria-label="Garment production">
          <Image src="/branding/production-easy.webp" width={740} height={792} alt="We Make Garment Production easy! D&amp;M Garment" />
          <div>{company?.no_moq && <article><h2>No Minimum Order</h2><p>Order one garment or outfit your whole team.</p></article>}
          <article><h2>Full Customisation In-House</h2><p>Embroidery, DTF printing and branding handled under one roof.</p><Link href="/order">Send your design <ArrowUpRight size={16}/></Link></article></div>
        </section>
        <section id="services" aria-labelledby="services-title" className="dm-wrap dm-home-services">
          <div className="dm-section-intro"><h2 id="services-title">Manufacturing &amp; branding services</h2><p>Choose the garment, print or finish you need. Each service has its own project enquiry form.</p>
            <Link href="/services" className="dm-text-link">View services <ArrowRight size={16}/></Link></div>
          <div className="dm-index">{services.map(s=><Link key={s.slug} href={"/services/"+s.slug}><Image src={serviceSamples(s.slug)[0].src} alt="" width={72} height={56}/><span>{s.name}</span><ArrowUpRight size={19}/></Link>)}</div>
        </section>
        <section className="dm-wrap dm-home-shop" id="shop"><ShopBanner home />
          {featured.data?.length ? <ShopCollection products={featured.data.slice(0,6)} /> : null}
        </section>
        <section className="dm-shop-band" id="school-uniforms"><div className="dm-wrap dm-shop-feature">
          <SchoolwearGallery />
          <div><h2>School uniforms</h2><p>Browse school shirts and matching shorts. Select a style and quantity, and our team will confirm the details with you.</p>
          <Link className="dm-action" href="/shop">Browse the shop <ArrowRight size={17}/></Link></div>
        </div></section>
        <section className="dm-wrap dm-contact-line"><div><h2>Planning a custom order?</h2><p>{company?.no_moq ? "No minimum order quantity. " : ""}Send your design, sizes and preferred deadline.</p></div><Link className="dm-action" href="/order">Request a quote <ArrowUpRight size={16}/></Link></section>
      </main><SiteFooter company={company}/></>
  )
}
