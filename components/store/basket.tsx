"use client"

import { useState, useSyncExternalStore } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { OrderForm } from "@/components/order/order-form"
import { readBasket, saveBasket, maxLines, type BasketLine } from "@/lib/request-basket"

export function AddToRequest({ id, name, compact = false }: { id: string; name: string; compact?: boolean }) {
  const [message, setMessage] = useState("")
  const [count, setCount] = useState("1")
  return <div className={compact ? "dm-market-order" : "flex flex-wrap items-center gap-4"}>
    <label>Qty <input type="number" min="1" max="1000000" step="1" value={count} aria-label={"Quantity for " + name}
      onChange={event => setCount(event.target.value)} className="w-16 rounded border px-2 py-2" /></label>
    <Button type="button" onClick={() => {
      try {
        const quantity = Number(count)
        if (!Number.isSafeInteger(quantity) || quantity < 1 || quantity > 1_000_000) throw new Error("Enter a quantity from 1 to 1,000,000.")
        const lines = readBasket()
        const current = lines.find(line => line.id === id)
        if (current && current.quantity + quantity > 1_000_000) throw new Error("Maximum quantity reached.")
        if (!current && lines.length >= maxLines) throw new Error("Your request already contains 20 different garments.")
        if (current) current.quantity += quantity
        else lines.push({ id, name, quantity })
        saveBasket(lines)
        setMessage(quantity + " added to your order bag.")
      } catch (err) { setMessage(err instanceof Error ? err.message : "Your browser could not save this item.") }
    }}>{compact ? "Add to bag" : "Add to request list"}</Button>
    {(!compact || message.includes("added")) && <Link href="/cart" className="text-primary underline">{compact ? "View bag" : "View request list"}</Link>}
    <p className="w-full text-sm" role="status">{message}</p>
  </div>
}

const subscribe = () => () => {}
export function RequestBasket({ checkout = false }: { checkout?: boolean }) {
  const hydrated = useSyncExternalStore(subscribe, () => true, () => false)
  return hydrated ? <SavedBasket checkout={checkout} /> : <p role="status">Loading your request list…</p>
}

function SavedBasket({ checkout }: { checkout: boolean }) {
  const [lines, setLines] = useState<BasketLine[] | null>(() => {
    try { return readBasket() } catch { return null }
  })
  const [error, setError] = useState("")
  function update(next: BasketLine[]) {
    try { saveBasket(next); setLines(next); setError("") }
    catch { setError("Your browser could not save that change.") }
  }
  if (error || !lines) return <div role="alert">{error || "Your browser could not open this request list."} <Link className="underline" href="/order">Start a custom request</Link></div>
  if (!lines.length) return <div className="space-y-4"><h2 className="text-xl font-medium">Your list is empty</h2><Link href="/shop" className="text-primary underline">Browse the shop</Link></div>
  if (checkout) return <OrderForm initialItems={lines.map(line => ({ product_name: line.name, product_description: "", quantity: line.quantity }))}
    onReceived={() => { try { saveBasket([]) } catch { /* The submitted order already has its reference. */ } }} />
  return <div className="mx-auto max-w-3xl">
    <ul className="divide-y border-y">{lines.map(line => <li key={line.id} className="flex flex-wrap items-center gap-4 py-5">
      <h2 className="min-w-44 flex-1 font-semibold">{line.name}</h2>
      <label className="text-sm">Quantity <input type="number" min="1" max="1000000" value={line.quantity} className="ml-2 w-24 rounded border px-2 py-2"
        onChange={event => {
          const quantity = event.target.valueAsNumber
          if (Number.isSafeInteger(quantity) && quantity >= 1 && quantity <= 1_000_000)
            update(lines.map(item => item.id === line.id ? { ...item, quantity } : item))
        }} /></label>
      <button className="text-sm underline" onClick={() => update(lines.filter(item => item.id !== line.id))} aria-label={`Remove ${line.name}`}>Remove</button>
    </li>)}</ul>
    <div className="mt-6 flex flex-wrap items-center gap-5">
      <Link className="rounded-lg bg-primary px-5 py-3 font-semibold text-primary-foreground" href="/checkout">Continue to order details</Link>
      <Link href="/shop" className="text-primary underline">Add more garments</Link>
    </div>
  </div>
}
