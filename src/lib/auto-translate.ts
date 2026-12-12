/**
 * Traduzione automatica client-side (Google Translate, endpoint pubblico).
 *
 * Il testo viene tradotto in batch: ogni stringa è preceduta da un marcatore
 * `[[n]]` che Google preserva, così possiamo rimappare le traduzioni ai nodi
 * originali senza toccare la struttura HTML (e quindi React).
 *
 * Le traduzioni sono memorizzate in sessionStorage per lingua, così la
 * navigazione tra le pagine non ripete le richieste.
 *
 * Stesso motore di andromediaweb.it (lingue identiche: it en es fr sv ro nl ru), con due aggiunte
 * per la landing: `useAutoTranslated` (testi che React spezza in singole lettere/parole — CallButton,
 * RevealWords) e il marcatore `data-aw-react`, che esclude quei contenitori dalla traduzione DOM
 * (li traduce il hook, a frase intera).
 */

import { useEffect, useSyncExternalStore } from "react";

export const SITE_LANGUAGES = [
  { code: "it", label: "Italiano" },
  { code: "en", label: "English" },
  { code: "es", label: "Español" },
  { code: "fr", label: "Français" },
  { code: "sv", label: "Svenska" },
  { code: "ro", label: "Română" },
  { code: "nl", label: "Nederlands" },
  { code: "ru", label: "Русский" },
] as const;

export type SiteLang = (typeof SITE_LANGUAGES)[number]["code"];

export const LANG_STORAGE_KEY = "aw-lang";

const SKIP_SELECTOR =
  ".notranslate, [translate='no'], [data-aw-react], script, style, noscript, svg, canvas, textarea, input";
const HAS_LETTERS = /[A-Za-zÀ-ÖØ-öø-ÿ]/;
const ATTRS = ["placeholder", "aria-label", "title", "alt"] as const;
const MARKER_RE = /\[\[(\d+)\]\]\s*/g;
const MAX_BATCH_CHARS = 1500;
const MAX_BATCH_ITEMS = 30;

const memoryCache = new Map<SiteLang, Map<string, string>>();
const translatedNodes = new WeakMap<Text, string>();
const translatedAttrs = new WeakMap<Element, Map<string, string>>();

/**
 * Traduzioni curate per le frasi che il traduttore automatico interpreta male senza contesto
 * (es. "Prenota call" → "Заказ книг" in russo; "Un giorno o giorno uno?" → "Un giorno o un giorno?").
 * Chiave = testo italiano esatto (per i titoli a due righe: le righe unite da uno spazio).
 * Hanno la precedenza sulla cache.
 */
const OVERRIDES: Partial<Record<SiteLang, Record<string, string>>> = {
  en: {
    "Prenota call": "Book a call",
    Lavori: "Work",
    "Un giorno o giorno uno?": "One day or day one?",
    "Partire è semplice. Bastano tre tappe.": "Getting started is simple. Just three steps.",
    "Soddisfatti o continuiamo gratis finché non otteniamo risultati": "Satisfied, or we keep working for free until we get results",
  },
  es: {
    "Prenota call": "Reservar una llamada",
    Lavori: "Proyectos",
    "Un giorno o giorno uno?": "¿Algún día o el día uno?",
    "Partire è semplice. Bastano tre tappe.": "Empezar es sencillo. Bastan tres pasos.",
    "Soddisfatti o continuiamo gratis finché non otteniamo risultati": "Satisfecho, o seguimos gratis hasta conseguir resultados",
  },
  fr: {
    "Prenota call": "Réserver un appel",
    Lavori: "Réalisations",
    "Un giorno o giorno uno?": "Un jour ou le jour un ?",
    "Partire è semplice. Bastano tre tappe.": "Démarrer est simple. Trois étapes suffisent.",
    "Soddisfatti o continuiamo gratis finché non otteniamo risultati": "Satisfait, ou nous continuons gratuitement jusqu'aux résultats",
  },
  sv: {
    "Prenota call": "Boka ett samtal",
    Lavori: "Projekt",
    "Un giorno o giorno uno?": "Någon dag eller dag ett?",
    "Partire è semplice. Bastano tre tappe.": "Att komma igång är enkelt. Tre steg räcker.",
    "Soddisfatti o continuiamo gratis finché non otteniamo risultati": "Nöjd, eller så fortsätter vi gratis tills vi når resultat",
  },
  ro: {
    "Prenota call": "Programează un apel",
    Lavori: "Proiecte",
    "Un giorno o giorno uno?": "Într-o zi sau ziua unu?",
    "Partire è semplice. Bastano tre tappe.": "Startul este simplu. Sunt suficiente trei etape.",
    "Soddisfatti o continuiamo gratis finché non otteniamo risultati": "Mulțumit, sau continuăm gratuit până obținem rezultate",
  },
  nl: {
    "Prenota call": "Plan een gesprek",
    Lavori: "Projecten",
    "Un giorno o giorno uno?": "Ooit of dag één?",
    "Partire è semplice. Bastano tre tappe.": "Beginnen is eenvoudig. Drie stappen zijn genoeg.",
    "Soddisfatti o continuiamo gratis finché non otteniamo risultati": "Tevreden, of we gaan gratis door tot er resultaat is",
  },
  ru: {
    "Prenota call": "Записаться на звонок",
    Lavori: "Проекты",
    "Un giorno o giorno uno?": "Когда-нибудь или с первого дня?",
    "Partire è semplice. Bastano tre tappe.": "Начать просто. Достаточно трёх шагов.",
    "Soddisfatti o continuiamo gratis finché non otteniamo risultati": "Довольны — или мы продолжаем бесплатно, пока не получим результат",
  },
};

