"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { Project } from "@/lib/projects";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Projekte · Auswahl als gepinnte Sequenz: Der Abschnitt bleibt stehen, ein
 * Projekt nach dem anderen wird beim Scrollen scharf; beim Weiterscrollen
 * blendet das nächste über das vorige (nie ein leerer Bildschirm). Ein Zähler
 * zeigt, wo man steht. Ohne JavaScript oder bei „Bewegung reduzieren“: Liste.
 *
 * Alle Projekte bleiben im Accessibility-Baum und per Tab erreichbar; bekommt
 * ein ausgeblendetes Projekt den Fokus, scrollt die Sequenz zu ihm.
 */
export function ProjectsPin({ projects }: { projects: Project[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const countRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const items = itemRefs.current.slice();
    const n = projects.length;
    section.dataset.pin = "";
    // ca. 0,9 Bildschirmhöhen Scrollweg pro Projekt + Ein-/Auslauf
    section.style.height = `${n * 90 + 40}svh`;

    let frame = 0;
    let active = -1;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const rect = section.getBoundingClientRect();
      const range = section.offsetHeight - vh;
      const progress = Math.min(1, Math.max(0, -rect.top / range));
      const pos = progress * n; // 0 … n

      // Label + Zähler nur, solange die Sequenz den Bildschirm füllt
      // (nicht am Hero-Rand, nicht unter dem Header beim Hinausscrollen).
      section.toggleAttribute("data-pin-active", rect.top <= vh * 0.25 && rect.bottom >= vh);

      const current = Math.min(n - 1, Math.floor(pos));
      if (current !== active && countRef.current) {
        active = current;
        countRef.current.textContent = pad(current + 1);
      }
      items.forEach((el, i) => {
        if (!el) return;
        let t = pos - (i + 0.5); // <0: kommt, 0: Mitte, >0: geht
        // Erstes Projekt ist beim Hineinscrollen schon da, letztes bleibt bis zum Ende.
        if (i === 0) t = Math.max(0, t);
        if (i === n - 1) t = Math.min(0, t);
        const d = Math.abs(t);
        const ease = (x: number) => x * x * (3 - 2 * x);
        // Bilder: Überblendung zwischen d = 0.25 und 0.75 – nie ein leerer Bildschirm.
        const img = ease(Math.min(1, Math.max(0, (d - 0.25) / 0.5)));
        // Text: nacheinander statt übereinander – der alte ist bei d = 0.5 weg,
        // erst danach kommt der neue. Nie zwei Titel gleichzeitig.
        const txt = ease(Math.min(1, Math.max(0, (d - 0.25) / 0.25)));
        const media = el.querySelector<HTMLElement>("[data-pin-media]");
        const copy = el.querySelector<HTMLElement>("[data-pin-copy]");
        // Spätere Projekte liegen oben: Das kommende Bild blendet über dem
        // stehenden ein, das gehende bleibt darunter voll sichtbar, bis es
        // verdeckt ist – kein Grauschleier aus zwei halbtransparenten Bildern.
        if (media) media.style.opacity = t > 0 ? (img < 1 ? "1" : "0") : (1 - img).toFixed(3);
        if (copy) {
          copy.style.opacity = (1 - txt).toFixed(3);
          copy.style.transform = `translate3d(0, ${(-Math.sign(t) * txt * 1.5).toFixed(2)}rem, 0)`;
        }
        // Unsichtbare Projekte fangen keine Klicks ab, bleiben aber fokussierbar.
        el.style.pointerEvents = txt > 0.5 ? "none" : "";
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    // Tastatur: fokussiertes Projekt in die Mitte der Sequenz holen.
    const onFocusIn = (e: FocusEvent) => {
      const i = items.findIndex((el) => el?.contains(e.target as Node));
      if (i < 0) return;
      const range = section.offsetHeight - window.innerHeight;
      const top = section.getBoundingClientRect().top + window.scrollY;
      window.scrollTo(0, top + ((i + 0.5) / n) * range);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    section.addEventListener("focusin", onFocusIn);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      section.removeEventListener("focusin", onFocusIn);
      cancelAnimationFrame(frame);
      delete section.dataset.pin;
      section.removeAttribute("data-pin-active");
      section.style.height = "";
      items.forEach((el) => {
        el?.removeAttribute("style");
        el?.querySelectorAll("[data-pin-media], [data-pin-copy]").forEach((c) =>
          c.removeAttribute("style"),
        );
      });
    };
  }, [projects.length]);

  return (
    <section
      ref={sectionRef}
      id="projekte"
      aria-labelledby="projekte-label"
      className="pin-section relative"
    >
      <div className="pin-stage mx-auto max-w-page px-gutter">
        <div className="pin-head flex items-baseline justify-between gap-6">
          <h2 id="projekte-label" className="label text-accent">
            Projekte
          </h2>
          <p aria-hidden="true" className="pin-count label text-muted tabular-nums">
            <span ref={countRef}>01</span> / {pad(projects.length)}
          </p>
        </div>
        <ol className="pin-list">
          {projects.map((p, i) => (
            <li
              key={p.url}
              ref={(el) => {
                itemRefs.current[i] = el;
              }}
              className="pin-item"
            >
              <div className="mx-auto grid w-full max-w-page items-center gap-6 sm:gap-8 lg:grid-cols-12 lg:gap-12">
                <div data-pin-media className="border border-line lg:order-last lg:col-span-7">
                  <Image
                    src={p.image}
                    alt={p.imageAlt}
                    sizes="(min-width: 1024px) 50vw, 90vw"
                    placeholder="blur"
                    className="aspect-[16/10] max-h-[30svh] w-full object-cover object-top lg:max-h-none"
                  />
                </div>
                <div data-pin-copy className="lg:col-span-5">
                  <h3 className="text-4xl font-bold tracking-tight text-balance sm:text-6xl">
                    {p.name}
                  </h3>
                  <p className="mt-3 font-medium text-balance text-accent sm:mt-4">{p.meta}</p>
                  <p className="mt-4 max-w-prose text-pretty text-muted sm:mt-6">{p.text}</p>
                  <p className="mt-4 text-sm font-medium text-pretty">{p.fact}</p>
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener"
                    className="group mt-6 inline-flex items-center gap-1.5 border-b border-fg pb-0.5 text-sm font-semibold transition-colors hover:border-accent hover:text-accent sm:mt-8"
                  >
                    {p.url.replace("https://", "")}
                    {/* Externer Link: Pfeil nach rechts oben */}
                    <svg
                      viewBox="0 0 12 12"
                      className="size-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      aria-hidden="true"
                    >
                      <path
                        d="M3.5 8.5l5-5M4.5 3.5h4v4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span className="sr-only"> (öffnet in neuem Tab)</span>
                  </a>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
