"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "motion/react"
import { ArrowRight, CheckCircle2, ShieldCheck, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { siteConfig } from "@/lib/site-config"

const EASE = [0.16, 1, 0.3, 1] as const

/**
 * The hero stays pinned for ~1.9 viewport heights while the user scrolls.
 * Instead of a one-shot fade-in, every layer (badge, title, description,
 * CTAs, footnote) is scrubbed directly off scroll progress: it drives in,
 * holds, then scales/blurs/fades back as the page "plays forward" — the
 * same language used by cinematic product sites, but built with plain
 * scroll-linked transforms so it stays perfectly in sync with Lenis.
 */
export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  })

  const stageOpacity = useTransform(scrollYProgress, [0, 0.55, 0.85], [1, 1, 0])
  const stageScale = useTransform(scrollYProgress, [0, 0.85], [1, 0.92])
  const stageBlurPx = useTransform(scrollYProgress, [0.55, 0.85], [0, 10])
  const filter = useTransform(stageBlurPx, (v) => `blur(${v}px)`)
  const footerOpacity = useTransform(scrollYProgress, [0, 0.25, 0.5], [1, 1, 0])

  const badgeY = useTransform(scrollYProgress, [0, 0.85], [0, -40])
  const titleY = useTransform(scrollYProgress, [0, 0.85], [0, -90])
  const descY = useTransform(scrollYProgress, [0, 0.85], [0, -60])
  const ctaY = useTransform(scrollYProgress, [0, 0.85], [0, -30])

  return (
    <section ref={sectionRef} id="topo" className="relative min-h-[190vh]">
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <motion.div
          style={{ opacity: stageOpacity, scale: stageScale, filter }}
          className="mx-auto flex w-full max-w-6xl flex-col items-start gap-8 px-6"
        >
          <motion.div
            style={{ y: badgeY }}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="glass-panel-subtle flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium text-foreground/80"
          >
            <ShieldCheck className="h-4 w-4 text-primary" aria-hidden="true" />
            {siteConfig.tagline}
          </motion.div>

          <motion.h1
            style={{ y: titleY }}
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: EASE }}
            className="max-w-3xl text-balance font-heading text-4xl font-bold leading-[1.08] tracking-tight text-foreground sm:text-5xl md:text-6xl"
          >
            {siteConfig.heroHeadline.split(" ").map((word, i, arr) =>
              i >= arr.length - 2 ? (
                <span key={i} className="text-gradient-gold">
                  {word}{" "}
                </span>
              ) : (
                <span key={i}>{word} </span>
              ),
            )}
          </motion.h1>

          <motion.p
            style={{ y: descY }}
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease: EASE }}
            className="max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground"
          >
            {siteConfig.heroDescription}
          </motion.p>

          <motion.div
            style={{ y: ctaY }}
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24, ease: EASE }}
            className="flex flex-col gap-3 sm:flex-row"
          >
            <Button
              asChild
              size="lg"
              className="group h-11 gap-2 bg-primary px-6 text-primary-foreground shadow-[0_10px_30px_-8px_var(--glow-primary)] transition-transform hover:-translate-y-0.5 hover:bg-primary/90"
            >
              <a href="#produtos">
                Explorar produtos
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="glass-panel-subtle h-11 border-0 px-6 text-foreground hover:bg-secondary"
            >
              <a href="#sobre">
                <Sparkles className="h-4 w-4 text-primary" aria-hidden="true" />
                Como funciona
              </a>
            </Button>
          </motion.div>

          <motion.div
            style={{ y: ctaY }}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.32, ease: EASE }}
            className="flex flex-wrap gap-x-6 gap-y-3 pt-2 text-sm text-muted-foreground"
            aria-label="Vantagens da vitrine"
          >
            {[
              "Produtos físicos e digitais",
              "Links para a plataforma de origem",
              "Preços e ofertas visíveis",
            ].map((item) => (
              <span key={item} className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary" aria-hidden="true" />
                {item}
              </span>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          style={{ opacity: footerOpacity }}
          className="pointer-events-none absolute bottom-8 left-1/2 -translate-x-1/2 text-center text-[10px] uppercase tracking-[.3em] text-white/35"
        >
          Role para começar
        </motion.div>
      </div>
    </section>
  )
}
