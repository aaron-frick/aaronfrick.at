import Link from "next/link";
import { site } from "@/lib/site";

/** Footer auf allen Seiten: Herkunft und Rechtliches. Kontakt steht als eigener Abschnitt auf der Startseite. */
export function Footer() {
  return (
    <footer className="site-footer relative z-10 bg-bg text-fg">
      <div className="mx-auto max-w-page px-gutter">
        <div className="site-footer-bar flex flex-col gap-4 border-t border-line py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>Gemacht in Vorarlberg</p>
          <nav aria-label="Rechtliches">
            <ul className="-my-2 flex gap-6">
              <li>
                <Link
                  href="/impressum"
                  className="inline-block py-2 transition-colors hover:text-fg"
                >
                  Impressum
                </Link>
              </li>
              <li>
                <Link
                  href="/datenschutz"
                  className="inline-block py-2 transition-colors hover:text-fg"
                >
                  Datenschutz
                </Link>
              </li>
            </ul>
          </nav>
          <p>© {site.owner}</p>
        </div>
      </div>
    </footer>
  );
}
