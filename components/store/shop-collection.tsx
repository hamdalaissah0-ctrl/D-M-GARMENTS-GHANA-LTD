import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import type { ShopProduct } from "@/lib/shop-catalogue"
import { productPhoto } from "@/lib/product-photo"
import { AddToRequest } from "./basket"

const covers: Record<string, string> = {
  "printed-polo": "polo-cover",
  "branded-cap": "cap-cover",
  "school-exercise-book": "books-cover",
  "nurse-scrub-set": "scrubs-flyer",
  "bib-apron": "apron-flyer",
  "school-pe-kit": "pe-cover",
  "reflective-work-uniform": "reflective",
  "school-shirt-shorts-green-trim": "school-green-cover",
  "school-shirt-shorts-navy-trim": "school-navy-cover",
}

export function ShopBanner({ home = false }: { home?: boolean }) {
  const Heading = home ? "h2" : "h1"
  return <header className="dm-shop-cover">
    <div><Heading>D&amp;M Shop</Heading><p>Uniforms for the classroom, clinic, kitchen and worksite. Choose your garments and quantities. Our team will confirm your order.</p></div>
    {home && <Link href="/shop">Shop all uniforms <ArrowUpRight size={18}/></Link>}
  </header>
}

export function ShopCollection({ products }: { products: ShopProduct[] }) {
  return <ul className="dm-market-grid">{products.map(product => {
    const photo = product.product_images[0]
    const cover = covers[product.slug]
    const src = cover ? "/store/teamwear/" + cover + ".webp" : photo && productPhoto(photo.storage_path)
    return <li key={product.id}>
      <Link href={'/products/' + product.categories.slug + '/' + product.slug} className="dm-market-link">
        {src && <Image src={src} width={640} height={640} sizes="(min-width:1000px) 30vw, 47vw" alt={product.name + " collection"} />}
        <strong className="dm-list-price">{product.short_description?.startsWith("GH₵") ? product.short_description : "Contact us for price"}</strong><h3>{product.name}</h3><span>{product.categories.name}</span>
      </Link>
      <AddToRequest id={product.id} name={product.name} compact />
    </li>
  })}</ul>
}
