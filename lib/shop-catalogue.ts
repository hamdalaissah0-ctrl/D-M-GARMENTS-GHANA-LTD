import { createClient } from "@/lib/supabase/server"

export async function shopProducts(search = "", page = 1, size = 12, featured = false, filters: { category?: string; pricing?: string; sort?: string } = {}) {
  const client = await createClient()
  let query = client.from("products")
    .select("id,name,slug,short_description,categories!inner(name,slug,status),product_images(storage_path,alt_text,sort_order)", {count:"exact"})
    .eq("status", "active").eq("categories.status", "published")
    .order(filters.sort === "name" ? "name" : "sort_order").order("id").order("sort_order", { referencedTable: "product_images" })
    .limit(1, { referencedTable: "product_images" })
  if (filters.category) query = query.eq("categories.slug", filters.category)
  if (filters.pricing === "listed") query = query.like("short_description", "GH₵%")
  if (filters.pricing === "quote") query = query.or("short_description.is.null,short_description.not.like.GH₵%")
  if (featured) query = query.eq("featured", true)
  if (search) query = query.ilike("name", "%" + search.replace(/[\\%_]/g, "\\$&") + "%")
  return query.range((page - 1) * size, page * size - 1)
}

export type ShopProduct = NonNullable<Awaited<ReturnType<typeof shopProducts>>["data"]>[number]
