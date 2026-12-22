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
    /** WhatsApp Business: stesso numero del telefono. */
    whatsapp: "https://wa.me/393516728359",
  },
  /** Sezione del sondaggio "Analisi preliminare del tuo e-commerce" nella landing (destinazione dei bottoni "Analisi"). */
  analysisHref: "#analisi-preliminare",
  /** Stesso sondaggio come pagina dedicata (link diretto per campagne e condivisioni). */
  analysisPage: "/analisi-preliminare",
  legal: {
    piva: "02449760517",
    holder: "Andromeda di Toni Serban",
    address: "Corso Vittorio Emanuele, 37 — Foiano della Chiana 52045 (AR)",
  },
  socials: [
    { name: "Facebook", href: "https://www.facebook.com/andromediaweb.it/", icon: "facebook" },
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
  { href: "#audit", label: "Check-up" },
  { href: "#faq", label: "FAQ" },
] as const;

export const hero = {
  microLabel: "Crescita E-Commerce",
  titleA: "Fai crescere",
  // trattino non separabile (U+2011): "e-commerce" non va a capo su mobile
  titleB: "il tuo e‑commerce.",
  subtitle:
    "Più visite giuste, più carrelli completati, più clienti che tornano. SEO, advertising, conversioni, email e GEO/ADS AI in un'unica orbita di crescita.",
  ctaPrimary: "Analisi Gratuita",
  ctaSecondary: "Casi di successo",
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
  "Valore alle recensioni",
  "GEO/ADS AI",
  "Analytics",
];

export const about = {
  microLabel: "Chi siamo",
  title: ["Un e-commerce online", "non basta. Deve vendere."],
  body: "Lavoriamo su ciò che sposta i numeri: chi arriva sul sito, quanti comprano, quanto spendono e quanti tornano. Competenze diverse che operano insieme, una persona di riferimento per te e traguardi che si possono misurare.",
  stats: [
    { value: "24+", label: "Brand che ci hanno scelto" },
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
    { icon: "mail", title: "Email & automazioni", body: "Carrelli abbandonati, benvenuto, post-acquisto e newsletter: incremento degli acquisti da clienti di ritorno.", metric: "Ricavi da email" },
    { icon: "social", title: "Social media", body: "Una community attiva attorno al brand, con contenuti che fanno venire voglia di comprare.", metric: "Engagement" },
    { icon: "star", title: "Valore alle recensioni", body: "Raccogliamo e mettiamo in risalto le recensioni dei clienti su scheda prodotto, Google e social: la prova sociale che trasforma i dubbi in acquisti.", metric: "Valutazione media" },
    { icon: "ai", title: "GEO/ADS AI", body: "Ti rendiamo visibile nelle risposte di ChatGPT, Gemini e AI Overviews (GEO) e ottimizziamo le campagne pubblicitarie con l'intelligenza artificiale (ADS AI).", metric: "Visibilità nelle AI" },
    { icon: "activity", title: "Analytics & report", body: "GA4, pixel e dashboard chiare: sai sempre da dove arrivano le vendite e dove investire.", metric: "Decisioni sui dati" },
  ],
  note: "Ogni leva ha un numero da migliorare. Partiamo da quelle che rendono di più, subito.",
};

/**
 * Un caso studio. Solo `name` e `image` sono obbligatori: i campi testuali
 * vengono mostrati solo se compilati. La card compare se il file indicato in
 * `image` esiste in /public OPPURE se ha una `summary` (in quel caso, senza
 * immagine, mostra il segnaposto numerato del sito andromediaweb.it).
 * Vedi components/sections/cases.tsx.
 */
export type CaseStudy = {
  name: string;
  image: string;
  url?: string;
  domain?: string;
  tagline?: string;
  summary?: string;
  did?: string[];
  tags?: string[];
};

