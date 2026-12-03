import Link from "next/link";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";
import { ContactForm } from "./ContactForm";
import { Portrait } from "./Portrait";
import { ProjectsPin } from "./ProjectsPin";
import { Fact, Section } from "./Section";

export function Projects() {
  return <ProjectsPin projects={projects} />;
}

const directLink =
  "-mx-1 inline-block px-1 py-2.5 underline decoration-line underline-offset-6 transition-colors hover:text-accent hover:decoration-accent";

/** Kontakt als eigener Abschnitt vor der Unterschrift – die unterschreibt dann die Einladung. */
export function Contact() {
  return (
    <Section id="kontakt" label="Kontakt" title="Erzählen Sie mir von Ihrem Projekt.">
      {/* Mobil: Direktkontakt zuerst, dann Formular, dann Ablauf.
          Desktop: Formular links, rechts Direktkontakt und Ablauf. */}
      <div className="grid gap-12 lg:grid-cols-9 lg:gap-x-8 lg:gap-y-12">
        <div data-reveal className="lg:col-span-3 lg:col-start-7 lg:row-start-1">
          <p className="text-muted">Lieber direkt?</p>
          <ul className="mt-2 flex flex-wrap gap-x-6 font-medium lg:grid lg:gap-0">
            <li>
              <a href={site.contact.phoneHref} className={directLink}>
                {site.contact.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.contact.email}`} className={directLink}>
                {site.contact.email}
              </a>
            </li>
          </ul>
        </div>
        <div data-reveal className="lg:col-span-6 lg:col-start-1 lg:row-span-2 lg:row-start-1">
          <ContactForm />
        </div>
        <div
          data-reveal
          className="[--reveal-delay:150ms] lg:col-span-3 lg:col-start-7 lg:row-start-2"
        >
          <p className="text-muted">So geht es weiter</p>
          <ol className="mt-4 grid gap-4 text-sm">
            {[
              "Sie schreiben mir, worum es geht.",
              "Ich melde mich innerhalb von zwei Werktagen.",
              "Wir klären gemeinsam, was die Software können muss – danach bekommen Sie ein Angebot.",
            ].map((step, i) => (
              <li key={i} className="grid grid-cols-[1.75rem_1fr] gap-2 border-t border-line pt-4">
                <span className="font-semibold text-accent tabular-nums">{i + 1}</span>
                <span className="text-pretty">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}

export function About() {
  return (
    <Section id="ueber-mich" label="Über mich" tone="navy">
      <div className="grid gap-12 lg:grid-cols-9 lg:gap-8">
        <div data-reveal className="lg:col-span-5">
          <Portrait className="mb-8 w-24 sm:w-28" />
          <p className="text-2xl leading-snug font-semibold tracking-tight text-pretty sm:text-3xl">
            Ich bin Aaron Frick. MaturaTickets, Tickez und GoNow habe ich selbst geplant, gebaut und
            betreut.
          </p>
          <p className="mt-6 max-w-prose text-pretty text-muted">
            Mit Frick. mache ich das jetzt auch für Betriebe in Vorarlberg und im DACH-Raum –
            Software, die so durchdacht ist wie ein eigenes Produkt. Ein Ansprechpartner, von der
            ersten Idee bis zum laufenden Betrieb.
          </p>
          <Link
            href="/#kontakt"
            className="group mt-8 inline-flex items-center gap-3 border-b-2 border-fg pb-1 font-semibold transition-colors hover:border-accent hover:text-accent"
          >
            Ähnliches vor? Schreiben Sie mir
            <span
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
            >
              →
            </span>
          </Link>
        </div>
        <dl data-reveal className="[--reveal-delay:150ms] lg:col-span-4">
          <Fact label="Leistungen">Plattformen, Apps und Websites – samt Betreuung im Betrieb</Fact>
          <Fact label="Sitz">
            {site.location.city}, {site.location.region}
          </Fact>
          <Fact label="Antwort">Innerhalb von zwei Werktagen</Fact>
        </dl>
      </div>
    </Section>
  );
}
