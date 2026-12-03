import type { SVGProps } from "react"

export function SuccessMark({ className = "size-12 text-primary", ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className} {...props}>
      <circle cx="32" cy="32" r="29" fill="currentColor" fillOpacity=".08" />
      <circle className="dm-success-ring" cx="32" cy="32" r="25" stroke="currentColor" strokeWidth="2" pathLength="1" />
      <path className="dm-success-check" d="m20 32 8 8 17-18" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" pathLength="1" />
    </svg>
  )
}