/** Lavori reali dal portfolio di andromediaweb.it. Immagini a colori. */
export const cases: { microLabel: string; title: string[]; items: CaseStudy[] } = {
  microLabel: "Lavori",
  title: ["Progetti e Case Study", "di Successo"],
  items: [
    {
      name: "Dottor Canapa",
      url: "https://dottorcanapa.com/",
      domain: "dottorcanapa.com",
      image: "/works/dottor-canapa.jpg",
      tagline: "Shop di prodotti a base di canapa e CBD",
      summary: "+138k€ solo dalle vendite online nel 2023",
      did: ["Consulenza marketing dedicata", "SEO e social media", "Set fotografico prodotti e grafiche", "Programma E-Commerce Growth"],
      tags: ["SEO", "Social", "Contenuti"],
    },
    {
      name: "QuartoAtto",
      url: "https://quartoatto.com/",
      domain: "quartoatto.com",
      image: "/works/quartoatto.jpg",
      tagline: "Moda italiana: pantaloni prodotti in Italia",
      summary: "+4k€ in 3 mesi dalle vendite online nel 2025",
      did: ["Consulenza marketing dedicata", "Programma E-Commerce Growth", "Grafiche e comunicazione", "Mail professionale"],
      tags: ["Marketing", "Grafiche"],
    },
    {
      name: "Riverbero Records",
      // Il dominio riverberorecords.com non esiste (NXDOMAIN); il negozio Riverbero Records è riverberorecords.it.
      url: "https://riverberorecords.it",
      domain: "riverberorecords.it",
      image: "/works/riverbero-records.jpg",
      tagline: "Studio di produzione e registrazione in Toscana",
      summary: "+18k€ di fatturato in 6 mesi nel 2026",
      did: [
        "Programma E-Commerce Growth",
        "Consulenza marketing dedicata",
        "Strategia lead, newsletter, SEO",
        "Contenuti, social media, sponsorizzazioni",
      ],
      tags: ["Ads", "E-commerce", "Social", "Marketing"],
    },
    // Nuovi casi: compaiono quando esiste l'immagine (file in /public/works/…) e vanno completati con testi e risultati.
    { name: "Mountain Lab", image: "/works/mountain-lab.jpg" },
    { name: "DB Young", image: "/works/db-young.jpg" },
  ],
};

/** Demo animata: dashboard di crescita che si "accende" con lo scroll. Valori illustrativi. */
export const demo = {
  microLabel: "La crescita in azione",
  title: ["Ogni intervento,", "un numero che sale."],
  disclaimer: "Simulazione a scopo dimostrativo.",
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
  href: "https://wa.me/393516728359",
};

export const gift = {
  microLabel: "Audit gratuito",
  title: ["Il check-up del tuo shop", "Gratis"],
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
  cta: "Fissa la tua analisi",
};

export type Resource = { title: string; body: string; items: string[]; cta: string };

export const resources: { microLabel: string; title: string[]; items: Resource[] } = {
  microLabel: "Per il tuo shop",
  title: ["Strumenti che puoi", "utilizzare immediatamente"],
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
        "Nella scheda prodotto/servizio sono presenti foto e video",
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
      a: "Varia in base alle leve da attivare e all'investimento in pubblicità. Dopo il check-up ricevi un'analisi trasparente, voce per voce.",
    },
    {
      q: "In quanto tempo vedo i risultati?",
      a: "Le attività di ottimizzazione del checkout danno segnali già dai primi giorni. La SEO lavora sul medio periodo e costruisce traffico che resta nel tempo.",
    },
    {
      q: "Devo cambiare il mio e-commerce?",
      a: "Quasi mai. Partiamo da quello che hai e lo miglioriamo. Se qualcosa frena davvero le vendite, te lo diciamo con chiarezza.",
    },
    {
      q: "Come so cosa state facendo?",
      a: "Avrai al tuo fianco un partner che ti seguirà giornalmente, fisserete incontri o chiamate di aggiornamento ogni settimana e potrai contattarlo quando vuoi, la nostra disponibilità è 24/7.",
    },
  ],
};

export const space = { titleA: "Un giorno o", titleB: "giorno uno?", button: "Parliamone" };

export const interests = ["Audit gratuito", "Call conoscitiva", "Analisi"] as const;

