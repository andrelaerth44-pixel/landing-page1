"use client"

import { useEffect, type ReactNode } from "react"
import Lenis from "lenis"

/**
 * Wraps the whole app in an inertia-based smooth scroll.
 * This is what makes every scroll-linked animation in the site
 * (hero parallax, filmstrip, WebGL stage) feel like a scrubbed
 * video instead of a page that just jumps around.
 *
 * Lenis keeps using native scroll under the hood (window.scrollY,
 * getBoundingClientRect, the "scroll" event) so it stays compatible
 * with every other scroll-driven component already in this project.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t: number) => 1 - Math.pow(1 - t, 3),
      smoothWheel: true,
      touchMultiplier: 1.15,
    })

    let raf = 0
    const loop = (time: number) => {
      lenis.raf(time)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    // Reduced-motion users get plain native scrolling instead.
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (prefersReduced) {
      cancelAnimationFrame(raf)
      lenis.destroy()
      return
    }

    // Route in-page "#anchor" nav links (header, hero CTAs, footer) through
    // Lenis too, so clicking "Produtos" glides there with the same easing
    // as a normal scroll instead of an instant native jump.
    const onClick = (event: MouseEvent) => {
      const target = (event.target as HTMLElement)?.closest?.('a[href^="#"]') as HTMLAnchorElement | null
      if (!target) return
      const hash = target.getAttribute("href")
      if (!hash || hash === "#") return
      const el = document.querySelector(hash)
      if (!el) return
      event.preventDefault()
      lenis.scrollTo(el as HTMLElement, { offset: -88, duration: 1.3 })
    }
    document.addEventListener("click", onClick)

    return () => {
      cancelAnimationFrame(raf)
      lenis.destroy()
      document.removeEventListener("click", onClick)
    }
  }, [])

  return <>{children}</>
}
