"use client";

import { useState, type FormEvent } from "react";
import { Icon } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { SectionHead } from "@/components/section-head";
import { contact, interests, site } from "@/lib/content";
import { cn } from "@/lib/utils";

type Status = "idle" | "sending" | "ok" | "error";

const input =
  "h-12 w-full rounded-xl border border-border bg-transparent px-4 text-sm outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-foreground";

export function Contact() {
  const f = contact.form;
  const [interest, setInterest] = useState<string>(interests[0]);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [bad, setBad] = useState<string[]>([]);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const body = {
      interest,
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      shop: String(fd.get("shop") ?? ""),
      revenue: String(fd.get("revenue") ?? ""),
      message: String(fd.get("message") ?? ""),
      consent: fd.get("consent") === "on",
      hp: String(fd.get("hp") ?? ""),
    };
    setStatus("sending");
    setError("");
    setBad([]);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; fields?: string[] };
      if (res.ok && data.ok) {
        setStatus("ok");
        return;
      }
      setStatus("error");
      if (data.error === "validation") {
        setBad(data.fields ?? []);
        setError(f.errorValidation);
      } else if (data.error === "rate_limited") {
        setError(f.errorRate);
      } else {
        setError("generic");
      }
    } catch {
      setStatus("error");
      setError("generic");
    }
  }

  const ring = (k: string) => (bad.includes(k) ? "border-foreground ring-2 ring-foreground/20" : "");

  return (
    <section id="contatti" className="scroll-mt-24 py-24 md:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionHead label={contact.microLabel} title={contact.title} />
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">{contact.sub}</p>
            <ul className="mt-10 space-y-3">
              <li>
                <a href={site.contact.calendly} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 rounded-2xl border border-border p-4 transition-colors hover:border-foreground">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-foreground text-background"><Icon name="clock" size={16} /></span>
                  <span className="flex-1">
                    <span className="block text-sm">Videochiamata di 30 minuti, offerta da noi</span>
                    <span className="block text-xs text-muted-foreground">Prenoti tu, in due clic su Calendly</span>
                  </span>
                  <Icon name="arrow-up-right" size={15} />
                </a>
              </li>
              <li>
                <a href={site.contact.phoneHref} className="group flex items-center gap-4 rounded-2xl border border-border p-4 transition-colors hover:border-foreground">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-border"><Icon name="phone" size={16} /></span>
                  <span className="flex-1">
                    <span className="block text-sm">{site.contact.phone}</span>
                    <span className="block text-xs text-muted-foreground">Assistenza {site.contact.hours}</span>
                  </span>
                  <Icon name="arrow-right" size={15} />
                </a>
              </li>
              <li>
                <a href={`mailto:${site.contact.email}`} className="group flex items-center gap-4 rounded-2xl border border-border p-4 transition-colors hover:border-foreground">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-border"><Icon name="mail" size={16} /></span>
                  <span className="flex-1 text-sm">{site.contact.email}</span>
                  <Icon name="arrow-right" size={15} />
                </a>
              </li>
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <div className="rounded-[1.75rem] border border-border p-6 md:p-10">
            {status === "ok" ? (
              <div className="flex min-h-[420px] flex-col items-start justify-center" role="status">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-foreground text-background"><Icon name="check" size={22} /></span>
                <p className="mt-6 font-heading text-[1.8rem] leading-tight">{f.success}</p>
                <p className="mt-3 text-sm text-muted-foreground">{f.successSub}</p>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="space-y-5">
                <fieldset>
                  <legend className="micro-label mb-3">{f.interest}</legend>
                  <div className="flex flex-wrap gap-2">
                    {interests.map((it) => (
                      <button
                        key={it}
                        type="button"
                        aria-pressed={interest === it}
                        onClick={() => setInterest(it)}
                        className={cn(
                          "h-10 rounded-full border px-4 text-xs transition-colors",
                          interest === it ? "border-foreground bg-foreground text-background" : "border-border hover:border-foreground"
                        )}
                      >
                        {it}
                      </button>
                    ))}
                  </div>
                </fieldset>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="sr-only">{f.name}</span>
                    <input name="name" required autoComplete="name" placeholder={f.name} className={cn(input, ring("name"))} />
                  </label>
                  <label className="block">
                    <span className="sr-only">{f.email}</span>
                    <input name="email" type="email" required autoComplete="email" placeholder={f.email} className={cn(input, ring("email"))} />
                  </label>
                  <label className="block">
                    <span className="sr-only">{f.shop}</span>
                    <input name="shop" autoComplete="url" placeholder={f.shop} className={input} />
                  </label>
                  <label className="block">
                    <span className="sr-only">{f.revenue}</span>
                    <select name="revenue" defaultValue="" className={cn(input, "appearance-none bg-background")}>
                      <option value="">{f.revenue}</option>
                      {f.revenueOptions.map((o) => (
                        <option key={o} value={o}>{o}</option>
                      ))}
                    </select>
                  </label>
                </div>

                <label className="block">
                  <span className="sr-only">{f.message}</span>
                  <textarea name="message" required rows={5} placeholder={f.message} className={cn(input, "h-auto resize-y py-3", ring("message"))} />
                </label>

                {/* campo trappola anti-bot */}
                <input type="text" name="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />

                <label className={cn("flex items-start gap-3 rounded-xl p-1 text-xs leading-relaxed text-muted-foreground", ring("consent"))}>
                  <input type="checkbox" name="consent" required className="mt-0.5 h-4 w-4 shrink-0 accent-current" />
                  <span>
                    {f.consentBefore}
                    <a href={site.policies[0].href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-foreground">
                      {f.consentLink}
                    </a>
                    .
                  </span>
                </label>

                {status === "error" && (
                  <p role="alert" className="rounded-xl border border-border bg-muted/50 p-3 text-xs">
                    {error === "generic" ? (
                      <>
                        {f.errorGeneric}{" "}
                        <a href={`mailto:${site.contact.email}`} className="underline underline-offset-2">{site.contact.email}</a>.
                      </>
                    ) : (
                      error
                    )}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="group inline-flex h-12 w-full items-center justify-center gap-3 rounded-full bg-foreground px-7 text-xs tracking-[0.02em] text-background transition-colors hover:bg-muted-foreground disabled:opacity-60 sm:w-auto"
                >
                  {status === "sending" ? f.submitting : f.submit}
                  <Icon name="send" size={14} className="transition-transform group-hover:translate-x-0.5" />
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
