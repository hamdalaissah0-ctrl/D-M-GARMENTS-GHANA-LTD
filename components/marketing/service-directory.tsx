import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import { services } from "@/lib/service-catalogue"

const covers = {
  uniforms: "/store/teamwear/school-green-cover.webp",
  ppe: "/store/teamwear/reflective.webp",
  books: "/store/teamwear/books-cover.webp",
  embroidery: "/service-covers/embroidery.webp",
  dtf: "/service-covers/dtf.webp",
  fabric: "/service-covers/fabric.webp",
  branding: "/service-covers/branding.webp",
}

export function ServiceDirectory() {
  return <div className="dm-service-grid">{services.map(s=><article key={s.slug} id={s.slug} className="dm-service-card">
    <Link className="dm-service-flyer" href={"/services/"+s.slug} aria-label={"Explore "+s.name.toLowerCase()}>
      <Image src={covers[s.slug]} alt={s.name + " campaign cover"} width={540} height={540} sizes="(min-width:1000px) 30vw, (min-width:650px) 46vw, 94vw"/>
    </Link><h2>{s.name}</h2><p>{s.copy}</p><div className="dm-card-links">
      <Link aria-label={"Request "+s.name.toLowerCase()} href={{pathname:"/order",query:{product:s.name}}}>Get a quote <ArrowUpRight size={15}/></Link>
      <Link href={"/services/"+s.slug}>View samples <ArrowUpRight size={14}/></Link>
    </div></article>)}</div>
}
