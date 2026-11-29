/**
 * Tutti i testi della landing ecommerce.andromediaweb.it in un unico punto.
 * Focus: crescita dell'e-commerce (traffico, conversioni, fidelizzazione).
 * Lo sviluppo e-commerce viene citato UNA sola volta, in `devNote`.
 */

export const site = {
  name: "Andromedia Web",
  product: "E-commerce Growth",
  legalName: "Andromeda di Toni Serban",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://ecommerce.andromediaweb.it",
  mainSite: "https://www.andromediaweb.it",
  claim: "The future is now",
  description:
    "Andromedia Web fa crescere il tuo e-commerce: SEO, advertising su Google e Meta, ottimizzazione delle conversioni, email marketing, social e intelligenza artificiale. Audit gratuito.",
  contact: {
    email: "info@andromediaweb.it",
    phone: "(+39) 351 672 8359",
    phoneHref: "tel:+393516728359",
    city: "Foiano della Chiana (AR)",
    hours: "24/7",
    calendly: "https://calendly.com/toni-andromediaweb/30min",
  },
  legal: {
    piva: "02449760517",
    holder: "Andromeda di Toni Serban",
    address: "Corso Vittorio Emanuele, 37 — Foiano della Chiana 52045 (AR)",
  },
  socials: [
    { name: "Facebook", href: "https://www.facebook.com/andromediaweb.it/", icon: "facebook" },
    { name: "X", href: "https://x.com/andromediaweb_/", icon: "x-social" },
    { name: "Instagram", href: "https://www.instagram.com/andromediaweb_/", icon: "instagram" },
    { name: "LinkedIn", href: "https://www.linkedin.com/company/andromedia-web/", icon: "linkedin" },
  ],
  policies: [
    { label: "Privacy Policy", href: "https://www.andromediaweb.it/privacy-policy" },
    { label: "Cookie", href: "https://www.andromediaweb.it/cookie" },
    { label: "Termini di servizio", href: "https://www.andromediaweb.it/termini" },
  ],
} as const;

export const nav = [
  { href: "#leve", label: "Cosa facciamo" },
  { href: "#casi", label: "Lavori" },
  { href: "#metodo", label: "Metodo" },
  { href: "#audit", label: "Check-up" },
  { href: "#faq", label: "FAQ" },
] as const;

export const hero = {
  microLabel: "E-commerce Growth · Andromedia Web",
  titleA: "Fai crescere",
  // trattino non separabile (U+2011): "e-commerce" non va a capo su mobile
  titleB: "il tuo e‑commerce.",
  subtitle:
    "Più visite giuste, più carrelli completati, più clienti che tornano. SEO, advertising, conversioni, email e intelligenza artificiale in un'unica orbita di crescita.",
  ctaPrimary: "Prenota l'audit gratuito",
  ctaSecondary: "Guarda il metodo",
};

/** Le promesse ripetute in hero e in "Come cominciare". */
export const offers = ["Call conoscitiva gratuita", "Audit gratuito del tuo shop", "Piano di crescita su misura"];

export const marquee = [
  "SEO per e-commerce",
  "Google Ads",
  "Meta Ads",
  "Google Shopping",
  "Ottimizzazione conversioni",
  "Email marketing",
  "Automazioni",
  "Social media",
  "Contenuti e foto prodotto",
  "Intelligenza artificiale",
  "Analytics",
];

export const about = {
  microLabel: "Chi siamo",
  title: ["Un e-commerce online", "non basta. Deve vendere."],
  body: "Andromedia Web è un'agenzia di marketing di Foiano della Chiana (AR). Per gli e-commerce lavoriamo su ciò che sposta i numeri: chi arriva sul sito, quanti comprano, quanto spendono e quanti tornano. Competenze diverse che lavorano insieme, una persona di riferimento per te e traguardi che si possono misurare.",
  stats: [
    { value: "13", label: "Brand che ci hanno scelto" },
    { value: "6", label: "Competenze sotto lo stesso tetto" },
    { value: "24/7", label: "Assistenza dedicata" },
  ],
};

export type Lever = { icon: string; title: string; body: string; metric: string };

