"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Icon, type IconName } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { SectionHead } from "@/components/section-head";
import { levers, type Lever } from "@/lib/content";
import { cn } from "@/lib/utils";

/** Card di una leva: icona, numero, titolo, descrizione e il numero che migliora. */
function LeverCard({ lever, index, className }: { lever: Lever; index: number; className?: string }) {
  return (
    <article
      className={cn(
        "group flex h-full flex-col justify-between gap-10 rounded-2xl border border-border bg-background p-6 transition-colors duration-500 hover:border-foreground",
        className
      )}
    >
      <div className="flex items-start justify-between">
        <span className="flex h-11 w-11 items-center justify-center rounded-full border border-border transition-all duration-500 group-hover:bg-foreground group-hover:text-background">
          <Icon name={lever.icon as IconName} size={19} />
        </span>
        <span className="font-mono text-[11px] tracking-[0.2em] text-muted-foreground">{String(index + 1).padStart(2, "0")}</span>
      </div>
      <div>
        <h3 className="font-heading text-[1.3rem] leading-[1.1]">{lever.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{lever.body}</p>
        <p className="mt-5 inline-flex items-center gap-2 border-t border-border pt-4 font-mono text-[10px] uppercase tracking-[0.18em]">
          <Icon name="trend" size={13} />
          {lever.metric}
        </p>
      </div>
    </article>
  );
}

/**
 * Le 8 leve di crescita, a scorrimento ORIZZONTALE (stesso schema dei Servizi di andromediaweb.it):
 * - desktop: sezione fissata, il binario scorre in orizzontale guidato dallo scroll verticale;
 * - mobile: carosello nativo con swipe e aggancio alle card;
 * - prefers-reduced-motion: elenco statico a griglia.
 */
export function Levers() {
  const reduce = useReducedMotion();

  if (reduce) {
    return (
      <section id="leve" className="scroll-mt-24 py-24 md:py-32">
        <div className="container-x">
          <SectionHead label={levers.microLabel} title={levers.title} />
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {levers.items.map((l, i) => (
              <Reveal key={l.title} delay={(i % 4) * 0.06} className="h-full">
                <LeverCard lever={l} index={i} />
              </Reveal>
            ))}
          </div>
          <p className="mt-10 max-w-xl text-sm leading-relaxed text-muted-foreground">{levers.note}</p>
        </div>
      </section>
    );
  }

  return (
    <section id="leve" className="scroll-mt-24">
      <div className="md:hidden">
        <MobileLevers />
      </div>
      <div className="hidden md:block">
        <PinnedLevers />
      </div>
    </section>
  );
}

/** Mobile: carosello orizzontale nativo (swipe). */
function MobileLevers() {
  return (
    <div className="py-24">
      <div className="container-x">
        <SectionHead label={levers.microLabel} title={levers.title} />
      </div>
      <div
        className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-3 scroll-px-5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        data-lenis-prevent
      >
        {levers.items.map((l, i) => (
          <div key={l.title} className="flex w-[80vw] max-w-[22rem] shrink-0 snap-start">
            <LeverCard lever={l} index={i} className="min-h-[21rem] w-full" />
          </div>
        ))}
      </div>
      <div className="container-x mt-4">
        <span className="micro-label">Scorri →</span>
        <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted-foreground">{levers.note}</p>
      </div>
    </div>
  );
}

/**
 * Desktop: l'altezza della sezione è 100svh + la distanza orizzontale da percorrere,
 * quindi la card scorre alla stessa velocità dello scroll della pagina.
 */
function PinnedLevers() {
  const ref = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [maxX, setMaxX] = useState(0);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -maxX]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const measure = () => setMaxX(Math.max(0, track.scrollWidth - window.innerWidth));
    const raf = requestAnimationFrame(measure);
    window.addEventListener("resize", measure);
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", measure);
      ro.disconnect();
    };
  }, []);

  // Allinea la prima card al contenitore del sito (max 80rem, padding 2rem).
  const lead = "calc(max(0px, (100vw - 80rem) / 2) + 2rem)";

  return (
    <div ref={ref} className="relative" style={{ height: `calc(100svh + ${maxX}px)` }}>
      <div className="sticky top-0 flex h-svh flex-col justify-center overflow-hidden pt-16">
        <div className="container-x">
          <SectionHead label={levers.microLabel} title={levers.title} />
        </div>

        <motion.div
          ref={trackRef}
          style={{ x, paddingLeft: lead, paddingRight: lead }}
          className="mt-10 flex w-max gap-5 will-change-transform"
        >
          {levers.items.map((l, i) => (
            <div key={l.title} className="flex h-[clamp(300px,40svh,360px)] w-[min(24rem,30vw)] min-w-[17rem] shrink-0">
              <LeverCard lever={l} index={i} />
            </div>
          ))}
        </motion.div>

        <div className="container-x mt-8">
          <div className="h-px w-full overflow-hidden bg-border">
            <motion.div className="h-px origin-left bg-foreground" style={{ scaleX: scrollYProgress }} />
          </div>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted-foreground">{levers.note}</p>
        </div>
      </div>
    </div>
  );
}
