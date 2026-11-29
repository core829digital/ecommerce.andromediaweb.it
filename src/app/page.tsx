import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/sections/hero";
import { Marquee } from "@/components/sections/marquee";
import { About } from "@/components/sections/about";
import { Levers } from "@/components/sections/levers";
import { Cases } from "@/components/sections/cases";
import { DevNote } from "@/components/sections/dev-note";
import { Method } from "@/components/sections/method";
import { GrowthDemo } from "@/components/sections/growth-demo";
import { Gift } from "@/components/sections/gift";
import { Start } from "@/components/sections/start";
import { Resources } from "@/components/sections/resources";
import { Faq } from "@/components/sections/faq";
import { SpaceCta } from "@/components/sections/space-cta";
import { Contact } from "@/components/sections/contact";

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
        <DevNote />
        <Method />
        <GrowthDemo />
        <Gift />
        <Start />
        <Resources />
        <Faq />
        <SpaceCta />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