/** Le leve di crescita: la parte concreta del servizio. */
export const levers: { microLabel: string; title: string[]; items: Lever[]; note: string } = {
  microLabel: "Cosa facciamo",
  title: ["Otto leve,", "un solo obiettivo: vendere di più."],
  items: [
    { icon: "seo", title: "SEO per e-commerce", body: "Schede prodotto, categorie e contenuti pensati per farsi trovare su Google da chi è pronto a comprare.", metric: "Traffico organico" },
    { icon: "ads", title: "Google & Meta Ads", body: "Campagne Shopping, Search, Performance Max, Facebook e Instagram. Budget sotto controllo, ritorno misurato.", metric: "ROAS" },
    { icon: "cart", title: "Ottimizzazione conversioni", body: "Analizziamo dove i clienti si fermano e sistemiamo schede, carrello e checkout con test A/B.", metric: "Tasso di conversione" },
    { icon: "mail", title: "Email & automazioni", body: "Carrelli abbandonati, benvenuto, post-acquisto e newsletter: vendite che arrivano anche mentre dormi.", metric: "Ricavi da email" },
    { icon: "social", title: "Social media", body: "Una community attiva attorno al brand, con contenuti che fanno venire voglia di comprare.", metric: "Engagement" },
    { icon: "camera", title: "Contenuti e foto prodotto", body: "Foto, grafiche e testi che fanno capire il valore del prodotto al primo sguardo.", metric: "Carrello medio" },
    { icon: "ai", title: "Intelligenza artificiale", body: "Descrizioni, segmentazione dei clienti e assistenza automatica: più veloci, senza perdere il tocco umano.", metric: "Tempo risparmiato" },
    { icon: "activity", title: "Analytics & report", body: "GA4, pixel e dashboard chiare: sai sempre da dove arrivano le vendite e dove investire.", metric: "Decisioni sui dati" },
  ],
  note: "Ogni leva ha un numero da migliorare. Partiamo da quelle che rendono di più, subito.",
};

export type CaseStudy = {
  name: string;
  url: string;
  domain: string;
  image: string;
  tagline: string;
  summary: string;
  did: string[];
  tags: string[];
};

/** Lavori reali dal portfolio di andromediaweb.it. */
export const cases: { microLabel: string; title: string[]; items: CaseStudy[]; all: string; allHref: string } = {
  microLabel: "Lavori",
  title: ["Brand che abbiamo", "accompagnato online."],
  items: [
    {
      name: "Dottor Canapa",
      url: "https://dottorcanapa.com/",
      domain: "dottorcanapa.com",
      image: "/works/dottor-canapa.jpg",
      tagline: "Shop di prodotti a base di canapa e CBD",
      summary: "Accompagnato passo dopo passo: dalla presenza su Google ai contenuti per i social.",
      did: ["Consulenza marketing dedicata", "SEO e social media", "Set fotografico prodotti e grafiche", "Intelligenza artificiale"],
      tags: ["SEO", "Social", "Contenuti", "AI"],
    },
    {
      name: "QuartoAtto",
      url: "https://quartoatto.com/",
      domain: "quartoatto.com",
      image: "/works/quartoatto.jpg",
      tagline: "Moda italiana: pantaloni prodotti in Italia",
      summary: "Una comunicazione coerente che dà al marchio la stessa forza online che ha nei negozi.",
      did: ["Consulenza marketing dedicata", "Intelligenza artificiale", "Grafiche e comunicazione", "Mail professionale"],
      tags: ["Marketing", "AI", "Grafiche"],
    },
  ],
  all: "Guarda tutti i lavori",
  allHref: "https://www.andromediaweb.it/portfolio",
};

export type Phase = {
  index: string;
  name: string;
  tagline: string;
  body: string;
  simple: string;
  deliverables: string[];
};

