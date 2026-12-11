import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

export default function Hero() {
  return (
    <section className="dm-masthead" aria-labelledby="company-name">
      <div className="dm-masthead-inner">
        <div className="dm-masthead-copy">
          <h1 id="company-name">D&amp;M Garments <span>Ghana Ltd.</span></h1>
          <p>We design and manufacture uniforms for schools, businesses and site crews. Our workshop also handles embroidery, textile printing and branded merchandise.</p>
          <a href="#services" className="dm-masthead-link">Explore our services <span aria-hidden="true">↓</span></a>
        </div>
        <Link href="/portfolio" className="dm-workshop-cover">
          <Image src="/branding/embroidery-workshop.webp" alt="The garment team at work in the D&M workshop" fill priority sizes="(min-width: 761px) 54vw, 100vw" />
          <span>View our work <ArrowUpRight size={18} /></span>
        </Link>
      </div>
    </section>
  )
}
