import { existsSync } from "node:fs";
import path from "node:path";

/** Solo lato server (usa node:fs): non importare in componenti "use client".
 * true se il file pubblico (es. "/works/x.jpg") esiste in /public.
 * Valutato al build (pagina statica): un asset non ancora consegnato
 * non produce mai un'immagine rotta, compare al primo deploy dopo l'aggiunta.
 */
export function publicAssetExists(src: string): boolean {
  return existsSync(path.join(process.cwd(), "public", src.replace(/^\/+/, "")));
}
