import { EMAIL_RE, SOURCE, clean, clientIp, convexMutation, createLimiter, json } from "@/lib/api-utils";

/**
 * POST /api/contact: riceve il modulo della landing e lo salva, da server a server,
 * nel backoffice di andromediaweb.it (stesso deployment Convex, mutation `messages:create`).
 * Il messaggio compare in /admin → Contenuti → Messaggi con provenienza "ecommerce.andromediaweb.it".
 *
 * Variabili d'ambiente (vedi .env.example):
 *   NEXT_PUBLIC_CONVEX_URL  URL del deployment Convex del sito principale
 *   AW_CONVEX_GUARD         stesso segreto usato da andromediaweb.it
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const INTERESTS = new Set(["Audit gratuito", "Call conoscitiva", "Analisi"]);
const REVENUES = new Set(["Non ancora attivo", "Fino a 5.000 €", "5.000 – 20.000 €", "20.000 – 100.000 €", "Oltre 100.000 €"]);
const limited = createLimiter(5);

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
  if (!EMAIL_RE.test(email)) fields.push("email");
  if (message.length < 10) fields.push("message");
  if (!consent) fields.push("consent");
  if (fields.length) return json(422, { ok: false, error: "validation", fields });

  if (limited(clientIp(req))) return json(429, { ok: false, error: "rate_limited" });

  const intro = [`[Richiesta da ${SOURCE}${interest ? ` · Interesse: ${interest}` : ""}]`];
  if (shop) intro.push(`E-commerce: ${shop}`);
  if (revenue) intro.push(`Fatturato online mensile: ${revenue}`);

  const result = await convexMutation(
    "messages:create",
    { name, email, message: `${intro.join("\n")}\n\n${message}`.slice(0, 4000), source: SOURCE, createdAt: Date.now() },
    "contact"
  );
  if (!result.ok) return json(result.status, { ok: false, error: result.status === 503 ? "not_configured" : "upstream" });
  return json(200, { ok: true });
}
