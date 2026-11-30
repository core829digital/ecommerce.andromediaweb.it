import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/sections/hero";
import { Marquee } from "@/components/sections/marquee";
import { About } from "@/components/sections/about";
import { Levers } from "@/components/sections/levers";
import { Cases } from "@/components/sections/cases";
import { Draft } from "@/components/sections/draft";
import { DevNote } from "@/components/sections/dev-note";
import { GrowthDemo } from "@/components/sections/growth-demo";
import { Gift } from "@/components/sections/gift";
import { Start } from "@/components/sections/start";
import { AnalysisSection } from "@/components/sections/analysis-section";
import { Resources } from "@/components/sections/resources";
import { Faq } from "@/components/sections/faq";
import { Guarantee } from "@/components/sections/guarantee";
import { SpaceCta } from "@/components/sections/space-cta";
import { Contact } from "@/components/sections/contact";
import { WhatsappBanner } from "@/components/sections/whatsapp-banner";

export default function Page() {
  return (
    <>
      <Nav />
      <main className="relative">
        <Hero />
        <Marquee />
        <About />
        <Levers />
        <Cases />
        <Draft />
        <DevNote />
        <GrowthDemo />
        <Gift />
        <Start />
        <AnalysisSection />
        <Resources />
        <Faq />
        <Guarantee />
        <SpaceCta />
        <Contact />
        <WhatsappBanner />
      </main>
      <Footer />
    </>
  );
}
