/**
 * The NO of the NO TIME logo, from the brand file (public/images/brand/logo/logo-light-bg.svg). The
 * path is in the logo file's coordinates; `LOGO_TRANSFORM` places it, and the NO alone fills a
 * 1162×566 frame. About's 3D logo and the Contact preview's avatar and stamp draw it.
 */
import type { SVGProps } from "react";

/** The NO's outline, in the logo file's coordinates. */
export const NO_PATH =
  "M7830 8059 c-733 -22 -1418 -159 -1845 -368 -277 -136 -508 -308 -814 -606 -158 -154 -707 -733 -704 -742 3 -9 227 -248 494 -528 318 -333 840 -830 970 -925 l25 -19 -14 82 c-23 128 -22 506 1 622 76 370 266 656 577 864 282 189 602 300 1035 358 186 25 682 25 885 0 423 -52 710 -148 980 -328 122 -81 315 -273 391 -389 158 -240 231 -476 232 -750 1 -383 -133 -701 -412 -981 -273 -272 -641 -440 -1106 -503 -534 -73 -1119 -66 -1615 20 -503 86 -931 258 -1221 490 -333 265 -952 878 -1684 1664 -269 289 -662 699 -874 911 -598 597 -915 867 -1161 987 l-75 37 -947 3 -948 2 0 -2635 0 -2635 705 0 705 0 0 1915 c0 1558 2 1915 13 1915 22 0 168 -95 263 -172 257 -206 671 -618 1279 -1273 494 -532 740 -789 996 -1040 625 -612 1134 -987 1591 -1171 325 -131 782 -210 1533 -266 233 -17 1263 -17 1485 0 706 55 1044 130 1425 317 274 133 485 284 695 494 414 415 665 940 746 1556 22 172 22 494 0 668 -78 610 -326 1137 -736 1561 -275 285 -637 521 -991 644 -476 166 -1133 243 -1879 221z";

/** Places the logo file's paths (drawn upside down at 10×) in their view box. */
export const LOGO_TRANSFORM = "translate(0,807) scale(0.1,-0.1)";

/** The NO's own frame. */
export const NO_VIEWBOX = "0 0 1162 566";

/** The NO alone, filled with the current colour. Decorative: the text beside it names NO TIME. */
export function NoGlyph(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox={NO_VIEWBOX} fill="currentColor" aria-hidden="true" {...props}>
      <path transform={LOGO_TRANSFORM} d={NO_PATH} />
    </svg>
  );
}
