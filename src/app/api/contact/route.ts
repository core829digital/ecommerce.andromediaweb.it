import crypto from "node:crypto";

/**
 * POST /api/contact: riceve il modulo della landing e lo salva, da server a server,
 * nel backoffice di andromediaweb.it (stesso deployment Convex, mutation `messages:create`).
 * Il messaggio compare in /admin → Messaggi con provenienza "ecommerce.andromediaweb.it".
 *
 * Variabili d'ambiente (vedi .env.example):
 *   NEXT_PUBLIC_CONVEX_URL  URL del deployment Convex del sito principale
 *   AW_CONVEX_GUARD         stesso segreto usato da andromediaweb.it
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const SOURCE = "ecommerce.andromediaweb.it";
const INTERESTS = new Set(["Audit gratuito", "Call conoscitiva", "Preventivo"]);
const REVENUES = new Set(["Non ancora attivo", "Fino a 5.000 €", "5.000 – 20.000 €", "20.000 – 100.000 €", "Oltre 100.000 €"]);
const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,24}$/;

/** Rimuove caratteri di controllo e markup, tronca a max. */
function clean(v: unknown, max: number): string {
  if (typeof v !== "string") return "";
  return v
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "")
    .replace(/[<>`]/g, "'")
    .replace(/javascript:/gi, "")
    .trim()
    .slice(0, max);
}

// Limite leggero per IP (in memoria: non sostituisce un rate-limit di rete).
const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

function limited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

const json = (status: number, body: Record<string, unknown>) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(req: Request): Promise<Response> {
  let data: Record<string, unknown>;
  try {
    data = (await req.json()) as Record<string, unknown>;
  } catch {
    return json(400, { ok: false, error: "invalid_body" });
  }

  // Campo trappola: i bot lo riempiono. Risposta finta, nessun salvataggio.
  if (clean(data.hp, 200)) return json(200, { ok: true });

  const name = clean(data.name, 100);
  const email = clean(data.email, 200).toLowerCase();
  const shop = clean(data.shop, 300);
  const message = clean(data.message, 3500);
  const consent = data.consent === true;
  const interest = typeof data.interest === "string" && INTERESTS.has(data.interest) ? data.interest : "";
  const revenue = typeof data.revenue === "string" && REVENUES.has(data.revenue) ? data.revenue : "";

  const fields: string[] = [];
  if (name.length < 2) fields.push("name");
  if (!EMAIL.test(email)) fields.push("email");
  if (message.length < 10) fields.push("message");
  if (!consent) fields.push("consent");
  if (fields.length) return json(422, { ok: false, error: "validation", fields });

  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  if (limited(ip)) return json(429, { ok: false, error: "rate_limited" });

  const convexUrl = process.env.NEXT_PUBLIC_CONVEX_URL ?? "";
  const guardSecret = process.env.AW_CONVEX_GUARD ?? "";
  if (!convexUrl || !guardSecret) {
    console.error("[contact] NEXT_PUBLIC_CONVEX_URL o AW_CONVEX_GUARD non configurati");
    return json(503, { ok: false, error: "not_configured" });
  }

  const intro = [`[Richiesta da ${SOURCE}${interest ? ` · Interesse: ${interest}` : ""}]`];
  if (shop) intro.push(`E-commerce: ${shop}`);
  if (revenue) intro.push(`Fatturato online mensile: ${revenue}`);

  const args = {
    guard: crypto.createHash("sha256").update(guardSecret).digest("hex"),
    name,
    email,
    message: `${intro.join("\n")}\n\n${message}`.slice(0, 4000),
    source: SOURCE,
    createdAt: Date.now(),
  };

  try {
    const res = await fetch(`${convexUrl.replace(/\/$/, "")}/api/mutation`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ path: "messages:create", args, format: "json" }),
      signal: AbortSignal.timeout(10_000),
      cache: "no-store",
    });
    const out = (await res.json().catch(() => null)) as { status?: string; errorMessage?: string } | null;
    if (!res.ok || out?.status !== "success") {
      console.error(`[contact] convex ${res.status}`, out?.errorMessage ?? "");
      return json(502, { ok: false, error: "upstream" });
    }
    return json(200, { ok: true });
  } catch (err) {
    console.error("[contact] convex unreachable", err instanceof Error ? err.message : err);
    return json(502, { ok: false, error: "upstream" });
  }
}
