/**
 * The pictures of PR & Influencers' stories, with the client's news drawn onto the screens in them:
 * the glowing artwork unveiled in the campaign photo is on the screen of the press conference, on the
 * creators' phones, on the phone over the table and in the report. Every drawing is in the photo's own
 * pixels (1376×768) and lies on its surface in perspective (`onQuad`), so it stays in place at any size.
 */
import Image from "next/image";
import { useId, type CSSProperties } from "react";
import type { StageItem } from "@/content/specialty-pages";
import { PRESS } from "@/content/specialty-pages/pr-influencers";
import { onQuad, type Quad } from "@/lib/perspective";
import { nth } from "../frame-parts";

/** The photos' own size in pixels, the space every drawing is made in. */
export const PHOTO = { w: 1376, h: 768 };

/** The news as a picture, cut from the campaign photo: wide, and upright for the phones. */
export const NEWS = { wide: "/images/ai/ir-news-wide.webp", tall: "/images/ai/ir-news-tall.webp" };

/** What each photo is about, in its pixels: a box of another shape is cut around this point. */
const FOCUS: Record<string, [number, number]> = {
  pr: [764, 384],
  "campaign-planning": [688, 330],
  matching: [830, 400],
  briefs: [915, 400],
  coordination: [640, 310],
  reporting: [400, 330],
};

/** Where a service's photo is cut around, as the numbers its CSS reads (0 to 1 across and down). */
export function focusOf(anchor: string) {
  const [x, y] = FOCUS[anchor] ?? [PHOTO.w / 2, PHOTO.h / 2];
  return { "--fx": +(x / PHOTO.w).toFixed(4), "--fy": +(y / PHOTO.h).toFixed(4) } as CSSProperties;
}

/** An SVG path through points of the photo. */
const path = (points: readonly (readonly number[])[], close = true) => `M${points.map((point) => point.join(" ")).join("L")}${close ? "Z" : ""}`;

/** A screen in a photo that shows the news: its corners there and, where a thumb covers part of it, the outline that is seen. */
interface Screen {
  quad: Quad;
  seen?: [number, number][];
}

/** The screen behind the speakers, on the plain curtain. */
const WALL: Screen = {
  quad: [
    [518, 42],
    [862, 42],
    [862, 235],
    [518, 235],
  ],
};

/** The five phones filming in the creators' photo, in the order the news reaches them. */
const PHONES: Screen[] = [
  {
    quad: [
      [914.5, 425.5],
      [966, 425],
      [964, 516.5],
      [912.5, 517],
    ],
  },
  {
    quad: [
      [880, 341.5],
      [949, 341],
      [948, 381],
      [879.5, 381],
    ],
  },
  {
    quad: [
      [803, 265.5],
      [853.5, 265.5],
      [853, 293],
      [803, 293],
    ],
  },
  {
    quad: [
      [594.5, 298],
      [621.5, 299],
      [619.5, 347],
      [593.5, 345],
    ],
    seen: [
      [594.5, 298],
      [621.5, 299],
      [619.8, 338],
      [612, 329],
      [607, 330],
      [602, 341],
      [610, 345.5],
      [593.5, 345],
    ],
  },
  {
    quad: [
      [438.5, 296.5],
      [468.5, 296.5],
      [468.5, 348.5],
      [438.5, 348.5],
    ],
  },
];

/** The phone held over the table, its screen going round the thumb. */
const HELD: Screen = {
  quad: [
    [568.5, 200],
    [657.5, 220.5],
    [599.5, 362],
    [507.5, 340.5],
  ],
  seen: [
    [568.5, 200],
    [657.5, 220.5],
    [610.5, 336.5],
    [604, 335],
    [597, 329],
    [590, 319],
    [587, 306],
    [582, 300.5],
    [574, 299.5],
    [565, 302],
    [556, 308],
    [553, 315],
    [553, 322],
    [558, 328],
    [558.5, 340],
    [557, 352.5],
    [507.5, 340.5],
  ],
};

/** The middle of a screen, in the photo's pixels: where the news lands. */
const middle = ({ quad }: Screen): [number, number] => [quad.reduce((sum, [x]) => sum + x, 0) / 4, quad.reduce((sum, [, y]) => sum + y, 0) / 4];

/** Where the news is on the screens of the opening scene's photos. */
export const NEWS_AT = {
  press: middle(WALL),
  creators: middle(PHONES[0]),
  table: middle(HELD),
};

/** Just above each of the creators' phones, where a heart rises as the post reaches it. */
export const LIKES_AT = PHONES.map((phone): [number, number] => [middle(phone)[0], Math.min(...phone.quad.map(([, y]) => y)) - 16]);

