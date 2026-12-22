# CLAUDE.md — ecommerce.andromediaweb.it

Memoria di progetto della landing **"Crescita E-Commerce"** di Andromedia Web (cliente gestito da CORE829 SRL).
Leggere prima di qualsiasi modifica. Aggiornare questo file a ogni cambiamento strutturale.

## Regole di lavoro (dal committente)

- **Non inventare UI/UX**: riusare SOLO i pattern visivi elencati sotto (sono quelli di andromediaweb.it).
- Seguire le brand guidelines: palette monocromatica, font del sito, stessi componenti.
- Non saltare nessuna modifica richiesta, non aggiungere cose non richieste.
- Lavorare per fasi/task; procedere in modo chirurgico.
- Tutti i testi vivono in `src/lib/content.ts` (unica fonte di verità per il copy).

## Stack

- Next.js 16 (App Router, Turbopack) · React 19 · TypeScript strict
- Tailwind CSS 4 (`@theme inline` in `src/app/globals.css`) · Motion (`motion/react`) · Lenis (smooth scroll)
- Nessuna libreria icone: `src/components/icons.tsx` (SVG a tratto 1.5, viewBox 24)
- Deploy: Vercel (`vercel.json`), branch di lavoro `claude/*`
- Comandi: `npm run dev` · `npm run build` · `npm run typecheck`

## Design system (da replicare identico in altri progetti)

| Token | Valore |
|---|---|
| Palette | solo scala di grigi oklch: `--background`, `--foreground`, `--muted`, `--muted-foreground`, `--border`, `--card` (light + `.dark`) |
| Font testo | `Saans` (se installato) → Inter (`--font-inter`) |
| Font titoli | `Saans Display` → Inter, peso 560, `letter-spacing -0.03em`, `text-wrap: balance` |
| Font tecnico | JetBrains Mono (`--font-mono`): date, domini, contatori, pill dell'hero |
| `micro-label` | 11px, uppercase, `letter-spacing .32em`, colore muted |
| `container-x` | max 80rem, padding 1.25rem → 2rem da md |
| `grid-bg` | griglia di sfondo **72px** (linee 1px, 3.5% light / 4% dark) + `grid-bg-fade` (maschera radiale) |
| Raggi | card `rounded-2xl`, riquadri evidenza `rounded-[1.75rem]`, input `rounded-xl`, bottoni/chip `rounded-full` |
| Bordi | `border-border`; hover → `hover:border-foreground`; evidenza → `border-foreground` |
| Animazioni | ease `[0.16, 1, 0.3, 1]`; `Reveal` (fade+y allo scroll), `RevealWords` (titoli parola per parola); rispettare `useReducedMotion` |
| Tema | classe `.dark` su `<html>`, toggle in `ThemeToggle`, preferenza in `localStorage["aw-theme"]` |

### Componenti riusabili

