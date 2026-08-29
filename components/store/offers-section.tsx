import { Flame } from "lucide-react"
import { products, getFeaturedProducts } from "@/lib/products"
import { ProductCard } from "@/components/store/product-card"
import { Reveal, StaggerGroup, StaggerItem } from "@/components/store/reveal"

export function OffersSection() {
  const featured = getFeaturedProducts(products)

  if (featured.length === 0) return null

  return (
    <section id="ofertas" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mb-10 flex flex-col gap-3">
          <div className="glass-panel-subtle inline-flex w-fit items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wide text-accent">
            <Flame className="h-3.5 w-3.5" aria-hidden="true" />
            Destaques da vitrine
          </div>
          <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Ofertas
          </h2>
          <p className="max-w-2xl text-pretty text-muted-foreground">
            Uma seleção de produtos destacados. Verifique o preço e as condições atuais na página oficial antes de comprar.
          </p>
        </Reveal>

        <StaggerGroup className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((product) => (
            <StaggerItem key={product.id}>
              <ProductCard product={product} />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  )
}
