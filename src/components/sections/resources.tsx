"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Icon } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { SectionHead } from "@/components/section-head";
import { resources } from "@/lib/content";

/** Risorse gratuite: checklist apribili, con spunte interattive. */
export function Resources() {
  const [open, setOpen] = useState<number | null>(null);
  const [done, setDone] = useState<Record<string, boolean>>({});

  return (
    <section id="risorse" className="scroll-mt-24 py-24 md:py-32">
      <div className="container-x">
        <SectionHead label={resources.microLabel} title={resources.title} />
        <div className="mt-14 grid gap-5 lg:grid-cols-2 lg:items-start">
          {resources.items.map((r, i) => {
            const isOpen = open === i;
            const checked = r.items.filter((_, j) => done[`${i}-${j}`]).length;
            return (
              <Reveal key={r.title} delay={i * 0.08}>
                <div className="rounded-2xl border border-border p-6 transition-colors duration-500 hover:border-foreground md:p-8">
                  <p className="font-mono text-[11px] text-muted-foreground">0{i + 1}</p>
                  <h3 className="mt-3 font-heading text-[1.4rem] leading-tight">{r.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{r.body}</p>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="mt-6 inline-flex h-10 items-center gap-2 rounded-full border border-border px-5 text-xs transition-colors hover:border-foreground"
                  >
                    {isOpen ? "Chiudi" : r.cta}
                    <Icon name={isOpen ? "chevron-up" : "chevron-down"} size={14} />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="micro-label mt-6">
                          {checked} su {r.items.length} completati
                        </p>
                        <ul className="mt-3 space-y-2">
                          {r.items.map((it, j) => {
                            const key = `${i}-${j}`;
                            const on = !!done[key];
                            return (
                              <li key={key}>
                                <button
                                  type="button"
                                  role="checkbox"
                                  aria-checked={on}
                                  onClick={() => setDone((d) => ({ ...d, [key]: !on }))}
                                  className="flex w-full items-start gap-3 rounded-lg px-2 py-1.5 text-left text-sm transition-colors hover:bg-muted/60"
                                >
                                  <span
                                    className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border ${on ? "border-foreground bg-foreground text-background" : "border-border"}`}
                                  >
                                    {on && <Icon name="check" size={11} />}
                                  </span>
                                  <span className={on ? "text-muted-foreground line-through" : ""}>{it}</span>
                                </button>
                              </li>
                            );
                          })}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
