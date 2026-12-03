import Image from "next/image";
import loeweHell from "@/public/brand/loewe-hell.png";

/**
 * Porträt von Aaron Frick für „Über mich“.
 *
 * TODO(Porträt): Sobald das Foto da ist, als public/brand/portrait.jpg ablegen,
 * hier importieren und statt des Platzhalters rendern, z. B.:
 *   import portrait from "@/public/brand/portrait.jpg";
 *   <Image src={portrait} alt="Aaron Frick" placeholder="blur" … className="… grayscale" />
 *
 * Bis dahin: ruhiger Platzhalter mit dem gestochenen Löwen (ohne Text, damit
 * die Seite nicht unfertig wirkt).
 */
export function Portrait({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex aspect-[4/5] items-center justify-center border border-line bg-fg/5 ${className}`}
    >
      <Image src={loeweHell} alt="" sizes="64px" className="h-auto w-1/2 opacity-40" />
    </div>
  );
}
