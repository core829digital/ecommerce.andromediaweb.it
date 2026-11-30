import { Icon } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { SectionHead } from "@/components/section-head";
import { cases, type CaseStudy } from "@/lib/content";
import { publicAssetExists } from "@/lib/assets";

/** Contenuto della card: identico per card con e senza link al sito del cliente. */
function CaseBody({ c }: { c: CaseStudy }) {
  return (
    <>
      <div className="relative aspect-[3/2] overflow-hidden bg-muted">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={c.image}
          alt={c.tagline ? `${c.name} — ${c.tagline}` : c.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
        {c.domain && (
          <span className="absolute left-4 top-4 rounded-full border border-white/30 bg-black/50 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white backdrop-blur">
            {c.domain}
          </span>
        )}
      </div>
      <div className="p-6 md:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="font-heading text-[1.6rem] leading-tight">{c.name}</h3>
            {c.tagline && <p className="mt-1 text-sm text-muted-foreground">{c.tagline}</p>}
          </div>
          {c.url && (
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border transition-all duration-300 group-hover:bg-foreground group-hover:text-background">
              <Icon name="arrow-up-right" size={14} />
            </span>
          )}
        </div>
        {c.summary && <p className="mt-5 text-sm leading-relaxed">{c.summary}</p>}
        {c.did && c.did.length > 0 && (
          <ul className="mt-5 grid gap-2 sm:grid-cols-2">
            {c.did.map((d) => (
              <li key={d} className="flex items-start gap-2 text-[13px] text-muted-foreground">
                <Icon name="check" size={14} className="mt-0.5 shrink-0 text-foreground" />
                {d}
              </li>
            ))}
          </ul>
        )}
        {c.tags && c.tags.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-2">
            {c.tags.map((t) => (
              <span key={t} className="rounded-full border border-border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                {t}
              </span>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

/** Progetti e case study dal portfolio di andromediaweb.it (immagini a colori). */
export function Cases() {
  // Un caso compare solo quando la sua immagine è presente in /public.
  const items = cases.items.filter((c) => publicAssetExists(c.image));
  const card = "group block overflow-hidden rounded-2xl border border-border transition-colors duration-500 hover:border-foreground";

  return (
    <section id="casi" className="scroll-mt-24 py-24 md:py-32">
      <div className="container-x">
        <SectionHead label={cases.microLabel} title={cases.title} />

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {items.map((c, i) => (
            <Reveal key={c.name} delay={(i % 2) * 0.1}>
              {c.url ? (
                <a href={c.url} target="_blank" rel="noopener noreferrer" className={card}>
                  <CaseBody c={c} />
                </a>
              ) : (
                <div className={card}>
                  <CaseBody c={c} />
                </div>
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
