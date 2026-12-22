import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/content";
import { SmoothScroll } from "@/components/smooth-scroll";
import { GoogleAnalytics } from "@/components/google-analytics";
import { CookieBanner } from "@/components/cookie-banner";

const inter = Inter({ variable: "--font-inter", subsets: ["latin", "latin-ext"], display: "swap" });
const jetbrainsMono = JetBrains_Mono({ variable: "--font-jetbrains-mono", subsets: ["latin"], weight: ["400", "500"] });

const title = "E-commerce Growth — Andromedia Web | Fai crescere il tuo e-commerce";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description: site.description,
  keywords: [
    "crescita e-commerce",
    "marketing e-commerce",
    "SEO e-commerce",
    "Google Shopping",
    "Meta Ads",
    "ottimizzazione conversioni",
    "email marketing",
    "agenzia e-commerce Arezzo",
    "Foiano della Chiana",
  ],
  alternates: { canonical: "/" },
  creator: site.legalName,
  publisher: site.name,
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  openGraph: {
    type: "website",
    locale: "it_IT",
    siteName: `${site.name} — ${site.product}`,
    url: site.url,
    title,
    description: site.description,
  },
  twitter: { card: "summary_large_image", title, description: site.description },
  formatDetection: { telephone: false, address: false, email: false },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

// Tema iniziale prima del primo paint: preferenza salvata oppure tema di sistema.
const themeInit = `(function(){try{var d=document.documentElement;var mq=window.matchMedia("(prefers-color-scheme: dark)");var saved=localStorage.getItem("aw-theme");var apply=function(dark){d.classList.toggle("dark",dark);};apply(saved?saved==="dark":mq.matches);if(mq.addEventListener){mq.addEventListener("change",function(e){try{if(!localStorage.getItem("aw-theme"))apply(e.matches);}catch(_){}});}}catch(e){}})();`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: `${site.name} — ${site.product}`,
  url: site.url,
  description: site.description,
  email: site.contact.email,
  telephone: "+393516728359",
  areaServed: "IT",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Corso Vittorio Emanuele, 37",
    addressLocality: "Foiano della Chiana",
    postalCode: "52045",
    addressRegion: "AR",
    addressCountry: "IT",
  },
  parentOrganization: { "@type": "Organization", name: site.name, url: site.mainSite },
  sameAs: site.socials.map((s) => s.href),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it" className={`${inter.variable} ${jetbrainsMono.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="min-h-full">
        <SmoothScroll>{children}</SmoothScroll>
        <GoogleAnalytics />
        <CookieBanner />
      </body>
    </html>
  );
}
