import { Icon } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { devNote } from "@/lib/content";

/** L'unico richiamo allo sviluppo e-commerce: una fascia compatta, secondaria. */
export function DevNote() {
  return (
    <section aria-label={devNote.microLabel} className="py-6">
      <div className="container-x">
        <Reveal>
          <div className="flex flex-col gap-6 rounded-2xl border border-dashed border-border p-6 md:flex-row md:items-center md:justify-between md:p-8">
            <div className="flex items-start gap-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border">
                <Icon name="web" size={19} />
              </span>
              <div>
                <p className="micro-label">{devNote.microLabel}</p>
                <p className="mt-2 font-heading text-[1.25rem] leading-snug md:text-[1.45rem]">{devNote.title}</p>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">{devNote.body}</p>
              </div>
            </div>
            <a
              href={devNote.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${devNote.cta} su WhatsApp`}
              // verde WhatsApp (#25D366, hover #1EBE5A): unica eccezione alla palette monocromatica, richiesta dal committente
              className="group inline-flex h-11 shrink-0 items-center gap-2.5 self-start rounded-full bg-[#25D366] px-6 text-xs font-medium text-white shadow-[0_8px_24px_-10px_#25D366] transition-colors hover:bg-[#1EBE5A] md:self-auto"
            >
              <Icon name="whatsapp" size={17} />
              {devNote.cta}
              <Icon name="arrow-up-right" size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
