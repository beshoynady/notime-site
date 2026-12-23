/**
 * "From screen to lens": everything made in-house. NO TIME's own photos fly past an example
 * dashboard (a drawing with no figures) inside a camera viewfinder. The whole stage is
 * decorative; the heading and the lead carry the message.
 */
import "./showcase.css";
import Image from "next/image";
import { useTranslations } from "next-intl";
import type { CSSProperties } from "react";
import { SectionDune } from "@/components/ui/dune-edge";
import { revealDelay } from "@/lib/reveal";

/** The tunnel photos, in board pixels from the prototype: box, depth offset and loop delay. */
const tunnel = [
  { src: "/images/work/uae-pro-league-2.webp", box: [-165, -100, 330, 200], x: -470, y: -120, z: -1900, o: 0, dl: 0 },
  { src: "/images/work/egyptair-pavilion-1.webp", box: [-150, -100, 300, 200], x: 470, y: -150, z: -1658, o: 0.76, dl: -3.25 },
  { src: "/images/work/private-celebrations-1.webp", box: [-150, -100, 300, 200], x: -440, y: 150, z: -1416, o: 1, dl: -6.5 },
  { src: "/images/work/private-celebrations-8.webp", box: [-145, -105, 290, 210], x: 490, y: 130, z: -1174, o: 1, dl: -9.75 },
  { src: "/images/work/post-mariam.webp", box: [-80, -100, 160, 200], x: -560, y: 10, z: -932, o: 1, dl: -13 },
  { src: "/images/work/reel-sulaiman.webp", box: [-70, -124, 140, 248], x: 560, y: -20, z: -690, o: 1, dl: -16.25 },
  { src: "/images/work/heritage-5.webp", box: [-135, -90, 270, 180], x: -380, y: -230, z: -448, o: 1, dl: -19.5 },
  { src: "/images/work/showreel.webp", box: [-150, -85, 300, 170], x: 400, y: 240, z: -206, o: 1, dl: -22.75 },
] as const;

/** The phone version's four floating photos (position in % of the 390 board, size in px). */
const floating = [
  { src: "/images/work/uae-pro-league-2.webp", left: "4.6%", top: 40, w: 130, h: 88, r: "-3deg", z: "-120px", dl: "0s" },
  { src: "/images/work/reel-sulaiman.webp", left: "64.1%", top: 30, w: 118, h: 150, r: "4deg", z: "-80px", dl: "-1.7s" },
  { src: "/images/work/egyptair-pavilion-1.webp", left: "2.6%", top: 236, w: 120, h: 96, r: "2deg", z: "-60px", dl: "-3.4s" },
  { src: "/images/work/showreel.webp", left: "67.2%", top: 230, w: 112, h: 120, r: "-4deg", z: "-140px", dl: "-5.1s" },
] as const;

// The tiles show movement, never a figure: the dashboard is illustrative (owner, 2026-12-23).
const tiles = [
  { key: "visits", w: "78%" },
  { key: "orders", w: "54%" },
  { key: "bookings", w: "66%" },
] as const;
const bars = ["38%", "62%", "48%", "80%", "56%", "92%", "70%", "84%", "60%", "96%"];

/** The camera corners and the blinking REC mark around the stage. */
function Viewfinder({ className, timecode }: { className: string; timecode?: boolean }) {
  return (
    <div className={className} aria-hidden="true">
      <i className="c1" />
      <i className="c2" />
      <i className="c3" />
      <i className="c4" />
      <span className="hm-rec lat" dir="ltr">
        REC
      </span>
      {timecode && (
        <span className="hm-tc lat" dir="ltr">
          NO TIME · 4K
        </span>
      )}
    </div>
  );
}

