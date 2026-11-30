"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Icon } from "@/components/icons";
import { CallButton } from "@/components/call-button";
import { hero, offers, site } from "@/lib/content";
import { cn } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1] as const;

/** Lato di una cella della griglia di sfondo: deve coincidere con `grid-bg` (globals.css). */
const GRID = 72;

/**
 * Nodi del grafico in celle della griglia: [colonna, riga] relativi al primo nodo (riga 0 = cima).
 * Due varianti: 4 righe sugli schermi alti, 3 su quelli bassi (il grafico non invade il titolo).
 * Pendenza crescente: il fatturato accelera. I nodi intermedi sono le tappe (`hero.chart.milestones`).
 */
const LAYOUTS: Record<3 | 4, ReadonlyArray<readonly [number, number]>> = {
  4: [
    [0, 4],
    [3, 3],
    [5, 2],
    [6, 1],
    [7, 0],
  ],
  3: [
    [0, 3],
    [3, 2],
    [5, 1],
    [6, 0],
  ],
};

/** Tempi della sequenza (secondi). */
const AXIS_AT = 0.5;
const DRAW_AT = 0.9;
const DRAW_FOR = 2.4;

type Pt = readonly [number, number];
type Seg = { p0: Pt; c1: Pt; c2: Pt; p1: Pt };

/**
 * Curva monotona (Fritsch–Carlson) che passa ESATTAMENTE per i nodi, senza oscillazioni.
 * I punti di controllo hanno x equidistanti: dentro ogni segmento x è lineare nel parametro t,
 * quindi la y della curva per una x qualsiasi si calcola in modo esatto (vedi `yAt`).
 */
function monotone(pts: ReadonlyArray<Pt>): Seg[] {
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
  return pts.slice(0, -1).map((p0, i) => {
    const p1 = pts[i + 1];
    const dx = (p1[0] - p0[0]) / 3;
    return { p0, c1: [p0[0] + dx, p0[1] + t[i] * dx], c2: [p1[0] - dx, p1[1] - t[i + 1] * dx], p1 };
  });
}

const bez = (a: number, b: number, c: number, d: number, t: number) =>
  (1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t * t * c + t ** 3 * d;

const pathD = (segs: Seg[]) =>
  segs.reduce((d, s) => `${d} C${s.c1[0]} ${s.c1[1]}, ${s.c2[0]} ${s.c2[1]}, ${s.p1[0]} ${s.p1[1]}`, `M${segs[0].p0[0]} ${segs[0].p0[1]}`);

function yAt(segs: Seg[], x: number): number {
  const s = segs.find((g) => x <= g.p1[0]) ?? segs[segs.length - 1];
  const t = Math.min(1, Math.max(0, (x - s.p0[0]) / (s.p1[0] - s.p0[0])));
  return bez(s.p0[1], s.c1[1], s.c2[1], s.p1[1], t);
}

/** Frazione di lunghezza della curva raggiunta a una certa x: sincronizza tutto con la punta della linea. */
function lengthFraction(segs: Seg[]) {
  const xs: number[] = [];
  const ls: number[] = [];
  let len = 0;
  let prev: Pt | null = null;
  for (const s of segs) {
    for (let i = 0; i <= 48; i++) {
      const t = i / 48;
      const p: Pt = [bez(s.p0[0], s.c1[0], s.c2[0], s.p1[0], t), bez(s.p0[1], s.c1[1], s.c2[1], s.p1[1], t)];
      if (prev) len += Math.hypot(p[0] - prev[0], p[1] - prev[1]);
      xs.push(p[0]);
      ls.push(len);
      prev = p;
    }
  }
  return (x: number) => {
    const i = xs.findIndex((v) => v >= x);
    return i < 0 ? 1 : ls[i] / len;
  };
}

/** Etichetta a pillola: stesso stile della micro-label dell'hero. */
function Pill({ children, delay, reduce, strong = false }: { children: React.ReactNode; delay: number; reduce: boolean; strong?: boolean }) {
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 8, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay, duration: 0.6, ease: EASE }}
      className={cn(
        "flex items-center gap-2 whitespace-nowrap rounded-full border bg-background/80 font-mono uppercase backdrop-blur",
        strong ? "border-foreground px-4 py-2 text-[10px] tracking-[0.2em]" : "border-border px-3 py-1.5 text-[9px] tracking-[0.2em]"
      )}
    >
      {children}
    </motion.div>
  );
}