function storageKey(lang: SiteLang) {
  return `aw-translations:${lang}`;
}

function getCache(lang: SiteLang): Map<string, string> {
  const cached = memoryCache.get(lang);
  if (cached) return cached;

  const map = new Map<string, string>();
  try {
    const raw = sessionStorage.getItem(storageKey(lang));
    if (raw) {
      const parsed = JSON.parse(raw) as Record<string, string>;
      for (const [k, v] of Object.entries(parsed)) map.set(k, v);
    }
  } catch {
    // sessionStorage non disponibile: si prosegue senza cache persistente
  }
  for (const [source, value] of Object.entries(OVERRIDES[lang] ?? {})) map.set(source, value);
  memoryCache.set(lang, map);
  return map;
}

function persistCache(lang: SiteLang, map: Map<string, string>) {
  try {
    const obj: Record<string, string> = {};
    let size = 0;
    for (const [k, v] of map) {
      if (size + k.length + v.length > 180_000) break;
      obj[k] = v;
      size += k.length + v.length;
    }
    sessionStorage.setItem(storageKey(lang), JSON.stringify(obj));
  } catch {
    // quota superata: la cache in memoria resta valida
  }
}

function chunkTexts(texts: string[]): string[][] {
  const chunks: string[][] = [];
  let current: string[] = [];
  let chars = 0;

  for (const text of texts) {
    if (current.length >= MAX_BATCH_ITEMS || chars + text.length > MAX_BATCH_CHARS) {
      if (current.length) chunks.push(current);
      current = [];
      chars = 0;
    }
    current.push(text);
    chars += text.length + 10;
  }
  if (current.length) chunks.push(current);
  return chunks;
}

function parseTranslation(output: string, texts: string[]): Map<number, string> {
  const count = texts.length;
  const pieces = new Map<number, string>();
  const order: number[] = [];
  let cursor = 0;
  let match: RegExpExecArray | null;

  MARKER_RE.lastIndex = 0;
  while ((match = MARKER_RE.exec(output))) {
    if (order.length) {
      pieces.set(order[order.length - 1], output.slice(cursor, match.index).trim());
    }
    order.push(Number(match[1]));
    cursor = MARKER_RE.lastIndex;
  }
  if (order.length) pieces.set(order[order.length - 1], output.slice(cursor).trim());

  // I marcatori devono comparire esattamente 0..n-1 e in ordine: se Google ne ha perso, duplicato
  // o spostato qualcuno, i testi verrebbero assegnati ai nodi sbagliati. In quel caso si scarta tutto
  // (il chiamante divide il gruppo e riprova).
  if (order.length !== count || order.some((n, i) => n !== i)) return new Map();
  // Un pezzo ridotto a sola punteggiatura mentre l'originale aveva parole: Google ha fuso due voci
  // adiacenti nella prima. Si scarta e si divide il gruppo, così ogni voce viene tradotta da sola.
  for (let i = 0; i < count; i++) {
    // \p{L}: la traduzione può essere in cirillico (russo) o altri alfabeti, non solo latino
    if (HAS_LETTERS.test(texts[i]) && !/\p{L}/u.test(pieces.get(i) ?? "")) return new Map();
  }
  return pieces;
}

async function fetchTranslation(q: string, lang: SiteLang): Promise<string | null> {
  const url =
    "https://translate.googleapis.com/translate_a/single?client=gtx&sl=it" +
    `&tl=${lang}&dt=t&q=${encodeURIComponent(q)}`;

  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = (await res.json()) as unknown;
      const segments = (data as [string, ...unknown[]][][])[0];
      if (!Array.isArray(segments)) throw new Error("Risposta non valida");
      return segments.map((segment) => String(segment[0] ?? "")).join("");
    } catch {
      if (attempt === 0) await new Promise((resolve) => setTimeout(resolve, 600));
    }
  }
  return null;
}

