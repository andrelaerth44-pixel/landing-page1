"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "motion/react"
import { Layers, MousePointerClick, Search, Tag } from "lucide-react"
import { Reveal } from "@/components/store/reveal"

const benefits = [
  {
    icon: Layers,
    title: "Tudo em um único lugar",
    description: "Compare opções de diferentes categorias sem precisar procurar em vários lugares.",
  },
  {
    icon: Search,
    title: "Fácil de encontrar",
    description: "Use as categorias para encontrar rapidamente o tipo de produto que procura.",
  },
  {
    icon: Tag,
    title: "Acesso às ofertas",
    description: "Quando há preço anterior e preço atual cadastrados, a diferença aparece no card.",
  },
  {
    icon: MousePointerClick,
    title: "Compra segura na origem",
    description: "A compra acontece na plataforma indicada no próprio produto, não dentro desta vitrine.",
  },
]

/**
 * A pinned filmstrip: the section holds the viewport while an internal
 * horizontal track is scrubbed by scroll progress, so each benefit slides
 * in and out exactly in step with the scroll — no autoplay, no easing
 * timers, the scrollbar *is* the playhead.
 */
export function BenefitsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  })

  const trackX = useTransform(scrollYProgress, [0, 1], ["2%", `-${(benefits.length - 1) * 100 - 2}%`])

  return (
    <section ref={sectionRef} className="relative" style={{ height: `${benefits.length * 90}vh` }}>
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden py-16">
        <div className="mx-auto mb-10 w-full max-w-6xl px-6">
          <Reveal className="flex flex-col gap-3">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-primary/80">Por que usar</p>
            <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Uma experiência simples para escolher melhor
            </h2>
          </Reveal>
        </div>

        <div className="relative w-full overflow-hidden">
          <motion.div style={{ x: trackX }} className="flex w-full gap-6 px-6 sm:px-[calc(50%-20rem)]">
            {benefits.map((benefit, i) => (
              <BenefitCard key={benefit.title} benefit={benefit} index={i} progress={scrollYProgress} total={benefits.length} />
            ))}
          </motion.div>
        </div>

        <div className="mx-auto mt-8 flex w-full max-w-6xl items-center gap-2 px-6" aria-hidden="true">
          {benefits.map((benefit, i) => {
            const start = i / benefits.length
            const end = (i + 1) / benefits.length
            return <ProgressDot key={benefit.title} progress={scrollYProgress} start={start} end={end} />
          })}
        </div>
      </div>
    </section>
  )
}

function BenefitCard({
  benefit,
  index,
  progress,
  total,
}: {
  benefit: (typeof benefits)[number]
  index: number
  progress: ReturnType<typeof useScroll>["scrollYProgress"]
  total: number
}) {
  const center = index / (total - 1 || 1)
  const scale = useTransform(progress, [Math.max(0, center - 0.22), center, Math.min(1, center + 0.22)], [0.9, 1, 0.9])
  const opacity = useTransform(progress, [Math.max(0, center - 0.28), center, Math.min(1, center + 0.28)], [0.35, 1, 0.35])

  return (
    <motion.div
      style={{ scale, opacity }}
      className="glass-panel flex h-full w-[85vw] shrink-0 flex-col justify-center gap-5 rounded-3xl p-8 sm:w-[38rem] sm:p-10"
    >
      <span className="neu-tile flex h-14 w-14 items-center justify-center rounded-2xl text-primary">
        <benefit.icon className="h-6 w-6" aria-hidden="true" />
      </span>
      <h3 className="font-heading text-2xl font-semibold text-foreground sm:text-3xl">{benefit.title}</h3>
      <p className="max-w-md text-base leading-relaxed text-muted-foreground">{benefit.description}</p>
    </motion.div>
  )
}

function ProgressDot({
  progress,
  start,
  end,
}: {
  progress: ReturnType<typeof useScroll>["scrollYProgress"]
  start: number
  end: number
}) {
  const width = useTransform(progress, [start, (start + end) / 2, end], ["8%", "100%", "8%"])
  return (
    <div className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/10">
      <motion.div style={{ width }} className="h-full rounded-full bg-primary" />
    </div>
  )
}
