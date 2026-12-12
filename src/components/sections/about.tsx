import { Reveal } from "@/components/reveal";
import { SectionHead } from "@/components/section-head";
import { about } from "@/lib/content";
import { publicAssetExists } from "@/lib/assets";

const partners = [
  { name: "Dottor Canapa", src: "/branding/partners/dottor-canapa.png" },
  { name: "Dog&Cat Market", src: "/branding/partners/dog-and-cat-market.png" },
  { name: "QuartoAtto", src: "/branding/partners/quartoatto.png" },
  { name: "Sara Calligrafia", src: "/branding/partners/sara-calligrafia.png" },
  { name: "C'era Una Volta", src: "/branding/partners/cera-una-volta.png" },
  { name: "Winex Infissi", src: "/branding/partners/winex-infissi.png" },
  { name: "The Office Agency", src: "/branding/partners/the-office-agency.png" },
  { name: "Porsenna Resort", src: "/branding/partners/porsenna-resort.png" },
  { name: "Agricola Foianese", src: "/branding/partners/agricola-foianese.png" },
  { name: "Erboristeria L'Alveare", src: "/branding/partners/erboristeria-alveare.png" },
  { name: "Residenza Cà dei Frati", src: "/branding/partners/residenza-ca-dei-frati.png" },
  { name: "Villa Pandolfini Bozzo", src: "/branding/partners/villa-pandolfini-bozzo.png" },
  { name: "Role Are Nov", src: "/branding/partners/role-are-nov.png" },
  // Nuovi brand: PNG bianco su trasparente, 496×209 (stesso formato degli altri loghi)
  { name: "Mountain Lab", src: "/branding/partners/mountain-lab.png" },
  { name: "Raul Frigo", src: "/branding/partners/raul-frigo.png" },
  { name: "Riverbero Records", src: "/branding/partners/riverbero-records.png" },
  { name: "Taxi Acqua", src: "/branding/partners/taxi-acqua.png" },
  { name: "IW Home", src: "/branding/partners/iw-home.png" },
];

export function About() {
  // Solo i loghi realmente presenti in /public: nessuna immagine rotta.
  const visible = partners.filter((p) => publicAssetExists(p.src));
  const logos = [...visible, ...visible];
  return (
    <section id="chi-siamo" className="scroll-mt-24 py-24 md:py-36">
      <div className="container-x grid gap-14 lg:grid-cols-[1.2fr_1fr] lg:items-end">
        <SectionHead label={about.microLabel} title={about.title} />
        <Reveal delay={0.1}>
          <p className="text-base leading-relaxed text-muted-foreground md:text-lg">{about.body}</p>
        </Reveal>
      </div>

      <div className="container-x mt-16 grid gap-4 sm:grid-cols-3">
        {about.stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08}>
            <div className="rounded-2xl border border-border p-7 transition-colors duration-500 hover:border-foreground">
              <p className="font-heading text-[3.2rem] leading-none md:text-[4rem]">{s.value}</p>
              <p className="mt-4 micro-label">{s.label}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-16">
        <p className="container-x micro-label mb-6">Hanno scelto Andromedia Web</p>
        <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
          <div className="animate-marquee flex w-max items-center gap-14">
            {logos.map((l, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={i}
                src={l.src}
                alt={i < visible.length ? l.name : ""}
                aria-hidden={i >= visible.length}
                translate="no"
                loading="lazy"
                className="partner-logo h-9 w-auto max-w-[150px] object-contain md:h-11"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
