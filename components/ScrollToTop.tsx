"use client";

import { useLayoutEffect } from "react";

const SEEN_KEY = "frick-seen";

function readSeen() {
  try {
    return sessionStorage.getItem(SEEN_KEY) !== null;
  } catch {
    return false;
  }
}

function markSeen() {
  try {
    sessionStorage.setItem(SEEN_KEY, "1");
  } catch {
    // Speicher gesperrt (privates Fenster): dann beginnt jeder Aufruf oben.
  }
}

/**
 * Startseite beim ersten Aufruf je Sitzung von ganz oben beginnen, damit
 * Löwen-Intro und Scroll-Animationen von vorne laufen. Danach – beim Neuladen
 * oder Zurückgehen von Impressum/Datenschutz – bleibt die Scrollposition
 * erhalten. Sprungziele wie /#kontakt werden immer angesprungen.
 *
 * Läuft bei jedem Anzeigen der Startseite: Next.js hält besuchte Seiten im
 * Hintergrund vor und hängt sie beim Zurückkehren wieder ein, dabei laufen
 * die Effekte erneut.
 */
export function ScrollToTop() {
  useLayoutEffect(() => {
    const seen = readSeen();
    const timers: number[] = [];

    // Löwen-Intro nur beim ersten Aufruf je Sitzung (neu) starten: Klasse kurz
    // entfernen, sobald die Seite sichtbar ist. Danach steht der Löwe sofort da.
    const frame = requestAnimationFrame(() => {
      if (seen) return;
      const lion = document.querySelector<HTMLElement>(".lion-intro");
      if (!lion) return;
      lion.classList.remove("lion-intro");
      void lion.offsetWidth;
      lion.classList.add("lion-intro");
    });

    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) {
      // Sprungziel anspringen, sobald das Layout steht (z. B. Höhe der
      // gepinnten Projekte) – und kurz danach noch einmal nachjustieren.
      const toTarget = () => document.getElementById(id)?.scrollIntoView({ block: "start" });
      timers.push(window.setTimeout(toTarget, 120), window.setTimeout(toTarget, 700));
    } else if (!seen) {
      // Sofort nach oben und noch einmal, nachdem Next.js selbst gescrollt hat
      // (das setzt die Seite sonst knapp unter den oberen Rand).
      const toTop = () => {
        if (window.scrollY < 300) window.scrollTo(0, 0);
      };
      toTop();
      timers.push(window.setTimeout(toTop, 0), window.setTimeout(toTop, 120));
    }

    markSeen();
    // Ab jetzt merkt sich der Browser die Position wieder selbst.
    timers.push(
      window.setTimeout(() => {
        if ("scrollRestoration" in history) history.scrollRestoration = "auto";
      }, 200),
    );

    return () => {
      cancelAnimationFrame(frame);
      timers.forEach(clearTimeout);
    };
  }, []);
  return null;
}
