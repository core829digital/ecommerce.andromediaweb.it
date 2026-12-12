"use client";

import { motion, useReducedMotion } from "motion/react";
import type { CSSProperties, ReactNode } from "react";
import { useAutoTranslated } from "@/lib/auto-translate";

interface RevealProps {
  children: ReactNode;
  /** delay in secondi */
  delay?: number;
  /** offset verticale iniziale */
  y?: number;
  className?: string;
  style?: CSSProperties;
  once?: boolean;
}

/** Dissolve in vista allo scroll — usato su tutte le sezioni. */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
  style,
  once = true,
}: RevealProps) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: "-12% 0px -8% 0px" }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

/** Singola parola/scritta che entra a scaglioni (hero). */
export function RevealWords({
  text,
  className,
  delay = 0,
  autoTranslate = true,
}: {
  text: string;
  className?: string;
  delay?: number;
  /** false quando `text` è già stato tradotto dal chiamante (titoli a due righe: `useAutoTranslatedLines`). */
  autoTranslate?: boolean;
}) {
  const reduce = useReducedMotion();
  // ogni parola è un nodo a sé: la traduzione avviene qui, sul titolo intero (data-aw-react lo esclude dal motore DOM)
  const shown = useAutoTranslated(text, autoTranslate);
  const words = shown.split(" ");
  if (reduce) return <span className={className} data-aw-react="">{shown}</span>;

  return (
    // Il trigger è sul contenitore visibile: le parole nascoste dall'overflow
    // non intersecano mai il viewport e non avvierebbero l'animazione.
    <motion.span className={className} data-aw-react="" initial="hidden" whileInView="show" viewport={{ once: true, margin: "-10% 0px" }}>
      {words.map((w, i) => (
        <span
          key={i}
          style={{
            display: "inline-block",
            overflow: "hidden",
            verticalAlign: "bottom",
            // I titoli hanno interlinea stretta (~1.02): senza questo margine di respiro la maschera
            // dell'animazione taglia i discendenti (g, p, q, y). Il margine negativo compensa il
            // padding, quindi la riga non cambia altezza.
            paddingBottom: "0.2em",
            marginBottom: "-0.2em",
          }}
        >
          <motion.span
            style={{ display: "inline-block", willChange: "transform" }}
            variants={{ hidden: { y: "110%" }, show: { y: "0%" } }}
            transition={{
              duration: 0.85,
              delay: delay + i * 0.06,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {w}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}
