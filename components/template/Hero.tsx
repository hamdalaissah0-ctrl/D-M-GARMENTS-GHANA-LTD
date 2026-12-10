import Image from "next/image"
import Link from "next/link"
import { ArrowDownRight, ArrowUpRight } from "lucide-react"
import type { CompanyProfile } from "@/lib/supabase/queries"

export default function Hero({ company }: { company: CompanyProfile | null }) {
  const phone = company?.whatsapp_number?.replace(/[^0-9]/g, "")
  return <section className="workshop-hero">
    <div className="workshop-spread">
      <div className="workshop-intro">
        <p className="workshop-kicker">D&amp;M Garments Ghana Limited</p>
        <h1>Uniforms, print<br />&amp; <em>embroidery.</em></h1>
        <p className="workshop-summary">Outfit your team, print your fabric or put your mark on caps and merchandise. Made to order in Accra.</p>
        <div className="workshop-actions">
          <Link href="/order">Request a quote <ArrowUpRight size={18} /></Link>
          <Link href="/shop">Browse garments <ArrowDownRight size={17} /></Link>
        </div>
        <div className="workshop-contact">
          {company?.no_moq && <span>No minimum order quantity</span>}
          {phone && <a href={`https://wa.me/${phone}`}>WhatsApp our team ↗</a>}
        </div>
      </div>
      <div className="workshop-plates">
        <figure className="workshop-print">
          <Image src="/branding/dtf-workshop.webp" alt="D&M team member operating the garment printer" fill priority sizes="(min-width: 1050px) 31vw, 62vw" />
          <figcaption>DTF printing</figcaption>
        </figure>
        <figure className="workshop-thread">
          <Image src="/branding/embroidery-workshop.webp" alt="D&M team member at the embroidery station" fill sizes="(min-width: 1050px) 18vw, 34vw" />
          <figcaption>Machine embroidery</figcaption>
        </figure>
      </div>
    </div>
  </section>
}