export function Showcase() {
  const t = useTranslations("home.showcase");
  // The three tiles, each with a rising line in place of a number, shared by both dashboards.
  const tileList = (bar: boolean) => (
    <div className="hm-db-tiles">
      {tiles.map((tile, i) => (
        <div key={tile.key}>
          <span>{t(tile.key)}</span>
          <i aria-hidden="true">
            <svg viewBox="0 0 40 14">
              <path d="M1 12 L11 8 L19 10 L29 4 L39 2" />
            </svg>
          </i>
          {bar && <b style={{ "--w": tile.w, "--i": i } as CSSProperties} />}
        </div>
      ))}
    </div>
  );
  const brand = (
    <b className="lat" dir="ltr">
      <span>NO</span>TIME
    </b>
  );

  return (
    <section className="hm-sec hm-sh bg-ivory" data-reveal data-loop aria-labelledby="showcase-title">
      <SectionDune shape="ripple" phone ground="ivory" />
      <div className="hm-sh-head">
        <h2 id="showcase-title" className="hm-h2 rv" style={revealDelay(0.08)}>
          {t("title")}
        </h2>
        <p className="hm-lead rv" style={revealDelay(0.2)}>
          {t("lead")}
        </p>
      </div>

      {/* Desktop: the tunnel. */}
      <div className="hm-shd hm-board" aria-hidden="true">
        <div className="hm-sh-floor" />
        <div className="hm-sh-stage">
          <div className="hm-tunnel">
            {tunnel.map(({ src, box: [left, top, width, height], x, y, z, o, dl }) => (
              <figure
                key={src}
                className="hm-tn"
                style={
                  {
                    left: `calc(${left} * var(--u))`,
                    top: `calc(${top} * var(--u))`,
                    width: `calc(${width} * var(--u))`,
                    height: `calc(${height} * var(--u))`,
                    "--x": x,
                    "--y": y,
                    "--z": z,
                    "--o": o,
                    "--dl": `${dl}s`,
                  } as CSSProperties
                }
              >
                <Image src={src} alt="" fill sizes="330px" className="object-cover" />
              </figure>
            ))}
          </div>
          <div className="hm-ctr">
            <div className="hm-ly">
              <div className="hm-en">
                <div className="hm-fl">
                  <div className="hm-db">
                    <div className="hm-db-top">
                      {brand}
                      <span>{t("dashboard")}</span>
                    </div>
                    <div className="hm-db-body">
                      <div className="hm-db-side">
                        <i />
                        <i />
                        <i />
                        <i />
                        <i />
                      </div>
                      <div className="hm-db-main">
                        {tileList(true)}
                        <div className="hm-db-chart">
                          <svg viewBox="0 0 400 110" preserveAspectRatio="none">
                            <path className="hm-db-area" d="M0,96 C40,90 60,70 100,74 S160,40 200,48 S260,64 300,36 S360,18 400,10 L400,110 L0,110 Z" />
                            <path className="hm-db-line" pathLength={1} d="M0,96 C40,90 60,70 100,74 S160,40 200,48 S260,64 300,36 S360,18 400,10" />
                          </svg>
                        </div>
                        <div className="hm-db-cols">
                          {bars.map((h, i) => (
                            <i key={i} style={{ "--h": h, "--i": i } as CSSProperties} />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                  <span className="hm-tg">{t("tag")}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <Viewfinder className="hm-vf hm-sh-vf" timecode />
      </div>

      {/* Phones: four photos float around the dashboard. */}
      <div className="hm-shp" aria-hidden="true">
        {floating.map(({ src, left, top, w, h, r, z, dl }) => (
          <figure key={src} className="hm-shp-tn" style={{ left, top, width: w, height: h, "--r": r, "--z": z, animationDelay: dl } as CSSProperties}>
            <Image src={src} alt="" fill sizes="130px" className="object-cover" />
          </figure>
        ))}
        <div className="hm-dbp">
          <div className="hm-dbp-top">
            {brand}
            <span>{t("dashboard")}</span>
          </div>
          {tileList(false)}
          <svg viewBox="0 0 262 92">
            <path d="M0,70 C30,66 46,52 74,54 C102,56 118,40 146,38 C174,36 190,46 214,26 C232,12 248,10 262,8" fill="none" stroke="var(--color-cocoa)" strokeWidth="2" />
            {[21.08, 13.6, 23.8, 17.68, 28.56, 15.64, 25.16, 19.72, 22.44, 29.92].map((h, i) => (
              <rect key={i} x={i * 26.4} y={92 - h} width="18" height={h} rx="3" fill={i % 2 ? "var(--color-espresso)" : "var(--color-taupe)"} opacity=".85" />
            ))}
          </svg>
        </div>
        <span className="hm-tg">{t("tag")}</span>
        <Viewfinder className="hm-vf" />
      </div>
    </section>
  );
}
