"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { Icon } from "@/components/icons";
import { SectionHead } from "@/components/section-head";
import { demo } from "@/lib/content";
import { cn } from "@/lib/utils";

const fmt = (n: number, decimals = 0) =>
  n.toLocaleString("it-IT", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

// Curva vendite: 12 mesi, valori normalizzati 0..1
const POINTS = [0.12, 0.14, 0.13, 0.18, 0.24, 0.3, 0.36, 0.45, 0.52, 0.64, 0.78, 0.92];

function Dashboard({ p }: { p: number }) {
  const step = Math.min(demo.steps.length - 1, Math.floor(p * demo.steps.length));
  const w = 520;
  const h = 180;
  const visible = Math.max(2, Math.round(2 + p * (POINTS.length - 2)));
  const pts = POINTS.slice(0, visible).map((v, i) => [(i / (POINTS.length - 1)) * w, h - v * h] as const);
  const line = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const area = `${line} L${pts[pts.length - 1][0].toFixed(1)} ${h} L0 ${h} Z`;

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-background shadow-[0_30px_80px_-40px_oklch(0_0_0/35%)]">
      {/* barra finestra */}
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-border" />
        <span className="h-2.5 w-2.5 rounded-full bg-border" />
        <span className="h-2.5 w-2.5 rounded-full bg-border" />
        <span className="ml-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Dashboard crescita · 12 mesi</span>
      </div>

      <div className="grid grid-cols-2 gap-px bg-border md:grid-cols-4">
        {demo.kpis.map((k) => {
          const v = k.from + (k.to - k.from) * p;
          const delta = ((v - k.from) / k.from) * 100;
          return (
            <div key={k.label} className="bg-background p-4">
              <p className="micro-label text-[9px]">{k.label}</p>
              <p className="mt-2 font-heading text-[1.6rem] leading-none tabular-nums md:text-[1.9rem]">
                {k.prefix ?? ""}
                {fmt(v, k.decimals ?? 0)}
                {k.suffix ?? ""}
              </p>
              <p className="mt-2 inline-flex items-center gap-1 font-mono text-[10px] text-muted-foreground">
                <Icon name="trend" size={11} /> +{fmt(delta)}%
              </p>
            </div>
          );
        })}
      </div>

      <div className="grid gap-px bg-border md:grid-cols-[1.6fr_1fr]">
        <div className="bg-background p-4">
          <svg viewBox={`0 0 ${w} ${h}`} className="h-auto w-full overflow-visible" aria-hidden="true">
            {[0, 1, 2, 3].map((i) => (
              <line key={i} x1="0" x2={w} y1={(h / 4) * i + 0.5} y2={(h / 4) * i + 0.5} stroke="currentColor" strokeOpacity="0.07" />
            ))}
            <path d={area} fill="currentColor" fillOpacity="0.06" />
            <path d={line} fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
            <circle cx={pts[pts.length - 1][0]} cy={pts[pts.length - 1][1]} r="4.5" fill="currentColor" />
          </svg>
        </div>
        <ul className="space-y-2 bg-background p-4">
          {demo.feed.map((f, i) => (
            <li
              key={f}
              className={cn(
                "flex items-center gap-2.5 rounded-lg border border-border px-3 py-2 text-[12px] transition-all duration-500",
                i <= step ? "translate-x-0 opacity-100" : "translate-x-3 opacity-0"
              )}
            >
              <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-foreground text-background">
                <Icon name="check" size={10} />
              </span>
              {f}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Steps({ p }: { p: number }) {
  const step = Math.min(demo.steps.length - 1, Math.floor(p * demo.steps.length));
  return (
    <ol className="flex flex-wrap gap-2">
      {demo.steps.map((s, i) => (
        <li
          key={s}
          className={cn(
            "flex h-9 items-center gap-2 rounded-full border px-4 text-[12px] transition-all duration-500",
            i <= step ? "border-foreground bg-foreground text-background" : "border-border text-muted-foreground"
          )}
        >
          <span className="font-mono text-[10px]">0{i + 1}</span>
          {s}
        </li>
      ))}
    </ol>
  );
}

export function GrowthDemo() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(reduce ? 1 : 0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (reduce) return;
    const next = Math.round(Math.min(1, Math.max(0, (v - 0.05) / 0.85)) * 100) / 100;
    setP((prev) => (prev === next ? prev : next));
  });

  const progress = reduce ? 1 : p;

  return (
    <section aria-label={demo.microLabel} className="relative">
      <div ref={ref} className={cn("relative", reduce ? "" : "h-[260vh]")}>
        <div className={cn("flex items-center", reduce ? "py-24" : "sticky top-0 min-h-svh py-20")}>
          <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <SectionHead label={demo.microLabel} title={demo.title} />
              <div className="mt-8">
                <Steps p={progress} />
              </div>
              <p className="mt-6 text-xs text-muted-foreground">{demo.disclaimer}</p>
            </div>
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            >
              <Dashboard p={progress} />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