export const method: { microLabel: string; title: string[]; phases: Phase[] } = {
  microLabel: "Come lavoriamo",
  title: ["Quattro orbite", "attorno al tuo shop."],
  phases: [
    {
      index: "01",
      name: "Analizzare",
      tagline: "Prima i dati, poi le idee.",
      body: "Studiamo il tuo shop, i tuoi clienti e i concorrenti. Misuriamo da dove arrivano le visite, dove si perdono e quanto vale ogni cliente.",
      simple: "Niente interventi alla cieca: si parte dai numeri reali.",
      deliverables: ["Audit completo dello shop", "Tracciamenti verificati", "Priorità ordinate per impatto"],
    },
    {
      index: "02",
      name: "Attrarre",
      tagline: "Le persone giuste, al momento giusto.",
      body: "SEO, Google Shopping, Meta Ads e social lavorano insieme per portare sul sito chi sta già cercando quello che vendi.",
      simple: "Il tuo shop dove i tuoi clienti stanno già guardando.",
      deliverables: ["Piano SEO e contenuti", "Campagne Google e Meta", "Calendario social"],
    },
    {
      index: "03",
      name: "Convertire",
      tagline: "Ogni visita vale di più.",
      body: "Rendiamo schede prodotto, carrello e checkout più chiari e veloci. Testiamo, misuriamo, teniamo solo ciò che funziona.",
      simple: "Meno ostacoli tra il prodotto e il pagamento.",
      deliverables: ["Analisi del funnel", "Test A/B continui", "Schede prodotto che vendono"],
    },
    {
      index: "04",
      name: "Fidelizzare",
      tagline: "Chi ha comprato, ricompra.",
      body: "Email, automazioni e community trasformano il primo acquisto in una relazione. È la crescita che costa meno.",
      simple: "Un cliente che torna vale più di uno nuovo da conquistare.",
      deliverables: ["Flussi email automatici", "Segmentazione dei clienti", "Report mensile chiaro"],
    },
  ],
};

/** Demo animata: dashboard di crescita che si "accende" con lo scroll. Valori illustrativi. */
export const demo = {
  microLabel: "La crescita in azione",
  title: ["Ogni intervento,", "un numero che sale."],
  disclaimer: "Simulazione a scopo dimostrativo, con valori inventati.",
  steps: ["Audit", "SEO", "Campagne", "Checkout", "Email"],
  kpis: [
    { label: "Visite", from: 1200, to: 4800, suffix: "" },
    { label: "Conversione", from: 0.8, to: 2.4, suffix: "%", decimals: 1 },
    { label: "Carrello medio", from: 42, to: 58, prefix: "€ " },
    { label: "Clienti di ritorno", from: 9, to: 27, suffix: "%" },
  ],
  feed: ["Tracciamenti attivati", "+38 parole chiave in prima pagina", "Campagna Shopping online", "Checkout in 2 passaggi", "Flusso carrello abbandonato attivo"],
};

/** L'UNICA menzione dello sviluppo e-commerce. */
export const devNote = {
  microLabel: "Non hai ancora uno shop?",
  title: "Sviluppiamo anche e-commerce su misura.",
  body: "Se il tuo negozio online non esiste ancora, o va rifatto, lo progettiamo e sviluppiamo noi: già pronto per crescere dal primo giorno.",
  cta: "Scopri lo sviluppo",
  href: "https://www.andromediaweb.it/servizi#web",
};

export const gift = {
  microLabel: "Audit gratuito",
  title: ["Il check-up del tuo shop,", "offerto da noi."],
  body: "Scopri cosa sta rallentando le vendite prima di investire un euro. Esaminiamo il tuo e-commerce e ti lasciamo un elenco di interventi in ordine di importanza. Non costa nulla e non ti vincola a niente.",
  points: ["Velocità, SEO e tracciamenti", "Schede prodotto, carrello e checkout", "Campagne, email e social", "Le 3 azioni con più impatto"],
  cta: "Richiedi il check-up",
};

export const start = {
  microLabel: "Primi passi",
  title: ["Partire è semplice.", "Bastano tre tappe."],
  steps: [
    { n: "01", title: "Ci conosciamo", body: "Mezz'ora in videochiamata, offerta da noi: ci parli del tuo shop, dei risultati attuali e degli obiettivi." },
    { n: "02", title: "Check-up e strategia", body: "Ti consegniamo l'analisi e una strategia su misura, con un preventivo trasparente voce per voce." },
    { n: "03", title: "Al lavoro", body: "Accendiamo le leve in ordine di impatto. A fine mese ricevi un resoconto leggibile: attività svolte e risultati." },
  ],
  cta: "Fissa la videochiamata",
};

export type Resource = { title: string; body: string; items: string[]; cta: string };

