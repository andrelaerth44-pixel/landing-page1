import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { legalConfig } from "@/lib/site-config"
import { Reveal } from "@/components/store/reveal"

const faqs = [
  {
    question: "Como funciona a compra?",
    answer:
      "Ao clicar no botão de compra de um produto, você é direcionado para a página oficial responsável por aquele item (loja própria, Hotmart, AliExpress ou outra plataforma parceira). O pagamento e a entrega são processados diretamente por essa plataforma.",
  },
  {
    question: "Esta página vende os produtos diretamente?",
    answer:
      "Alguns produtos são vendidos diretamente e outros são comercializados por meio de plataformas parceiras. Em ambos os casos, o botão de compra leva você à página oficial responsável pela transação.",
  },
  {
    question: "É seguro comprar pelos links desta página?",
    answer:
      "Sim. Os links levam às páginas oficiais das plataformas responsáveis por cada produto, que possuem seus próprios sistemas de pagamento e segurança.",
  },
]

export function FaqSection() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-6">
        <Reveal>
          <h2 className="mb-10 font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Perguntas frequentes
          </h2>
        </Reveal>

        <Reveal delay={0.08} className="glass-panel overflow-hidden rounded-3xl px-6 sm:px-8">
          <Accordion className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={faq.question} value={`item-${index}`} className="not-last:border-b-border/20">
                <AccordionTrigger className="text-left font-heading text-base font-semibold text-foreground hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>

        {legalConfig.showAffiliateNotice && (
          <p className="mt-10 text-sm leading-relaxed text-muted-foreground">
            Aviso: esta página pode conter links de afiliados. Ao comprar através deles, é possível que eu
            receba uma comissão, sem custo adicional para você.
          </p>
        )}
      </div>
    </section>
  )
}
