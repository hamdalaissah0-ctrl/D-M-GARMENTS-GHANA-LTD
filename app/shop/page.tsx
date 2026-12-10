import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, Search } from "lucide-react"
import { SiteHeader } from "@/components/layout/site-header"
import { SiteFooter } from "@/components/layout/site-footer"
import { getCompanyProfile } from "@/lib/supabase/queries"
import { createClient } from "@/lib/supabase/server"

export const metadata: Metadata = { title: "Garment catalogue", description: "Explore D&M garments and request a quotation from the Accra workshop." }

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
  const [company, { data, error }] = await Promise.all([
    getCompanyProfile(), query.range((page - 1) * size, page * size),
  ])
  const products = data ?? []
  const pageLink = (n: number) => ({ pathname: "/shop", query: { q: search, page: n } })
  return <>
    <SiteHeader phone={company?.phone_primary} />
    <main className="workshop-shop mx-auto w-full max-w-6xl flex-1 px-5 pb-20 pt-10 sm:px-8 lg:pt-16">
      <div className="mb-6 flex justify-end gap-6 text-sm text-primary underline"><Link href="/account">Track a request</Link><Link href="/cart">Request list</Link></div>
      <header className="grid items-end gap-6 border-b border-foreground/20 pb-7 md:grid-cols-[1fr_20rem]">
        <div>
          <p className="mb-3 text-sm font-medium text-primary">D&amp;M Garments Ghana</p>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">Garment catalogue</h1>
          <p className="mt-4 max-w-lg text-muted-foreground">Browse finished garments for your team. The workshop will quote for your quantity, fabric and branding.</p>
        </div>
        <form action="/shop" role="search" className="flex items-center border-b border-foreground">
          <input name="q" aria-label="Search garments" placeholder="Search garments" maxLength={100} defaultValue={search} className="min-w-0 flex-1 bg-transparent px-2 py-3" />
          <button aria-label="Search catalogue" className="p-3 text-primary"><Search size={20} /></button>
        </form>
      <Link href="/products" className="w-fit text-sm font-semibold underline underline-offset-4">Explore printing, embroidery and branding ↗</Link>
      </header>
      {error ? <p role="alert" className="py-10">The catalogue could not load. <Link href={pageLink(page)} className="underline">Try again</Link> or <Link href="/contact" className="underline">contact the workshop</Link>.</p>
      : products.length === 0 ? <div className="space-y-3 py-12">
        <h2 className="text-2xl font-semibold">{search ? "No matching garments" : "Explore our manufacturing services"}</h2>
        <Link className="text-primary underline" href={search || page > 1 ? "/shop" : "/products"}>{search || page > 1 ? "View all garments" : "Browse services and samples"}</Link>
      </div> : <ul className="garment-rack grid gap-x-8 gap-y-9 py-8 sm:grid-cols-2">{products.slice(0,size).map(product => {
        const photo = product.product_images[0]
        return <li key={product.id}><Link className="group block" href={`/products/${product.categories.slug}/${product.slug}`}>
          {photo && <div className="relative mb-4 aspect-[4/5] overflow-hidden rounded-lg bg-secondary"><Image fill sizes="(min-width:1024px) 32vw, (min-width:640px) 50vw, 100vw" src={photo.storage_path} alt={photo.alt_text || product.name} className="object-cover" /></div>}
          <p className="text-sm text-primary">{product.categories.name}</p>
          <h2 className="mt-1 flex items-start justify-between gap-2 text-xl font-semibold">{product.name}<ArrowUpRight size={20} aria-hidden="true" /></h2>
          {product.short_description && <p className="mt-2 text-sm text-muted-foreground">{product.short_description}</p>}
        </Link></li>
      })}</ul>}
      {!error && <nav aria-label="Catalogue pages" className="flex gap-6 text-primary underline">
        {page > 1 && <Link href={pageLink(page-1)}>Previous page</Link>}
        {products.length > size && <Link href={pageLink(page+1)}>Next page</Link>}
      </nav>}
    </main><SiteFooter company={company} />
  </>
}
