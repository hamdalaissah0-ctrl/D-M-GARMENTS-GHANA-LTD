import Link from "next/link"
import type { CompanyProfile } from "@/lib/supabase/queries"
import { LogoMark } from "./logo-mark"

export function SiteFooter({company}:{company:CompanyProfile|null}) {
  return <footer className="dm-footer"><div className="dm-wrap">
    <div className="dm-footer-grid"><div><Link className="dm-brand" href="/"><LogoMark alt=""/><span>D&amp;M Garments</span></Link>
    <p>Garment manufacturing, textile printing and branding in Accra, Ghana.</p></div>
    <nav aria-label="Company links"><h2>Company</h2><Link href="/about">About us</Link><Link href="/services">Our services</Link><Link href="/portfolio">Portfolio</Link><Link href="/contact">Contact our team</Link></nav>
    <nav aria-label="Customer links"><h2>Orders</h2><Link href="/shop">Visit the shop</Link><Link href="/order">Request a quote</Link><Link href="/track">Track Your Order</Link><Link href="/faq">FAQs</Link></nav>
    <div><h2>Visit the workshop</h2>{company?.address && <p>{company.address}</p>}{company?.phone_primary && <a href={'tel:'+company.phone_primary}>{company.phone_primary}</a>}{company?.email && <a href={'mailto:'+company.email}>{company.email}</a>}</div></div>
    <div className="dm-footer-end"><span>© {new Date().getFullYear()} D&amp;M Garments Ghana Limited</span><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><Link href="/auth/login">Staff login</Link></div>
  </div></footer>
}
