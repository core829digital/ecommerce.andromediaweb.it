import { Reveal, RevealWords } from "@/components/reveal";
import { cn } from "@/lib/utils";

/** Intestazione di sezione: micro-label + titolo su due righe (seconda in grigio). */
export function SectionHead({
  label,
  title,
  className,
  align = "left",
}: {
  label: string;
  title: readonly string[];
  className?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={cn(align === "center" && "text-center", className)}>
      <Reveal>
        <p className={cn("micro-label flex items-center gap-3", align === "center" && "justify-center")}>
          <span aria-hidden="true" className="h-px w-6 bg-foreground/40" />
          {label}
        </p>
      </Reveal>
      <h2 className="mt-5 font-heading text-[2.1rem] leading-[1.02] md:text-[3.4rem] lg:text-[4rem]">
        <RevealWords text={title[0]} className="block" />
        {title[1] && <RevealWords text={title[1]} className="block text-muted-foreground" delay={0.12} />}
      </h2>
    </div>
  );
}
