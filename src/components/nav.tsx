"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { nav, site } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/icons";
import { LogoIcon } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { CallButton } from "@/components/call-button";

/**
 * Header a capsula come andromediaweb.it: logo, ancore della landing,
 * tema e CTA. La sezione visibile viene evidenziata.
 */
export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = nav.map((l) => l.href.slice(1));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(`#${e.target.id}`);
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 py-3 md:px-6">
        <div
          className={cn(
            "flex h-11 items-center gap-0.5 rounded-full border border-foreground bg-background/85 pl-1.5 pr-1 backdrop-blur-md transition-shadow duration-500 md:h-12 md:pr-1.5",
            scrolled && "shadow-[0_0_36px_oklch(0_0_0/14%)]"
          )}
        >
          <a
            href="#top"
            aria-label="Andromedia Web E-commerce — inizio pagina"
            className="flex h-8 items-center gap-2 rounded-full px-1.5 transition-colors duration-300 hover:bg-muted/50 md:h-9"
          >
            <LogoIcon className="h-5 w-auto md:h-6" />
            <span className="hidden font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground sm:inline">
              E-commerce
            </span>
          </a>

          <span aria-hidden="true" className="mx-0.5 h-5 w-px bg-border" />

          <nav className="hidden items-center lg:flex" aria-label="Sezioni">
            {nav.map((l) => (
              <a
                key={l.href}
                href={l.href}
                aria-current={active === l.href ? "true" : undefined}
                className={cn(
                  "group relative px-2.5 py-1 font-sans text-[9px] uppercase tracking-[0.18em] transition-colors",
                  active === l.href ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                )}
              >
                {l.label}
                <span
                  className={cn(
                    "absolute inset-x-2.5 -bottom-px h-px origin-left bg-foreground transition-transform duration-300",
                    active === l.href ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  )}
                />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-0.5">
            <ThemeToggle className="h-8 w-8 border-0 bg-transparent hover:bg-muted/50" />
            <span className="ml-1 hidden sm:block">
              <CallButton label="Prenota call" href={site.contact.calendly} size="sm" className="h-8" />
            </span>
            <button
              onClick={() => setOpen(!open)}
              aria-label={open ? "Chiudi menu" : "Apri menu"}
              aria-expanded={open}
              className="flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted/50 hover:text-foreground lg:hidden"
            >
              <Icon name={open ? "close" : "menu"} size={17} />
            </button>
          </div>
        </div>
      </header>

      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-40 flex flex-col justify-center bg-background px-8 lg:hidden"
        >
          <nav className="flex flex-col gap-2" aria-label="Sezioni">
            {nav.map((l, i) => (
              <motion.div
                key={l.href}
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.08 + i * 0.05, duration: 0.5, ease: "easeOut" }}
              >
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline gap-4 border-b border-border py-3.5 font-heading text-[1.352rem] leading-[1.2] text-muted-foreground sm:text-[1.624rem] transition-colors hover:text-foreground"
                >
                  <span className="font-mono text-[10px] tracking-[0.2em]">0{i + 1}</span>
                  {l.label}
                </a>
              </motion.div>
            ))}
          </nav>
          <CallButton label="Prenota la call gratuita" href={site.contact.calendly} className="mt-10 self-start" />
        </motion.div>
      )}
    </>
  );
}
