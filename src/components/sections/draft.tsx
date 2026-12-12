"use client";

import { useMemo, useState, type CSSProperties } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CallButton } from "@/components/call-button";
import { Icon } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { SectionHead } from "@/components/section-head";
import { draft, site } from "@/lib/content";
import { cn } from "@/lib/utils";

type SectorKey = (typeof draft.sectors)[number]["key"];
type StyleKey = (typeof draft.styles)[number]["key"];

const EASE = [0.16, 1, 0.3, 1] as const;

/** "Il Mio Shop!" → "ilmioshop" (dominio dell'anteprima). */
function toSlug(name: string): string {
  const s = name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]/g, "")
    .slice(0, 24);
  return s || "iltuoshop";
}

/** Chip di scelta: stesso stile dei chip "Di cosa hai bisogno?" del modulo contatti. */
function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "h-10 rounded-full border px-4 text-xs transition-colors",
        active ? "border-foreground bg-foreground text-background" : "border-border hover:border-foreground"
      )}
    >
      {children}
    </button>
  );
}

/** Anteprima del negozio: finestra browser come la dashboard della demo, tutta in scala di grigi. */
function Preview({ name, sector, style }: { name: string; sector: SectorKey; style: StyleKey }) {
  const reduce = useReducedMotion();
  const current = draft.sectors.find((s) => s.key === sector);
  const headline = current?.headline ?? "";
  // Colori del settore: ridefiniscono i token del tema SOLO dentro l'anteprima (il negozio cambia aspetto,
  // il resto della pagina no). Senza colori (settore "Altro") valgono i colori neutri del sito.
  const c = current?.colors;
  const themeVars = c
    ? ({
        "--background": c.bg,
        "--foreground": c.fg,
        "--muted": c.muted,
        "--muted-foreground": c.mutedFg,
        "--border": c.border,
      } as CSSProperties)
    : undefined;
  const shopName = name.trim() || draft.namePlaceholder;
  const products = style === "minimal" ? 4 : style === "elegante" ? 3 : 2;

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-background shadow-[0_30px_80px_-40px_oklch(0_0_0/35%)]">
      {/* barra finestra */}
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-border" />
        <span className="h-2.5 w-2.5 rounded-full bg-border" />
        <span className="h-2.5 w-2.5 rounded-full bg-border" />
        <span translate="no" className="ml-3 truncate font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
          {toSlug(name)}.it
        </span>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={`${sector}-${style}`}
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? undefined : { opacity: 0, y: -6 }}
          transition={{ duration: 0.35, ease: EASE }}
          style={themeVars}
          className="bg-background p-4 text-foreground md:p-6"
        >
          {/* header del negozio */}
          <div className="flex items-center justify-between gap-4">
            {/* il nome digitato dal visitatore non va mai tradotto */}
            <span translate={name.trim() ? "no" : undefined} className={cn("truncate font-heading text-lg leading-none", style === "audace" && "uppercase tracking-tight")}>
              {shopName}
            </span>
            <span className="flex items-center gap-3">
              <span className="hidden gap-2 sm:flex">
                {[0, 1, 2].map((i) => (
                  <span key={i} className="h-1.5 w-8 rounded-full bg-border" />
                ))}
              </span>
              <Icon name="cart" size={16} />
            </span>
          </div>

          {/* hero del negozio */}
          <div
            className={cn(
              "mt-4 flex flex-col gap-4 p-6 md:p-8",
              style === "minimal" && "items-start border border-border bg-muted/50",
              style === "elegante" && "items-center rounded-xl border border-border text-center",
              style === "audace" && "items-start rounded-2xl bg-foreground text-background"
            )}
          >
            <p className="micro-label">{draft.sectors.find((s) => s.key === sector)?.label}</p>
            <p
              className={cn(
                "max-w-[18ch] font-heading leading-[1.05]",
                style === "audace" ? "text-[1.9rem] uppercase md:text-[2.3rem]" : "text-[1.5rem] md:text-[1.8rem]"
              )}
            >
              {headline}
            </p>
            <span
              className={cn(
                "inline-flex h-9 items-center px-5 text-[11px]",
                style === "minimal" && "border border-foreground",
                style === "elegante" && "rounded-full border border-foreground",
                style === "audace" && "rounded-full bg-background text-foreground"
              )}
            >
              {draft.shopCta}
            </span>
          </div>

          {/* griglia prodotti */}
          <div className={cn("mt-4 grid gap-3", products === 4 ? "grid-cols-4" : products === 3 ? "grid-cols-3" : "grid-cols-2")}>
            {Array.from({ length: products }, (_, i) => (
              <div key={i}>
                <div
                  className={cn(
                    "grid-bg bg-muted",
                    style === "minimal" && "aspect-square",
                    style === "elegante" && "aspect-[3/4] rounded-xl",
                    style === "audace" && "aspect-[4/3] rounded-2xl"
                  )}
                />
                <span className="mt-2 block h-1.5 w-3/4 rounded-full bg-border" />
                <span className="mt-1.5 block h-1.5 w-1/3 rounded-full bg-foreground/60" />
              </div>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/** "Ti regaliamo la bozza del tuo e-commerce": configuratore con anteprima in tempo reale. */
export function Draft() {
  const [name, setName] = useState("");
  const [sector, setSector] = useState<SectorKey>(draft.sectors[0].key);
  const [style, setStyle] = useState<StyleKey>(draft.styles[0].key);

  // La richiesta arriva su WhatsApp con le scelte già compilate.
  const href = useMemo(() => {
    const sectorLabel = draft.sectors.find((s) => s.key === sector)?.label ?? "";
    const styleLabel = draft.styles.find((s) => s.key === style)?.label ?? "";
    const text = [
      "Ciao Andromedia Web! Vorrei la bozza gratuita del mio e-commerce.",
      `Nome shop: ${name.trim() || "-"}`,
      `Settore: ${sectorLabel}`,
      `Stile: ${styleLabel}`,
    ].join("\n");
    return `${site.contact.whatsapp}?text=${encodeURIComponent(text)}`;
  }, [name, sector, style]);

  return (
    <section id="bozza" className="scroll-mt-24 py-24 md:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <SectionHead label={draft.microLabel} title={draft.title} />
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
              {draft.body.split(draft.bodyHighlight).map((part, i, all) => (
                <span key={i}>
                  {part}
                  {i < all.length - 1 && (
                    <span className="rounded-md bg-foreground px-1.5 py-0.5 font-medium text-background">{draft.bodyHighlight}</span>
                  )}
                </span>
              ))}
            </p>

            <div className="mt-10 space-y-6">
              <label className="block">
                <span className="micro-label mb-3 block">{draft.nameLabel}</span>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value.slice(0, 40))}
                  placeholder={draft.namePlaceholder}
                  className="h-12 w-full max-w-sm rounded-xl border border-border bg-transparent px-4 text-sm outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-foreground"
                />
              </label>

              <fieldset>
                <legend className="micro-label mb-3">{draft.sectorLabel}</legend>
                <div className="flex flex-wrap gap-2">
                  {draft.sectors.map((s) => (
                    <Chip key={s.key} active={sector === s.key} onClick={() => setSector(s.key)}>
                      {s.label}
                    </Chip>
                  ))}
                </div>
              </fieldset>

              <fieldset>
                <legend className="micro-label mb-3">{draft.styleLabel}</legend>
                <div className="flex flex-wrap gap-2">
                  {draft.styles.map((s) => (
                    <Chip key={s.key} active={style === s.key} onClick={() => setStyle(s.key)}>
                      {s.label}
                    </Chip>
                  ))}
                </div>
              </fieldset>
            </div>

            <CallButton label={draft.cta} href={href} className="mt-10 h-14 px-9" />
            <p className="mt-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              <Icon name="whatsapp" size={13} /> {draft.ctaNote}
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <p className="micro-label mb-4">{draft.previewLabel}</p>
          <Preview name={name} sector={sector} style={style} />
        </Reveal>
      </div>
    </section>
  );
}
