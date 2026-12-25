/** What the scenes of Marketing's sections share: the brand's invented mark and its product, the orange shoe. */
import Image from "next/image";
import { PRODUCT } from "@/content/specialty-pages/marketing-brand";
import { cn } from "@/lib/cn";

/** The mark's two lines, two steps climbing, in a 100×100 space. */
export function MarkLines() {
  return (
    <g className="mk-lines">
      <path d="M14 86V58H42V30H86" pathLength={100} />
      <path d="M42 86H70V58H86" pathLength={100} />
    </g>
  );
}

/** The mark as a picture, as tall as the text around it unless its class sizes it. */
export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={cn("mk-mark", className)} aria-hidden="true">
      <MarkLines />
    </svg>
  );
}

/** The shoe on its own; its class gives its width. */
export function Shoe({ className }: { className?: string }) {
  return <Image src={PRODUCT} alt="" width={690} height={545} sizes="(min-width: 1200px) 380px, 220px" className={cn("mk-shoe", className)} />;
}
