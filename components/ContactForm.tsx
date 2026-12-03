"use client";

import Link from "next/link";
import { type FormEvent, useActionState, useEffect, useRef, useState } from "react";
import { sendContact } from "@/app/actions";
import { site } from "@/lib/site";
import { type ContactFields, contactSchema, initialContactState } from "@/lib/contact";

// Fokus als doppelt starke Unterlinie in Stahl, Fehler in Ziegelrot (ohne Layoutsprung).
const fieldClass =
  "block w-full border-0 border-b border-line bg-transparent px-0 py-2.5 text-fg outline-none placeholder:text-muted focus:border-accent focus:shadow-[inset_0_-1px_0_var(--accent)] aria-invalid:border-error aria-invalid:shadow-[inset_0_-1px_0_var(--error)] aria-invalid:focus:border-accent aria-invalid:focus:shadow-[inset_0_-1px_0_var(--accent)]";

const labelClass = "text-sm font-medium text-muted";

const fields: ContactFields[] = ["name", "email", "message"];
const fieldLabels: Record<ContactFields, string> = {
  name: "Name",
  email: "E-Mail",
  message: "Nachricht",
};

type Errors = Partial<Record<ContactFields, string>>;

/** Prüft ein Feld mit demselben Schema wie der Server. */
function checkField(field: ContactFields, value: string): string | undefined {
  const result = contactSchema.shape[field].safeParse(value);
  return result.success ? undefined : result.error.issues[0]?.message;
}

/** Fehlermeldung direkt unter dem Feld – Symbol und Text, nicht nur Farbe. */
function FieldError({ id, children }: { id: string; children?: string }) {
  if (!children) return null;
  return (
    <p id={id} className="mt-2 flex items-start gap-2 text-sm font-medium text-error">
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

/** Kontaktformular: Name, E-Mail, Nachricht. Prüft im Browser, sendet per Server Action. */
export function ContactForm() {
  const [state, action, pending] = useActionState(sendContact, initialContactState);
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const [sentTo, setSentTo] = useState("");
  const [clientErrors, setClientErrors] = useState<Errors>({});
  // Feldfehler: Browserprüfung hat Vorrang, sonst die Antwort des Servers.
  const [serverState, setServerState] = useState(state);
  if (serverState !== state) {
    setServerState(state);
    setClientErrors({});
  }

  const err = (f: ContactFields) => clientErrors[f] ?? state.errors?.[f];
  const errorCount = fields.filter((f) => err(f)).length;

  const focusFirstError = (errors: Errors) => {
    const first = fields.find((f) => errors[f]);
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  };

  // Nach einer Serverantwort: erstes fehlerhaftes Feld bzw. Erfolgsmeldung fokussieren.
  useEffect(() => {
    if (state.status === "error" && state.errors) focusFirstError(state.errors);
    if (state.status === "success") successRef.current?.focus();
  }, [state]);

  const onBlur = (field: ContactFields, value: string) => {
    // Leere Felder erst beim Absenden anmahnen, nicht schon beim Durchtabben.
    if (!value.trim() && !err(field)) return;
    setClientErrors((prev) => ({ ...prev, [field]: checkField(field, value) }));
  };

  const onInput = (field: ContactFields, value: string) => {
    // Sobald ein markiertes Feld stimmt, Markierung sofort entfernen.
    if (err(field) && !checkField(field, value)) {
      setClientErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    const data = new FormData(e.currentTarget);
    const errors: Errors = {};
    for (const f of fields) errors[f] = checkField(f, String(data.get(f) ?? ""));
    if (fields.some((f) => errors[f])) {
      e.preventDefault();
      setClientErrors(errors);
      focusFirstError(errors);
      return;
    }
    setSentTo(String(data.get("email") ?? "").trim());
  };

  if (state.status === "success") {
    return (
      <div ref={successRef} tabIndex={-1} role="status" className="outline-none">
        <p className="text-2xl font-semibold tracking-tight text-balance">{state.message}</p>
        <p className="mt-4 max-w-prose text-pretty text-muted">
          {sentTo ? <>Die Antwort geht an {sentTo}. </> : null}
          Eilig? Rufen Sie mich an:{" "}
          <a
            href={site.contact.phoneHref}
            className="font-medium text-fg underline underline-offset-4"
          >
            {site.contact.phone}
          </a>
        </p>
      </div>
    );
  }

  const describedBy = (f: ContactFields, extra?: string) =>
    [extra, err(f) ? `${f}-error` : undefined].filter(Boolean).join(" ") || undefined;

  const fieldProps = (f: ContactFields, hint?: string) => ({
    id: f,
    name: f,
    required: true,
    defaultValue: state.values?.[f],
    "aria-invalid": Boolean(err(f)),
    "aria-describedby": describedBy(f, hint),
    onBlur: (e: { currentTarget: { value: string } }) => onBlur(f, e.currentTarget.value),
    onInput: (e: { currentTarget: { value: string } }) => onInput(f, e.currentTarget.value),
  });

  return (
    <form ref={formRef} action={action} onSubmit={onSubmit} noValidate className="grid gap-8">
      <div className="grid gap-8 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClass}>
            Name
          </label>
          <input {...fieldProps("name")} type="text" autoComplete="name" className={fieldClass} />
          <FieldError id="name-error">{err("name")}</FieldError>
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>
            E-Mail
          </label>
          <input
            {...fieldProps("email")}
            type="email"
            autoComplete="email"
            className={fieldClass}
          />
          <FieldError id="email-error">{err("email")}</FieldError>
        </div>
      </div>
      <div>
        <label htmlFor="message" className={labelClass}>
          Nachricht
        </label>
        <p id="message-hint" className="mt-1 text-sm text-muted">
          Was soll die Software können, für wen, bis wann?
        </p>
        <textarea
          {...fieldProps("message", "message-hint")}
          rows={5}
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
        <p role="alert" className="text-sm font-medium text-error empty:hidden">
          {errorCount > 0 ? (
            <>
              Bitte prüfen:{" "}
              {fields
                .filter((f) => err(f))
                .map((f, i, list) => (
                  <span key={f}>
                    <a
                      href={`#${f}`}
                      onClick={(e) => {
                        e.preventDefault();
                        document.getElementById(f)?.focus();
                      }}
                      className="underline underline-offset-4"
                    >
                      {fieldLabels[f]}
                    </a>
                    {i < list.length - 1 ? ", " : null}
                  </span>
                ))}
            </>
          ) : state.status === "error" ? (
            state.message
          ) : null}
        </p>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
          <button
            type="submit"
            disabled={pending}
            className="group inline-flex items-center gap-3 bg-fg px-6 py-3.5 font-semibold text-bg transition-colors hover:bg-accent hover:text-on-accent disabled:opacity-60"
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
            Ihre Angaben nutze ich nur für Ihre Anfrage (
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
