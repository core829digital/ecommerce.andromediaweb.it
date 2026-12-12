import { Icon } from "@/components/icons";
import { SectionHead } from "@/components/section-head";
import { cases, type CaseStudy } from "@/lib/content";
import { publicAssetExists } from "@/lib/assets";

/** Contenuto di una card: identico per card con e senza link al sito del cliente. */
function CaseBody({ c, index, total, hasImage }: { c: CaseStudy; index: number; total: number; hasImage: boolean }) {
  const n = String(index + 1).padStart(2, "0");
  return (
    <>
      <div className="relative aspect-[2/1] overflow-hidden bg-muted md:aspect-auto md:min-h-[52vh]">
        {hasImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={c.image}
            alt={c.tagline ? `${c.name} — ${c.tagline}` : c.name}
            translate="no"
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          // segnaposto numerato di andromediaweb.it, finché l'immagine non è disponibile
          <div className="absolute inset-0 flex items-center justify-center bg-muted" aria-hidden="true">
            <span className="font-heading text-7xl text-muted-foreground/20">{n}</span>
          </div>
        )}
        {c.domain && (
          <span translate="no" className="absolute left-4 top-4 rounded-full border border-white/30 bg-black/50 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white backdrop-blur">
            {c.domain}
          </span>
        )}
      </div>

      <div className="flex flex-col justify-between gap-5 p-5 md:gap-8 md:p-10">
        <div className="flex items-start justify-between gap-4">
          <span className="font-sans text-xs tracking-[0.25em] text-muted-foreground">
            {n} / {String(total).padStart(2, "0")}
          </span>
          {c.url && (
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-all duration-300 group-hover:bg-foreground group-hover:text-background">
              <Icon name="arrow-up-right" size={15} />
            </span>
          )}
        </div>

        <div>
          {c.tagline && <p className="font-sans text-[10px] uppercase tracking-[0.25em] text-muted-foreground">{c.tagline}</p>}
          <h3 translate="no" className="mt-3 font-heading text-[1.352rem] leading-tight md:text-[2.16rem]">{c.name}</h3>
          {/* descrizione = il risultato ottenuto */}
          {c.summary && <p className="mt-3 font-heading text-[1.25rem] leading-snug md:mt-4 md:text-[1.6rem]">{c.summary}</p>}
          {c.did && c.did.length > 0 && (
            <ul className="mt-4 grid gap-1.5 md:mt-5 md:gap-2">
              {c.did.map((d) => (
                <li key={d} className="flex items-start gap-2 text-[13px] text-muted-foreground">
                  <Icon name="check" size={14} className="mt-0.5 shrink-0 text-foreground" />
                  {d}
                </li>
              ))}
            </ul>
          )}
          {c.tags && c.tags.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2 md:mt-6">
              {c.tags.map((t) => (
                <span key={t} className="rounded-full border border-border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                  {t}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

/**
 * Progetti e case study: card impilate in "sticky" che si coprono una con l'altra mentre si scorre
 * (la stessa animazione della sezione Lavori di andromediaweb.it).
 * Una card compare se ha l'immagine in /public oppure un risultato (`summary`).
 */
export function Cases() {
  const items = cases.items
    .map((c) => ({ c, hasImage: publicAssetExists(c.image) }))
    .filter(({ c, hasImage }) => hasImage || Boolean(c.summary));
  const card =
    "group mb-6 grid overflow-hidden rounded-2xl border border-border bg-background transition-colors duration-500 hover:border-foreground md:grid-cols-[1.15fr_1fr]";

  return (
    <section id="casi" className="scroll-mt-24 py-24 md:py-32">
      <div className="container-x">
        <SectionHead label={cases.microLabel} title={cases.title} />

        <div className="mt-14">
          {items.map(({ c, hasImage }, i) => (
            <div key={c.name} className="sticky" style={{ top: `calc(84px + ${i * 16}px)` }}>
              {c.url ? (
                <a href={c.url} target="_blank" rel="noopener noreferrer" className={card}>
                  <CaseBody c={c} index={i} total={items.length} hasImage={hasImage} />
                </a>
              ) : (
                <div className={card}>
                  <CaseBody c={c} index={i} total={items.length} hasImage={hasImage} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
