"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/lib/site";

/**
 * Hauptnavigation. Auf der Startseite wird der Abschnitt markiert, der gerade
 * die Bildschirmmitte füllt (aria-current + Unterstrich).
 */
export function NavLinks() {
  const pathname = usePathname();
  const [current, setCurrent] = useState<string | null>(null);

  useEffect(() => {
    if (pathname !== "/") return;
    const ids = nav.map((item) => item.href.split("#")[1]);
    const update = () => {
      const mid = window.innerHeight / 2;
      let hit: string | null = null;
      for (const id of ids) {
        const r = document.getElementById(id)?.getBoundingClientRect();
        if (r && r.top <= mid && r.bottom >= mid) hit = id;
      }
      setCurrent(hit);
    };
    let frame = 0;
    const onScroll = () => {
      if (!frame)
        frame = requestAnimationFrame(() => {
          frame = 0;
          update();
        });
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
      setCurrent(null);
    };
  }, [pathname]);

  return (
    <ul className="flex items-center gap-3 sm:gap-8">
      {nav.map((item) => {
        const active = item.href.endsWith(`#${current}`);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? "location" : undefined}
              className="inline-flex min-h-11 items-center px-1 text-sm font-medium whitespace-nowrap text-muted underline-offset-8 transition-colors hover:text-fg aria-[current]:text-fg aria-[current]:underline"
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
