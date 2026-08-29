"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { Menu, X, Store } from "lucide-react"
import { Button } from "@/components/ui/button"
import { siteConfig } from "@/lib/site-config"
import { products, getFeaturedProducts } from "@/lib/products"

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const hasOffers = getFeaturedProducts(products).length > 0

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const navLinks = [
    { label: "Produtos", href: "#produtos" },
    ...(hasOffers ? [{ label: "Ofertas", href: "#ofertas" }] : []),
    { label: "Sobre", href: "#sobre" },
    { label: "Contato", href: "#contato" },
  ]

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-6">
      <div
        className={`glass-panel mx-auto flex h-16 max-w-6xl items-center justify-between rounded-2xl px-5 transition-all duration-500 ${
          scrolled ? "shadow-[0_20px_50px_-30px_rgba(0,0,0,0.7)]" : ""
        }`}
      >
        <a href="#topo" className="flex items-center gap-2.5 font-heading text-lg font-bold tracking-tight text-foreground">
          <span className="glow-primary flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Store className="h-4 w-4" aria-hidden="true" />
          </span>
          {siteConfig.storeName}
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Navegação principal">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
              <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-primary transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button
            asChild
            size="sm"
            className="bg-primary text-primary-foreground shadow-[0_8px_24px_-8px_var(--glow-primary)] hover:bg-primary/90"
          >
            <a href="#produtos">Ver produtos</a>
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex h-9 w-9 items-center justify-center rounded-xl text-foreground md:hidden"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -8, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -8, height: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="glass-panel mx-auto mt-2 max-w-6xl overflow-hidden rounded-2xl px-6 py-4 md:hidden"
            aria-label="Navegação móvel"
          >
            <ul className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block text-base font-medium text-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <Button
                  asChild
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                  onClick={() => setOpen(false)}
                >
                  <a href="#produtos">Ver produtos</a>
                </Button>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
