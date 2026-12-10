import type { ReactNode } from "react"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { SiteHeader } from "@/components/layout/site-header"
import { SiteFooter } from "@/components/layout/site-footer"
import { SectionEyebrow } from "@/components/marketing/section-eyebrow"
import type { CompanyProfile } from "@/lib/supabase/queries"

export function PageShell({
  company,
  eyebrow,
  title,
  description,
  children,
}: {
  company: CompanyProfile | null
  eyebrow?: string
  title: string
  description?: string
  children: ReactNode
}) {
  return (
    <>
      <SiteHeader phone={company?.phone_primary} />
      <main className="flex-1 bg-white">
        <div className="dm-wrap pt-5">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="inline-flex min-h-11 items-center gap-1.5 hover:text-primary">
              <ArrowLeft aria-hidden="true" className="size-3.5" /> Home
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="text-foreground">{title}</span>
          </nav>
        </div>
        <div className="dm-wrap pt-4 pb-16">
          <div className="mb-9 max-w-3xl">
            {eyebrow && <SectionEyebrow >{eyebrow}</SectionEyebrow>}
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
              {title}
            </h1>
            {description && (
              <p className="mt-4 text-muted-foreground">{description}</p>
            )}
          </div>
          {children}
        </div>
      </main>
      <SiteFooter company={company} />
    </>
  )
}
