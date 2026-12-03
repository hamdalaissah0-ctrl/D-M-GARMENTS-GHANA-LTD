import Link from "next/link"
import Image from "next/image"
import { MessageCircle } from "lucide-react"
import { SectionEyebrow } from "@/components/marketing/section-eyebrow"
import type { CompanyProfile } from "@/lib/supabase/queries"

export default function Hero({
  company,
  imageUrl,
}: {
  company: CompanyProfile | null
  imageUrl?: string | null
}) {
  const whatsappNumber = company?.whatsapp_number?.replace(/[^0-9]/g, "")

  return (
    <section className="overflow-hidden border-b border-border bg-background py-12 sm:py-16 lg:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div className="max-w-xl">
          <SectionEyebrow>Garment manufacturing in Ghana</SectionEyebrow>
          <h1 className="mt-5 text-4xl leading-[1.08] font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Uniforms for the people <span className="text-primary">behind your business.</span>
          </h1>
          <p className="mt-6 max-w-lg text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            Uniforms and branded garments for the people who make your business work.
            {" "}{company?.company_name ?? "D&M Garments Ghana Limited"} brings garment manufacturing, embroidery and printing together.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/shop" className="inline-flex min-h-12 items-center justify-center rounded-lg bg-primary px-6 py-3 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary/90">
              Browse garments
            </Link>
            <Link href="/order" className="inline-flex min-h-12 items-center justify-center rounded-lg border border-border px-6 py-3 text-base font-semibold text-foreground transition-colors hover:bg-accent">
              Request a quote
            </Link>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-border pt-5 text-sm text-muted-foreground">
            <span>Embroidery &amp; garment printing</span>
            {company?.no_moq && <span>No minimum order quantity</span>}
            {whatsappNumber && (
              <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 font-medium text-primary underline-offset-4 hover:underline">
                <MessageCircle aria-hidden="true" className="size-4" /> WhatsApp our team
              </a>
            )}
          </div>
        </div>
        {imageUrl && (
          <div className="relative aspect-square overflow-hidden rounded-2xl bg-secondary lg:aspect-[4/5]">
            <Image
              src={imageUrl}
              alt="Uniform and garment collection from D&M Garments Ghana Limited"
              fill
              sizes="(min-width: 1280px) 576px, (min-width: 1024px) 50vw, 100vw"
              className="object-cover"
              priority
            />
          </div>
        )}
      </div>
    </section>
  )
}
