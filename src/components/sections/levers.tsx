import { Icon, type IconName } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { SectionHead } from "@/components/section-head";
import { levers } from "@/lib/content";

/** Le 8 leve di crescita, in griglia di card con il numero che migliorano. */
export function Levers() {
  return (
    <section id="leve" className="scroll-mt-24 py-24 md:py-32">
      <div className="container-x">
        <SectionHead label={levers.microLabel} title={levers.title} />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {levers.items.map((l, i) => (
            <Reveal key={l.title} delay={(i % 4) * 0.06} className="h-full">
              <article className="group flex h-full flex-col justify-between gap-10 rounded-2xl border border-border bg-background p-6 transition-colors duration-500 hover:border-foreground">
                <div className="flex items-start justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-border transition-all duration-500 group-hover:bg-foreground group-hover:text-background">
                    <Icon name={l.icon as IconName} size={19} />
                  </span>
                  <span className="font-mono text-[11px] tracking-[0.2em] text-muted-foreground">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div>
                  <h3 className="font-heading text-[1.3rem] leading-[1.1]">{l.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{l.body}</p>
                  <p className="mt-5 inline-flex items-center gap-2 border-t border-border pt-4 font-mono text-[10px] uppercase tracking-[0.18em]">
                    <Icon name="trend" size={13} />
                    {l.metric}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="mt-10 max-w-xl text-sm leading-relaxed text-muted-foreground">{levers.note}</p>
        </Reveal>
      </div>
    </section>
  );
}
