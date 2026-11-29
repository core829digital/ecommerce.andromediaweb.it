import { CallButton } from "@/components/call-button";
import { Icon } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { SectionHead } from "@/components/section-head";
import { gift, site } from "@/lib/content";

/** Il regalo: audit gratuito dell'e-commerce, in un riquadro a contrasto. */
export function Gift() {
  return (
    <section id="audit" className="scroll-mt-24 py-24 md:py-32">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[1.75rem] border border-foreground p-8 md:p-14">
          <div aria-hidden="true" className="grid-bg grid-bg-fade pointer-events-none absolute inset-0" />
          <div className="relative grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">
            <div>
              <SectionHead label={gift.microLabel} title={gift.title} />
              <Reveal delay={0.1}>
                <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground">{gift.body}</p>
                <CallButton label={gift.cta} href={site.contact.calendly} className="mt-9 h-14 px-9" />
              </Reveal>
            </div>
            <Reveal delay={0.15}>
              <div className="rounded-2xl border border-border bg-background/80 p-6 backdrop-blur md:p-8">
                <p className="micro-label">Cosa analizziamo</p>
                <ul className="mt-5 divide-y divide-border">
                  {gift.points.map((pt, i) => (
                    <li key={pt} className="flex items-center gap-4 py-4">
                      <span className="font-mono text-[11px] text-muted-foreground">0{i + 1}</span>
                      <span className="flex-1 text-[15px]">{pt}</span>
                      <Icon name="check" size={16} />
                    </li>
                  ))}
                </ul>
                <p className="mt-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                  <Icon name="shield" size={13} /> Gratis e senza impegno
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
