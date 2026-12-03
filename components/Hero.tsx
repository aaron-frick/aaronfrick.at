import Link from "next/link";

/** Hero direkt unter dem Cover. Zeilen blenden beim Hineinscrollen nacheinander ein. */
export function Hero() {
  return (
    <section
      id="start"
      aria-labelledby="hero-title"
      className="mx-auto flex min-h-[85svh] max-w-page flex-col justify-center px-gutter py-28"
    >
      <h1 id="hero-title" className="max-w-[14ch] text-display font-bold text-balance">
        <span data-reveal className="block">
          Software,
        </span>
        <em data-reveal className="block font-semibold text-accent [--reveal-delay:140ms]">
          die wirklich taugt.
        </em>
      </h1>
      <p
        data-reveal
        className="mt-8 max-w-prose text-lg text-pretty text-muted [--reveal-delay:280ms] sm:text-xl"
      >
        Plattformen, Apps und Websites für Betriebe in Vorarlberg und im DACH-Raum – geplant, gebaut
        und betreut von Aaron Frick in Feldkirch.
      </p>
      <div data-reveal className="mt-10 [--reveal-delay:400ms]">
        <Link
          href="/#kontakt"
          className="group inline-flex items-center gap-3 bg-fg px-7 py-4 text-lg font-semibold text-bg transition-colors hover:bg-accent hover:text-on-accent"
        >
          Projekt besprechen
          <span
            aria-hidden="true"
            className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
          >
            →
          </span>
        </Link>
      </div>
    </section>
  );
}
