"use client";

import { useEffect, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { cookieBanner, site } from "@/lib/content";
import { CONSENT_OPEN_EVENT, readConsent, writeConsent } from "@/lib/consent";

/** Pulsante (footer) che riapre il banner con le preferenze. */
export function OpenConsentButton({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(CONSENT_OPEN_EVENT))} className={className}>
      {children}
    </button>
  );
}

function Toggle({ checked, disabled, onChange, label }: { checked: boolean; disabled?: boolean; onChange?: () => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={onChange}
      className={cn(
        "relative h-6 w-11 shrink-0 rounded-full transition-colors",
        checked ? "bg-foreground" : "bg-muted-foreground/30",
        disabled && "cursor-default opacity-50",
        !disabled && "hover:bg-foreground/80"
      )}
    >
      <span
        className={cn(
          "absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-background shadow-sm transition-transform",
          checked && "translate-x-5"
        )}
      />
    </button>
  );
}

const primary =
  "flex h-10 items-center rounded-full bg-foreground px-5 text-xs tracking-[0.02em] text-background transition-colors hover:bg-muted-foreground";
const outline =
  "flex h-10 items-center rounded-full border border-border px-5 text-xs tracking-[0.02em] text-muted-foreground transition-colors hover:border-foreground hover:text-foreground";
const link = "h-10 px-3 text-xs text-muted-foreground underline underline-offset-4 transition-colors hover:text-foreground";

/**
 * Banner GDPR/ePrivacy (stesso impianto di andromediaweb.it): rifiutare è semplice come accettare,
 * le preferenze si modificano in ogni momento dal footer. Gli storage tecnici (tema, lingua) non
 * richiedono consenso; Google Analytics sì. Testi in `content.ts → cookieBanner`.
 */
export function CookieBanner() {
  const [open, setOpen] = useState(false);
  const [detail, setDetail] = useState(false);
  const [measurement, setMeasurement] = useState(false);

  useEffect(() => {
    // dopo l'idratazione: nessuna differenza con l'HTML statico
    const timer = window.setTimeout(() => {
      if (!readConsent()) setOpen(true);
    }, 0);
    const reopen = () => {
      setMeasurement(readConsent()?.measurement ?? false);
      setDetail(true);
      setOpen(true);
    };
    window.addEventListener(CONSENT_OPEN_EVENT, reopen);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener(CONSENT_OPEN_EVENT, reopen);
    };
  }, []);

  if (!open) return null;

  const decide = (value: boolean) => {
    writeConsent(value);
    setOpen(false);
    setDetail(false);
  };

  const c = cookieBanner;
  return (
    <div role="dialog" aria-label={c.aria} className="fixed inset-x-3 bottom-3 z-[70] mx-auto max-w-2xl md:inset-x-8 md:bottom-6">
      <div className="overflow-hidden rounded-2xl border border-border bg-background/95 p-5 shadow-2xl backdrop-blur-md md:p-6">
        {!detail ? (
          <>
            <p className="micro-label">{c.microLabel}</p>
            <h2 className="mt-2 font-heading text-lg">{c.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {c.bodyBefore} <strong className="font-medium text-foreground">{c.bodyStrong}</strong>
              {c.bodyAfter}
            </p>
            <p className="mt-2 text-xs text-muted-foreground/80">
              {c.moreInfo}{" "}
              {site.policies.map((p, i) => (
                <span key={p.href}>
                  {i > 0 && " · "}
                  <a href={p.href} className="underline underline-offset-2 hover:text-foreground">
                    {p.label}
                  </a>
                </span>
              ))}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <button type="button" onClick={() => decide(true)} className={primary}>
                {c.acceptAll}
              </button>
              <button type="button" onClick={() => decide(false)} className={outline}>
                {c.onlyNecessary}
              </button>
              <button type="button" onClick={() => setDetail(true)} className={link}>
                {c.customize}
              </button>
            </div>
          </>
        ) : (
          <>
            <p className="micro-label">{c.prefsLabel}</p>
            <h2 className="mt-2 font-heading text-lg">{c.prefsTitle}</h2>
            <div className="mt-4 divide-y divide-border rounded-xl border border-border">
              <div className="flex items-start justify-between gap-4 p-4">
                <div>
                  <p className="text-sm font-medium">{c.technicalTitle}</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{c.technicalBody}</p>
                </div>
                <Toggle checked disabled label={c.technicalTitle} />
              </div>
              <div className="flex items-start justify-between gap-4 p-4">
                <div>
                  <p className="text-sm font-medium">{c.measurementTitle}</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{c.measurementBody}</p>
                </div>
                <Toggle checked={measurement} onChange={() => setMeasurement(!measurement)} label={c.measurementTitle} />
              </div>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <button type="button" onClick={() => decide(measurement)} className={primary}>
                {c.save}
              </button>
              <button type="button" onClick={() => setDetail(false)} className={link}>
                {c.back}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
