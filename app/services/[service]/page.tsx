import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowUpRight } from "lucide-react"
import { SiteHeader } from "@/components/layout/site-header"
import { SiteFooter } from "@/components/layout/site-footer"
import { getCompanyProfile } from "@/lib/supabase/queries"
import { services, serviceBrief, serviceSamples } from "@/lib/service-catalogue"

type Props = { params: Promise<{ service: string }> }

export async function generateMetadata({ params }: Props) {
  const { service } = await params
  const item = services.find(s => s.slug === service)
  return item ? { title: item.name, description: item.copy } : {}
}

export default async function ServicePage({ params }: Props) {
  const { service } = await params
  const item = services.find(s => s.slug === service)
  if (!item) notFound()
  const company = await getCompanyProfile()
  const brief = serviceBrief(item.slug)
  return <><SiteHeader phone={company?.phone_primary}/><main className="dm-wrap dm-page">
    <Link href="/services" className="dm-service-back"><ArrowLeft size={16}/> All services</Link>
    <header className="dm-shop-cover"><div><h1>{item.name}</h1><p>{item.copy}</p></div>
      <Link href={{pathname:"/order",query:{product:item.name}}}>Request a quote <ArrowUpRight size={17}/></Link></header>
    <section className="dm-sample-section"><h2>Design samples</h2><p>{brief.choices}</p>
      <div className="dm-samples">{serviceSamples(item.slug).map(sample=><figure key={sample.src}>
        <Image src={sample.src} alt={sample.caption} width={498} height={498} sizes="(min-width:760px) 40vw, 94vw"/>
        <figcaption>{sample.caption}</figcaption></figure>)}</div></section>
    <section className="dm-service-brief"><h2>What to include in your request</h2><p>{brief.brief}</p>
      <a href={item.reference}>Explore the Pinterest reference <ArrowUpRight size={15}/></a></section>
  </main><SiteFooter company={company}/></>
}
