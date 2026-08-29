import { AtSign, Mail, MessageCircle } from "lucide-react"
import { contactConfig } from "@/lib/site-config"
import { Reveal, StaggerGroup, StaggerItem } from "@/components/store/reveal"

const channels = [
  {
    key: "whatsapp" as const,
    label: "WhatsApp",
    icon: MessageCircle,
    href: contactConfig.whatsapp ? `https://wa.me/${contactConfig.whatsapp}` : "",
    display: contactConfig.whatsapp,
  },
  {
    key: "email" as const,
    label: "E-mail",
    icon: Mail,
    href: contactConfig.email ? `mailto:${contactConfig.email}` : "",
    display: contactConfig.email,
  },
  {
    key: "instagram" as const,
    label: "Instagram",
    icon: AtSign,
    href: contactConfig.instagram,
    display: contactConfig.instagram,
  },
]

export function ContactSection() {
  const activeChannels = channels.filter((channel) => channel.href)

  return (
    <section id="contato" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <Reveal>
          <h2 className="mb-3 font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Contato
          </h2>
          <p className="mb-10 text-pretty text-muted-foreground">
            Tem alguma dúvida sobre um produto? Entre em contato pelos canais abaixo.
          </p>
        </Reveal>

        {activeChannels.length > 0 ? (
          <StaggerGroup className="flex flex-wrap items-center justify-center gap-3">
            {activeChannels.map((channel) => (
              <StaggerItem key={channel.key}>
                <a
                  href={channel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-panel flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:text-primary"
                >
                  <channel.icon className="h-4 w-4" aria-hidden="true" />
                  {channel.label}
                </a>
              </StaggerItem>
            ))}
          </StaggerGroup>
        ) : (
          <p className="text-sm text-muted-foreground">Os canais de contato serão publicados em breve.</p>
        )}
      </div>
    </section>
  )
}
