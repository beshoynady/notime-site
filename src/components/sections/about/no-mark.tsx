/**
 * The NO mark from the brand logo file, drawn in code. `NoMarkDefs` puts the outline on the page
 * once (#nt-no); the 3D mark and the ring's centre reuse it.
 */
import type { CSSProperties } from "react";

/** The NO outline, in the logo file's own coordinates (place it with `noTransform`, view box 0 0 1162 566). */
const noPath =
  "M7830 8059 c-733 -22 -1418 -159 -1845 -368 -277 -136 -508 -308 -814 -606 -158 -154 -707 -733 -704 -742 3 -9 227 -248 494 -528 318 -333 840 -830 970 -925 l25 -19 -14 82 c-23 128 -22 506 1 622 76 370 266 656 577 864 282 189 602 300 1035 358 186 25 682 25 885 0 423 -52 710 -148 980 -328 122 -81 315 -273 391 -389 158 -240 231 -476 232 -750 1 -383 -133 -701 -412 -981 -273 -272 -641 -440 -1106 -503 -534 -73 -1119 -66 -1615 20 -503 86 -931 258 -1221 490 -333 265 -952 878 -1684 1664 -269 289 -662 699 -874 911 -598 597 -915 867 -1161 987 l-75 37 -947 3 -948 2 0 -2635 0 -2635 705 0 705 0 0 1915 c0 1558 2 1915 13 1915 22 0 168 -95 263 -172 257 -206 671 -618 1279 -1273 494 -532 740 -789 996 -1040 625 -612 1134 -987 1591 -1171 325 -131 782 -210 1533 -266 233 -17 1263 -17 1485 0 706 55 1044 130 1425 317 274 133 485 284 695 494 414 415 665 940 746 1556 22 172 22 494 0 668 -78 610 -326 1137 -736 1561 -275 285 -637 521 -991 644 -476 166 -1133 243 -1879 221z";
const noTransform = "translate(0,807) scale(0.1,-0.1)";

/**
 * The 3D depth behind the face (D220): three copper bevel layers (z −3 to −1), then 36 layers
 * stepping from #74401F down to dark bronze #3E2314 (z 0 to 35). Colours from the prototype.
 */
const depth = [
  "#A9612F",
  "#93532A",
  "#7E4724",
  "#74401F",
  "#713E1E",
  "#6F3D1E",
  "#6C3C1D",
  "#6A3B1D",
  "#693A1D",
  "#67391C",
  "#65381C",
  "#63371C",
  "#62361B",
  "#60351B",
  "#5F351B",
  "#5D341A",
  "#5C331A",
  "#5A321A",
  "#593119",
  "#573019",
  "#563019",
  "#542F19",
  "#532E18",
  "#512D18",
  "#502D18",
  "#4F2C17",
  "#4D2B17",
  "#4C2B17",
  "#4B2A17",
  "#492916",
  "#482816",
  "#472816",
  "#462716",
  "#442615",
  "#432615",
  "#422515",
  "#402415",
  "#3F2414",
  "#3E2314",
];

/** The shared NO outline, hidden; place once per page before anything that uses #nt-no. */
export function NoMarkDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      <defs>
        <path id="nt-no" transform={noTransform} d={noPath} />
      </defs>
    </svg>
  );
}

/** One copy of the NO outline in its frame, filled with `fill`. */
export function NoMark({ fill, className, style }: { fill: string; className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 1162 566" className={className} style={style} aria-hidden="true">
      <use href="#nt-no" fill={fill} />
    </svg>
  );
}

/**
 * The copper 3D NO of the About hero (D220), pure CSS 3D. A copper line draws the outline, the face
 * fills, the depth grows back from it, then the mark floats (8s) and sways (14s); a warm sheen
 * crosses the face every 7s. All timing lives in about.css; reduced motion shows the mark at rest.
 */
export function NoMark3D() {
  return (
    <div className="nt3d" aria-hidden="true">
      <div className="nt3d-f">
        <div className="nt3d-m">
          {depth.map((fill, i) => (
            <NoMark key={i} className="ly" fill={fill} style={{ "--z": i - 3 } as CSSProperties} />
          ))}
          <svg className="fr" viewBox="0 0 1162 566">
            <defs>
              <linearGradient id="nt-face" x1="0" y1="0" x2=".55" y2="1">
                <stop offset="0" stopColor="#E6AC7A" />
                <stop offset=".42" stopColor="#C27C4A" />
                <stop offset="1" stopColor="#8A4A26" />
              </linearGradient>
              <linearGradient id="nt-sheen" x1="0" y1="0" x2="1" y2=".35">
                <stop offset=".38" stopColor="#F5E9D3" stopOpacity="0" />
                <stop offset=".5" stopColor="#FFE9CF" stopOpacity=".38" />
                <stop offset=".62" stopColor="#F5E9D3" stopOpacity="0" />
                <animateTransform attributeName="gradientTransform" type="translate" values="-1 0;-1 0;1 0" keyTimes="0;.55;1" dur="7s" repeatCount="indefinite" />
              </linearGradient>
            </defs>
            <use className="fr-f" href="#nt-no" fill="url(#nt-face)" />
            <use className="fr-s" href="#nt-no" fill="url(#nt-sheen)" />
            {/* The rim and the drawing line need their own paths: the stroke must not scale with the mark. */}
            <path className="fr-r" transform={noTransform} d={noPath} />
            <path className="fr-l" transform={noTransform} d={noPath} pathLength={1} />
          </svg>
        </div>
      </div>
      <div className="nt3d-sh" />
    </div>
  );
}
