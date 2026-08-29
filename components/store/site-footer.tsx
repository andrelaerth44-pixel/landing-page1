import { siteConfig, legalConfig } from "@/lib/site-config"

export function SiteFooter() {
  const year = new Date().getFullYear()
  const hasLegalLinks = legalConfig.privacyPolicyUrl || legalConfig.termsUrl

  return (
    <footer className="relative border-t border-border/40">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">
          © {year} {siteConfig.storeName}. Todos os direitos reservados.
        </p>

        {hasLegalLinks && (
          <nav className="flex gap-6" aria-label="Links legais">
            {legalConfig.privacyPolicyUrl && (
              <a
                href={legalConfig.privacyPolicyUrl}
                className="text-sm text-muted-foreground hover:text-foreground"
              >
                Política de Privacidade
              </a>
            )}
            {legalConfig.termsUrl && (
              <a href={legalConfig.termsUrl} className="text-sm text-muted-foreground hover:text-foreground">
                Termos de Uso
              </a>
            )}
          </nav>
        )}
      </div>
    </footer>
  )
}
