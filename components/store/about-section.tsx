import { siteConfig } from "@/lib/site-config"
import { Reveal } from "@/components/store/reveal"

export function AboutSection() {
  return (
    <section id="sobre" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-6">
        <Reveal className="glass-panel rounded-3xl p-8 sm:p-12">
          <div className="mb-6 h-px w-16 bg-gradient-to-r from-primary to-transparent" />
          <h2 className="mb-6 font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Sobre esta vitrine
          </h2>
          <p className="text-pretty text-lg leading-relaxed text-muted-foreground">{siteConfig.aboutText}</p>
        </Reveal>
      </div>
    </section>
  )
}
