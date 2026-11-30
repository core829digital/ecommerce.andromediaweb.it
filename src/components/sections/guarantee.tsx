import { Icon } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { SectionHead } from "@/components/section-head";
import { guarantee } from "@/lib/content";

/** Garanzia "Soddisfatti o continuiamo gratis": riquadro con griglia di fondo, come il check-up. */
export function Guarantee() {
  return (
    <section id="garanzia" className="scroll-mt-24 py-24 md:py-32">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[1.75rem] border border-border p-8 md:p-14">
          <div aria-hidden="true" className="grid-bg grid-bg-fade pointer-events-none absolute inset-0" />
          <div className="relative grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-center">
            <div>
              <Reveal>
                <span className="mb-8 flex h-14 w-14 items-center justify-center rounded-full bg-foreground text-background">
                  <Icon name="shield" size={22} />
                </span>
              </Reveal>
              <SectionHead label={guarantee.microLabel} title={guarantee.title} />
              <Reveal delay={0.1}>
                <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground">{guarantee.body}</p>
              </Reveal>
            </div>
            <Reveal delay={0.15}>
              <ul className="divide-y divide-border rounded-2xl border border-border bg-background/80 px-6 backdrop-blur md:px-8">
                {guarantee.points.map((pt, i) => (
                  <li key={pt} className="flex items-center gap-4 py-5">
                    <span className="font-mono text-[11px] text-muted-foreground">0{i + 1}</span>
                    <span className="flex-1 text-[15px]">{pt}</span>
                    <Icon name="check" size={16} />
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
