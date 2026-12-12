"use client";

import { Reveal, RevealWords } from "@/components/reveal";
import { useAutoTranslatedLines } from "@/lib/auto-translate";
import { cn } from "@/lib/utils";

/** Intestazione di sezione: micro-label + titolo su due righe (seconda in grigio). */
export function SectionHead({
  label,
  title,
  className,
  align = "left",
}: {
  label: string;
  title: readonly string[];
  className?: string;
  align?: "left" | "center";
}) {
  // la frase intera viene tradotta insieme e poi ridistribuita sulle due righe
  const lines = useAutoTranslatedLines(title);
  return (
    <div className={cn(align === "center" && "text-center", className)}>
      <Reveal>
        <p className={cn("micro-label flex items-center gap-3", align === "center" && "justify-center")}>
          <span aria-hidden="true" className="h-px w-6 bg-foreground/40" />
          {label}
        </p>
      </Reveal>
      <h2 className="mt-5 font-heading text-[2.1rem] leading-[1.02] md:text-[3.4rem] lg:text-[4rem]">
        <RevealWords text={lines[0]} className="block" autoTranslate={false} />
        {title[1] && <RevealWords text={lines[1]} className="block text-muted-foreground" delay={0.12} autoTranslate={false} />}
      </h2>
    </div>
  );
}
