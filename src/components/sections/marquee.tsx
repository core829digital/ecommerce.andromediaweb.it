import { marquee } from "@/lib/content";

/** Nastro scorrevole con le leve di crescita (stile marquee di andromediaweb.it). */
export function Marquee() {
  const items = [...marquee, ...marquee];
  return (
    <div className="relative overflow-hidden border-y border-border py-5" aria-label="Servizi di crescita">
      <div className="animate-marquee flex w-max items-center gap-10 whitespace-nowrap">
        {items.map((t, i) => (
          <span key={i} aria-hidden={i >= marquee.length} className="flex items-center gap-10 font-heading text-xl md:text-2xl">
            {t}
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-foreground/40" />
          </span>
        ))}
      </div>
    </div>
  );
}
