import { AnalysisForm } from "@/components/analysis/analysis-form";
import { Reveal } from "@/components/reveal";
import { SectionHead } from "@/components/section-head";
import { analysis } from "@/lib/content";

/**
 * "Analisi preliminare del tuo e-commerce" dentro la landing: destinazione di tutti i bottoni "Analisi".
 * Stesso sondaggio della pagina /analisi-preliminare (componente condiviso AnalysisForm).
 */
export function AnalysisSection() {
  return (
    <section id="analisi-preliminare" className="relative scroll-mt-24 overflow-hidden py-24 md:py-32">
      <div aria-hidden="true" className="grid-bg grid-bg-fade pointer-events-none absolute inset-0" />
      <div className="container-x relative grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div>
          <SectionHead label={analysis.microLabel} title={analysis.title} />
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">{analysis.intro}</p>
          </Reveal>
        </div>
        <Reveal delay={0.15}>
          <AnalysisForm />
        </Reveal>
      </div>
    </section>
  );
}
