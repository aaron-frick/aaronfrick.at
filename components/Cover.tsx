import { CoverLion } from "./CoverLion";
import { Wordmark } from "./Logo";
import { ScrollToTop } from "./ScrollToTop";

/**
 * Vor dem ersten Paint: Header ausblenden, solange das Cover im Bild ist.
 * Beim ersten Aufruf je Sitzung das Löwen-Intro starten und oben beginnen;
 * danach (Neuladen, Zurück) steht der Löwe sofort da und die Scrollposition
 * bleibt erhalten (siehe ScrollToTop).
 */
const coverScript = `var d=document.documentElement,s;d.dataset.coverActive="";try{s=sessionStorage.getItem("frick-seen")}catch(e){}if(!s){d.dataset.intro="";if("scrollRestoration"in history)history.scrollRestoration="manual";if(!location.hash)scrollTo(0,0)}`;

/**
 * Startscreen: der gestochene Löwe (Standardlogo), folgt dem Farbschema.
 * Darunter leise, wer hier spricht, und ein Hinweis zum Weiterscrollen.
 * Das Cover bleibt stehen (sticky); beim Scrollen hebt sich der Löwe leicht
 * und blendet aus, die Seite schiebt sich weich darüber.
 */
export function Cover() {
  return (
    <section
      data-cover
      aria-label="Frick. – Aaron Frick, Software aus Vorarlberg"
      className="sticky top-0 -mt-16 h-svh overflow-hidden bg-bg text-fg"
    >
      <script dangerouslySetInnerHTML={{ __html: coverScript }} />
      <ScrollToTop />
      <div className="cover-inner flex h-full flex-col items-center justify-center">
        <CoverLion />
        <div className="cover-caption mt-6 flex flex-col items-center gap-4 px-gutter text-center">
          <p className="text-sm font-medium text-muted">
            <Wordmark className="text-fg" />
            <span aria-hidden="true"> · </span>
            Software aus Feldkirch
          </p>
          <span
            aria-hidden="true"
            className="block h-10 w-px animate-scroll-hint bg-accent motion-reduce:animate-none"
          />
        </div>
      </div>
    </section>
  );
}