- `LogoWordmark` (`components/logo.tsx`) — logotipo testuale "ANDROMEDIA WEB" usato **solo nel footer** (stesso asset anche nel footer di andromediaweb.it): `public/branding/andromedia-web-wordmark-black.png` (tema chiaro) / `-white.png` (tema scuro), 1863×151, ritagliati dal PNG fornito dal committente. Larghezza solo via className (nessun default nel componente): footer ecommerce 130px → 150px da md; footer andromediaweb.it 130 → 144 (sm) → 158px (md) — ridotto del 35% (04/12/2026) e poi ingrandito del 5% (05/12/2026). `LogoFull` ("The future is now") resta disponibile ma non è più nel footer.
- `ThemeToggle` e `LogoIcon`: `className` SOSTITUISCE la dimensione predefinita (h-9 w-9 / h-9). Il menu li usa a 32px (`h-8 w-8`) e 20px (`h-5`/`h-6`) come andromediaweb.it: il menu mobile dei due siti è identico (capsula 119×44, logo 20×20; voci del menu a schermo intero 21,6px / 26px da `sm`).
- `RevealWords`: ogni parola ha `paddingBottom 0.2em` + `marginBottom -0.2em` così la maschera `overflow:hidden` non taglia i discendenti (g, p, q, y) dei titoli.
- `SectionHead` — micro-label con trattino + titolo a 2 righe (seconda riga in `text-muted-foreground`). Il titolo è un array `[riga1, riga2]`.
- `CallButton` — CTA a pillola: hover con lettere che salgono + telefono/freccia. Link `http(s)` → nuova scheda; link interni → `next/link`. Varianti `solid | outline | light`, size `sm | md`.
- `Reveal`, `RevealWords` — animazioni d'ingresso.
- Chip di scelta: `h-10 rounded-full border px-4 text-xs`, attivo `bg-foreground text-background` (modulo contatti, bozza).
- Finestra browser finta: barra con 3 pallini `bg-border` + URL in mono (demo crescita, anteprima bozza).
- Riquadro evidenza: `rounded-[1.75rem] border` + `grid-bg grid-bg-fade` interno (check-up, garanzia).
- Fascia compatta: `rounded-2xl` con icona in cerchio + titolo + CTA (nota sviluppo tratteggiata, banner WhatsApp pieno).
- `e‑commerce` nei titoli grandi: usare il trattino non separabile **U+2011** per non andare a capo.

## Struttura pagina (`src/app/page.tsx`, in ordine)

1. `Hero` — centrato stile SaaS: micro-label "Crescita E-Commerce", titolo, descrizione, CTA (**Analisi Gratuita** → `#analisi-preliminare`, **Casi di successo** → `#casi`) e voci con spunta, tutto al centro.
   Sfondo: solo la leggera luce radiale dall'alto. **Niente griglia e niente grafico** (rimossi su richiesta del 05/12/2026: `GrowthChart`, `hero.chart`, `@keyframes aw-travel`).
   La griglia `grid-bg` resta in Gift, Garanzia e sondaggio.
2. `Marquee` — fascia scorrevole dei servizi, allineata alle card delle leve (include "Valore alle recensioni" e "GEO/ADS AI"; sottotitolo dell'hero: "…email e GEO/ADS AI in un'unica orbita di crescita.").
3. `About` (`#chi-siamo`) — stat "24+ Brand che ci hanno scelto"; marquee loghi partner.
4. `Levers` (`#leve`) — 8 card a scorrimento ORIZZONTALE (schema dei Servizi di andromediaweb.it): desktop = sezione `sticky` alta `100svh + distanza del binario`, binario `translateX` guidato da `scrollYProgress`, barra di avanzamento; mobile = carosello nativo con `snap-x` e `data-lenis-prevent`; `prefers-reduced-motion` = griglia statica. Card: "Email & automazioni" (incremento acquisti da clienti di ritorno), "Valore alle recensioni" (icona star), "GEO/ADS AI".
5. `Cases` (`#casi`) — "Progetti e Case Study di Successo": card **impilate in `sticky`** che si coprono mentre si scorre (stessa animazione della sezione Lavori di andromediaweb.it, `ScrollWorks`: `top: calc(84px + i*16px)`, immagine a sinistra, testo a destra, "01 / 03", segnaposto numerato senza immagine). Immagini a colori. La `summary` è il RISULTATO: Dottor Canapa "+138k€ solo dalle vendite online nel 2023", QuartoAtto "+4k€ in 3 mesi dalle vendite online nel 2025", Riverbero Records "+18k€ di fatturato in 6 mesi nel 2026". Nelle voci "Programma E-Commerce Growth" (al posto di "Intelligenza artificiale") e nessun tag "AI". Scheda **Riverbero Records** (12/12/2026): chip in alto a sinistra `riverberorecords.it` (il `.com` richiesto non esiste: NXDOMAIN; il negozio è il `.it`), introduzione "Studio di produzione e registrazione in Toscana", 4 voci (Programma E-Commerce Growth · Consulenza marketing dedicata · Strategia lead, newsletter, SEO · Contenuti, social media, sponsorizzazioni) e tag Ads / E-commerce / Social / Marketing. Card compatta su mobile (≤ 560px) per restare intera nella finestra mentre è fissata.
6. `Draft` (`#bozza`) — "Ti regaliamo la bozza del tuo e-commerce": nome shop + settore + stile → anteprima live; CTA WhatsApp con messaggio precompilato. L'anteprima cambia COLORI per settore (`draft.sectors[].colors`, applicati come variabili CSS `--background/--foreground/--muted/--muted-foreground/--border` solo dentro l'anteprima): Moda bianco, Food & beverage blu, Beauty beige, Casa & arredo marrone, Altro neutro. La parola "gratis" nel testo è evidenziata (`draft.bodyHighlight`, pillola nera).
7. `DevNote` — CTA "Scopri lo sviluppo" → WhatsApp `+393516728359`: pulsante **verde WhatsApp** (`#25D366`, hover `#1EBE5A`, testo bianco, icona whatsapp). Unica eccezione alla palette monocromatica, richiesta dal committente.
8. `GrowthDemo` — disclaimer "Simulazione a scopo dimostrativo."
9. `Gift` (`#audit`) — "Il check-up del tuo shop / Gratis", CTA → `#analisi-preliminare`.
10. `Start` — CTA "Fissa la tua analisi" → `#analisi-preliminare`.
11. `AnalysisSection` (`#analisi-preliminare`) — sondaggio "Analisi preliminare del tuo e-commerce" dentro la landing
    (destinazione di tutti i bottoni "Analisi": `site.analysisHref`).
