"use client"

import { useEffect, useRef, type ReactNode } from "react"
import { cn } from "cn"

export function ScrollReveal({
  children,
  className,
  direction = "up",
}: {
  children: ReactNode
  className?: string
  direction?: "up" | "left" | "right"
}) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = ref.current
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (!element || preference.matches || !("IntersectionObserver" in window) || typeof element.animate !== "function") return

    let animation: Animation | undefined
    const offset = direction === "up" ? "translateY(16px)" : direction === "left" ? "translateX(-16px)" : "translateX(16px)"
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      animation = element.animate(
        [{ opacity: 0, transform: offset }, { opacity: 1, transform: "none" }],
        { duration: 420, easing: "cubic-bezier(0.2, 0.7, 0.2, 1)" }
      )
      observer.disconnect()
    }, { threshold: 0.08 })
    const handlePreference = () => {
      if (preference.matches) {
        animation?.cancel()
        observer.disconnect()
      }
    }
    observer.observe(element)
    preference.addEventListener("change", handlePreference)
    return () => {
      observer.disconnect()
      animation?.cancel()
      preference.removeEventListener("change", handlePreference)
    }
  }, [direction])

  // Content remains visible without JavaScript, animation support, or motion.
  return <div ref={ref} className={cn(className)}>{children}</div>
}
