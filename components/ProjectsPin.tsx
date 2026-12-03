"use client";

import { useEffect, useRef } from "react";
import type { Project } from "@/lib/projects";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Projekte · Auswahl als gepinnte Sequenz: Der Abschnitt bleibt stehen, ein
 * Projekt nach dem anderen wird beim Scrollen scharf und zieht beim
 * Weiterscrollen unscharf nach oben weg. Ein Zähler zeigt, wo man steht.
 * Ohne JavaScript oder bei „Bewegung reduzieren“: normale Liste.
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
    // ca. 1,2 Bildschirmhöhen Scrollweg pro Projekt + Ein-/Auslauf
    section.style.height = `${n * 120 + 60}svh`;

    let frame = 0;
    let active = -1;
    const update = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      const range = section.offsetHeight - window.innerHeight;
      const progress = Math.min(1, Math.max(0, -rect.top / range));
      const pos = progress * n; // 0 … n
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
        // Langes Plateau: das Projekt steht ruhig und scharf in der Mitte.
        // Erst danach ein schneller „Wusch“: unscharf + Versatz nach oben/unten.
        const f = Math.min(1, Math.max(0, d - 0.3) / 0.2); // 0 … 1 zwischen d = 0.3 und 0.5
        el.style.opacity = (1 - f).toFixed(3);
        el.style.filter = `blur(${(f * 14).toFixed(2)}px)`;
        el.style.transform = `translate3d(0, ${(-Math.sign(t) * f * f * 18).toFixed(2)}vh, 0)`;
        // Unsichtbare Projekte fangen keine Klicks ab, bleiben aber fokussierbar.
        el.style.pointerEvents = f > 0.5 ? "none" : "";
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
      section.style.height = "";
      items.forEach((el) => el?.removeAttribute("style"));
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
              <h3 className="text-5xl font-bold tracking-tight text-balance sm:text-7xl">
                {p.name}
              </h3>
              <p className="mt-4 font-medium text-balance text-accent">{p.meta}</p>
              <p className="mx-auto mt-6 max-w-prose text-pretty text-muted">{p.text}</p>
              <a
                href={p.url}
                target="_blank"
                rel="noopener"
                className="mt-8 border-b border-fg pb-0.5 text-sm font-semibold transition-colors hover:border-accent hover:text-accent"
              >
                {p.url.replace("https://", "")}
                <span className="sr-only"> (öffnet in neuem Tab)</span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
