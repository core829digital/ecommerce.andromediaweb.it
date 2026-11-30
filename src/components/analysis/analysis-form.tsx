"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Icon } from "@/components/icons";
import { analysis, site } from "@/lib/content";
import { cn } from "@/lib/utils";

type Field = "site" | "revenue" | "difficulty" | "goal" | "phone" | "email" | "consent";
type Status = "idle" | "sending" | "ok" | "error";

/** Domande nell'ordine richiesto; l'ultima raccoglie telefono, email e consenso. */
const STEPS: ReadonlyArray<{ key: "site" | "revenue" | "difficulty" | "goal" | "contact"; fields: Field[] }> = [
  { key: "site", fields: ["site"] },
  { key: "revenue", fields: ["revenue"] },
  { key: "difficulty", fields: ["difficulty"] },
  { key: "goal", fields: ["goal"] },
  { key: "contact", fields: ["phone", "email", "consent"] },
];

const EMAIL_RE = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,24}$/;
const PHONE_RE = /^\+?[0-9 ().-]{6,24}$/;
const EASE = [0.16, 1, 0.3, 1] as const;

const input =
  "h-12 w-full rounded-xl border border-border bg-transparent px-4 text-sm outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-foreground";

type Values = {
  site: string;
  revenue: string;
  /** Domanda 3: risposte scelte + riquadro "Altro" */
  difficulty: string[];
  difficultyOther: string;
  /** Domanda 4: risposte scelte + riquadro "Altro" */
  goal: string[];
  goalOther: string;
  phone: string;
  email: string;
  consent: boolean;
};

/** Risposte scelte + "Altro" in un unico testo, come lo legge il backoffice. */
function compose(choices: string[], other: string): string {
  const parts = [...choices];
  if (other.trim()) parts.push(`Altro: ${other.trim()}`);
  return parts.join(" · ");
}

