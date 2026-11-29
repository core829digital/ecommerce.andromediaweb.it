import { Icon } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { SectionHead } from "@/components/section-head";
import { cases } from "@/lib/content";

/** Lavori reali dal portfolio di andromediaweb.it. */
export function Cases() {
  return (
    <section id="casi" className="scroll-mt-24 py-24 md:py-32">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHead label={cases.microLabel} title={cases.title} />
          <Reveal>
            <a
              href={cases.allHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-11 items-center gap-3 rounded-full border border-border px-6 text-xs transition-colors hover:border-foreground"
            >
              {cases.all}
              <Icon name="arrow-up-right" size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {cases.items.map((c, i) => (
            <Reveal key={c.name} delay={i * 0.1}>
              <a
                href={c.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block overflow-hidden rounded-2xl border border-border transition-colors duration-500 hover:border-foreground"
              >
                <div className="relative aspect-[3/2] overflow-hidden bg-muted">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={c.image}
                    alt={`${c.name} — ${c.tagline}`}
                    loading="lazy"
                    className="h-full w-full object-cover grayscale transition-all duration-700 group-hover:scale-[1.03] group-hover:grayscale-0"
                  />
                  <span className="absolute left-4 top-4 rounded-full border border-white/30 bg-black/50 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white backdrop-blur">
                    {c.domain}
                  </span>
                </div>
                <div className="p-6 md:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-heading text-[1.6rem] leading-tight">{c.name}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{c.tagline}</p>
                    </div>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border transition-all duration-300 group-hover:bg-foreground group-hover:text-background">
                      <Icon name="arrow-up-right" size={14} />
                    </span>
                  </div>
                  <p className="mt-5 text-sm leading-relaxed">{c.summary}</p>
                  <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                    {c.did.map((d) => (
                      <li key={d} className="flex items-start gap-2 text-[13px] text-muted-foreground">
                        <Icon name="check" size={14} className="mt-0.5 shrink-0 text-foreground" />
                        {d}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {c.tags.map((t) => (
                      <span key={t} className="rounded-full border border-border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
