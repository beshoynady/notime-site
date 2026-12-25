"use client";

/**
 * A ring that moves around a scene's drawing (scene-steps.tsx) to the part the current step is about.
 * `spot` is that part's selector; when a drawing has a version for each screen size, the one on show
 * is ringed.
 */
import { useEffect, useRef, type RefObject } from "react";

export function SceneRing({ scene, spot }: { scene: RefObject<HTMLElement | null>; spot: string }) {
  const ring = useRef<HTMLElement>(null);

  useEffect(() => {
    const box = scene.current;
    if (!box) return;
    /** Lays the ring over the part, wherever the layout has put it. */
    const place = () => {
      const part = [...box.querySelectorAll(spot)].find((found) => found.checkVisibility());
      if (!part || !ring.current) return;
      const from = box.getBoundingClientRect();
      const to = part.getBoundingClientRect();
      Object.assign(ring.current.style, {
        left: `${to.left - from.left}px`,
        top: `${to.top - from.top}px`,
        width: `${to.width}px`,
        height: `${to.height}px`,
      });
    };
    const size = new ResizeObserver(place);
    size.observe(box);
    return () => size.disconnect();
  }, [scene, spot]);

  return <i ref={ring} className="scn-ring" />;
}