/**
 * Traduce un gruppo di stringhe con marcatori `[[n]]`. Google a volte altera i marcatori quando
 * il gruppo contiene voci molto brevi (nomi, numeri, domini): in quel caso il gruppo viene diviso
 * a metà e riprovato, fino alla singola stringa (senza marcatore), così nessuna voce si perde.
 */
async function translateChunk(texts: string[], lang: SiteLang): Promise<Map<number, string>> {
  if (texts.length === 1) {
    const output = await fetchTranslation(texts[0], lang);
    return output?.trim() ? new Map([[0, output.trim()]]) : new Map();
  }

  const output = await fetchTranslation(texts.map((text, i) => `[[${i}]] ${text}`).join(" "), lang);
  if (output === null) return new Map();

  const parsed = parseTranslation(output, texts);
  if (parsed.size) return parsed;

  const mid = Math.ceil(texts.length / 2);
  const result = new Map<number, string>();
  const first = await translateChunk(texts.slice(0, mid), lang);
  for (const [i, v] of first) result.set(i, v);
  const second = await translateChunk(texts.slice(mid), lang);
  for (const [i, v] of second) result.set(i + mid, v);
  return result;
}

/** Traduce una lista di stringhe, usando la cache quando possibile. */
export async function translateTexts(texts: string[], lang: SiteLang): Promise<Map<string, string>> {
  const cache = getCache(lang);
  const unique = [...new Set(texts.filter((text) => text && HAS_LETTERS.test(text)))];
  const missing = unique.filter((text) => !cache.has(text));

  for (const chunk of chunkTexts(missing)) {
    const translated = await translateChunk(chunk, lang);
    for (const [index, value] of translated) {
      const source = chunk[index];
      if (source && value) cache.set(source, value);
    }
  }

  if (missing.length) persistCache(lang, cache);

  const result = new Map<string, string>();
  for (const text of unique) {
    const value = cache.get(text);
    if (value) result.set(text, value);
  }
  return result;
}

interface TextEntry {
  node: Text;
  lead: string;
  body: string;
  trail: string;
}

function collectTexts(root: ParentNode): TextEntry[] {
  const entries: TextEntry[] = [];
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let node = walker.nextNode();

  while (node) {
    const text = node as Text;
    const parent = text.parentElement;
    const value = text.nodeValue ?? "";

    if (
      parent &&
      !parent.closest(SKIP_SELECTOR) &&
      translatedNodes.get(text) !== value &&
      HAS_LETTERS.test(value) &&
      value.trim().length > 1
    ) {
      const lead = value.match(/^\s*/)?.[0] ?? "";
      const trail = value.match(/\s*$/)?.[0] ?? "";
      const body = value.trim();
      entries.push({ node: text, lead, body, trail });
    }
    node = walker.nextNode();
  }
  return entries;
}

interface AttrEntry {
  element: Element;
  attr: (typeof ATTRS)[number];
  body: string;
}

function collectAttrs(root: ParentNode): AttrEntry[] {
  const entries: AttrEntry[] = [];
  if (!(root instanceof Element) && !(root as Document).querySelectorAll) return entries;

  const elements = (root as ParentNode).querySelectorAll?.("[placeholder], [aria-label], [title], [alt]");
  elements?.forEach((element) => {
    if (element.closest(SKIP_SELECTOR)) return;
    const done = translatedAttrs.get(element);
    for (const attr of ATTRS) {
      const value = element.getAttribute(attr);
      if (!value || value.trim().length < 2 || !HAS_LETTERS.test(value)) continue;
      if (done?.get(attr) === value) continue;
      entries.push({ element, attr, body: value.trim() });
    }
  });
  return entries;
}

/** Traduce l'intero sottoalbero DOM passato (una passata). */
export async function translateSubtree(root: ParentNode, lang: SiteLang): Promise<number> {
  const textEntries = collectTexts(root);
  const attrEntries = collectAttrs(root);
  const all = [...textEntries.map((e) => e.body), ...attrEntries.map((e) => e.body)];
  if (!all.length) return 0;

  const translations = await translateTexts(all, lang);
  if (!translations.size) return all.length;

  for (const entry of textEntries) {
    const value = translations.get(entry.body);
    if (!value) continue;
    entry.node.nodeValue = entry.lead + value + entry.trail;
    translatedNodes.set(entry.node, entry.lead + value + entry.trail);
  }

  for (const entry of attrEntries) {
    const value = translations.get(entry.body);
    if (!value) continue;
    entry.element.setAttribute(entry.attr, value);
    const done = translatedAttrs.get(entry.element) ?? new Map<string, string>();
    done.set(entry.attr, value);
    translatedAttrs.set(entry.element, done);
  }

  return all.filter((text) => HAS_LETTERS.test(text) && !translations.has(text)).length;
}

