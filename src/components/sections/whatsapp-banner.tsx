import { CallButton } from "@/components/call-button";
import { Icon } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { site, whatsappBanner } from "@/lib/content";

/** Banner WhatsApp in fondo alla pagina: stessa fascia compatta della nota sullo sviluppo. */
export function WhatsappBanner() {
  return (
    <section aria-label="WhatsApp" className="pb-24 md:pb-32">
      <div className="container-x">
        <Reveal>
          <div className="flex flex-col gap-6 rounded-2xl border border-foreground p-6 md:flex-row md:items-center md:justify-between md:p-8">
            <div className="flex items-center gap-5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-foreground text-background">
                <Icon name="whatsapp" size={22} />
              </span>
              <p className="font-heading text-[1.35rem] leading-snug md:text-[1.6rem]">{whatsappBanner.title}</p>
            </div>
            <CallButton label={whatsappBanner.cta} href={site.contact.whatsapp} className="shrink-0 self-start md:self-auto" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