/** Controllo lato client (lo stesso viene rifatto sul server). */
function invalid(f: Field, v: Values): boolean {
  switch (f) {
    case "site":
      return !/^\S+\.\S{2,}$/.test(v.site.trim().replace(/^https?:\/\//i, ""));
    case "revenue":
      return !(analysis.revenueOptions as readonly string[]).includes(v.revenue);
    case "difficulty":
      return v.difficulty.length === 0 && v.difficultyOther.trim().length < 3;
    case "goal":
      return v.goal.length === 0 && v.goalOther.trim().length < 3;
    case "phone":
      return !PHONE_RE.test(v.phone.trim()) || v.phone.replace(/\D/g, "").length < 6;
    case "email":
      return !EMAIL_RE.test(v.email.trim());
    case "consent":
      return !v.consent;
  }
}

/**
 * Domande 3 e 4: risposte da scegliere (anche più di una), stesso stile delle fasce di fatturato,
 * più un riquadro "Altro" per scrivere liberamente.
 */
function ChoiceQuestion({
  options,
  selected,
  onToggle,
  other,
  onOther,
  invalid,
  name,
}: {
  options: readonly string[];
  selected: string[];
  onToggle: (option: string) => void;
  other: string;
  onOther: (text: string) => void;
  invalid: boolean;
  name: string;
}) {
  const ring = invalid ? "border-foreground ring-2 ring-foreground/20" : "";
  return (
    <div className="space-y-4">
      <p className="micro-label">{analysis.questions.multiHint}</p>
      <div className={cn("grid gap-2 rounded-xl sm:grid-cols-2", invalid && "ring-2 ring-foreground/20")}>
        {options.map((o) => {
          const on = selected.includes(o);
          return (
            <button
              key={o}
              type="button"
              role="checkbox"
              aria-checked={on}
              onClick={() => onToggle(o)}
              className={cn(
                "flex min-h-12 items-center justify-between gap-3 rounded-xl border px-4 py-2.5 text-left text-sm transition-colors",
                on ? "border-foreground bg-foreground text-background" : "border-border hover:border-foreground"
              )}
            >
              {o}
              {on && <Icon name="check" size={15} className="shrink-0" />}
            </button>
          );
        })}
      </div>
      <label className="block">
        <span className="micro-label mb-2 block">{analysis.questions.other.label}</span>
        <textarea
          name={`${name}-altro`}
          rows={3}
          value={other}
          onChange={(e) => onOther(e.target.value.slice(0, 1200))}
          placeholder={analysis.questions.other.placeholder}
          className={cn(input, "h-auto resize-y py-3", ring)}
        />
      </label>
    </div>
  );
}

export function AnalysisForm() {
  const reduce = useReducedMotion();
  const q = analysis.questions;
  const [step, setStep] = useState(0);
  const [values, setValues] = useState<Values>({
    site: "",
    revenue: "",
    difficulty: [],
    difficultyOther: "",
    goal: [],
    goalOther: "",
    phone: "",
    email: "",
    consent: false,
  });
  const [bad, setBad] = useState<Field[]>([]);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const hpRef = useRef<HTMLInputElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const mounted = useRef(false);

  // Al cambio di domanda (o alla conferma) la card torna visibile sotto l'header fisso.
  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    const el = boxRef.current;
    if (!el) return;
    if (el.getBoundingClientRect().top < 80) el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    // Il primo campo della nuova domanda riceve il focus, senza far scorrere la pagina.
    if (status !== "idle") return;
    const t = window.setTimeout(() => {
      el.querySelector<HTMLElement>("fieldset input, fieldset textarea, fieldset [role=radio], fieldset [role=checkbox]")?.focus({
        preventScroll: true,
      });
    }, 380);
    return () => window.clearTimeout(t);
  }, [step, status, reduce]);
  const total = STEPS.length;
  const last = step === total - 1;

  const set = <K extends keyof Values>(k: K, v: Values[K]) => {
    setValues((prev) => ({ ...prev, [k]: v }));
    const field = (k === "difficultyOther" ? "difficulty" : k === "goalOther" ? "goal" : k) as Field;
    setBad((b) => b.filter((x) => x !== field));
  };

  /** Seleziona/deseleziona una risposta delle domande 3 e 4. */
  const toggle = (k: "difficulty" | "goal", option: string) => {
    setValues((prev) => ({
      ...prev,
      [k]: prev[k].includes(option) ? prev[k].filter((o) => o !== option) : [...prev[k], option],
    }));
    setBad((b) => b.filter((x) => x !== k));
  };

  function check(fields: Field[]): boolean {
    const wrong = fields.filter((f) => invalid(f, values));
    setBad(wrong);
    return wrong.length === 0;
  }

  function next() {
    if (!check(STEPS[step].fields)) return;
    setStep((s) => Math.min(total - 1, s + 1));
  }

  function back() {
    setBad([]);
    setStep((s) => Math.max(0, s - 1));
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!last) return next();
    if (!check(STEPS[step].fields)) return;
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/analisi", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          site: values.site,
          revenue: values.revenue,
          difficulty: compose(values.difficulty, values.difficultyOther),
          goal: compose(values.goal, values.goalOther),
          phone: values.phone,
          email: values.email,
          consent: values.consent,
          hp: hpRef.current?.value ?? "",
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; fields?: Field[] };
      if (res.ok && data.ok) {
        setStatus("ok");
        return;
      }
      setStatus("error");
      if (data.error === "validation" && data.fields?.length) {
        // torna alla prima domanda con un errore
        const first = STEPS.findIndex((s) => s.fields.some((f) => data.fields!.includes(f)));
        if (first >= 0) setStep(first);
        setBad(data.fields);
        setStatus("idle");
      } else if (data.error === "rate_limited") {
        setError(analysis.errors.rate);
      } else {
        setError("generic");
      }
    } catch {
      setStatus("error");
      setError("generic");
    }
  }

  const ring = (f: Field) => (bad.includes(f) ? "border-foreground ring-2 ring-foreground/20" : "");
  const errorFor = (fields: Field[]) => fields.filter((f) => bad.includes(f)).map((f) => analysis.errors[f]);

  if (status === "ok") {
    return (
      <div ref={boxRef} className="scroll-mt-24 rounded-[1.75rem] border border-foreground bg-background/80 p-6 backdrop-blur md:p-10" role="status">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-foreground text-background">
          <Icon name="check" size={22} />
        </span>
        <p className="mt-6 max-w-[40ch] font-heading text-[1.5rem] leading-snug md:text-[1.9rem]">{analysis.success}</p>
        <Link
          href="/"
          className="group mt-8 inline-flex h-11 items-center gap-3 rounded-full border border-border px-6 text-xs transition-colors hover:border-foreground"
        >
          {analysis.successBack}
          <Icon name="arrow-right" size={14} className="transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    );
  }

  const current = STEPS[step];
  const label = current.key === "contact" ? q.contact.label : q[current.key].label;

  return (
    <div ref={boxRef} className="scroll-mt-24">
    <form
      onSubmit={submit}
      noValidate
      className="rounded-[1.75rem] border border-border bg-background/80 p-6 backdrop-blur md:p-10"
    >
      {/* avanzamento */}
      <div className="flex items-center justify-between gap-4">
        <p className="micro-label">{analysis.stepOf(step + 1, total)}</p>
        <span className="font-mono text-[11px] text-muted-foreground">0{step + 1} / 0{total}</span>
      </div>
      <div className="mt-4 h-px w-full bg-border" aria-hidden="true">
        <motion.div
          className="h-px bg-foreground"
          initial={false}
          animate={{ width: `${((step + 1) / total) * 100}%` }}
          transition={{ duration: 0.5, ease: EASE }}
        />
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.fieldset
          key={current.key}
          initial={reduce ? false : { opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={reduce ? undefined : { opacity: 0, x: -24 }}
          transition={{ duration: 0.35, ease: EASE }}
          className="mt-8"
        >
          <legend className="font-heading text-[1.5rem] leading-snug md:text-[2rem]">{label}</legend>

          <div className="mt-6">
            {current.key === "site" && (
              <input
                name="site"
                inputMode="url"
                autoComplete="url"
                value={values.site}
                onChange={(e) => set("site", e.target.value)}
                placeholder={q.site.placeholder}
                aria-invalid={bad.includes("site")}
                className={cn(input, ring("site"))}
              />
            )}

            {current.key === "revenue" && (
              <div role="radiogroup" aria-label={q.revenue.label} className={cn("grid gap-2 rounded-xl sm:grid-cols-2", ring("revenue"))}>
                {analysis.revenueOptions.map((o) => (
                  <button
                    key={o}
                    type="button"
                    role="radio"
                    aria-checked={values.revenue === o}
                    onClick={() => set("revenue", o)}
                    className={cn(
                      "flex h-12 items-center justify-between rounded-xl border px-4 text-left text-sm transition-colors",
                      values.revenue === o ? "border-foreground bg-foreground text-background" : "border-border hover:border-foreground"
                    )}
                  >
                    {o}
                    {values.revenue === o && <Icon name="check" size={15} />}
                  </button>
                ))}
              </div>
            )}

            {(current.key === "difficulty" || current.key === "goal") && (
              <ChoiceQuestion
                options={q[current.key].options}
                selected={values[current.key]}
                onToggle={(o) => toggle(current.key as "difficulty" | "goal", o)}
                other={current.key === "difficulty" ? values.difficultyOther : values.goalOther}
                onOther={(t) => set(current.key === "difficulty" ? "difficultyOther" : "goalOther", t)}
                invalid={bad.includes(current.key)}
                name={current.key}
              />
            )}

            {current.key === "contact" && (
              <div className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="sr-only">{q.contact.phone}</span>
                    <input
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      value={values.phone}
                      onChange={(e) => set("phone", e.target.value)}
                      placeholder={q.contact.phone}
                      aria-invalid={bad.includes("phone")}
                      className={cn(input, ring("phone"))}
                    />
                  </label>
                  <label className="block">
                    <span className="sr-only">{q.contact.email}</span>
                    <input
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={(e) => set("email", e.target.value)}
                      placeholder={q.contact.email}
                      aria-invalid={bad.includes("email")}
                      className={cn(input, ring("email"))}
                    />
                  </label>
                </div>
                <label className={cn("flex items-start gap-3 rounded-xl p-1 text-xs leading-relaxed text-muted-foreground", ring("consent"))}>
                  <input
                    type="checkbox"
                    name="consent"
                    checked={values.consent}
                    onChange={(e) => set("consent", e.target.checked)}
                    className="mt-0.5 h-4 w-4 shrink-0 accent-current"
                  />
                  <span>
                    {analysis.consentBefore}
                    <a href={site.policies[0].href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-foreground">
                      {analysis.consentLink}
                    </a>
                    .
                  </span>
                </label>
              </div>
            )}
          </div>

          {errorFor(current.fields).length > 0 && (
            <p role="alert" className="mt-4 text-xs text-foreground">
              {errorFor(current.fields).join(" ")}
            </p>
          )}
        </motion.fieldset>
      </AnimatePresence>

      {/* campo trappola anti-bot */}
      <input ref={hpRef} type="text" name="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />

      {status === "error" && (
        <p role="alert" className="mt-6 rounded-xl border border-border bg-muted/50 p-3 text-xs">
          {error === "generic" ? (
            <>
              {analysis.errors.generic}{" "}
              <a href={`mailto:${site.contact.email}`} className="underline underline-offset-2">{site.contact.email}</a>.
            </>
          ) : (
            error
          )}
        </p>
      )}

      <div className="mt-10 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
        {step > 0 ? (
          <button
            type="button"
            onClick={back}
            className="group inline-flex h-12 items-center justify-center gap-3 rounded-full border border-border px-7 text-xs tracking-[0.02em] transition-colors hover:border-foreground"
          >
            <Icon name="arrow-right" size={14} className="rotate-180 transition-transform group-hover:-translate-x-0.5" />
            {analysis.back}
          </button>
        ) : (
          <span />
        )}
        <button
          type="submit"
          disabled={status === "sending"}
          className="group inline-flex h-12 items-center justify-center gap-3 rounded-full bg-foreground px-7 text-xs tracking-[0.02em] text-background transition-colors hover:bg-muted-foreground disabled:opacity-60"
        >
          {status === "sending" ? analysis.submitting : last ? analysis.submit : analysis.next}
          <Icon name={last ? "send" : "arrow-right"} size={14} className="transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>
    </form>
    </div>
  );
}
