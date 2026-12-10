import type { Metadata } from "next"
import Image from "next/image"
import { productPhoto } from "@/lib/product-photo"
import Link from "next/link"
import { ArrowUpRight, Search } from "lucide-react"
import { SiteHeader } from "@/components/layout/site-header"
import { SiteFooter } from "@/components/layout/site-footer"
import { getCompanyProfile, getPublishedCategories } from "@/lib/supabase/queries"
import { createClient } from "@/lib/supabase/server"

export const metadata: Metadata = { title: "Shop", description: "Explore D&M garments and request a quotation from the Accra workshop." }

export default async function ShopPage({ searchParams }: {
  searchParams: Promise<{ q?: string; page?: string }>
}) {
  const params = await searchParams
  const search = typeof params.q === "string" ? params.q.trim().slice(0, 100) : ""
  const page = Math.max(1, Math.min(10000, Number.parseInt(params.page ?? "1", 10) || 1))
  const size = 12
  const supabase = await createClient()
  let query = supabase.from("products")
    .select("id, name, slug, short_description, categories!inner(name,slug,status), product_images(storage_path,alt_text,sort_order)")
    .eq("status", "active").eq("categories.status", "published")
    .order("sort_order").order("id").order("sort_order", { referencedTable: "product_images" })
    .limit(1, { referencedTable: "product_images" })
  if (search) query = query.ilike("name", "%" + search.replace(/[\\%_]/g, "\\$&") + "%")
  const [company, collections, { data, error }] = await Promise.all([
    getCompanyProfile(), getPublishedCategories(), query.range((page - 1) * size, page * size),
  ])
  const products = data ?? []
  const pageLink = (n: number) => ({ pathname: "/shop", query: { q: search, page: n } })
  return <>
    <SiteHeader phone={company?.phone_primary} />
    <main className="dm-wrap dm-page">
      <header className="dm-page-title"><h1>Shop</h1><p>Choose garments for your team and send an order request. We confirm fabric, quantities and pricing with you before production.</p></header>
      <div className="dm-shop-tools"><form action="/shop" role="search">
        <input name="q" aria-label="Search garments" placeholder="Search garments" maxLength={100} defaultValue={search}/>
        <button aria-label="Search shop"><Search size={19}/></button></form>
        <Link href="/cart">View order bag <ArrowUpRight size={16}/></Link></div>
      {error ? <p role="alert" className="py-10">The shop could not load. <Link href={pageLink(page)} className="underline">Try again</Link> or <Link href="/contact" className="underline">contact the workshop</Link>.</p>
      : products.length === 0 ? <div className="space-y-3 py-12">
        <h2 className="text-2xl font-semibold">{search ? "No matching garments" : "Explore our manufacturing services"}</h2>
        <Link className="text-primary underline" href={search || page > 1 ? "/shop" : "/services"}>{search || page > 1 ? "View all garments" : "Browse services and samples"}</Link>
      </div> : <ul className="dm-products">{products.slice(0,size).map(product => {
        const photo = product.product_images[0]
        return <li key={product.id}><Link className="group block" href={`/products/${product.categories.slug}/${product.slug}`}>
          {photo && <div className="dm-product-picture"><Image fill sizes="(min-width:1024px) 32vw, (min-width:640px) 50vw, 100vw" src={productPhoto(photo.storage_path)} alt={photo.alt_text || product.name} className="object-contain" /></div>}
          <p className="text-sm text-primary">{product.categories.name}</p>
          <h2 className="mt-1 flex items-start justify-between gap-2 text-xl font-semibold">{product.name}<ArrowUpRight size={20} aria-hidden="true" /></h2>
          {product.short_description && <p className="mt-2 text-sm text-muted-foreground">{product.short_description}</p>}
        </Link></li>
      })}</ul>}
      {!error && <nav aria-label="Shop pages" className="flex gap-6 text-primary underline">
        {page > 1 && <Link href={pageLink(page-1)}>Previous page</Link>}
        {products.length > size && <Link href={pageLink(page+1)}>Next page</Link>}
      </nav>}
      {!search && collections.length > 0 && <section aria-label="Collections" className="dm-collections"><h2>Browse by collection</h2><div>{collections.map(c=><Link key={c.id} href={"/products/"+c.slug}>{c.name}<ArrowUpRight size={16}/></Link>)}</div></section>}
    </main><SiteFooter company={company} />
  </>
}
