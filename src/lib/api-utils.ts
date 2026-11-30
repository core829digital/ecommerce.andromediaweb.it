import crypto from "node:crypto";

/**
 * Utility condivise dagli endpoint della landing (/api/contact, /api/analisi):
 * sanitizzazione, rate-limit per IP, risposte JSON e inoltro a Convex.
 * Solo lato server.
 */

export const SOURCE = "ecommerce.andromediaweb.it";
export const EMAIL_RE = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,24}$/;

/** Rimuove caratteri di controllo e markup, tronca a max. */
export function clean(v: unknown, max: number): string {
  if (typeof v !== "string") return "";
  return v
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "")
    .replace(/[<>`]/g, "'")
    .replace(/javascript:/gi, "")
    .trim()
    .slice(0, max);
}

/** Limite leggero per IP, in memoria (non sostituisce un rate-limit di rete). */
export function createLimiter(maxPerWindow: number, windowMs = 10 * 60 * 1000) {
  const hits = new Map<string, number[]>();
  return (ip: string): boolean => {
    const now = Date.now();
    const recent = (hits.get(ip) ?? []).filter((t) => now - t < windowMs);
    recent.push(now);
    hits.set(ip, recent);
    if (hits.size > 5000) hits.clear();
    return recent.length > maxPerWindow;
  };
}

export const clientIp = (req: Request) =>
  (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";

export const json = (status: number, body: Record<string, unknown>) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

export type ConvexResult = { ok: true } | { ok: false; status: 502 | 503 };

/**
 * Esegue una mutation sul deployment Convex del sito principale (andromediaweb.it),
 * firmata con la guardia SHA-256(AW_CONVEX_GUARD). Il browser non parla mai con Convex.
 */
export async function convexMutation(path: string, args: Record<string, unknown>, tag: string): Promise<ConvexResult> {
  const convexUrl = process.env.NEXT_PUBLIC_CONVEX_URL ?? "";
  const guardSecret = process.env.AW_CONVEX_GUARD ?? "";
  if (!convexUrl || !guardSecret) {
    console.error(`[${tag}] NEXT_PUBLIC_CONVEX_URL o AW_CONVEX_GUARD non configurati`);
    return { ok: false, status: 503 };
  }
  const guard = crypto.createHash("sha256").update(guardSecret).digest("hex");
  try {
    const res = await fetch(`${convexUrl.replace(/\/$/, "")}/api/mutation`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ path, args: { guard, ...args }, format: "json" }),
      signal: AbortSignal.timeout(10_000),
      cache: "no-store",
    });
    const out = (await res.json().catch(() => null)) as { status?: string; errorMessage?: string } | null;
    if (!res.ok || out?.status !== "success") {
      console.error(`[${tag}] convex ${res.status}`, out?.errorMessage ?? "");
      return { ok: false, status: 502 };
    }
    return { ok: true };
  } catch (err) {
    console.error(`[${tag}] convex unreachable`, err instanceof Error ? err.message : err);
    return { ok: false, status: 502 };
  }
}
