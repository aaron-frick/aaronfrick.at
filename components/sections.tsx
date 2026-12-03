import { projects } from "@/lib/projects";
import { site } from "@/lib/site";
import { ContactForm } from "./ContactForm";
import { ProjectsPin } from "./ProjectsPin";
import { Fact, Section } from "./Section";

export function Projects() {
  return <ProjectsPin projects={projects} />;
}

/** Kontakt als eigener Abschnitt vor der Unterschrift – die unterschreibt dann die Einladung. */
export function Contact() {
  return (
    <Section id="kontakt" label="Kontakt" title="Erzählen Sie mir von Ihrem Projekt.">
      <div className="grid gap-12 lg:grid-cols-9 lg:gap-8">
        <div data-reveal className="lg:col-span-6">
          <ContactForm />
        </div>
        <div data-reveal className="[--reveal-delay:150ms] lg:col-span-3">
          <p className="text-muted">Lieber direkt?</p>
          <ul className="mt-3 grid gap-1 font-medium">
            <li>
              <a
                href={site.contact.phoneHref}
                className="-mx-1 inline-block px-1 py-2 underline decoration-line underline-offset-6 transition-colors hover:text-accent hover:decoration-accent"
              >
                {site.contact.phone}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${site.contact.email}`}
                className="-mx-1 inline-block px-1 py-2 underline decoration-line underline-offset-6 transition-colors hover:text-accent hover:decoration-accent"
              >
                {site.contact.email}
              </a>
            </li>
          </ul>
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
          <p className="text-2xl leading-snug font-semibold tracking-tight text-pretty sm:text-3xl">
            Ich bin Aaron Frick. Ich baue von Feldkirch aus Software für Betriebe im DACH-Raum.
          </p>
          <p className="mt-6 max-w-prose text-pretty text-muted">
            Angefangen habe ich mit eigenen Produkten: MaturaTickets, Tickez und GoNow habe ich
            selbst geplant, gebaut und betreut. Mit Frick. mache ich das jetzt auch für andere –
            Software, die so durchdacht ist wie ein eigenes Produkt.
          </p>
        </div>
        <dl data-reveal className="[--reveal-delay:150ms] lg:col-span-4">
          <Fact label="Leistungen">Plattformen · Apps · Websites</Fact>
          <Fact label="Ablauf">Planen · Bauen · Betreuen</Fact>
          <Fact label="Betreuung">Ein Ansprechpartner, von der Idee bis zum Betrieb</Fact>
          <Fact label="Antwort">Innerhalb von zwei Werktagen</Fact>
        </dl>
      </div>
    </Section>
  );
}
