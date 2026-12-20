"use client";

/**
 * The eight-market map (D219), shared by Home and About. Dubai is the base; when the map scrolls
 * into view the arcs draw out to the other seven markets one by one and their pins drop in.
 * Reduced motion shows the finished map. The map is decorative (aria-hidden): the section's text
 * names the markets.
 */
import "./markets-map.css";
import { useLocale } from "next-intl";
import { useRef, type CSSProperties } from "react";
import { ScrollTrigger, useGSAP } from "@/components/motion/gsap";
import { headquarters, listMarkets } from "@/content/markets";
import { prefersReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/cn";
import type { Locale } from "@/lib/locale";

export function MarketsMap({ className }: { className?: string }) {
  const locale = useLocale() as Locale;
  const root = useRef<HTMLDivElement>(null);
  const hq = headquarters();

  // Hold the pins and arcs back, then play them once the map is well in view.
  useGSAP(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    el.dataset.state = "pre";
    ScrollTrigger.create({ trigger: el, start: "top 70%", once: true, onEnter: () => (el.dataset.state = "on") });
    return () => delete el.dataset.state;
  });

  return (
    <div ref={root} className={cn("km-map", className)} aria-hidden="true">
      <div className="km-plane" dir="ltr">
        <svg viewBox="0 0 760 460">
          {listMarkets().map(
            (m) =>
              m.arc && <path key={m.slug} pathLength={100} style={{ "--i": m.order - 1 } as CSSProperties} d={`M${hq.x},${hq.y} Q${m.arc.cx},${m.arc.cy} ${m.x},${m.y}`} />,
          )}
        </svg>
        {listMarkets().map((m) => (
          <div
            key={m.slug}
            className={m.hq ? "km-pin hq" : "km-pin"}
            data-market={m.slug}
            style={{ left: `${(m.x / 760) * 100}%`, top: `${(m.y / 460) * 100}%`, "--i": m.order } as CSSProperties}
          >
            <span>{m.name[locale]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