12. `Resources` (`#risorse`) — "Per il tuo shop / Strumenti che puoi utilizzare immediatamente".
13. `Faq` (`#faq`)
14. `Guarantee` (`#garanzia`) — "Soddisfatti o continuiamo gratis finché non otteniamo risultati".
15. `SpaceCta`
16. `Contact` (`#contatti`) — modulo → `/api/contact`.
17. `WhatsappBanner` — "Hai qualche domanda? Parliamone su WhatsApp".

Sezione **rimossa**: "Quattro orbite attorno al tuo shop" (`method.tsx` eliminato, voce "Metodo" tolta dal menu).

## Social e icone (12/12/2026)

- Footer: solo Facebook, Instagram, LinkedIn (**X/Twitter rimosso** dai dati e dai meta: niente `twitter:site`).
- Icone social = glifi ufficiali pieni (Bootstrap Icons 1.13, MIT) in `components/icons.tsx` → `BRANDS` (viewBox 16, `fill=currentColor`); tutte le altre icone restano a tratto 1.5.

## Lingue — traduzione automatica (12/12/2026)

Stesse 8 lingue di andromediaweb.it: **it · en · es · fr · sv · ro · nl · ru** (selettore "Lingua" nel footer, `components/language-switcher.tsx`).
- Motore `src/lib/auto-translate.ts` (copia di quello del sito principale: tenere i due file allineati). Traduce il DOM nel browser con l'endpoint pubblico di Google Translate (`translate.googleapis.com`, ammesso in `connect-src` della CSP in `next.config.ts`), cache in `sessionStorage`, lingua in `localStorage["aw-lang"]`, ricarica al cambio lingua. Italiano = nessuna richiesta.
- Robustezza: una sola passata alla volta; marcatori `[[n]]` validati (ordine 0..n-1), altrimenti il gruppo viene diviso a metà fino alla singola stringa; 3 nuovi tentativi se la rete fallisce.
- `OVERRIDES`: traduzioni curate per le frasi che Google interpreta male senza contesto ("Prenota call", "Lavori", "Un giorno o giorno uno?", "Partire è semplice…", la garanzia). Chiave = testo italiano esatto; per i titoli a due righe, le due righe unite da uno spazio.
- Titoli spezzati su due righe a metà frase (hero, `SectionHead`, `SpaceCta`): hook `useAutoTranslatedLines` — traduce la frase intera e la ridistribuisce sulle due righe in proporzione alla lunghezza, così la seconda resta in grigio. Un titolo nuovo a due righe deve usare lo stesso hook (o `SectionHead`).
- Validazione dei gruppi: oltre ai marcatori, si scarta il gruppo se una voce con parole torna ridotta a sola punteggiatura (Google ha fuso due voci); il controllo usa `\p{L}` perché la traduzione può essere in cirillico. Google limita le raffiche di richieste dallo stesso IP: nei test ripetuti lasciare ~30 s tra una lingua e l'altra.
- Testi che React divide in nodi (lettere del `CallButton`, parole di `RevealWords`): li traduce il hook `useAutoTranslated` a frase intera e il contenitore porta `data-aw-react` (escluso dal motore DOM).
- Mai tradotti: `translate="no"` su nomi dei case study e domini, loghi partner, nome shop digitato nella bozza (e lo slug `.it` derivato). `select/option` del modulo contatti SÌ tradotti (i `value` restano in italiano per il backend).
- Dopo aver aggiunto nuovo copy: nessuna azione, si traduce da solo; per una frase tradotta male aggiungere una riga a `OVERRIDES`.
- Privacy: il testo pubblico della pagina va a Google solo se il visitatore sceglie una lingua ≠ italiano (dichiarato nella Cookie Policy di andromediaweb.it).

