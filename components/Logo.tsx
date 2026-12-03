import Image from "next/image";
import loeweHell from "@/public/brand/loewe-hell.png";
import loeweNavy from "@/public/brand/loewe-navy.png";

/** Wortmarke „Frick.“ – Inter Bold, Punkt im Akzent. */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`font-bold tracking-tight ${className}`}>
      Frick<span className="text-accent">.</span>
    </span>
  );
}

/** Gestochener Löwe, passend zum Farbschema. */
export function Lion({
  className = "",
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <>
      <Image
        src={loeweNavy}
        alt=""
        priority={priority}
        sizes="64px"
        className={`dark:hidden ${className}`}
      />
      <Image
        src={loeweHell}
        alt=""
        priority={priority}
        sizes="64px"
        className={`hidden dark:block ${className}`}
      />
    </>
  );
}

/** Lockup: Löwe · Haarlinie · Wortmarke (Guidelines S. 04). */
export function Logo() {
  return (
    <span className="inline-flex items-center gap-2.5">
      {/* Unter 430 px fehlt im Header der Platz: dann nur die Wortmarke –
          der Name bleibt lesbar, der feine Stich des Löwen wäre dort nur Brei */}
      <span className="block max-[429px]:hidden">
        <Lion className="h-7 w-auto" />
      </span>
      <span className="h-5 w-px bg-line max-[429px]:hidden" aria-hidden="true" />
      <Wordmark className="text-lg leading-none" />
    </span>
  );
}
