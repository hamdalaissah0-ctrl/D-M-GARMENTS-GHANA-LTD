import type { Metadata } from "next"
import Link from "next/link"
import { Search, ShoppingBag } from "lucide-react"
import { shopProducts } from "@/lib/shop-catalogue"
import { ShopCollection } from "@/components/store/shop-collection"
import { SiteHeader } from "@/components/layout/site-header"
import { SiteFooter } from "@/components/layout/site-footer"
import { getCompanyProfile, getPublishedCategories } from "@/lib/supabase/queries"

export const metadata: Metadata = { title: "Shop", description: "Order D&M uniforms, workwear and branded products." }
type Params = { q?: string; category?: string; pricing?: string; sort?: string; page?: string }
export default async function ShopPage({searchParams}: {searchParams: Promise<Params>}) {
  const input = await searchParams
  const string = (value: unknown) => typeof value === "string" ? value.trim().slice(0,100) : ""
  const q = string(input.q), category = string(input.category), pricing = string(input.pricing), sort = string(input.sort)
  const page = Math.max(1, Math.min(10000, parseInt(string(input.page), 10) || 1))
  const size = 12
  const [company, categories, result] = await Promise.all([getCompanyProfile(), getPublishedCategories(), shopProducts(q,page,size,false,{category,pricing,sort})])
  const selected = categories.find(c=>c.slug===category)
  const href = (changes: Params) => ({pathname:"/shop",query:Object.fromEntries(Object.entries({q,category,pricing,sort,...changes}).filter(([,value])=>value))})
  return <><SiteHeader phone={company?.phone_primary}/><main className="dm-shop-market"><div className="dm-wrap">
    <nav className="dm-crumb" aria-label="Breadcrumb"><Link href="/">Home</Link> / Shop {selected && " / "+selected.name}</nav>
    <header className="dm-market-head"><div><h1>D&amp;M Shop</h1><p>Uniforms, workwear and branded merchandise</p></div>
      <Link href="/cart"><ShoppingBag size={18}/> Order bag</Link></header>
    <form action="/shop" role="search" className="dm-searchbar"><Search size={20}/>
      <input aria-label="Search garments" name="q" defaultValue={q} placeholder="Search uniforms, scrubs, aprons…"/>
      {Object.entries({category,pricing,sort}).map(([key,value])=>value && <input key={key} type="hidden" name={key} value={value}/>)}
      <button aria-label="Search shop">Search</button></form>
    <div className="dm-browse"><aside><nav aria-label="Categories"><h2>Categories</h2>
      <Link href={href({category:""})} aria-current={!category?"page":undefined}>All products</Link>
      {categories.map(c=><Link key={c.id} href={href({category:c.slug})} aria-current={category===c.slug?"page":undefined}>{c.name}</Link>)}</nav>
      <form className="dm-filter-form"><input type="hidden" name="category" value={category}/><input type="hidden" name="q" value={q}/>
        <label>Price<select name="pricing" defaultValue={pricing}><option value="">All prices</option><option value="listed">Price listed</option><option value="quote">Price on request</option></select></label>
        <label>Sort by<select name="sort" defaultValue={sort}><option value="">Featured order</option><option value="name">Name A–Z</option></select></label><button>Apply filters</button>
      </form></aside>
      <section className="dm-results"><header><h2>{selected?.name || "All products"}</h2>{!result.error && <span>{result.count} {result.count===1?"item":"items"}</span>}</header>
        {selected && <Link className="dm-text-link" href={"/products/"+selected.slug}>Custom order for this category</Link>}
        {result.error ? <p role="alert">The catalogue could not load. <Link href={href({})}>Try again</Link></p> :
          !result.data?.length ? <div><h3>No matching garments</h3><Link className="dm-text-link" href="/shop">View all garments</Link></div> :
          <ShopCollection products={result.data.slice(0,size)}/>}
        <nav aria-label="Shop pages">{page>1 && <Link href={href({page:String(page-1)})}>Previous page</Link>} {(result.count??0)>page*size && <Link href={href({page:String(page+1)})}>Next page</Link>}</nav>
      </section></div>
    </div></main><SiteFooter company={company}/></>
}
