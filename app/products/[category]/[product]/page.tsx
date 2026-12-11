import type { Metadata } from "next"
import { notFound, permanentRedirect } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { productPhoto } from "@/lib/product-photo"
import { AddToRequest } from "@/components/store/basket"
import { Button } from "@/components/ui/button"
import { SiteHeader } from "@/components/layout/site-header"
import { SiteFooter } from "@/components/layout/site-footer"
import { ContentRequired } from "@/components/marketing/content-required"
import { createClient } from "@/lib/supabase/server"
import { getCompanyProfile } from "@/lib/supabase/queries"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; product: string }>
}): Promise<Metadata> {
  const { product: slug, category } = await params
  if (category === "school-uniforms" && slug === "school-shirt-shorts-navy-trim") permanentRedirect("/products/school-uniforms/school-shirt-shorts-green-trim")
  const supabase = await createClient()
  const { data: product } = await supabase
    .from("products")
    .select("name, seo_title, seo_description, short_description, categories!inner(slug,status)")
    .eq("categories.slug", category)
    .eq("categories.status", "published")
    .eq("slug", slug)
    .eq("status", "active")
    .single()

  if (!product) return {}

  return {
    title: product.seo_title ?? product.name,
    description: product.seo_description ?? product.short_description ?? undefined,
  }
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ category: string; product: string }>
}) {
  const { product: slug, category } = await params
  if (category === "school-uniforms" && slug === "school-shirt-shorts-navy-trim") permanentRedirect("/products/school-uniforms/school-shirt-shorts-green-trim")
  const supabase = await createClient()
  const company = await getCompanyProfile()

  const { data: product } = await supabase
    .from("products")
    .select("*, categories!inner(slug,status)")
    .eq("categories.slug", category)
    .eq("categories.status", "published")
    .eq("slug", slug)
    .eq("status", "active")
    .single()

  if (!product) notFound()

  const [{ data: images }, { data: options }] = await Promise.all([
    supabase
      .from("product_images")
      .select("*")
      .eq("product_id", product.id)
      .order("sort_order", { ascending: true }),
    supabase
      .from("product_options")
      .select("*")
      .eq("product_id", product.id)
      .eq("is_active", true)
      .order("sort_order", { ascending: true }),
  ])

  return (
    <>
      <SiteHeader phone={company?.phone_primary} />
      <main className="flex-1">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            {!images || images.length === 0 ? (
              <ContentRequired
                title={product.name}
                description="Contact the workshop for garment samples."
              />
            ) : (
              <div className="grid grid-cols-2 gap-3">
                {images.map((img, i) => (
                  <div key={img.id} className="relative aspect-square w-full overflow-hidden rounded-lg">
                    <Image
                      src={productPhoto(img.storage_path)}
                      alt={img.alt_text ?? product.name}
                      fill
                      sizes="(min-width: 1024px) 25vw, 50vw"
                      priority={i === 0}
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-semibold tracking-tight text-foreground">
                {product.name}
              </h1>
              <p className="mt-3 text-muted-foreground">
                {product.description ?? product.short_description ?? ""}
              </p>
            </div>

            <div>
              <p className="text-sm font-medium text-foreground">Minimum quantity</p>
              <p className="text-sm text-muted-foreground">
                {product.minimum_quantity
                  ? `${product.minimum_quantity} units`
                  : "No minimum quantity specified"}
              </p>
            </div>

            {options && options.length > 0 && (
              <div>
                <p className="text-sm font-medium text-foreground">Available customisation</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {options.map((opt) => (
                    <span
                      key={opt.id}
                      className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"
                    >
                      {opt.label}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <AddToRequest id={product.id} name={product.name} />
            <Button size="lg" nativeButton={false} render={<Link href={{ pathname: "/order", query: { product: product.name } }}>Request This Product</Link>} />
          </div>
        </div>
      </main>
      <SiteFooter company={company} />
    </>
  )
}