/**
 * Grafico "Fatturato in salita" disegnato SULLA griglia di sfondo dell'hero (stessa origine e passo 72px):
 * asse → curva tracciata → colonne della griglia che si accendono sotto la curva + area sfumata →
 * tappe con onda ed etichetta all'arrivo della linea → vertice pulsante → luce che percorre la curva.
 */
function GrowthChart({ reduce }: { reduce: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const uid = useId().replace(/:/g, "");
  const [size, setSize] = useState({ w: 0, h: 0 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width, h: e.contentRect.height }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const rows: 3 | 4 = size.h >= 860 ? 4 : 3;
  const nodes = LAYOUTS[rows];
  const span = nodes[nodes.length - 1][0];
  const lastCol = Math.floor(size.w / GRID) - 2; // una cella di respiro dal bordo destro
  const firstCol = lastCol - span;
  const topRow = 2; // sotto l'header a capsula
  const ready = size.w > 0 && firstCol > 0;

  const geo = useMemo(() => {
    if (!ready) return null;
    // +0.5: centro della linea di 1px della griglia
    const pts = nodes.map(([c, r]) => [(firstCol + c) * GRID + 0.5, (topRow + r) * GRID + 0.5] as const);
    const segs = monotone(pts);
    const d = pathD(segs);
    const x0 = pts[0][0];
    const end = pts[pts.length - 1];
    const base = pts[0][1];
    const frac = lengthFraction(segs);
    const columns = Array.from({ length: span + 1 }, (_, i) => {
      const x = (firstCol + i) * GRID + 0.5;
      return { x, top: yAt(segs, x), at: DRAW_AT + DRAW_FOR * frac(x) };
    }).filter((c) => base - c.top > 2);
    const milestones = pts.slice(1, -1).map((p, i) => ({ p, at: DRAW_AT + DRAW_FOR * frac(p[0]), label: hero.chart.milestones[i] }));
    return { d, area: `${d} L${end[0]} ${base} L${x0} ${base} Z`, x0, end, base, columns, milestones };
  }, [ready, nodes, firstCol, span]);

  const endAt = DRAW_AT + DRAW_FOR;

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
      {geo && (
        <>
          <svg className="absolute inset-0 h-full w-full overflow-visible">
            <defs>
              <linearGradient id={`${uid}-area`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="currentColor" stopOpacity="0.14" />
                <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
              </linearGradient>
              <clipPath id={`${uid}-reveal`}>
                <motion.rect
                  x={geo.x0 - 1}
                  y={0}
                  height={size.h}
                  initial={reduce ? false : { width: 0 }}
                  animate={{ width: geo.end[0] - geo.x0 + 2 }}
                  transition={{ delay: DRAW_AT, duration: DRAW_FOR, ease: "linear" }}
                />
              </clipPath>
            </defs>

            {/* asse di base, sulla linea della griglia */}
            <motion.line
              x1={geo.x0}
              x2={geo.end[0]}
              y1={geo.base}
              y2={geo.base}
              stroke="currentColor"
              strokeOpacity="0.3"
              initial={reduce ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: AXIS_AT, duration: 0.6, ease: EASE }}
            />
            {/* riferimento verticale del vertice */}
            <motion.line
              x1={geo.end[0]}
              x2={geo.end[0]}
              y1={geo.base}
              y2={geo.end[1]}
              stroke="currentColor"
              strokeOpacity="0.25"
              strokeDasharray="3 5"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: endAt, duration: 0.6 }}
            />

            {/* area sotto la curva, svelata insieme alla linea */}
            <path d={geo.area} fill={`url(#${uid}-area)`} clipPath={`url(#${uid}-reveal)`} />

            {/* colonne della griglia che si "accendono" sotto la curva */}
            {geo.columns.map((c) => (
              <motion.line
                key={c.x}
                x1={c.x}
                x2={c.x}
                y1={geo.base}
                y2={c.top}
                stroke="currentColor"
                strokeOpacity="0.18"
                initial={reduce ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: c.at, duration: 0.55, ease: EASE }}
              />
            ))}

            {/* la curva del fatturato */}
            <motion.path
              d={geo.d}
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              initial={reduce ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: DRAW_AT, duration: DRAW_FOR, ease: "linear" }}
            />

            {/* tappe: onda + nodo all'arrivo della linea */}
            {geo.milestones.map((m) => (
              <g key={m.label}>
                {!reduce && (
                  <motion.circle
                    cx={m.p[0]}
                    cy={m.p[1]}
                    fill="none"
                    stroke="currentColor"
                    r={4}
                    opacity={0}
                    // il primo fotogramma è invisibile: niente anello prima che la linea arrivi
                    animate={{ r: [4, 4, 18], opacity: [0, 0.5, 0] }}
                    transition={{ delay: m.at, duration: 1.1, times: [0, 0.02, 1], ease: "easeOut" }}
                  />
                )}
                <motion.circle
                  cx={m.p[0]}
                  cy={m.p[1]}
                  r="3.5"
                  fill="var(--background)"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  initial={reduce ? false : { scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: m.at, type: "spring", stiffness: 420, damping: 18 }}
                  style={{ transformBox: "fill-box", transformOrigin: "center" }}
                />
              </g>
            ))}

            {/* vertice: onde continue + punto pulsante */}
            {!reduce &&
              [0, 1].map((i) => (
                <motion.circle
                  key={i}
                  cx={geo.end[0]}
                  cy={geo.end[1]}
                  fill="none"
                  stroke="currentColor"
                  r={5}
                  opacity={0}
                  animate={{ r: [5, 5, 26], opacity: [0, 0.45, 0] }}
                  transition={{ delay: endAt + i * 1.2, duration: 2.4, times: [0, 0.02, 1], repeat: Infinity, ease: "easeOut" }}
                />
              ))}
            <motion.circle
              cx={geo.end[0]}
              cy={geo.end[1]}
              r="5"
              fill="currentColor"
              initial={reduce ? false : { scale: 0 }}
              animate={reduce ? { scale: 1 } : { scale: [0, 1.35, 1] }}
              transition={{ delay: endAt - 0.1, duration: 0.7, ease: EASE }}
              style={{ transformBox: "fill-box", transformOrigin: "center" }}
            />
          </svg>

          {/* luce che percorre la curva, a ciclo continuo */}
          {!reduce && (
            <span
              className="aw-travel absolute left-0 top-0 h-2 w-2 rounded-full bg-foreground shadow-[0_0_0_4px_oklch(0_0_0/8%),0_0_16px_2px_oklch(0_0_0/35%)] dark:shadow-[0_0_0_4px_oklch(1_0_0/10%),0_0_16px_2px_oklch(1_0_0/45%)]"
              style={{
                offsetPath: `path("${geo.d}")`,
                offsetRotate: "0deg",
                animation: `aw-travel 3.6s cubic-bezier(0.45, 0, 0.25, 1) ${endAt + 0.8}s infinite both`,
              }}
            />
          )}

          {/* etichette delle tappe, sopra-sinistra del nodo (zona libera: la curva sale verso destra) */}
          {geo.milestones.map((m) => (
            <div key={m.label} className="absolute" style={{ left: m.p[0] - 12, top: m.p[1] - 12, transform: "translate(-100%, -100%)" }}>
              <Pill delay={m.at + 0.05} reduce={reduce}>
                <span className="h-1 w-1 rounded-full bg-foreground" />
                {m.label}
              </Pill>
            </div>
          ))}

          {/* vertice */}
          <div className="absolute" style={{ left: geo.end[0] - 14, top: geo.end[1] - 18, transform: "translate(-100%, -100%)" }}>
            <Pill delay={endAt + 0.2} reduce={reduce} strong>
              <Icon name="trend" size={13} strokeWidth={1.75} />
              {hero.chart.label}
            </Pill>
          </div>

          {/* etichette dell'asse */}
          <motion.div
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: AXIS_AT + 0.4, duration: 0.6 }}
            className="micro-label absolute !text-[9px]"
            style={{ left: geo.x0, top: geo.base + 10 }}
          >
            {hero.chart.axisStart}
          </motion.div>
          <motion.div
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: endAt, duration: 0.6 }}
            className="micro-label absolute !text-[9px]"
            style={{ left: geo.end[0], top: geo.base + 10, transform: "translateX(-100%)" }}
          >
            {hero.chart.axisEnd}
          </motion.div>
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
      <GrowthChart reduce={reduce} />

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
