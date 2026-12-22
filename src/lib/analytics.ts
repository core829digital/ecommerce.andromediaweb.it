/**
 * Google Analytics 4 — configurazione lato client.
 * Lo script di Google viene caricato SOLO dopo il consenso alla "Misurazione"
 * (vedi components/google-analytics.tsx); nessun segnale pubblicitario.
 */

/**
 * ID di misurazione GA4, fornito dal collaboratore il 22/12/2026 (lo stesso di andromediaweb.it).
 * Non è un segreto. `NEXT_PUBLIC_GA_ID` su Vercel lo sostituisce; stringa vuota = Analytics disattivato.
 */
export const GA_ID = (process.env.NEXT_PUBLIC_GA_ID ?? "G-XET4K5KC4D").trim();

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}