export const resources: { microLabel: string; title: string[]; items: Resource[] } = {
  microLabel: "Da usare subito",
  title: ["Due strumenti", "per il tuo shop."],
  items: [
    {
      title: "10 verifiche che fanno aumentare le vendite",
      body: "Un controllo veloce per capire dove il tuo shop perde clienti.",
      cta: "Inizia le verifiche",
      items: [
        "Da smartphone le pagine si caricano in meno di 3 secondi",
        "GA4 e i pixel di Google e Meta registrano gli acquisti",
        "Ogni categoria ha un testo pensato per Google",
        "Ogni prodotto ha immagini curate e un testo che ne spiega il valore",
        "Spese e tempi di consegna sono indicati già nella scheda prodotto",
        "Esiste l'acquisto come ospite, senza creare un account",
        "C'è un'email automatica per i carrelli abbandonati",
        "Chi compra riceve un'email di benvenuto e una dopo l'acquisto",
        "Il catalogo è collegato a Google Shopping",
        "Recensioni e garanzie sono ben visibili",
      ],
    },
    {
      title: "Le 8 metriche del tuo cruscotto mensile",
      body: "Gli indicatori da tenere d'occhio per sapere se lo shop sta andando nella direzione giusta.",
      cta: "Mostra le metriche",
      items: [
        "Visite e loro provenienza",
        "Tasso di conversione",
        "Carrello medio",
        "Tasso di abbandono del carrello",
        "Costo per acquisizione cliente",
        "ROAS delle campagne",
        "Percentuale di clienti di ritorno",
        "Ricavi generati dalle email",
      ],
    },
  ],
};

export const faq = {
  microLabel: "Domande frequenti",
  title: ["Le risposte", "che cerchi."],
  items: [
    {
      q: "Lavorate con qualsiasi piattaforma?",
      a: "Sì: Shopify, WooCommerce, PrestaShop, Magento o soluzioni su misura. Le leve di crescita funzionano su ogni piattaforma; nell'audit ti diciamo se qualcosa va sistemato.",
    },
    {
      q: "Quanto costa far crescere un e-commerce?",
      a: "Varia in base alle leve da attivare e all'investimento in pubblicità. Dopo il check-up ricevi un preventivo trasparente, voce per voce.",
    },
    {
      q: "In quanto tempo vedo i risultati?",
      a: "Le campagne e le ottimizzazioni del checkout danno segnali già nelle prime settimane. La SEO lavora sul medio periodo e costruisce traffico che resta nel tempo.",
    },
    {
      q: "Devo cambiare il mio e-commerce?",
      a: "Quasi mai. Partiamo da quello che hai e lo miglioriamo. Se qualcosa frena davvero le vendite, te lo diciamo con chiarezza.",
    },
    {
      q: "Come so cosa state facendo?",
      a: "Ogni mese ricevi un report semplice con cosa abbiamo fatto e come sono cambiati i numeri. E puoi scriverci quando vuoi: l'assistenza è 24/7.",
    },
  ],
};

export const space = { titleA: "Un giorno o", titleB: "giorno uno?", button: "Parliamone" };

export const interests = ["Audit gratuito", "Call conoscitiva", "Preventivo"] as const;

export const contact = {
  microLabel: "Contatti",
  title: ["Pronto a far salire", "le tue vendite?"],
  sub: "Fissa una videochiamata, telefonaci o compila il modulo: troviamo insieme il punto di partenza.",
  form: {
    interest: "Di cosa hai bisogno?",
    name: "Nome e cognome",
    email: "Email",
    shop: "Indirizzo del tuo e-commerce",
    revenue: "Fatturato online mensile (facoltativo)",
    revenueOptions: ["Non ancora attivo", "Fino a 5.000 €", "5.000 – 20.000 €", "20.000 – 100.000 €", "Oltre 100.000 €"],
    message: "Cosa vendi e dove vuoi arrivare?",
    submit: "Contattami",
    submitting: "Un attimo…",
    consentBefore: "Autorizzo Andromedia Web a usare i miei dati solo per rispondermi, secondo la ",
    consentLink: "Privacy Policy",
    success: "Messaggio arrivato, grazie!",
    successSub: "Un membro del team ti scriverà a breve all'email indicata.",
    errorValidation: "Mancano alcune informazioni: servono nome, email corretta, almeno 10 caratteri di messaggio e la spunta sulla privacy.",
    errorRate: "Troppi invii ravvicinati: aspetta qualche minuto e riprova.",
    errorGeneric: "Qualcosa non ha funzionato. Puoi riprovare oppure mandarci un'email a",
  },
};

export const footer = {
  tagline: "Andromedia Web per gli shop online: visibilità, campagne, conversioni e fidelizzazione per far crescere il fatturato.",
};
