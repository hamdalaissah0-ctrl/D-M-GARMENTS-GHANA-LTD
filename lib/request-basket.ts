export interface BasketLine {
  id: string
  name: string
  quantity: number
}
const key = "dm.request-basket.v1"
export const maxLines = 20

export function readBasket(): BasketLine[] {
  const raw = sessionStorage.getItem(key)
  if (!raw) return []
  const value: unknown = JSON.parse(raw)
  if (!Array.isArray(value) || value.length > maxLines || !value.every(line =>
    line && typeof line.id === "string" && typeof line.name === "string" &&
    Number.isSafeInteger(line.quantity) && line.quantity >= 1 && line.quantity <= 1_000_000
  )) throw new Error("The saved request list could not be read.")
  return value
}

export function saveBasket(lines: BasketLine[]) {
  if (lines.length) sessionStorage.setItem(key, JSON.stringify(lines))
  else sessionStorage.removeItem(key)
}
