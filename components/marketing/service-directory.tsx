import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

export const services = [
  { name:"Uniforms & workwear", slug:"uniforms", photo:"/store/school-green.webp", alt:"D&M school uniform with green trim", copy:"School sets, hospitality uniforms and corporate clothing, cut to your team's sizes.", reference:"https://www.pinterest.com/pinkyclaua/school-in-ghana/" },
  { name:"PPE & reflective clothing", slug:"ppe", photo:"/store/ppe.webp", alt:"High-visibility work vest with reflective bands", copy:"Workwear and reflective garments for site crews. Include your site specifications when you enquire.", reference:"https://www.pinterest.com/carhartt/women-at-work-spring-2026/" },
  { name:"Embroidery", slug:"embroidery", photo:"/branding/embroidery-workshop.webp", alt:"A D&M operator guiding fabric under the needle", copy:"Names, crests and logos stitched onto shirts, caps and uniforms.", reference:"https://www.pinterest.com/cooperhewitt/duro-olowu-selects/" },
  { name:"DTF transfers", slug:"dtf", photo:"/branding/dtf-workshop.webp", alt:"D&M's operator beside a printer and a roll of printed artwork", copy:"Full-colour artwork transferred onto garments, from a small chest mark to a full back print.", reference:"https://www.pinterest.com/transferexpress/heat-presses/" },
  { name:"Fabric printing", slug:"fabric", photo:"/branding/printed-textile.webp", alt:"Textile pattern reference from the Cooper Hewitt collection", copy:"Repeat patterns and custom motifs for fabric. Send the artwork, fabric type and dimensions.", reference:"https://www.pinterest.com/spoonflower/the-riviera-collection/" },
  { name:"Promotional branding", slug:"branding", photo:"/store/caps.webp", alt:"D&M cap samples in red, orange and blue", copy:"Customised caps, printed polos and branded merchandise for campaigns and events.", reference:"https://www.pinterest.com/4imprint/branded-apparel/" },
  { name:"Exercise book printing", slug:"books", photo:"/store/books.webp", alt:"Customisable printed exercise book cover", copy:"Exercise books with your school or organisation on the cover. Specify your page count and quantity.", reference:"https://www.pinterest.com/fieldnotesbrand/field-notes-products/" },
] as const

export function ServiceDirectory() {
  return <div className="dm-service-grid">{services.map(s=><article key={s.slug} id={s.slug} className="dm-service-card">
    <Link className={'dm-service-photo photo-'+s.slug} href={{pathname:"/order",query:{product:s.name}}} aria-label={'Request '+s.name.toLowerCase()}>
      <Image src={s.photo} alt={s.alt} fill sizes="(min-width:1000px) 30vw, (min-width:650px) 46vw, 94vw"/>
    </Link><h2>{s.name}</h2><p>{s.copy}</p><div className="dm-card-links">
      <Link href={{pathname:"/order",query:{product:s.name}}}>Get a quote <ArrowUpRight size={15}/></Link>
      <a href={s.reference} aria-label={s.name+" design reference on Pinterest"}>Design reference <ArrowUpRight size={14}/></a>
    </div></article>)}</div>
}
