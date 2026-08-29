"use client"

import { useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, useScroll, useTransform } from "motion/react"
import { ArrowUpRight, Check, ImageOff } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { type Product, formatPrice, getDiscountPercentage } from "@/lib/products"

export function ProductCard({ product }: { product: Product }) {
  const discount = getDiscountPercentage(product)
  const price = formatPrice(product.price)
  const previousPrice = formatPrice(product.previousPrice)

  const cardRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  })
  // The image drifts a few percent slower/faster than the card itself as
  // it crosses the viewport — a cheap, per-card parallax that reads as
  // "the photo is a layer behind glass" rather than a flat picture.
  const imageY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"])

  return (
    <div
      ref={cardRef}
      className="glass-panel group flex flex-col overflow-hidden rounded-2xl transition-all duration-700 [transform-style:preserve-3d] hover:-translate-y-2 hover:[transform:perspective(1100px)_rotateX(1deg)_rotateY(-1deg)] hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)]"
    >
      <div className="relative aspect-square w-full overflow-hidden bg-muted">
        {product.image ? (
          <motion.div style={{ y: imageY }} className="absolute inset-[-6%]">
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-1000 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.06] group-hover:rotate-[0.5deg]"
            />
          </motion.div>
        ) : (
          <div className="flex h-full w-full items-center justify-center text-muted-foreground">
            <ImageOff className="h-8 w-8" aria-hidden="true" />
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        {discount !== null && (
          <span className="glass-panel-subtle absolute left-3 top-3 rounded-full bg-accent/90 px-2.5 py-1 text-xs font-semibold text-accent-foreground">
            -{discount}%
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex flex-wrap items-center gap-2">
          {product.category && (
            <Badge className="border-0 bg-secondary font-normal text-secondary-foreground">
              {product.category}
            </Badge>
          )}
          {product.platform && (
            <Badge variant="outline" className="border-border/60 font-normal text-muted-foreground">
              {product.platform}
            </Badge>
          )}
        </div>

        <h3 className="font-heading text-lg font-semibold leading-tight text-foreground"><Link href={`/produtos/${product.id}`} className="hover:text-primary transition-colors">{product.name}</Link></h3>

        {product.description && (
          <p className="text-sm leading-relaxed text-muted-foreground">{product.description}</p>
        )}

        {product.benefits && product.benefits.length > 0 && (
          <ul className="flex flex-col gap-1.5">
            {product.benefits.map((benefit) => (
              <li key={benefit} className="flex items-start gap-2 text-sm text-foreground">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
                {benefit}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto flex flex-col gap-3 pt-2">
          {(price || previousPrice) && (
            <div className="flex items-baseline gap-2">
              {price && <span className="font-heading text-xl font-bold text-gradient-gold">{price}</span>}
              {previousPrice && (
                <span className="text-sm text-muted-foreground line-through">{previousPrice}</span>
              )}
            </div>
          )}

          <Button
            asChild
            size="lg"
            className="group/cta w-full bg-primary text-primary-foreground shadow-[0_10px_26px_-10px_var(--glow-primary)] hover:bg-primary/90"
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
    </div>
  )
}
