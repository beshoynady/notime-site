/**
 * A quiet moving ground behind a section's text (D295): the brand's contour lines drift as the
 * page scrolls, and a page's own objects float far behind, blurred and faint (opacity 0.15 or
 * less), shifting a little with the pointer. It is felt more than seen: the grounds stay light
 * (D201) and the text over them keeps its contrast. Nothing moves on its own, so it needs no pause
 * button, and under reduced motion it rests. Each page passes its own objects.
 */
import Image from "next/image";
import type { CSSProperties } from "react";
import { ContourLayer } from "@/components/ui/contour-layer";
import { DepthField } from "@/components/ui/depth-field";
import { cn } from "@/lib/cn";

/** One faint object: its picture, its place (from the start edge and the top), its width and its depth. */
export interface GroundObject {
  src: string;
  start: string;
  top: string;
  width: string;
  /** Its pointer movement in px; the scroll drift follows from it. Further objects move less. */
  depth: number;
  /** Hidden on phones, where the text fills the screen. */
  wideOnly?: boolean;
}

export function LivingGround({ objects, className }: { objects: GroundObject[]; className?: string }) {
  return (
    <DepthField className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)} aria-hidden="true">
      <ContourLayer className="depth-layer -inset-y-12 opacity-35 [--zs:-36]" />
      {objects.map((o) => (
        <span
          key={o.src}
          className={cn("depth-layer absolute opacity-[0.13] blur-[3px]", o.wideOnly && "max-lg:hidden")}
          style={{ insetInlineStart: o.start, top: o.top, width: o.width, "--z": o.depth, "--zs": -o.depth * 3 } as CSSProperties}
        >
          <Image src={o.src} alt="" width={260} height={260} sizes="160px" className="h-auto w-full" />
        </span>
      ))}
    </DepthField>
  );
}