/**
 * Avvia la traduzione della pagina e osserva i cambiamenti del DOM
 * (contenuti Convex, navigazione client, ecc.). Restituisce la funzione di stop.
 */
export function startAutoTranslate(lang: SiteLang): () => void {
  if (lang === "it" || typeof document === "undefined") return () => {};

  let active = true;
  let timer: number | null = null;
  setActiveLang(lang);

  // Una sola passata alla volta: ogni mutazione del DOM (animazioni, idratazione) rilancerebbe
  // altrimenti la stessa richiesta mentre la precedente è ancora in corso, saturando l'endpoint.
  let running = false;
  let dirty = false;
  let retries = 0;

  const run = () => {
    if (!active) return;
    if (running) {
      dirty = true;
      return;
    }
    running = true;
    void translateSubtree(document.body, lang)
      .then((missing) => {
        // richieste fallite (rete, limiti dell'endpoint): fino a 3 nuovi tentativi, a distanza crescente
        if (missing > 0 && retries < 3 && active) {
          retries += 1;
          window.setTimeout(schedule, 1500 * retries);
        } else if (missing === 0) {
          retries = 0;
        }
      })
      .catch(() => {})
      .finally(() => {
        running = false;
        if (dirty && active) {
          dirty = false;
          schedule();
        }
      });
  };


  const schedule = () => {
    if (timer !== null) window.clearTimeout(timer);
    timer = window.setTimeout(run, 320);
  };

  const observer = new MutationObserver(schedule);
  observer.observe(document.body, { childList: true, subtree: true, characterData: true });
  run();

  return () => {
    active = false;
    setActiveLang(null);
    observer.disconnect();
    if (timer !== null) window.clearTimeout(timer);
  };
}

/* ------------------------------------------------------------------ */
/* Hook per i testi che React divide in nodi (lettere, parole)          */
/* ------------------------------------------------------------------ */

let activeLang: SiteLang | null = null;
const listeners = new Set<() => void>();
const pending = new Set<string>();
let flushTimer: number | null = null;

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function notify() {
  listeners.forEach((listener) => listener());
}

function setActiveLang(lang: SiteLang | null) {
  activeLang = lang;
  notify();
}

function flush() {
  flushTimer = null;
  const lang = activeLang;
  if (!lang || !pending.size) return;
  const batch = [...pending];
  pending.clear();
  void translateTexts(batch, lang).then(notify);
}

/**
 * Restituisce `text` tradotto nella lingua attiva (l'originale finché la traduzione non arriva
 * e sempre sul server / al primo render: l'idratazione resta identica all'HTML statico).
 * Le richieste dei vari componenti vengono raggruppate in un solo batch.
 */
export function useAutoTranslated(text: string, enabled = true): string {
  const lang = useSyncExternalStore(
    subscribe,
    () => activeLang,
    () => null
  );
  const shown = useSyncExternalStore(
    subscribe,
    () => (enabled && activeLang ? (getCache(activeLang).get(text) ?? text) : text),
    () => text
  );

  useEffect(() => {
    if (!enabled || !lang || !HAS_LETTERS.test(text) || getCache(lang).has(text)) return;
    pending.add(text);
    if (flushTimer === null) flushTimer = window.setTimeout(flush, 40);
  }, [enabled, lang, text]);

  return shown;
}

/**
 * Titoli spezzati su due righe a metà frase ("Fai crescere" / "il tuo e‑commerce."): tradotti a
 * frammenti vengono male (Google fonde o perde pezzi). Si traduce la frase intera e la si
 * ridistribuisce sulle due righe in proporzione alla lunghezza originale, così la seconda riga
 * (in grigio) resta tale. Con l'italiano restituisce le righe originali.
 */
export function useAutoTranslatedLines(lines: readonly string[]): string[] {
  const joined = lines.join(" ");
  const shown = useAutoTranslated(joined);
  if (shown === joined || lines.length !== 2) return [...lines];

  const words = shown.split(" ");
  if (words.length < 2) return [shown, ""];
  const target = (shown.length * lines[0].length) / (lines[0].length + lines[1].length);
  let best = 1;
  let bestGap = Infinity;
  let chars = 0;
  for (let k = 1; k < words.length; k++) {
    chars += words[k - 1].length + 1;
    const gap = Math.abs(chars - 1 - target);
    if (gap < bestGap) {
      bestGap = gap;
      best = k;
    }
  }
  return [words.slice(0, best).join(" "), words.slice(best).join(" ")];
}
