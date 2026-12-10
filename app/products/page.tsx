import { permanentRedirect } from "next/navigation"

export default function ProductsIndex() {
  permanentRedirect("/shop")
}
