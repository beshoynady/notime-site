/**
 * The contour-line ground layer: the brand's topographic lines, drawn faintly behind a section.
 * Decorative only. Scroll drift is added by the pages that use it (GSAP), never here.
 */
import { cn } from "@/lib/cn";

export function ContourLayer({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 bg-[url(/images/brand/contours.svg)] bg-[length:1440px_auto] bg-top bg-repeat-y opacity-55", className)}
    />
  );
}
