/**
 * The nine-market map (D219, redesigned in D242; Jordan added in D352), shared by Home and About: the real region drawn
 * as dots on a sheet tilted back in 3D, the nine market countries darker, Dubai's pin pulsing as
 * the base. Each market's label stands on a stem above its city; neighbours stand at different
 * heights, so none overlap and all stay inside the sheet. When the map scrolls into view the land
 * ripples out from Dubai, the arcs draw out one by one and each pin drops, raises its stem and
 * shows its label. Reduced motion shows the finished map. The drawing is decorative (aria-hidden):
 * the section's text names the markets. Its pause button stops the flowing arcs and pulses
 * (D244). Everything renders on the server; MapReveal only starts the motion.
 */
import "./markets-map.css";
import { useLocale } from "next-intl";
import type { CSSProperties } from "react";
import { headquarters, listMarkets } from "@/content/markets";
import { graticule, landDots, marketDots } from "@/content/markets-land";
import { quadraticLength } from "@/lib/arc-length";
import type { Locale } from "@/lib/locale";
import { LoopToggle } from "@/components/ui/loop-toggle";
import { MapReveal } from "./map-reveal";

/** The sheet's drawing size; pins and arcs use these coordinates. */
const W = 760;
const H = 460;
/** A label's side as the CSS reads it (`--km-side`): left of its stem, centred, or right. */
const SIDE = { left: -1, center: 0, right: 1 } as const;

export function MarketsMap() {
  const locale = useLocale() as Locale;
  const hq = headquarters();
  const markets = listMarkets();
  // The land ripple starts at Dubai.
  const origin = { "--km-ox": `${(hq.x / W) * 100}%`, "--km-oy": `${(hq.y / H) * 100}%` } as CSSProperties;

  return (
    <MapReveal>
      <div className="km-plane" dir="ltr" style={origin} aria-hidden="true" data-fit-clear>
        <svg className="km-land" viewBox={`0 0 ${W} ${H}`}>
          {graticule.meridians.map((x) => (
            <line key={`x${x}`} x1={x} y1={0} x2={x} y2={H} />
          ))}
          {graticule.parallels.map((y) => (
            <line key={`y${y}`} x1={0} y1={y} x2={W} y2={y} />
          ))}
          <path className="km-dots" d={landDots} />
          <path className="km-dots km-ours" d={marketDots} />
        </svg>
        <svg className="km-arcs" viewBox={`0 0 ${W} ${H}`}>
          {markets.map((m) => {
            if (!m.arc) return null;
            const d = `M${hq.x},${hq.y} Q${m.arc.cx},${m.arc.cy} ${m.x},${m.y}`;
            // Each arc has a pathLength of 100 for the draw-in; --px is one drawing pixel in those
            // units, so the dashes and the travelling light keep their size on every arc.
            const px = 100 / quadraticLength(hq, { x: m.arc.cx, y: m.arc.cy }, m);
            const style = { "--i": m.order, "--px": px.toFixed(4) } as CSSProperties;
            return (
              <g key={m.slug} style={style}>
                <path className="km-arc" pathLength={100} d={d} />
                <path className="km-light" pathLength={100} d={d} />
              </g>
            );
          })}
        </svg>
        {markets.map((m) => {
          // Both placements; the CSS takes the phone one (-p) below 1024px.
          const { lift, dx, side, phone } = m.label;
          const style = {
            left: `${(m.x / W) * 100}%`,
            top: `${(m.y / H) * 100}%`,
            "--i": m.order,
            "--km-lift": lift,
            "--km-dx": dx,
            "--km-side": SIDE[side],
            "--km-lift-p": phone.lift,
            "--km-dx-p": phone.dx,
            "--km-side-p": SIDE[phone.side],
          } as CSSProperties;
          return (
            <div key={m.slug} className={m.hq ? "km-pin hq" : "km-pin"} style={style}>
              <span className="km-flag">
                <span className="km-label">{m.name[locale]}</span>
              </span>
            </div>
          );
        })}
      </div>
      <LoopToggle className="km-loop-btn end-0 bottom-0" />
    </MapReveal>
  );
}
