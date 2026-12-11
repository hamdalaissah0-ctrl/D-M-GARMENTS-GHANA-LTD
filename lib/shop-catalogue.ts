import { createClient } from "@/lib/supabase/server"

export async function shopProducts(search = "", page = 1, size = 12, featured = false) {
  const client = await createClient()
  let query = client.from("products")
    .select("id,name,slug,short_description,categories!inner(name,slug,status),product_images(storage_path,alt_text,sort_order)")
    .eq("status", "active").eq("categories.status", "published")
    .order("sort_order").order("id").order("sort_order", { referencedTable: "product_images" })
    .limit(1, { referencedTable: "product_images" })
  if (featured) query = query.eq("featured", true)
  if (search) query = query.ilike("name", "%" + search.replace(/[\\%_]/g, "\\$&") + "%")
  return query.range((page - 1) * size, page * size)
}

export type ShopProduct = NonNullable<Awaited<ReturnType<typeof shopProducts>>["data"]>[number]
