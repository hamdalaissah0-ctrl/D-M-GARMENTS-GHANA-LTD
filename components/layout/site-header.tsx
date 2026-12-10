"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Dialog } from "@base-ui/react/dialog"
import { ArrowUpRight, Menu, ShoppingBag, X } from "lucide-react"
import { LogoMark } from "./logo-mark"

const pages = [["/services", "Services"], ["/shop", "Shop"], ["/portfolio", "Portfolio"], ["/about", "About"], ["/contact", "Contact"]] as const

export function SiteHeader({ phone }: { phone?: string | null } = {}) {
  const path = usePathname()
  function active(href: string) {
    return path === href || (href === "/shop" && path.startsWith("/products/"))
  }
  return <header className="dm-header"><div className="dm-wrap dm-nav">
    <Link href="/" className="dm-brand" aria-label="D&M Garments home"><LogoMark alt="" /><span>D&amp;M Garments</span></Link>
    <nav className="dm-wide-nav" aria-label="Main navigation">{pages.map(([href,label]) =>
      <Link key={href} href={href} aria-current={active(href) ? "page" : undefined}>{label}</Link>)}</nav>
    <div className="dm-nav-tools"><Link className="dm-bag" href="/cart" aria-label="Open order bag"><ShoppingBag size={19} /></Link>
      <Link className="dm-action dm-nav-quote" href="/order">Request a quote <ArrowUpRight size={15}/></Link>
      <Dialog.Root key={path}><Dialog.Trigger className="dm-menu-trigger" aria-label="Toggle menu"><Menu size={22}/></Dialog.Trigger>
        <Dialog.Portal><Dialog.Backdrop className="dm-scrim"/><Dialog.Popup className="dm-mobile-menu">
          <div className="dm-menu-top"><Dialog.Title>Menu</Dialog.Title><Dialog.Close aria-label="Close menu"><X size={22}/></Dialog.Close></div>
          <nav aria-label="Mobile navigation">{pages.map(([href,label])=><Link key={href} href={href} aria-current={active(href)?"page":undefined}>{label}<ArrowUpRight size={18}/></Link>)}</nav>
          <Link href="/order" className="dm-action">Request a quote <ArrowUpRight size={16}/></Link>
        {phone && <a className="dm-mobile-phone" href={"tel:" + phone}>Call the workshop</a>}</Dialog.Popup></Dialog.Portal></Dialog.Root>
    </div></div></header>
}
