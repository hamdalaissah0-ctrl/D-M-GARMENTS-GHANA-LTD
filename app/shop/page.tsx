import type { Metadata } from "next"
import { shopProducts } from "@/lib/shop-catalogue"
import { ShopBanner, ShopCollection } from "@/components/store/shop-collection"
import Link from "next/link"
import { ArrowUpRight, Search } from "lucide-react"
import { SiteHeader } from "@/components/layout/site-header"
import { SiteFooter } from "@/components/layout/site-footer"
import { getCompanyProfile, getPublishedCategories } from "@/lib/supabase/queries"

export const metadata: Metadata = { title: "Shop", description: "Explore D&M garments and request a quotation from the Accra workshop." }

export default async function ShopPage({ searchParams }: {
  searchParams: Promise<{ q?: string; page?: string }>
}) {
  const params = await searchParams
  const search = typeof params.q === "string" ? params.q.trim().slice(0, 100) : ""
  const page = Math.max(1, Math.min(10000, Number.parseInt(params.page ?? "1", 10) || 1))
  const size = 12
  const [company, collections, { data, error }] = await Promise.all([
    getCompanyProfile(), getPublishedCategories(), shopProducts(search, page, size),
  ])
  const products = data ?? []
  const pageLink = (n: number) => ({ pathname: "/shop", query: { q: search, page: n } })
  return <>
    <SiteHeader phone={company?.phone_primary} />
    <main className="dm-wrap dm-page">
      <ShopBanner />
      <div className="dm-shop-tools"><form action="/shop" role="search">
        <input name="q" aria-label="Search garments" placeholder="Search garments" maxLength={100} defaultValue={search}/>
        <button aria-label="Search shop"><Search size={19}/></button></form>
        <Link href="/cart">View order bag <ArrowUpRight size={16}/></Link></div>
      {error ? <p role="alert" className="py-10">The shop could not load. <Link href={pageLink(page)} className="underline">Try again</Link> or <Link href="/contact" className="underline">contact the workshop</Link>.</p>
      : products.length === 0 ? <div className="space-y-3 py-12">
        <h2 className="text-2xl font-semibold">{search ? "No matching garments" : "Explore our manufacturing services"}</h2>
        <Link className="text-primary underline" href={search || page > 1 ? "/shop" : "/services"}>{search || page > 1 ? "View all garments" : "Browse services and samples"}</Link>
      </div> : <ShopCollection products={products.slice(0,size)} />}
      {!error && <nav aria-label="Shop pages" className="flex gap-6 text-primary underline">
        {page > 1 && <Link href={pageLink(page-1)}>Previous page</Link>}
        {products.length > size && <Link href={pageLink(page+1)}>Next page</Link>}
      </nav>}
      {!search && collections.length > 0 && <section aria-label="Collections" className="dm-collections"><h2>Browse by collection</h2><div>{collections.map(c=><Link key={c.id} href={"/products/"+c.slug}>{c.name}<ArrowUpRight size={16}/></Link>)}</div></section>}
    </main><SiteFooter company={company} />
  </>
}