## Google Analytics 4 e consenso cookie (22/12/2026)

- ID `G-XET4K5KC4D` (fornito dal collaboratore; stesso del sito principale), predefinito in `src/lib/analytics.ts`; `NEXT_PUBLIC_GA_ID` su Vercel lo sostituisce, stringa vuota = disattivato.
- Lo snippet inviato dal collaboratore usava `gtm.js` con un ID `G-…` (non funziona: è per Tag Manager `GTM-…`) e sarebbe partito senza consenso. Qui si usa `gtag.js` ufficiale, caricato da `components/google-analytics.tsx` **solo dopo il consenso**, con segnali pubblicitari e personalizzazione disattivati; revoca dal footer ("Preferenze cookie") → `ga-disable-<ID>`.
- Banner `components/cookie-banner.tsx` (copia di quello di andromediaweb.it: Accetta tutto / Solo necessari / Personalizza), stato in `lib/consent.ts` (`localStorage["aw-cookie-consent"]`, per origine: il consenso del sito principale non vale qui). Testi in `content.ts → cookieBanner` (si traducono con il motore delle lingue). Montati nel root layout, quindi su tutte le pagine; link alle policy = quelle di andromediaweb.it.
- CSP (`next.config.ts`): ammessi `googletagmanager.com` (script, img, connect) e `google-analytics.com` / `*.analytics.google.com` (connect, img). Senza questa riga Google verrebbe bloccato.
- Verifica: senza scelta o con "Solo necessari" nessuna richiesta verso Google; con "Accetta tutto" partono `gtag/js` e `g/collect`.

## Asset condizionali (nessuna immagine rotta)

`src/lib/assets.ts → publicAssetExists(src)` controlla al build se il file esiste in `/public`.
- Loghi partner (`about.tsx`): compaiono solo se il PNG esiste. Formato: PNG **bianco su trasparente, 496×209** (in light mode vengono invertiti dal CSS `.partner-logo`).
  In attesa: `public/branding/partners/{mountain-lab,raul-frigo,riverbero-records,taxi-acqua,iw-home}.png`.
