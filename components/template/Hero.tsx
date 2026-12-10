import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ArrowUpRight } from "lucide-react"

export default function Hero() {
  return <section className="dm-hero dm-wrap">
    <div className="dm-hero-heading"><h1>Uniforms and branding,<br/>made in Accra.</h1>
      <div><p>We manufacture team uniforms, print fabrics and put your identity on the things people wear and use.</p>
        <Link className="dm-action" href="/services">Explore our services <ArrowRight size={17}/></Link></div>
    </div>
    <div className="dm-hero-media">
      <Link href="/services#embroidery" className="dm-hero-main"><Image src="/branding/embroidery-workshop.webp" alt="D&M's garment team at work in Accra" fill priority sizes="(min-width:760px) 63vw, 100vw"/><span>Inside the workshop <ArrowUpRight size={18}/></span></Link>
      <Link href="/services#dtf" className="dm-hero-side"><Image src="/branding/dtf-workshop.webp" alt="D&M's printing specialist beside a textile printer" fill sizes="(min-width:760px) 33vw, 36vw"/><span>Print &amp; finishing <ArrowUpRight size={18}/></span></Link>
    </div>
  </section>
}
