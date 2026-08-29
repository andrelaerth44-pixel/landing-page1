"use client"

import { useEffect, useState } from "react"

/** Thin, decorative scroll progress indicator. It only reflects scroll position. */
export function ScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let frame = 0
    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight
        setProgress(max > 0 ? window.scrollY / max : 0)
      })
    }
    update()
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
    }
  }, [])

  return (
    <div aria-hidden="true" className="fixed inset-x-0 top-0 z-[100] h-px bg-transparent">
      <div
        className="h-full origin-left bg-primary shadow-[0_0_14px_var(--glow-primary)] transition-transform duration-100"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  )
}