- Case study (`cases.tsx`): una card compare se esiste `image` OPPURE ha una `summary` (risultato); senza immagine mostra il segnaposto numerato. Campi testuali facoltativi (`url`, `domain`, `tagline`, `summary`, `did`, `tags`).
  Presenti (importate il 07/12/2026 dal portfolio online di andromediaweb.it, gestito dal backoffice su Convex: `https://fiery-llama-362.convex.cloud/api/query` → `portfolio:list`, campo `imageUrl`): `public/works/{dottor-canapa,quartoatto,riverbero-records}.jpg`, 1600×900 JPEG progressivo (~160–260 KB, ridimensionate dagli originali 1920×1080).
  In attesa: `public/works/{mountain-lab,db-young}.jpg` + testi e risultati in `content.ts` (Mountain Lab è già nel portfolio online; DB Young no). Per aggiornare un'immagine: scaricarla da `portfolio:list`, ridimensionare a 1600×900 e sovrascrivere il file omonimo.
- Dopo aver aggiunto i file serve un nuovo deploy (la pagina è statica).

## Sondaggio "Analisi preliminare" (sezione nella landing + pagina `/analisi-preliminare`)

- Componente unico `src/components/analysis/analysis-form.tsx`, usato da `sections/analysis-section.tsx` (landing, `#analisi-preliminare`)
  e da `src/app/analisi-preliminare/page.tsx` (pagina dedicata per link diretti: `site.analysisPage`; header a capsula minimale, `Footer base="/"`).
- Form a 5 step (una domanda per schermata, barra di avanzamento, Indietro/Avanti, validazione per step):
  1. sito e-commerce · 2. fatturato (4 fasce, `analysis.revenueOptions`) ·
  3. difficoltà e 4. obiettivo: risposte multiple (`questions.difficulty/goal.options`) + riquadro libero **"Altro"** —
     valido se c'è almeno una scelta o "Altro" ≥ 3 caratteri; al server arriva un unico testo "scelta · scelta · Altro: …" ·
  5. telefono + email + consenso privacy.
- Nessun `autoFocus` (nella landing farebbe scorrere la pagina al caricamento): il focus passa al primo campo solo al cambio domanda.
- Messaggio finale: `analysis.success` (testo esatto del committente).
- Honeypot `hp`, validazione client + server.

## Bridge con il backoffice di andromediaweb.it

```
Browser ─▶ /api/analisi (Next, server) ─▶ Convex del sito principale: mutation leads:create (guardia SHA-256)
                                            ├─ tabella `leads` → /admin → "Analisi e-commerce" (badge notifiche, metriche, stati)
                                            └─ scheduler → leads:notify → email Mailjet a toni@andromediaweb.it
Browser ─▶ /api/contact ─▶ messages:create → /admin → Contenuti → Messaggi
```

- Utility server condivise: `src/lib/api-utils.ts` (`clean`, `createLimiter`, `json`, `convexMutation`).
- Variabili (Vercel, vedi `.env.example`): `NEXT_PUBLIC_CONVEX_URL` (deployment Convex di andromediaweb.it), `AW_CONVEX_GUARD` (stesso segreto del sito principale).
- Le fasce di fatturato devono coincidere con `REVENUE_BANDS` in `andromediaweb.it/convex/leads.ts`.
- Sicurezza: CSP restrittiva in `next.config.ts` (`connect-src 'self'`): il browser parla solo con le API della landing.

## Contatti e link

- WhatsApp: `site.contact.whatsapp` = `https://wa.me/393516728359`
- Pagina analisi: `site.analysisHref` = `/analisi-preliminare`
- Calendly (bottone "Prenota call" del menu): `site.contact.calendly`

## Da fornire / verificare (stato al 30/11/2026)

- [ ] Loghi Mountain Lab, Raul Frigo, Riverbero Records, Taxi Acqua, IW Home.
- [ ] Testi e risultati di Mountain Lab (immagine disponibile nel portfolio online) e DB Young (immagine, testi e risultati).
- [ ] Testo della garanzia e testi della sezione Bozza: approvazione del committente (copy scritto in coerenza con il resto della pagina).
