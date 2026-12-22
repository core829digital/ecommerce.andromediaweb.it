import { Icon, type IconName } from "@/components/icons";
import { LanguageSwitcher } from "@/components/language-switcher";
import { LogoWordmark } from "@/components/logo";
import { OpenConsentButton } from "@/components/cookie-banner";
import { cookieBanner, footer, nav, site } from "@/lib/content";

/**
 * Footer con la stessa struttura di andromediaweb.it (senza newsletter).
 * `base="/"` sulle pagine diverse dalla landing: le ancore puntano a "/#sezione".
 */
export function Footer({ base = "" }: { base?: string }) {
  return (
    <footer className="relative border-t border-border bg-background">
      <div className="container-x py-12">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="space-y-3 md:col-span-1">
            <LogoWordmark className="h-auto w-[130px] max-w-full object-contain md:w-[150px]" />
            <p className="text-xs leading-relaxed text-muted-foreground">{footer.tagline}</p>
            <LanguageSwitcher />
          </div>

          <div className="space-y-3">
            <p className="micro-label">Questa pagina</p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5 md:grid-cols-1">
              {nav.map((l) => (
                <li key={l.href}>
                  <a href={`${base}${l.href}`} className="text-xs text-muted-foreground transition-colors hover:text-foreground">
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a href={`${base}#contatti`} className="text-xs text-muted-foreground transition-colors hover:text-foreground">
                  Contatti
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <p className="micro-label">Andromedia Web</p>
            <ul className="space-y-1.5">
              <li>
                <a href={site.mainSite} className="text-xs text-muted-foreground transition-colors hover:text-foreground">
                  andromediaweb.it
                </a>
              </li>
              {site.policies.map((p) => (
                <li key={p.href}>
                  <a href={p.href} className="text-xs text-muted-foreground transition-colors hover:text-foreground">
                    {p.label}
                  </a>
                </li>
              ))}
              <li>
                <OpenConsentButton className="text-xs text-muted-foreground transition-colors hover:text-foreground">
                  {cookieBanner.footerLink}
                </OpenConsentButton>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <p className="micro-label">Contatti</p>
            <ul className="space-y-1.5 text-xs text-muted-foreground">
              <li className="flex items-center gap-2.5">
                <Icon name="mail" size={13} />
                <a href={`mailto:${site.contact.email}`} className="hover:text-foreground">
                  {site.contact.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Icon name="phone" size={13} />
                <a href={site.contact.phoneHref} className="hover:text-foreground">
                  {site.contact.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Icon name="pin" size={13} className="mt-0.5 shrink-0" />
                <span>{site.legal.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Icon name="clock" size={13} />
                Assistenza {site.contact.hours}
              </li>
            </ul>
            <div className="flex gap-2 pt-1">
              {site.socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground hover:text-foreground"
                >
                  <Icon name={s.icon as IconName} size={15} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-border pt-5 font-sans text-[10px] uppercase tracking-[0.18em] text-muted-foreground md:flex-row">
          <p>
            © 2026 {site.name} — P. IVA {site.legal.piva}
          </p>
          <p>{site.claim}</p>
        </div>
      </div>
    </footer>
  );
}
