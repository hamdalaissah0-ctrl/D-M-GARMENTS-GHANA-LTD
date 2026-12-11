import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import { services, serviceSamples } from "@/lib/service-catalogue"

export function ServiceDirectory() {
  return <div className="dm-service-grid">{services.map(s=><article key={s.slug} id={s.slug} className="dm-service-card">
    <Link className="dm-service-flyer" href={"/services/"+s.slug} aria-label={"Explore "+s.name.toLowerCase()}>
      <h2>{s.name}</h2>
      <span className={'dm-service-photo photo-'+s.slug}><Image src={serviceSamples(s.slug)[0].src} alt={serviceSamples(s.slug)[0].caption} fill sizes="(min-width:1000px) 30vw, (min-width:650px) 46vw, 94vw"/></span>
      <span className="dm-service-price">Contact us for price <ArrowUpRight size={16} /></span>
    </Link><p>{s.copy}</p><div className="dm-card-links">
      <Link aria-label={"Request "+s.name.toLowerCase()} href={{pathname:"/order",query:{product:s.name}}}>Get a quote <ArrowUpRight size={15}/></Link>
      <Link href={"/services/"+s.slug}>View samples <ArrowUpRight size={14}/></Link>
    </div></article>)}</div>
}
