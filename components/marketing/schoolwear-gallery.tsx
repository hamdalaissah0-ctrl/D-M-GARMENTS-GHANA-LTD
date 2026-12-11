"use client"

import Image from "next/image"
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react"
import { useEffect, useRef, useState } from "react"

const uniforms = [
  ["knit", "Blue skirt and navy knitted vest"],
  ["shorts", "White shirt and royal-blue shorts"],
  ["long-sleeve", "Long-sleeve shirt and burgundy tie"],
  ["checked-tie", "Short-sleeve shirt and checked tie"],
  ["printed", "Printed school shirts in four colourways"],
] as const

export function SchoolwearGallery() {
  const gallery = useRef<HTMLElement>(null)
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [visible, setVisible] = useState(false)
  const [hovered, setHovered] = useState(false)

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    const syncMotion = () => setPlaying(!motion.matches)
    syncMotion()
    motion.addEventListener("change", syncMotion)
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.35 })
    if (gallery.current) observer.observe(gallery.current)
    return () => {
      motion.removeEventListener("change", syncMotion)
      observer.disconnect()
    }
  }, [])

  useEffect(() => {
    if (!playing || !visible || hovered) return
    const timer = window.setInterval(() => {
      if (!document.hidden) setIndex(current => (current + 1) % uniforms.length)
    }, 5500)
    return () => window.clearInterval(timer)
  }, [playing, visible, hovered])

  function step(delta: number) {
    setPlaying(false)
    setIndex(current => (current + delta + uniforms.length) % uniforms.length)
  }

  return (
    <section ref={gallery} className="dm-school-gallery" aria-label="School uniform styles" aria-roledescription="carousel"
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
      <div className="dm-school-stage">
        {uniforms.map(([file, label], i) => (
          <Image key={file} src={'/store/schoolwear/' + file + '.webp'} alt={label}
            width={840} height={840} sizes="(max-width:680px) 94vw, 48vw"
            aria-hidden={i !== index} data-active={i === index} />
        ))}
      </div>
      <div className="dm-gallery-bar">
        <span aria-live={playing ? "off" : "polite"}>{index + 1} / {uniforms.length} · {uniforms[index][1]}</span>
        <div>
          <button type="button" aria-label="Previous uniform" onClick={() => step(-1)}><ChevronLeft size={18}/></button>
          <button type="button" aria-label={playing ? "Pause slideshow" : "Play slideshow"} onClick={() => setPlaying(value => !value)}>{playing ? <Pause size={16}/> : <Play size={16}/>}</button>
          <button type="button" aria-label="Next uniform" onClick={() => step(1)}><ChevronRight size={18}/></button>
        </div>
      </div>
    </section>
  )
}