export const contact = {
  microLabel: "Contatti",
  title: ["Sei pronto a incrementare", "le tue vendite?"],
  sub: "Fissa un incontro, telefonaci o compila il modulo: troviamo insieme il punto di partenza.",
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

/** Sezione interattiva "Ti regaliamo la bozza del tuo e-commerce" (dopo i Lavori). */
export const draft = {
  microLabel: "Bozza gratuita",
  title: ["Ti regaliamo la bozza", "del tuo e‑commerce"],
  body: "Scrivi il nome del tuo shop, scegli settore e stile: l'anteprima si aggiorna in tempo reale. La bozza completa la prepariamo noi, gratis.",
  /** Parola evidenziata nel testo qui sopra. */
  bodyHighlight: "gratis",
  nameLabel: "Nome del tuo shop",
  namePlaceholder: "Il mio shop",
  sectorLabel: "Settore",
  styleLabel: "Stile",
  /**
   * Colori dell'anteprima per settore (il negozio cambia aspetto): moda bianco, food & beverage blu,
   * beauty beige, casa & arredo marrone. `colors: null` = colori neutri del sito.
   * bg = sfondo · fg = testo e blocchi scuri · muted = riquadri prodotto · mutedFg = testi secondari · border = bordi
   */
  sectors: [
    { key: "moda", label: "Moda", headline: "La nuova collezione è online", colors: { bg: "#ffffff", fg: "#0b0b0b", muted: "#f2f2f2", mutedFg: "#6b6b6b", border: "#e4e4e4" } },
    { key: "food", label: "Food & beverage", headline: "Sapori italiani, a casa tua", colors: { bg: "#e7f0ff", fg: "#0f3a8a", muted: "#cfe0ff", mutedFg: "#4f74b8", border: "#a9c6f7" } },
    { key: "beauty", label: "Beauty", headline: "Cura di te, ogni giorno", colors: { bg: "#f5ecdf", fg: "#54402c", muted: "#e8dac4", mutedFg: "#8a7560", border: "#d6c4a8" } },
    { key: "casa", label: "Casa & arredo", headline: "Spazi che ti somigliano", colors: { bg: "#cfae88", fg: "#2e1808", muted: "#bb9368", mutedFg: "#5b3a1f", border: "#8c633a" } },
    { key: "altro", label: "Altro", headline: "Il tuo catalogo, al meglio", colors: null },
  ],
  styles: [
    { key: "minimal", label: "Minimal" },
    { key: "elegante", label: "Elegante" },
    { key: "audace", label: "Audace" },
  ],
  previewLabel: "Anteprima bozza",
  shopCta: "Scopri",
  cta: "Richiedi la tua bozza",
  ctaNote: "Ti scriviamo su WhatsApp con le tue scelte già compilate.",
} as const;

/** Garanzia (dopo "Le risposte che cerchi"). */
export const guarantee = {
  microLabel: "La nostra garanzia",
  title: ["Soddisfatti o continuiamo gratis", "finché non otteniamo risultati"],
  body: "Prima di partire fissiamo insieme obiettivi chiari e misurabili. Se non li raggiungiamo nei tempi concordati, continuiamo a lavorare sul tuo shop senza costi aggiuntivi finché non arrivano.",
  points: ["Obiettivi misurabili concordati insieme", "Numeri condivisi ogni settimana", "Nessun costo extra fino al risultato"],
} as const;

/** Banner WhatsApp in fondo alla pagina. */
export const whatsappBanner = {
  title: "Hai qualche domanda? Parliamone su WhatsApp",
  cta: "Scrivici su WhatsApp",
} as const;

/** Pagina /analisi-preliminare: il sondaggio collegato ai bottoni "Analisi". */
export const analysis = {
  microLabel: "Analisi Gratuita",
  title: ["Analisi preliminare", "del tuo e‑commerce"],
  intro: "Cinque domande, due minuti. Ci servono per preparare il primo incontro partendo dai tuoi numeri reali.",
  back: "Indietro",
  next: "Avanti",
  submit: "Invia l'analisi",
  submitting: "Invio in corso…",
  stepOf: (n: number, total: number) => `Domanda ${n} di ${total}`,
  questions: {
    site: { label: "Qual è il sito del tuo e-commerce?", placeholder: "www.iltuoshop.it" },
    revenue: { label: "Qual è il fatturato mensile indicativo?" },
    difficulty: {
      label: "Qual è la tua principale difficoltà in questo momento?",
      options: [
        "Poche visite al sito",
        "Tanti carrelli abbandonati",
        "Pochi acquisti rispetto alle visite",
        "Campagne pubblicitarie che non rendono",
        "Clienti che non tornano a comprare",
        "Poco tempo per gestire marketing e shop",
      ],
    },
    goal: {
      label: "Qual è il tuo obiettivo di crescita?",
      options: [
        "Aumentare il fatturato",
        "Ricevere più ordini ogni mese",
        "Aumentare il carrello medio",
        "Più clienti che tornano a comprare",
        "Vendere anche all'estero",
        "Migliorare il ritorno delle campagne",
      ],
    },
    /** Riquadro libero sotto le risposte delle domande 3 e 4. */
    other: { label: "Altro", placeholder: "Altro: raccontaci con parole tue" },
    multiHint: "Puoi scegliere più risposte.",
    contact: {
      label: "Lascia pure il tuo numero di telefono e la tua mail per essere ricontattato.",
      phone: "Numero di telefono",
      email: "Email",
    },
  },
  revenueOptions: ["Sotto 5.000 €/mese", "5.000–20.000 €/mese", "20.000–50.000 €/mese", "Oltre 50.000 €/mese"],
  consentBefore: "Autorizzo Andromedia Web a usare i miei dati solo per ricontattarmi, secondo la ",
  consentLink: "Privacy Policy",
  errors: {
    site: "Inserisci l'indirizzo del tuo e-commerce.",
    revenue: "Scegli una fascia di fatturato.",
    difficulty: "Scegli almeno una risposta oppure scrivila nel riquadro «Altro».",
    goal: "Scegli almeno una risposta oppure scrivila nel riquadro «Altro».",
    phone: "Inserisci un numero di telefono valido.",
    email: "Inserisci un'email valida.",
    consent: "Serve il consenso al trattamento dei dati.",
    rate: "Troppi invii ravvicinati: aspetta qualche minuto e riprova.",
    generic: "Qualcosa non ha funzionato. Puoi riprovare oppure scriverci a",
  },
  success: "La tua analisi preliminare è stata eseguita con successo, verrai ricontattato a breve da un membro del nostro team per fissare il primo incontro, la scalata è già iniziata ;)",
  successBack: "Torna alla pagina principale",
} as const;

export const footer = {
  tagline: "Andromedia Web per gli shop online: visibilità, campagne, conversioni e fidelizzazione per far crescere il fatturato.",
};

/** Banner del consenso cookie (Google Analytics 4 solo con il consenso). */
export const cookieBanner = {
  aria: "Preferenze privacy e cookie",
  microLabel: "Privacy",
  title: "Ti serviamo, non ti inseguiamo",
  bodyBefore: "Su questa pagina usiamo solo strumenti tecnici e —",
  bodyStrong: "solo con il tuo consenso",
  bodyAfter: " — Google Analytics per misurare traffico e contatti. Nessun cookie pubblicitario o di profilazione.",
  moreInfo: "Maggiori informazioni:",
  acceptAll: "Accetta tutto",
  onlyNecessary: "Solo necessari",
  customize: "Personalizza",
  prefsLabel: "Preferenze",
  prefsTitle: "Le tue scelte",
  technicalTitle: "Tecnici e funzionali",
  technicalBody: "Preferenza tema chiaro/scuro e lingua scelta. Sempre attivi: sono necessari al funzionamento.",
  measurementTitle: "Misurazione",
  measurementBody:
    "Google Analytics 4 (traffico e contatti ricevuti): imposta cookie di Google, senza segnali pubblicitari né personalizzazione degli annunci.",
  save: "Salva preferenze",
  back: "Indietro",
  footerLink: "Preferenze cookie",
} as const;
