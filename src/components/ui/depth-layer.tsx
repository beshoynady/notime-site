/**
 * A layer at depth inside a `DepthField` (D295): it covers the picture and moves by up to `z` px with
 * the pointer (or the scroll on touch), as `translate` (`.depth-layer` in globals.css). It is a size
 * container, so what sits in it is placed in the picture's own units (cqw, cqh); its own animation
 * goes on an element inside it, so the two never fight over one property.
 */
import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";

export function DepthLayer({ z, className, children }: { z: number; className?: string; children: ReactNode }) {
  return (
    <div className={cn("depth-layer depth-box", className)} style={{ "--z": z } as CSSProperties}>
      {children}
    </div>
  );
}
