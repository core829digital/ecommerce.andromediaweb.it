import { EMAIL_RE, SOURCE, clean, clientIp, convexMutation, createLimiter, json } from "@/lib/api-utils";
import { analysis } from "@/lib/content";

/**
 * POST /api/analisi: sondaggio "Analisi preliminare del tuo e-commerce".
 * Salva la risposta nel backoffice di andromediaweb.it (Convex, mutation `leads:create`):
 *  - compare in /admin → "Analisi e-commerce" come notifica (badge "nuove");
 *  - Convex invia l'email con il sondaggio compilato a toni@andromediaweb.it.
 * Stesse variabili d'ambiente di /api/contact.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const REVENUES = new Set<string>(analysis.revenueOptions);
const PHONE_RE = /^\+?[0-9 ().-]{6,24}$/;
const limited = createLimiter(4);

/** "iltuoshop.it" → "https://iltuoshop.it"; null se non sembra un dominio. */
function normalizeSite(raw: string): string | null {
  const v = raw.replace(/\s+/g, "");
  if (v.length < 4) return null;
  const withProto = /^https?:\/\//i.test(v) ? v : `https://${v}`;
  try {
    const u = new URL(withProto);
    if (!u.hostname.includes(".")) return null;
    return withProto.slice(0, 300);
  } catch {
    return null;
  }
}

export async function POST(req: Request): Promise<Response> {
  let data: Record<string, unknown>;
  try {
    data = (await req.json()) as Record<string, unknown>;
  } catch {
    return json(400, { ok: false, error: "invalid_body" });
  }

  if (clean(data.hp, 200)) return json(200, { ok: true });

  const site = normalizeSite(clean(data.site, 300));
  const revenue = typeof data.revenue === "string" && REVENUES.has(data.revenue) ? data.revenue : "";
  const difficulty = clean(data.difficulty, 1500);
  const goal = clean(data.goal, 1500);
  const phone = clean(data.phone, 30);
  const email = clean(data.email, 200).toLowerCase();
  const consent = data.consent === true;

  const fields: string[] = [];
  if (!site) fields.push("site");
  if (!revenue) fields.push("revenue");
  if (difficulty.length < 3) fields.push("difficulty");
  if (goal.length < 3) fields.push("goal");
  if (!PHONE_RE.test(phone) || phone.replace(/\D/g, "").length < 6) fields.push("phone");
  if (!EMAIL_RE.test(email)) fields.push("email");
  if (!consent) fields.push("consent");
  if (fields.length) return json(422, { ok: false, error: "validation", fields });

  if (limited(clientIp(req))) return json(429, { ok: false, error: "rate_limited" });

  const result = await convexMutation(
    "leads:create",
    { site, revenue, difficulty, goal, phone, email, source: SOURCE, createdAt: Date.now() },
    "analisi"
  );
  if (!result.ok) return json(result.status, { ok: false, error: result.status === 503 ? "not_configured" : "upstream" });
  return json(200, { ok: true });
}
