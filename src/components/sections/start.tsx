import { CallButton } from "@/components/call-button";
import { Reveal } from "@/components/reveal";
import { SectionHead } from "@/components/section-head";
import { site, start } from "@/lib/content";

/** Come cominciare: tre passi collegati da una linea di tracciamento. */
export function Start() {
  return (
    <section id="come-cominciare" className="scroll-mt-24 py-24 md:py-32">
      <div className="container-x">
        <SectionHead label={start.microLabel} title={start.title} />
        <div role="list" className="relative mt-14 grid gap-4 md:grid-cols-3">
          <span aria-hidden="true" className="absolute left-0 right-0 top-[2.1rem] hidden h-px bg-border md:block" />
          {start.steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.1} className="relative">
              <div role="listitem">
                <span className="relative z-10 flex h-[4.2rem] w-[4.2rem] items-center justify-center rounded-full border border-foreground bg-background font-mono text-sm">
                  {s.n}
                </span>
                <h3 className="mt-6 font-heading text-[1.5rem]">{s.title}</h3>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <CallButton label={start.cta} href={site.contact.calendly} className="mt-14" />
        </Reveal>
      </div>
    </section>
  );
}
