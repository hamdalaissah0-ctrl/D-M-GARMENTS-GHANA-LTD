import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

const media = "https://otscslkmvhunzlxfrqse.supabase.co/storage/v1/object/public/media/categories"

const services = [
  ["Uniforms & workwear", "School sets, hospitality uniforms and clothing for staff. Share the roles, sizes and colours you need.", media + "/school-uniforms.png"],
  ["PPE & reflective clothing", "Request reflective garments for your crew. Include site requirements and any applicable standards in your brief.", media + "/reflective-uniforms.png"],
  ["Embroidery", "Add a stitched name, crest or logo to uniforms and caps. Share your artwork and preferred placement.", "/branding/embroidery-workshop.webp"],
  ["DTF transfers", "Print full-colour artwork on T-shirts, polos and other garments. Include the print size and quantity.", "/branding/dtf-workshop.webp"],
  ["Fabric printing", "Bring a repeat pattern or custom motif. Tell us the fabric, dimensions and finished use.", "/branding/printed-textile.webp"],
  ["Promotional branding", "Request branded caps, merchandise or UV printing. Include the item, artwork and event date.", media + "/customized-caps.png"],
  ["Exercise book printing", "Request branded exercise books for a school or organisation. Specify cover artwork, page count and quantity.", media + "/exercise-books.png"],
] as const

export function ServiceDirectory() {
  return <section className="service-directory" aria-labelledby="workshop-services">
    <header><p className="workshop-kicker">Workshop services</p><h2 id="workshop-services">What do you<br /><em>have in mind?</em></h2></header>
    <div className="service-register">{services.map(([name, brief, photo]) =>
      <details key={name} name="workshop-service">
        <summary>{name}<span aria-hidden="true">+</span></summary>
        <div className="service-brief">{photo && <Image src={photo} width={168} height={125} alt="" className="service-photo" sizes="168px" />}<p>{brief}</p>
          {name === "Fabric printing" && <a className="swatch-credit" href="https://www.pinterest.com/cooperhewitt/duro-olowu-selects/">Pattern reference · Cooper Hewitt, Duro Olowu Selects ↗</a>}
          <Link href={{ pathname: "/order", query: { product: name } }}>Request {name.toLowerCase()} <ArrowUpRight size={16} /></Link>
          {name === "Embroidery" && <figure className="stitch-reference">
            <Image src="/branding/embroidered-sampler.webp" alt="Embroidered floral border and central figure from the Cooper Hewitt collection" width={116} height={98} />
            <figcaption><a href="https://www.pinterest.com/cooperhewitt/duro-olowu-selects/">Stitch reference · Cooper Hewitt ↗</a></figcaption>
          </figure>}
        </div>
      </details>
    )}</div>
  </section>
}
