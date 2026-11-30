"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Icon } from "@/components/icons";
import { CallButton } from "@/components/call-button";
import { hero, offers, site } from "@/lib/content";

const EASE = [0.16, 1, 0.3, 1] as const;

/** Lato di una cella della griglia di sfondo: deve coincidere con `grid-bg` (globals.css). */
const GRID = 72;

/**
 * Nodi del grafico in celle della griglia: [colonna, riga] relativi al primo nodo.
 * Pendenza crescente (1/3 → 1/2 → 1): il fatturato accelera.
 */
const NODES: ReadonlyArray<readonly [number, number]> = [
  [0, 3],
  [3, 2],
  [5, 1],
  [6, 0],
];

/**
 * Curva monotona (Fritsch–Carlson) che passa ESATTAMENTE per i punti dati,
 * senza oscillazioni: la linea tocca le intersezioni della griglia e sale sempre.
 */
function monotonePath(pts: ReadonlyArray<readonly [number, number]>): string {
  const n = pts.length;
  const m: number[] = [];
  for (let i = 0; i < n - 1; i++) m.push((pts[i + 1][1] - pts[i][1]) / (pts[i + 1][0] - pts[i][0]));
  const t: number[] = [m[0]];
  for (let i = 1; i < n - 1; i++) t.push(m[i - 1] * m[i] <= 0 ? 0 : (m[i - 1] + m[i]) / 2);
  t.push(m[n - 2]);
  for (let i = 0; i < n - 1; i++) {
    if (m[i] === 0) {
      t[i] = 0;
      t[i + 1] = 0;
      continue;
    }
    const a = t[i] / m[i];
    const b = t[i + 1] / m[i];
    const h = a * a + b * b;
    if (h > 9) {
      const tau = 3 / Math.sqrt(h);
      t[i] = tau * a * m[i];
      t[i + 1] = tau * b * m[i];
    }
  }
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 0; i < n - 1; i++) {
    const [x0, y0] = pts[i];
    const [x1, y1] = pts[i + 1];
    const dx = (x1 - x0) / 3;
    d += ` C${x0 + dx} ${y0 + t[i] * dx}, ${x1 - dx} ${y1 - t[i + 1] * dx}, ${x1} ${y1}`;
  }
  return d;
}

/**
 * Grafico "fatturato in salita" disegnato SULLA griglia di sfondo dell'hero:
 * stessa origine (inset-0 della sezione) e stesso passo (72px), quindi ogni nodo
 * della linea cade su un'intersezione. Nessuna griglia propria.
 */
function GrowthOrbit({ reduce }: { reduce: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const cols = Math.floor(width / GRID);
  const lastCol = cols - 2; // una cella di respiro dal bordo destro
  const firstCol = lastCol - NODES[NODES.length - 1][0];
  const topRow = 2; // sotto l'header a capsula
  const ready = width > 0 && firstCol > 0;
  // +0.5: centro della linea di 1px della griglia
  const pts = NODES.map(([c, r]) => [(firstCol + c) * GRID + 0.5, (topRow + r) * GRID + 0.5] as const);
  const end = pts[pts.length - 1];

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
      {ready && (
        <>
          <svg className="absolute inset-0 h-full w-full overflow-visible">
            <motion.path
              d={monotonePath(pts)}
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              initial={reduce ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2.2, delay: 0.9, ease: EASE }}
            />
            <motion.circle
              cx={end[0]}
              cy={end[1]}
              r="5"
              fill="currentColor"
              initial={reduce ? false : { scale: 0 }}
              animate={{ scale: [1, 1.6, 1] }}
              transition={{ delay: 3, duration: 2.4, repeat: Infinity }}
              style={{ transformBox: "fill-box", transformOrigin: "center" }}
            />
          </svg>
          <div className="absolute" style={{ left: end[0], top: end[1] - 22, transform: "translate(-100%, -100%)" }}>
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.6, duration: 0.8 }}
              className="whitespace-nowrap rounded-full border border-border bg-background/80 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] backdrop-blur"
            >
              <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-foreground align-middle" />
              Fatturato in salita
            </motion.div>
          </div>
        </>
      )}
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
            <CallButton label={hero.ctaPrimary} href={site.analysisHref} />
            <a
              href="#casi"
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
