"use client"

import { useMemo, useRef, useState } from "react"
import Image from "next/image"
import { motion, useScroll, useTransform, type MotionValue } from "motion/react"
import { ArrowUpRight, ImageOff, PackageSearch } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { products as allProducts, getCategories, formatPrice, getDiscountPercentage, type Product } from "@/lib/products"
import { Reveal } from "@/components/store/reveal"

const ALL = "Todos"
const VH_PER_PRODUCT = 80

/**
 * The whole catalog plays like a reel: the section pins the viewport for
 * (number of products × 80vh), and a horizontal track is scrubbed by scroll
 * progress. Scrolling down advances to the next product, scrolling up goes
 * back — the scrollbar position IS which product is showing, in both
 * directions, exactly like the benefits filmstrip above it.
 */
export function ProductsSection() {
  const categories = useMemo(() => getCategories(allProducts), [])
  const [active, setActive] = useState(ALL)

  const visibleProducts =
    active === ALL ? allProducts : allProducts.filter((product) => product.category === active)

  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  })

  const count = visibleProducts.length
  const trackX = useTransform(scrollYProgress, [0, 1], ["2%", `-${Math.max(0, count - 1) * 100 - 2}%`])

  return (
    <section
      id="produtos"
      ref={sectionRef}
      className="relative"
      style={{ height: count > 0 ? `${Math.max(count, 1) * VH_PER_PRODUCT}vh` : undefined }}
    >
      <div className={count > 0 ? "sticky top-0 flex h-screen flex-col justify-center overflow-hidden py-14" : "py-20 md:py-28"}>
        <div className="mx-auto mb-8 w-full max-w-6xl px-6">
          <Reveal className="flex flex-col gap-3">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-primary/80">Catálogo</p>
            <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Produtos</h2>
            <p className="max-w-2xl text-pretty text-muted-foreground">
              Continue rolando: cada produto aparece na tela, um de cada vez. Role para cima para voltar. Ao decidir,
              o botão leva você para a plataforma oficial responsável pela venda.
            </p>
          </Reveal>

          {allProducts.length > 0 && categories.length > 0 && (
            <Reveal delay={0.1} className="mt-6 flex flex-wrap gap-2" y={10}>
              <div role="group" aria-label="Filtrar por categoria" className="flex flex-wrap gap-2">
                <CategoryButton label={ALL} active={active === ALL} onClick={() => setActive(ALL)} />
                {categories.map((category) => (
                  <CategoryButton
                    key={category}
                    label={category}
                    active={active === category}
                    onClick={() => setActive(category)}
                  />
                ))}
              </div>
            </Reveal>
          )}
        </div>

        {allProducts.length === 0 ? (
          <div className="mx-auto w-full max-w-6xl px-6">
            <EmptyState />
          </div>
        ) : (
          <>
            <div className="relative w-full overflow-hidden">
              <motion.div style={{ x: trackX }} className="flex w-full items-stretch gap-6 px-6 sm:px-[calc(50%-26rem)]">
                {visibleProducts.map((product, i) => (
                  <ProductShowcaseCard
                    key={product.id}
                    product={product}
                    index={i}
                    total={visibleProducts.length}
                    progress={scrollYProgress}
                  />
                ))}
              </motion.div>
            </div>

            <div className="mx-auto mt-8 flex w-full max-w-6xl items-center gap-1.5 px-6" aria-hidden="true">
              {visibleProducts.map((product, i) => {
                const start = i / visibleProducts.length
                const end = (i + 1) / visibleProducts.length
                return <ProgressDot key={product.id} progress={scrollYProgress} start={start} end={end} />
              })}
            </div>
          </>
        )}
      </div>
    </section>
  )
}

