/**
 * The eight-market map (D219), shared by Home and About. Dubai is the base; when the map scrolls
 * into view the arcs draw out to the other seven markets one by one and their pins drop in.
 * Reduced motion shows the finished map. The map is decorative (aria-hidden): the section's text
 * names the markets. Everything renders on the server; MapReveal only starts the animation.
 */
import "./markets-map.css";
import { useLocale } from "next-intl";
import type { CSSProperties } from "react";
import { headquarters, listMarkets } from "@/content/markets";
import { quadraticLength } from "@/lib/arc-length";
import type { Locale } from "@/lib/locale";
import { MapReveal } from "./map-reveal";

export function MarketsMap({ className }: { className?: string }) {
  const locale = useLocale() as Locale;
  const hq = headquarters();
  const markets = listMarkets();

  return (
    <MapReveal className={className}>
      <div className="km-plane" dir="ltr">
        <svg viewBox="0 0 760 460">
          {markets.map((m) => {
            if (!m.arc) return null;
            // Each arc has a pathLength of 100 for the draw-in; --px is one drawing pixel in those
            // units, so a page can also set its dashes in drawing pixels (About, D240).
            const px = 100 / quadraticLength(hq, { x: m.arc.cx, y: m.arc.cy }, m);
            const style = { "--i": m.order - 1, "--px": px.toFixed(4) } as CSSProperties;
            return <path key={m.slug} pathLength={100} style={style} d={`M${hq.x},${hq.y} Q${m.arc.cx},${m.arc.cy} ${m.x},${m.y}`} />;
          })}
        </svg>
        {markets.map((m) => (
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
    </MapReveal>
  );
}
