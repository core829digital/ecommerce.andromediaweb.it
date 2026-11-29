"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Icon } from "@/components/icons";
import { CallButton } from "@/components/call-button";
import { hero, offers, site } from "@/lib/content";

const EASE = [0.16, 1, 0.3, 1] as const;

/** Mini grafico di crescita disegnato in SVG, che si traccia all'apertura. */
function GrowthOrbit({ reduce }: { reduce: boolean }) {
  const path = "M0 150 C 60 148, 90 132, 130 128 S 200 118, 240 92 S 320 52, 400 18";
  return (
    <div aria-hidden="true" className="pointer-events-none absolute right-[5%] top-[20%] hidden w-[40vw] max-w-[560px] lg:block">
      <svg viewBox="0 0 400 170" className="h-auto w-full overflow-visible">
        {[0, 1, 2, 3].map((i) => (
          <line key={i} x1="0" x2="400" y1={20 + i * 43} y2={20 + i * 43} stroke="currentColor" strokeOpacity="0.08" />
        ))}
        <motion.path
          d={path}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          initial={reduce ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.2, delay: 0.9, ease: EASE }}
        />
        <motion.circle
          cx="400"
          cy="18"
          r="5"
          fill="currentColor"
          initial={reduce ? false : { scale: 0 }}
          animate={{ scale: [1, 1.6, 1] }}
          transition={{ delay: 3, duration: 2.4, repeat: Infinity }}
        />
      </svg>
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.6, duration: 0.8 }}
        className="absolute right-0 top-[-14%] rounded-full border border-border bg-background/80 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] backdrop-blur"
      >
        <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-foreground align-middle" />
        Vendite in crescita
      </motion.div>
    </div>
  );
}

export function Hero() {
  const reduce = useReducedMotion() ?? false;
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-14%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <section id="top" ref={ref} className="relative flex min-h-svh flex-col overflow-hidden bg-background">
      <div aria-hidden="true" className="grid-bg grid-bg-fade pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[540px] w-[540px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,oklch(0_0_0/6%),transparent_70%)] dark:bg-[radial-gradient(circle,oklch(1_0_0/7%),transparent_70%)]"
      />
      <GrowthOrbit reduce={reduce} />

      <motion.div style={reduce ? undefined : { y, opacity }} className="container-x relative z-10 flex flex-1 flex-col justify-end pb-10 pt-36">
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: EASE }}
          className="mb-8 inline-flex max-w-full items-center gap-2.5 self-start rounded-full border border-border bg-background/60 py-1.5 pl-3 pr-4 backdrop-blur"
        >
          <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-foreground" />
          <span className="font-mono text-[10px] uppercase tracking-[0.22em]">{hero.microLabel}</span>
        </motion.p>

        <h1 className="font-heading text-[12.5vw] leading-[0.95] tracking-tight sm:text-[4rem] md:text-[5rem] lg:text-[6.48rem]">
          {[hero.titleA, hero.titleB].map((line, i) => (
            <span key={line} className="-mb-[0.18em] block overflow-hidden pb-[0.18em]">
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

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85, duration: 0.7 }}
          className="mt-10 flex flex-col gap-10 md:flex-row md:items-end md:justify-between"
        >
          <p className="max-w-md text-base leading-relaxed text-muted-foreground md:text-lg">{hero.subtitle}</p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <CallButton label={hero.ctaPrimary} href={site.contact.calendly} />
            <a
              href="#metodo"
              className="group flex h-12 items-center justify-center gap-3 whitespace-nowrap rounded-full border border-border px-7 font-sans text-xs tracking-[0.02em] transition-all duration-300 hover:border-foreground"
            >
              {hero.ctaSecondary}
              <Icon name="arrow-right" size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-12 flex items-center justify-between gap-6 border-t border-border pt-5"
        >
          <ul className="flex flex-wrap gap-2">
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
          </ul>
          <span className="micro-label hidden xl:inline">Scorri ↓</span>
        </motion.div>
      </motion.div>
    </section>
  );
}