function ProductShowcaseCard({
  product,
  index,
  total,
  progress,
}: {
  product: Product
  index: number
  total: number
  progress: MotionValue<number>
}) {
  const discount = getDiscountPercentage(product)
  const price = formatPrice(product.price)
  const previousPrice = formatPrice(product.previousPrice)

  const center = index / (total - 1 || 1)
  const scale = useTransform(progress, [Math.max(0, center - 0.22), center, Math.min(1, center + 0.22)], [0.92, 1, 0.92])
  const opacity = useTransform(progress, [Math.max(0, center - 0.28), center, Math.min(1, center + 0.28)], [0.35, 1, 0.35])

  return (
    <motion.div
      style={{ scale, opacity }}
      className="glass-panel grid h-full w-[88vw] shrink-0 grid-cols-1 overflow-hidden rounded-3xl sm:w-[52rem] md:grid-cols-2"
    >
      <div className="relative aspect-square w-full overflow-hidden bg-muted md:aspect-auto">
        {product.image ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 88vw, 26rem"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-muted-foreground">
            <ImageOff className="h-10 w-10" aria-hidden="true" />
          </div>
        )}
        {discount !== null && (
          <span className="glass-panel-subtle absolute left-4 top-4 rounded-full bg-accent/90 px-2.5 py-1 text-xs font-semibold text-accent-foreground">
            -{discount}%
          </span>
        )}
      </div>

      <div className="flex flex-col justify-center gap-4 p-7 sm:p-9">
        <div className="flex flex-wrap items-center gap-2">
          {product.category && (
            <Badge className="border-0 bg-secondary font-normal text-secondary-foreground">{product.category}</Badge>
          )}
          {product.platform && (
            <Badge variant="outline" className="border-border/60 font-normal text-muted-foreground">
              {product.platform}
            </Badge>
          )}
        </div>

        <h3 className="font-heading text-2xl font-semibold leading-tight text-foreground sm:text-3xl">
          {product.name}
        </h3>

        {product.description && (
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">{product.description}</p>
        )}

        <div className="mt-2 flex flex-col gap-4">
          {(price || previousPrice) && (
            <div className="flex items-baseline gap-2">
              {price && <span className="font-heading text-2xl font-bold text-gradient-gold">{price}</span>}
              {previousPrice && <span className="text-sm text-muted-foreground line-through">{previousPrice}</span>}
            </div>
          )}

          <Button
            asChild
            size="lg"
            className="group/cta w-full bg-primary text-primary-foreground shadow-[0_10px_26px_-10px_var(--glow-primary)] hover:bg-primary/90 sm:w-fit sm:px-8"
          >
            <a href={product.link} target="_blank" rel="noopener noreferrer sponsored">
              {product.ctaLabel || "Comprar agora"}
              <ArrowUpRight
                className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </Button>
        </div>
      </div>
    </motion.div>
  )
}

function ProgressDot({ progress, start, end }: { progress: MotionValue<number>; start: number; end: number }) {
  const width = useTransform(progress, [start, (start + end) / 2, end], ["8%", "100%", "8%"])
  return (
    <div className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/10">
      <motion.div style={{ width }} className="h-full rounded-full bg-primary" />
    </div>
  )
}

function CategoryButton({
  label,
  active,
  onClick,
}: {
  label: string
  active: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 ${
        active
          ? "bg-primary text-primary-foreground shadow-[0_8px_20px_-8px_var(--glow-primary)]"
          : "glass-panel-subtle text-muted-foreground hover:text-foreground"
      }`}
    >
      {label}
    </button>
  )
}

function EmptyState() {
  return (
    <div className="glass-panel-subtle flex flex-col items-center gap-4 rounded-2xl px-6 py-20 text-center">
      <PackageSearch className="h-10 w-10 text-primary" aria-hidden="true" />
      <div className="flex flex-col gap-1">
        <p className="font-heading text-lg font-semibold text-foreground">Novos produtos em breve</p>
        <p className="max-w-md text-sm text-muted-foreground">
          Esta área está reservada para os produtos da vitrine. Assim que forem cadastrados, eles aparecerão aqui
          automaticamente.
        </p>
      </div>
    </div>
  )
}
