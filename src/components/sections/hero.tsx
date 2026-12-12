"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Icon } from "@/components/icons";
import { CallButton } from "@/components/call-button";
import { hero, offers, site } from "@/lib/content";
import { useAutoTranslatedLines } from "@/lib/auto-translate";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Hero centrale in stile SaaS: etichetta, titolo, descrizione e CTA allineati al centro.
 * Sfondo pulito: solo la leggera luce che scende dall'alto (nessuna griglia, nessun grafico).
 */
export function Hero() {
  const reduce = useReducedMotion() ?? false;
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-14%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  // il titolo è una frase spezzata su due righe: si traduce intero (vedi useAutoTranslatedLines)
  const titleLines = useAutoTranslatedLines([hero.titleA, hero.titleB]);

  return (
    <section id="top" ref={ref} className="relative flex min-h-svh flex-col overflow-hidden bg-background">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[540px] w-[540px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,oklch(0_0_0/6%),transparent_70%)] dark:bg-[radial-gradient(circle,oklch(1_0_0/7%),transparent_70%)]"
      />

      <motion.div
        style={reduce ? undefined : { y, opacity }}
        className="container-x relative z-10 flex flex-1 flex-col items-center justify-center pb-16 pt-32 text-center"
      >
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: EASE }}
          className="mb-8 inline-flex max-w-full items-center gap-2.5 rounded-full border border-border bg-background/60 py-1.5 pl-3 pr-4 backdrop-blur"
        >
          <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-foreground" />
          <span className="font-mono text-[10px] uppercase tracking-[0.22em]">{hero.microLabel}</span>
        </motion.p>

        <h1 data-aw-react="" className="font-heading text-[11.5vw] leading-[0.95] tracking-tight sm:text-[3.6rem] md:text-[4.8rem] lg:text-[6rem]">
          {titleLines.map((line, i) => (
            <span key={i} className="-mb-[0.18em] block overflow-hidden pb-[0.18em]">
              <motion.span
                className={i === 1 ? "block text-muted-foreground" : "block"}
                initial={reduce ? false : { y: "135%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.9, delay: 0.35 + i * 0.15, ease: EASE }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85, duration: 0.7 }}
          className="mt-8 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg"
        >
          {hero.subtitle}
        </motion.p>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.7 }}
          className="mt-10 flex flex-col items-center gap-3 sm:flex-row"
        >
          <CallButton label={hero.ctaPrimary} href={site.analysisHref} />
          <a
            href="#casi"
            className="group flex h-12 items-center justify-center gap-3 whitespace-nowrap rounded-full border border-border px-7 font-sans text-xs tracking-[0.02em] transition-all duration-300 hover:border-foreground"
          >
            {hero.ctaSecondary}
            <Icon name="arrow-right" size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </motion.div>

        <motion.ul
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-12 flex flex-wrap justify-center gap-2"
        >
          {offers.map((o) => (
            <li
              key={o}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 py-1.5 pl-2 pr-3.5 text-[13px] backdrop-blur"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-foreground text-background">
                <Icon name="check" size={12} />
              </span>
              {o}
            </li>
          ))}
        </motion.ul>
      </motion.div>
    </section>
  );
}
