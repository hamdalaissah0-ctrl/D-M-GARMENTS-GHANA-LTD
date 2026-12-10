import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { MapPin, MessageCircle, PackageCheck, Factory } from "lucide-react"
import { PageShell } from "@/components/marketing/page-shell"
import { MissionVisionBanners } from "@/components/marketing/mission-vision-banners"
import { MapEmbed } from "@/components/marketing/map-embed"
import { getCompanyProfile } from "@/lib/supabase/queries"

export const metadata: Metadata = {
  title: "About Us",
  description: "Meet D&M Garments Ghana Limited: garment manufacturing, uniforms and in-house branding for businesses, schools and organisations in Ghana.",
}

export default async function AboutPage() {
  const company = await getCompanyProfile()
  const name = company?.company_name ?? "D&M Garments Ghana Limited"
  const capabilities = [
    { icon: Factory, title: "Production and branding", body: "Garment manufacturing, embroidery, DTF and UV printing brought together for your project." },
    { icon: PackageCheck, title: company?.no_moq ? "Orders of every size" : "Your requirements come first", body: company?.no_moq ? "No minimum order quantity. Speak with us about the pieces you need." : "Share your quantities, garment specifications and preferred timeline with our team." },
    { icon: MessageCircle, title: "A direct conversation", body: "Discuss sizes, colours and branding with our team before your custom order moves into production." },
  ]

  return (
    <PageShell
      company={company}
      eyebrow="About D&M"
      title="Made for the people behind your business."
      description="Garment manufacturing and branding, brought together in Ghana."
    >
      <section aria-labelledby="our-work-heading" className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-secondary">
          <Image
            src="https://otscslkmvhunzlxfrqse.supabase.co/storage/v1/object/public/media/products/dtf-printing-staff.webp"
            alt="Garment branding at the D&M DTF printing workstation"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="max-w-xl">
          <h2 id="our-work-heading" className="text-2xl font-semibold tracking-tight sm:text-3xl">Uniforms with your identity in every detail.</h2>
          <div className="mt-6 space-y-5 text-base leading-7 text-muted-foreground">
            <p>{name} is a garment manufacturing and branding business based in Ghana. We help businesses, schools and organisations create uniforms and branded garments that give their teams a consistent, professional appearance.</p>
            <p>Our work includes hospitality uniforms, corporate clothing, workwear and PPE garments, alongside embroidery, DTF and UV printing. By bringing garment production and branding together, we make it easier to discuss your requirements with one team.</p>
            <p>From choosing sizes and colours to adding your organisation&apos;s identity, we work with you to define the details of your order. For custom projects, our team reviews your requirements and prepares a quotation before production begins.</p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/services" className="inline-flex min-h-11 items-center justify-center rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90">Explore our services</Link>
            <Link href="/contact" className="inline-flex min-h-11 items-center justify-center rounded-lg border border-border px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-accent">Talk to our team</Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="working-together-heading" className="mt-16 border-t border-border pt-12 sm:mt-20">
        <h2 id="working-together-heading" className="text-2xl font-semibold tracking-tight sm:text-3xl">A clear start to your next order.</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {capabilities.map(({ icon: Icon, title, body }) => (
            <div key={title} className="rounded-xl border border-border bg-background p-6">
              <Icon aria-hidden="true" className="size-6 text-primary" />
              <h3 className="mt-5 text-lg font-semibold text-foreground">{title}</h3>
              <p className="mt-3 text-base leading-7 text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>
      </section>

      {company?.address && (
        <section aria-labelledby="visit-heading" className="mt-16 sm:mt-20">
          <div className="mb-6 flex items-start gap-3">
            <MapPin aria-hidden="true" className="mt-1 size-5 shrink-0 text-primary" />
            <div>
              <h2 id="visit-heading" className="text-2xl font-semibold tracking-tight">Visit D&M</h2>
              <p className="mt-2 text-base text-muted-foreground">{company.address}</p>
            </div>
          </div>
          <MapEmbed address={company.address} />
        </section>
      )}

      <div className="mt-16 -mx-4 -mb-16 sm:-mx-6 lg:-mx-8">
        <MissionVisionBanners />
      </div>
    </PageShell>
  )
}
