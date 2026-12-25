/**
 * The five pictures of Marketing's wall, with the client's product drawn onto the screens in them:
 * the street billboard, the phone, the laptop's search result and the planning board all show the
 * same orange shoe, cut out of the unboxing photo (which is the fifth picture). Every drawing is in
 * the photo's own pixels (1376×768) and lies on its surface in perspective (`onQuad`), so it stays in
 * place at any size.
 */
import Image from "next/image";
import type { StageItem } from "@/content/specialty-pages";
import { STREET } from "@/content/specialty-pages/marketing-brand";
import { onQuad, type Quad } from "@/lib/perspective";
import { MarkLines } from "./marketing-brand-parts";

/** The photos' own size in pixels, the space every drawing is made in. */
export const PHOTO = { w: 1376, h: 768 };

/** The product: the shoe's cut-out and its height for its width. */
export const SHOE = { src: "/images/ai/mk-shoe.webp", ratio: 545 / 690 };

/** The billboard's own teal, taken from the photo, under the shoe on every screen. */
const TEAL = "#0c8a85";

/** A surface in a photo: its corners there, the flat drawing laid on it, and the shoe's place on it. */
interface Surface {
  quad: Quad;
  w: number;
  h: number;
  shoe: { x: number; y: number; w: number };
}

const BILLBOARD: Surface = {
  quad: [
    [306, 23.5],
    [668.5, 50],
    [668.5, 238],
    [305, 225.5],
  ],
  w: 360,
  h: 204,
  shoe: { x: 180, y: 102, w: 236 },
};
const PHONE: Surface = {
  quad: [
    [624.5, 229.5],
    [775.5, 225.5],
    [812.5, 495],
    [654, 507.5],
  ],
  w: 156,
  h: 276,
  shoe: { x: 78, y: 122, w: 138 },
};
const LAPTOP: Surface = {
  quad: [
    [573.5, 391.5],
    [767.5, 394],
    [797.5, 533],
    [600.5, 548.5],
  ],
  w: 200,
  h: 150,
  shoe: { x: 64, y: 92, w: 92 },
};
const PRINT: Surface = {
  quad: [
    [657, 170],
    [739, 169],
    [739, 228],
    [657, 228.5],
  ],
  w: 82,
  h: 58,
  shoe: { x: 41, y: 29, w: 62 },
};

/** The phone's screen as the photo shows it: its corners, going round the thumb that lies over it. */
const PHONE_SCREEN =
  "M624.5 229.5L775.5 225.5L802.4 421.5L782 421.5L770 426L762 434L752 447L740 456L727 463L721.5 471L720.5 480L723 488L731 493.5L745 494.5L762 491L778 486L792 474L803 473L810 476L812.5 495L654 507.5Z";

/** The unboxing photo's own shoe, where the product starts from. */
const HELD = { x: 850, y: 306.5, w: 345 };

/** The surface each service's photo shows the shoe on (the unboxing has the real one). */
const SURFACES: Record<string, Surface | undefined> = { branding: BILLBOARD, social: PHONE, "digital-marketing": LAPTOP, "content-strategy": PRINT };

/** Where the shoe is in each photo, by service: its centre and its width, in the photo's pixels. */
export function shoeIn(anchor: string) {
  const surface = SURFACES[anchor];
  if (!surface) return HELD;
  const { x, y, w } = surface.shoe;
  const on = onQuad(surface.quad, surface.w, surface.h);
  const [cx, cy] = on.point(x, y);
  return { x: cx, y: cy, w: on.point(x + w / 2, y)[0] - on.point(x - w / 2, y)[0] };
}

/** The tools that draw on a surface: its outline, a rectangle on it, and the shoe in its place. */
function drawOn({ quad, w, h, shoe }: Surface) {
  const on = onQuad(quad, w, h);
  const box = (x: number, y: number, bw: number, bh: number) =>
    `M${[
      [x, y],
      [x + bw, y],
      [x + bw, y + bh],
      [x, y + bh],
    ]
      .map(([px, py]) => on.point(px, py).join(" "))
      .join("L")}Z`;
  /** The shoe; `x` moves it when the drawing is mirrored. It is a layer of its own, so it can land. */
  const product = (x = shoe.x) => (
    <g transform={on.matrix(x, shoe.y)}>
      <image className="mw-ink-shoe" href={SHOE.src} x={-shoe.w / 2} y={(-shoe.w * SHOE.ratio) / 2} width={shoe.w} height={shoe.w * SHOE.ratio} />
    </g>
  );
  return { on, box, product, outline: box(0, 0, w, h) };
}

/** A campaign picture that is only the shoe on its teal: the billboard, and the print on the planning board. */
function Poster({ surface }: { surface: Surface }) {
  const { outline, product } = drawOn(surface);
  return (
    <>
      <path d={outline} fill={TEAL} />
      {product()}
    </>
  );
}

