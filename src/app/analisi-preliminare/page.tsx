import type { Metadata } from "next";
import Link from "next/link";
import { LogoIcon } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { Footer } from "@/components/footer";
import { AnalysisForm } from "@/components/analysis/analysis-form";
import { analysis, site } from "@/lib/content";

const title = "Analisi preliminare del tuo e-commerce — Andromedia Web";
const description = "Cinque domande per l'analisi gratuita del tuo e-commerce: ti ricontattiamo per fissare il primo incontro.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: site.analysisPage },
  openGraph: { type: "website", locale: "it_IT", url: `${site.url}${site.analysisPage}`, title, description },
};

/** Pagina del sondaggio collegata a tutti i bottoni "Analisi" della landing. */
export default function AnalisiPreliminarePage() {
  return (
    <>
      {/* header a capsula, come la landing: logo → landing, tema */}
      <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 py-3 md:px-6">
        <div className="flex h-11 items-center gap-0.5 rounded-full border border-foreground bg-background/85 pl-1.5 pr-1 backdrop-blur-md md:h-12 md:pr-1.5">
          <Link
            href="/"
            aria-label="Andromedia Web E-commerce — torna alla pagina principale"
            className="flex h-8 items-center gap-2 rounded-full px-1.5 transition-colors duration-300 hover:bg-muted/50 md:h-9"
          >
            <LogoIcon className="h-5 w-auto md:h-6" />
            <span className="hidden font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground sm:inline">E-commerce</span>
          </Link>
          <span aria-hidden="true" className="mx-0.5 h-5 w-px bg-border" />
          <ThemeToggle className="h-8 w-8 border-0 bg-transparent hover:bg-muted/50" />
        </div>
      </header>

      <main className="relative overflow-hidden">
        <div aria-hidden="true" className="grid-bg grid-bg-fade pointer-events-none absolute inset-0" />
        <section className="container-x relative pb-24 pt-36 md:pb-32 md:pt-44">
          <p className="mb-8 inline-flex max-w-full items-center gap-2.5 rounded-full border border-border bg-background/60 py-1.5 pl-3 pr-4 backdrop-blur">
            <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-foreground" />
            <span className="font-mono text-[10px] uppercase tracking-[0.22em]">{analysis.microLabel}</span>
          </p>
          <h1 className="font-heading text-[2.6rem] leading-[1.02] md:text-[3.4rem] lg:text-[4rem]">
            <span className="block">{analysis.title[0]}</span>
            <span className="block text-muted-foreground">{analysis.title[1]}</span>
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground md:text-lg">{analysis.intro}</p>

          <div className="mt-12 max-w-3xl">
            <AnalysisForm />
          </div>
        </section>
      </main>
      <Footer base="/" />
    </>
  );
}