/** A screen showing the news: the picture lies along the screen's own edges and is cut to what is seen of it. */
function NewsScreen({ screen, order = 0 }: { screen: Screen; order?: number }) {
  const id = useId();
  const { quad, seen = quad } = screen;
  const [[x0, y0], [x1, y1], , [x3, y3]] = quad;
  const upright = Math.hypot(x3 - x0, y3 - y0) > Math.hypot(x1 - x0, y1 - y0);
  const [w, h] = upright ? [90, 160] : [160, 90];
  return (
    <g className="pst-screen" style={nth(order)}>
      <clipPath id={id}>
        <path d={path(seen)} />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        {/* A little larger than the screen, so its edges are covered whatever the angle. */}
        <image
          href={upright ? NEWS.tall : NEWS.wide}
          x={-w * 0.53}
          y={-h * 0.53}
          width={w * 1.06}
          height={h * 1.06}
          preserveAspectRatio="xMidYMid slice"
          transform={onQuad(quad, w, h).matrix(w / 2, h / 2)}
        />
      </g>
    </g>
  );
}

/** The meeting room's screen in the report photo, and the flat report laid on it. */
const SHEET = { w: 300, h: 240 };
const report = onQuad(
  [
    [128, 116],
    [579, 204],
    [579, 480],
    [128, 474],
  ],
  SHEET.w,
  SHEET.h,
);

/** A path through the sheet's points, as they fall on the screen. */
const onReport = (points: [number, number][], close = true) =>
  path(
    points.map(([x, y]) => report.point(x, y)),
    close,
  );

/** The report's line, rising with time: left to right in both languages, with no figure. */
const RISE: [number, number][] = [
  [22, 206],
  [50, 190],
  [78, 196],
  [106, 164],
  [134, 170],
  [162, 128],
  [184, 96],
];

/** The report's drawn parts, the same in both languages. */
const REPORT = {
  sheet: onReport([
    [0, 0],
    [SHEET.w, 0],
    [SHEET.w, SHEET.h],
    [0, SHEET.h],
  ]),
  area: onReport([...RISE, [184, 216], [22, 216]]),
  line: onReport(RISE, false),
};

/** The campaign's posts beside the line: the news itself, the creators, the table. */
const POSTS = ["ir-news-wide", "ir-post-creators", "ir-post-table"].map((name) => `/images/ai/${name}.webp`);

/** The campaign's report on the meeting room's screen: its title, a rising line and its posts. */
function ReportScreen({ title, rtl }: { title: string; rtl: boolean }) {
  return (
    <>
      <path d={REPORT.sheet} fill="var(--pi-paper)" />
      <text transform={report.matrix(rtl ? SHEET.w - 22 : 22, 48)} direction={rtl ? "rtl" : "ltr"} className="pst-report-title">
        {title}
      </text>
      <path d={REPORT.area} className="pst-report-area" />
      <path d={REPORT.line} className="pst-report-line" />
      {POSTS.map((src, i) => (
        <image key={src} href={src} width="62" height="44" preserveAspectRatio="xMidYMid slice" transform={report.matrix(214, 74 + i * 50)} />
      ))}
    </>
  );
}

/** What is drawn on a service's photo (nothing on the unveiling, which has the artwork itself, the plan or the desert). */
function Drawing({ anchor, reportTitle, rtl }: { anchor: string; reportTitle: string; rtl: boolean }) {
  switch (anchor) {
    case "matching":
      return PHONES.map((phone, i) => <NewsScreen key={i} screen={phone} order={i} />);
    case "coordination":
      return <NewsScreen screen={HELD} />;
    case "reporting":
      return <ReportScreen title={reportTitle} rtl={rtl} />;
    default:
      return null;
  }
}

/** The press conference of the opening scene, with the news on the screen behind the speakers. */
export function PressPhoto({ sizes }: { sizes: string }) {
  return (
    <>
      <Image src={PRESS} alt="" fill sizes={sizes} className="object-cover" />
      <svg className="pst-ink" viewBox={`0 0 ${PHOTO.w} ${PHOTO.h}`} aria-hidden="true">
        <NewsScreen screen={WALL} />
      </svg>
    </>
  );
}

/** A service's photo with the news on its screens, filling its 16:9 box; `described` gives it its alt text. */
export function StoryPhoto({ item, sizes, reportTitle, rtl, described }: { item: StageItem; sizes: string; reportTitle: string; rtl: boolean; described?: boolean }) {
  const { scene, anchor } = item;
  if (!scene) return null;
  return (
    <>
      <Image src={scene.src} alt={described ? scene.alt : ""} fill sizes={sizes} placeholder={scene.blur} draggable={false} className="object-cover" />
      <svg className="pst-ink" viewBox={`0 0 ${PHOTO.w} ${PHOTO.h}`} aria-hidden="true">
        <Drawing anchor={anchor} reportTitle={reportTitle} rtl={rtl} />
      </svg>
    </>
  );
}