/** The post on the phone: whose it is, the shoe, and the order button under the thumb. */
function PhonePost() {
  const { on, box, product } = drawOn(PHONE);
  return (
    <>
      <path d={PHONE_SCREEN} fill={TEAL} />
      <circle r="8" transform={on.matrix(18, 20)} fill="#fff" />
      <path d={box(32, 14, 48, 5)} fill="#fff" />
      <path d={box(32, 23, 30, 4)} fill="#fff" opacity="0.6" />
      {product()}
      <path d={box(20, 210, 90, 5)} fill="#fff" />
      <g transform={on.matrix(46, 244)}>
        <rect x="-28" y="-14" width="52" height="28" rx="14" fill="#fff" />
        <path d="M-9 -4h13l-1.2 10h-10.6zM-5.5 -4v-1.5a3 3 0 0 1 6 0v1.5" fill="none" stroke="#2e2017" strokeWidth="1.8" strokeLinejoin="round" />
      </g>
    </>
  );
}

/** The lines of text beside the first result: top, width, height and colour. */
const RESULT_LINES: [number, number, number, string][] = [
  [46, 60, 8, "#1b6fb8"],
  [60, 48, 5, "#a9b0b4"],
  [70, 54, 5, "#a9b0b4"],
  [94, 50, 6, "#c3c9cc"],
  [105, 56, 4, "#dadee0"],
  [122, 44, 6, "#c3c9cc"],
  [133, 56, 4, "#dadee0"],
];

/** The laptop's search page: the shoe is its first and largest result, on the reading side. */
function SearchResult({ rtl }: { rtl: boolean }) {
  const { on, outline, box, product } = drawOn(LAPTOP);
  /** The left of a part `w` wide that starts `x` from the reading side. */
  const from = (x: number, w = 0) => (rtl ? LAPTOP.w - x - w : x);
  return (
    <>
      <path d={outline} fill="#fff" />
      <path d={box(12, 10, 176, 20)} fill="#eef0f1" />
      <g transform={on.matrix(from(24), 20)} fill="none" stroke="#2e2017" strokeWidth="2">
        <circle r="4" cx="-1" cy="-1" />
        <path d="M2 2l4 4" />
      </g>
      <path d={box(from(38, 74), 17, 74, 6)} fill="#8b9296" />
      <path d={box(from(12, 104), 42, 104, 98)} fill="#e3f1ef" />
      {product(from(LAPTOP.shoe.x))}
      {RESULT_LINES.map(([y, w, h, fill]) => (
        <path key={y} d={box(from(126, w), y, w, h)} fill={fill} />
      ))}
    </>
  );
}

/** What is drawn on a service's photo (nothing on the unboxing, which has the real shoe). */
function Drawing({ anchor, rtl }: { anchor: string; rtl: boolean }) {
  switch (anchor) {
    case "branding":
      return <Poster surface={BILLBOARD} />;
    case "social":
      return <PhonePost />;
    case "digital-marketing":
      return <SearchResult rtl={rtl} />;
    case "content-strategy":
      return <Poster surface={PRINT} />;
    default:
      return null;
  }
}

/**
 * A service's photo with its drawing, as one 16:9 layer that covers its box (`.mw-pic`) around the
 * subject; the box's CSS says where the subject goes. `described` gives it its alt text.
 */
export function WallPhoto({ item, sizes, rtl, described }: { item: StageItem; sizes: string; rtl: boolean; described?: boolean }) {
  const { scene, anchor } = item;
  if (!scene) return null;
  return (
    <div className="mw-photo" data-photo={anchor} style={{ backgroundImage: `url("${scene.blur}")` }}>
      <Image src={scene.src} alt={described ? scene.alt : ""} fill sizes={sizes} className="object-cover" />
      <svg className="mw-ink" viewBox={`0 0 ${PHOTO.w} ${PHOTO.h}`} aria-hidden="true">
        <Drawing anchor={anchor} rtl={rtl} />
      </svg>
    </div>
  );
}

/** The billboard with the brand's logo beside the shoe. */
const BRAND_BILLBOARD: Surface = { ...BILLBOARD, shoe: { x: 98, y: 106, w: 176 } };

/** Branding's street, with the brand's name on its billboard (`marketing-brand-identity.tsx`). */
export function BrandStreet({ brand, sizes }: { brand: string; sizes: string }) {
  const { on, outline, product } = drawOn(BRAND_BILLBOARD);
  return (
    <div className="bi-street">
      <Image src={STREET} alt="" fill sizes={sizes} className="object-cover" />
      <svg className="mw-ink" viewBox={`0 0 ${PHOTO.w} ${PHOTO.h}`} aria-hidden="true">
        <path d={outline} fill={TEAL} />
        {product()}
        <g transform={on.matrix(270, 100)} fill="#fff" className="bi-sign">
          <g transform="translate(-36 -72) scale(0.72)">
            <MarkLines />
          </g>
          <text y={42} textAnchor="middle">
            {brand}
          </text>
        </g>
      </svg>
    </div>
  );
}

/** The hand with its phone, cut out of the café photo: where the cut-out begins there, and its size. */
const HAND = { src: "/images/ai/mk-hand.webp", x: 594, y: 184, w: 782, h: 584 };

/** Another person's hand and phone, with the same post on it; `.mw-dim` darkens the screen until it lights up. */
export function HandPhone() {
  return (
    <>
      <Image src={HAND.src} alt="" width={HAND.w} height={HAND.h} unoptimized className="size-full" />
      <svg className="mw-ink" viewBox={`${HAND.x} ${HAND.y} ${HAND.w} ${HAND.h}`} aria-hidden="true">
        <PhonePost />
        <path className="mw-dim" d={PHONE_SCREEN} />
      </svg>
    </>
  );
}
