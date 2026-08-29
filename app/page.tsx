import { SiteHeader } from "@/components/store/site-header"
import { HeroSection } from "@/components/store/hero-section"
import { ProductsSection } from "@/components/store/products-section"
import { OffersSection } from "@/components/store/offers-section"
import { BenefitsSection } from "@/components/store/benefits-section"
import { AboutSection } from "@/components/store/about-section"
import { FaqSection } from "@/components/store/faq-section"
import { ContactSection } from "@/components/store/contact-section"
import { SiteFooter } from "@/components/store/site-footer"
import { WebGLScrollStage } from "@/components/store/webgl-scroll-stage"

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <HeroSection />
        <WebGLScrollStage />
        <ProductsSection />
        <OffersSection />
        <BenefitsSection />
        <AboutSection />
        <FaqSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </div>
  )
}
