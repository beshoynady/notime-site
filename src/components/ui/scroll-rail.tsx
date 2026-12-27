"use client";

/**
 * A sideways-scrolling rail (the phone reels and case-study posts). While its content overflows it
 * is a labelled region in the Tab order, so keyboard users can scroll it with the arrow keys; when
 * everything fits (desktop) it is a plain box with no extra Tab stop. A page that moves the rail with
 * its own buttons takes its element through `ref`.
 */
import { useEffect, useImperativeHandle, useRef, useState, type ReactNode, type Ref } from "react";

export function ScrollRail({ ref: outerRef, className, label, children }: { ref?: Ref<HTMLDivElement | null>; className: string; label: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useImperativeHandle<HTMLDivElement | null, HTMLDivElement | null>(outerRef, () => ref.current, []);
  const [overflows, setOverflows] = useState(false);

  // Re-checks whenever the rail changes size (rotation, resizing past the 1024px layout switch).
  useEffect(() => {
    const rail = ref.current;
    if (!rail) return;
    const check = () => setOverflows(rail.scrollWidth > rail.clientWidth + 1);
    const observer = new ResizeObserver(check);
    observer.observe(rail);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={className} {...(overflows && { tabIndex: 0, role: "region", "aria-label": label })}>
      {children}
    </div>
  );
}
