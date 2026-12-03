"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef } from "react";
import { sendContact } from "@/app/actions";
import { type ContactFields, initialContactState } from "@/lib/contact";

// Fokus und Fehler als doppelt starke Unterlinie (ohne Layoutsprung):
// Fokus in Stahl, Fehler in Navy – zusätzlich zur Meldung mit Symbol.
const fieldClass =
  "block w-full border-0 border-b border-line bg-transparent px-0 py-2.5 text-fg outline-none placeholder:text-muted focus:border-accent focus:shadow-[inset_0_-1px_0_var(--accent)] aria-invalid:border-fg aria-invalid:shadow-[inset_0_-1px_0_var(--fg)] aria-invalid:focus:border-accent aria-invalid:focus:shadow-[inset_0_-1px_0_var(--accent)]";

const fields: ContactFields[] = ["name", "email", "message"];

/** Fehlermeldung direkt unter dem Feld – Symbol und Text, nicht nur Farbe. */
function FieldError({ id, children }: { id: string; children?: string }) {
  if (!children) return null;
  return (
    <p id={id} className="mt-2 flex items-start gap-2 text-sm font-medium text-fg">
      <svg
        viewBox="0 0 16 16"
        className="mt-0.5 size-4 shrink-0"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        aria-hidden="true"
      >
        <circle cx="8" cy="8" r="6.5" />
        <path d="M8 4.75v4" strokeLinecap="round" />
        <circle cx="8" cy="11.25" r="0.6" fill="currentColor" stroke="none" />
      </svg>
      {children}
    </p>
  );
}

/** Kontaktformular: Name, E-Mail, Nachricht. */
export function ContactForm() {
  const [state, action, pending] = useActionState(sendContact, initialContactState);
  const formRef = useRef<HTMLFormElement>(null);

  const err = (f: ContactFields) => state.errors?.[f];
  const hasFieldErrors = fields.some((f) => err(f));

  // Nach einem Fehler: erstes fehlerhaftes Feld fokussieren.
  useEffect(() => {
    if (state.status !== "error") return;
    const first = fields.find((f) => state.errors?.[f]);
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  }, [state]);

  if (state.status === "success") {
    return (
      <p role="status" className="text-xl font-semibold text-balance">
        {state.message}
      </p>
    );
  }

  const describedBy = (f: ContactFields, extra?: string) =>
    [extra, err(f) ? `${f}-error` : undefined].filter(Boolean).join(" ") || undefined;

  return (
    <form ref={formRef} action={action} noValidate className="grid gap-8">
      <div className="grid gap-8 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="label text-muted">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            defaultValue={state.values?.name}
            aria-invalid={Boolean(err("name"))}
            aria-describedby={describedBy("name")}
            className={fieldClass}
          />
          <FieldError id="name-error">{err("name")}</FieldError>
        </div>
        <div>
          <label htmlFor="email" className="label text-muted">
            E-Mail
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            defaultValue={state.values?.email}
            aria-invalid={Boolean(err("email"))}
            aria-describedby={describedBy("email")}
            className={fieldClass}
          />
          <FieldError id="email-error">{err("email")}</FieldError>
        </div>
      </div>
      <div>
        <label htmlFor="message" className="label text-muted">
          Nachricht
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          placeholder="Was soll die Software können, für wen, bis wann?"
          defaultValue={state.values?.message}
          aria-invalid={Boolean(err("message"))}
          aria-describedby={describedBy("message")}
          className={`${fieldClass} resize-y`}
        />
        <FieldError id="message-error">{err("message")}</FieldError>
      </div>

      {/* Honeypot gegen Spam – für Menschen unsichtbar */}
      <div aria-hidden="true" className="sr-only">
        <label htmlFor="website">Website (bitte leer lassen)</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-4">
        {/* Formularweite Meldung nur für Serverfehler; Feldfehler stehen am Feld */}
        <p role="alert" className="text-sm font-medium text-fg empty:hidden">
          {state.status === "error" && !hasFieldErrors ? state.message : null}
        </p>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
          <button
            type="submit"
            disabled={pending}
            className="group inline-flex items-center gap-3 border-b-2 border-fg pb-1 font-semibold transition-colors hover:border-accent hover:text-accent disabled:opacity-60"
          >
            {pending ? "Wird gesendet …" : "Nachricht senden"}
            <span
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
            >
              →
            </span>
          </button>
          <p className="max-w-[44ch] text-sm text-pretty text-muted">
            Antwort innerhalb von zwei Werktagen. Ihre Angaben nutze ich nur für Ihre Anfrage (
            <Link
              href="/datenschutz"
              className="underline underline-offset-4 transition-colors hover:text-fg"
            >
              Datenschutz
            </Link>
            ).
          </p>
        </div>
      </div>
    </form>
  );
}
