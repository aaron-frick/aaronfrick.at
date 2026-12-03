import type { StaticImageData } from "next/image";
import gonowShot from "@/public/projects/gonow.webp";
import maturaticketsShot from "@/public/projects/maturatickets.webp";
import tickezShot from "@/public/projects/tickez.webp";

/** Projekte · Auswahl. Reihenfolge = Anzeige. */
export type Project = {
  name: string;
  /** Kurz, was es ist */
  meta: string;
  url: string;
  text: string;
  /** Belegbare Eckdaten (Quelle: die offizielle Website des Projekts) */
  fact: string;
  /** Screenshot der offiziellen Startseite */
  image: StaticImageData;
  imageAlt: string;
};

export const projects: Project[] = [
  {
    name: "MaturaTickets",
    meta: "Ticketplattform für Maturabälle und Schulfeste",
    url: "https://maturatickets.at",
    text: "Schulen verkaufen ihre Balltickets online – sofort als PDF mit QR-Code, Einlass per Scan.",
    fact: "Bälle in Österreich und Liechtenstein · in einem Tag startklar",
    image: maturaticketsShot,
    imageAlt:
      "Startseite von MaturaTickets: „Euer Verkauf. In fünf Schritten.“ mit Logos teilnehmender Schulen",
  },
  {
    name: "Tickez",
    meta: "Ticketverkauf für Clubs, Partys und Events",
    url: "https://tickez.at",
    text: "Veranstalter verkaufen Tickets selbst: QR-Code sofort per E-Mail, Einlass mit dem Handy.",
    fact: "Ticketkauf in unter einer Minute · ohne Konto",
    image: tickezShot,
    imageAlt: "Startseite von Tickez: „Finde dein Event.“ mit Eventsuche und Ticket-Grafik",
  },
  {
    name: "GoNow",
    meta: "Software für Taxiunternehmen",
    url: "https://gonow.at",
    text: "App, Telefon und Straße in einem System – die Fahrt bleibt beim Betrieb vor Ort.",
    fact: "Fahrgast-App, Fahrer-App mit CarPlay, Auswertungen für Inhaber",
    image: gonowShot,
    imageAlt:
      "Startseite von GoNow: „Per App bestellt. Von Ihnen gefahren.“ mit Stadtplan und Taxi-Ansicht",
  },
];
