/**
 * Consenso privacy/cookie (solo lato client), stesso schema di andromediaweb.it.
 * Persistito in localStorage: è una scelta del visitatore, non un dato da inviare al server.
 * Qui la sola categoria che richiede consenso è la "Misurazione" (Google Analytics 4).
 */

export interface AwConsent {
  necessary: true;
  measurement: boolean;
  /** Timestamp della scelta. */
  ts: number;
}

export const CONSENT_KEY = "aw-cookie-consent";
export const CONSENT_EVENT = "aw-consent-changed";
export const CONSENT_OPEN_EVENT = "aw-cookie-open";

/** Legge il consenso salvato, o null se il visitatore non ha ancora scelto. */
export function readConsent(): AwConsent | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(CONSENT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<AwConsent>;
    if (typeof parsed.measurement !== "boolean") return null;
    return { necessary: true, measurement: parsed.measurement, ts: parsed.ts ?? 0 };
  } catch {
    return null;
  }
}

/** Salva la scelta e avvisa la pagina (Google Analytics compreso). */
export function writeConsent(measurement: boolean): AwConsent {
  const consent: AwConsent = { necessary: true, measurement, ts: Date.now() };
  try {
    window.localStorage.setItem(CONSENT_KEY, JSON.stringify(consent));
  } catch {
    // navigazione privata ecc.: il banner riapparirà alla prossima visita
  }
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: consent }));
  return consent;
}

/** True solo se il visitatore ha acconsentito alla misurazione. */
export function canMeasure(): boolean {
  return readConsent()?.measurement === true;
}
