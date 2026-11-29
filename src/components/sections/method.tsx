"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Icon } from "@/components/icons";
import { SectionHead } from "@/components/section-head";
import { method, type Phase } from "@/lib/content";
import { cn } from "@/lib/utils";

function PhaseCard({ p, compact }: { p: Phase; compact?: boolean }) {
  return (
    <article
      className={cn(
        "relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-background",
        compact ? "p-6" : "p-10 xl:p-12"
      )}
    >
      {/* numero fantasma a contorno */}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute -right-[0.04em] -top-[0.2em] select-none font-heading leading-none text-transparent [-webkit-text-stroke:1px_var(--border)]",
          compact ? "text-[44vw]" : "text-[min(26vw,360px)]"
        )}
      >
        {p.index}
      </span>

      <div className="relative flex items-center gap-3">
        <span className="font-mono text-[12px]">{p.index}</span>
        <span className="h-px w-8 bg-border" />
        <span className="micro-label">Orbita {Number(p.index)}</span>
      </div>

      <h3 className={cn("relative mt-6 font-heading", compact ? "text-[2.6rem] leading-[0.95]" : "text-[min(6vw,88px)] leading-[0.92]")}>
        {p.name}
      </h3>
      <p className={cn("relative mt-3 text-muted-foreground", compact ? "text-xl" : "text-[min(2.2vw,30px)]")}>{p.tagline}</p>
      <p className={cn("relative mt-6 max-w-[46ch] leading-relaxed text-muted-foreground", compact ? "text-[15px]" : "text-[17px]")}>
        {p.body}
      </p>

      <div className="relative mt-6 flex flex-col items-start gap-1.5 rounded-xl border border-border bg-muted/50 p-4 sm:flex-row sm:gap-3">
        <span className="mt-0.5 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.14em]">Per capirci</span>
        <p className="text-[14px] leading-snug">{p.simple}</p>
      </div>

      <div className="relative mt-auto pt-8">
        <p className="micro-label mb-3">Cosa ottieni</p>
        <ul className={cn("grid gap-x-6 gap-y-2.5", !compact && "sm:grid-cols-2")}>
          {p.deliverables.map((d) => (
            <li key={d} className="flex items-start gap-2.5 text-[14px]">
              <Icon name="check" size={16} className="mt-0.5 shrink-0" />
              {d}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

/** Desktop: lo scroll verticale fa scorrere le 4 orbite in orizzontale. */
function PinnedMethod() {
  const ref = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [maxX, setMaxX] = useState(0);
  const [active, setActive] = useState(-1);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -maxX]);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const seg = v * method.phases.length;
    setActive(v < 0.12 ? -1 : Math.min(method.phases.length - 1, Math.floor(seg)));
  });

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const measure = () => setMaxX(Math.max(0, track.scrollWidth - window.innerWidth));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  return (
    <div ref={ref} className="relative h-[420vh]">
      <div className="sticky top-0 flex h-svh items-center overflow-hidden">
        <motion.div ref={trackRef} style={{ x }} className="flex h-full items-center will-change-transform">
          <div className="flex h-full w-[min(100vw,1100px)] shrink-0 flex-col justify-center px-[max(32px,calc((100vw-1280px)/2+32px))]">
            <SectionHead label={method.microLabel} title={method.title} />
            <div className="mt-12 flex flex-wrap items-center gap-5">
              {method.phases.map((p) => (
                <div key={p.index} className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-border font-mono text-xs">{p.index}</span>
                  <span className="text-sm text-muted-foreground">{p.name}</span>
                </div>
              ))}
            </div>
            <p className="micro-label mt-14 flex items-center gap-3">
              Scorri per esplorare le orbite <Icon name="arrow-right" size={14} />
            </p>
          </div>
          {method.phases.map((p) => (
            <div key={p.index} className="flex h-full w-[min(62vw,820px)] shrink-0 items-center pr-8">
              <div className="h-[min(78svh,720px)] w-full">
                <PhaseCard p={p} />
              </div>
            </div>
          ))}
          <div className="w-[8vw] shrink-0" />
        </motion.div>

        <div className="pointer-events-none absolute bottom-8 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-border bg-background/80 p-1.5 backdrop-blur-md">
          {method.phases.map((p, i) => (
            <span
              key={p.index}
              className={cn(
                "flex h-9 items-center justify-center rounded-full px-4 text-[12px] transition-all duration-500",
                active === i ? "bg-foreground text-background" : "text-muted-foreground"
              )}
            >
              {p.index}
              <span className={cn("overflow-hidden transition-all duration-500", active === i ? "ml-1.5 max-w-[120px]" : "max-w-0")}>
                {p.name}
              </span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Mobile / tablet / reduced motion: carte impilate sticky. */
function StackedMethod() {
  return (
    <div className="container-x py-24">
      <SectionHead label={method.microLabel} title={method.title} />
      <div className="mt-12 space-y-5">
        {method.phases.map((p, i) => (
          <div key={p.index} className="sticky" style={{ top: `${84 + i * 14}px` }}>
            <PhaseCard p={p} compact />
          </div>
        ))}
      </div>
    </div>
  );
}

export function Method() {
  const reduce = useReducedMotion();
  return (
    <section id="metodo" className="relative scroll-mt-0">
      {reduce ? (
        <StackedMethod />
      ) : (
        <>
          <div className="hidden lg:block">
            <PinnedMethod />
          </div>
          <div className="lg:hidden">
            <StackedMethod />
          </div>
        </>
      )}
    </section>
  );
}
