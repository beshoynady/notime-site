/**
 * Marketing's hero scene (D295): the owner's photo of a phone with a brand's page beside a laptop,
 * with both screens drawn in code over the photo's own, in each language and its direction. In about
 * 8 seconds the page's videos fill in, one grows out of the phone and plays while its views climb,
 * hearts and comments rise, and two cards slide out ("New order", "Sales") as the laptop's sales line
 * rises; then the hearts keep rising until paused. The layers sit at depths (the photo at the back,
 * the cards in front) and move a little with the pointer. Every place is in the photo's own pixels
 * (1152×864), so the drawing stays on the phone at any size. The brand, its pictures (mood imagery)
 * and its numbers are examples, and the scene says so.
 */
import "./marketing-brand-scene.css";
import Image from "next/image";
import { useLocale } from "next-intl";
import type { CSSProperties } from "react";
import { DepthField } from "@/components/ui/depth-field";
import { DepthLayer } from "@/components/ui/depth-layer";
import { ExampleTag } from "@/components/ui/example-tag";
import type { FilmData, SceneWords } from "@/content/specialty-pages";
import { cn } from "@/lib/cn";
import { onQuad, type Quad } from "@/lib/perspective";
import { nth } from "../frame-parts";

type Film = Extract<FilmData, { kind: "social-page" }>;
type Words = SceneWords<"social-page">;

/** A place on the photo, in its pixels; the CSS turns them into the photo box's units. */
const at = (x: number, y: number, w?: number) => ({ "--x": x, "--y": y, "--w": w }) as CSSProperties;

/** The icons the page draws, as 24×24 paths (filled where the name ends in "Fill"). */
const ICONS = {
  back: "M15 5l-7 7 7 7",
  bell: "M6 16v-5a6 6 0 0112 0v5l1.5 2h-15zM10 20.5a2 2 0 004 0",
  dots: "M5 12h.01M12 12h.01M19 12h.01",
  grid: "M4 4h16v16H4zM4 9.3h16M4 14.6h16M9.3 4v16M14.6 4v16",
  reels: "M4 4h16v16H4zM10 9l5 3-5 3z",
  tag: "M4 4h16v16H4zM12 8a2.5 2.5 0 100 5 2.5 2.5 0 000-5zM7.5 17.5c1-2 2.6-3 4.5-3s3.5 1 4.5 3",
  home: "M4 11l8-7 8 7v9h-5v-6H9v6H4z",
  search: "M11 4a7 7 0 100 14 7 7 0 000-14zM20 20l-4-4",
  plus: "M4 4h16v16H4zM12 8v8M8 12h8",
  eye: "M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12zM12 9a3 3 0 100 6 3 3 0 000-6z",
  bag: "M5 8h14l-1 12H6zM9 8V6a3 3 0 016 0v2",
  rise: "M4 17l6-6 4 4 6-8M14 7h6v6",
  playFill: "M8 5l11 7-11 7z",
  heartFill: "M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.6 4.5c2.1 0 3.6 1.2 4.4 2.6.8-1.4 2.3-2.6 4.4-2.6 3.6 0 5.7 3.9 4.2 7.3C19.5 16.4 12 21 12 21z",
  bubbleFill: "M4 5h16a1 1 0 011 1v10a1 1 0 01-1 1h-10l-5 4v-4h-1a1 1 0 01-1-1V6a1 1 0 011-1z",
} as const;

/** One of the page's icons, in the text's colour. */
function Icon({ name, className }: { name: keyof typeof ICONS; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={cn("so-ic", name.endsWith("Fill") && "so-ic-fill", className)}>
      <path d={ICONS[name]} />
    </svg>
  );
}

/** Example numbers as each language writes them: 1.2M in English, «1.2 مليون» in Arabic. */
function useCount() {
  const locale = useLocale();
  const format = new Intl.NumberFormat(locale === "ar" ? "ar-u-nu-latn" : "en", { notation: "compact", maximumFractionDigits: 1 });
  return (n: number) => format.format(n);
}

/** The phone's screen in the photo (measured): x 472.5–679, y 216.5–666.5. */
const PHONE = { x: 472.5, y: 216.5, w: 206.5 };

/** The example brand's page, drawn on the phone's screen; its grid fills in, video by video. */
function PhonePage({ film, words }: { film: Film; words: Words }) {
  const count = useCount();
  const stats: [number, string][] = [
    [film.counts.posts, words.posts],
    [film.counts.followers, words.followers],
    [film.counts.climb[film.counts.climb.length - 1], words.views],
  ];
  return (
    <div className="so-screen" style={at(PHONE.x, PHONE.y, PHONE.w)}>
      <div className="so-status lat">
        <b>9:41</b>
        <i className="so-island" />
        <span className="so-signal">
          <i />
          <i />
          <i />
        </span>
      </div>
      <div className="so-top">
        <Icon name="back" className="so-back" />
        <span>
          <Icon name="bell" />
          <Icon name="dots" />
        </span>
      </div>
      <div className="so-profile">
        <span className="so-avatar">
          <Image src={film.avatar} alt="" fill sizes="48px" className="object-cover" />
        </span>
        <div className="so-who">
          <b>{words.brand}</b>
          <div className="so-stats">
            {stats.map(([n, label]) => (
              <span key={label}>
                <b>{count(n)}</b>
                {label}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="so-actions">
        <b>{words.follow}</b>
        <b>{words.message}</b>
      </div>
      <p className="so-bio">{words.bio}</p>
      <div className="so-stories">
        {film.stories.map((src) => (
          <i key={src}>
            <Image src={src} alt="" fill sizes="32px" className="object-cover" />
          </i>
        ))}
      </div>
      <div className="so-tabs">
        <Icon name="grid" />
        <Icon name="reels" />
        <Icon name="tag" />
      </div>
      <div className="so-grid">
        {film.grid.map((post, i) => (
          <i key={post.src} className="so-post" style={nth(i)}>
            <Image src={post.src} alt="" fill sizes="(min-width: 1024px) 64px, 48px" className="object-cover" />
            <span className="so-views">
              <Icon name="playFill" />
              {count(post.views)}
            </span>
          </i>
        ))}
      </div>
      <div className="so-dock">
        <Icon name="home" />
        <Icon name="search" />
        <Icon name="plus" />
        <Icon name="reels" />
        <i className="so-me" />
      </div>
    </div>
  );
}

/** The laptop's screen in the photo (measured; its right side runs past the photo's edge). */
const LAPTOP: Quad = [
  [922, 385.5],
  [1200, 403],
  [1158, 684],
  [885, 642],
];
/** The flat drawing laid on it, in its own units; the film shows about the first 200 across. */
const SHEET = { w: 300, h: 250, seen: 200 };
const laptop = onQuad(LAPTOP, SHEET.w, SHEET.h);

/** A path through the drawing's points, as they fall on the laptop. */
const onLaptop = (points: [number, number][], close = true) => `M${points.map(([x, y]) => laptop.point(x, y).join(" ")).join("L")}${close ? "Z" : ""}`;

/** A rectangle of the drawing, as it falls on the laptop. */
const box = (x: number, y: number, w: number, h: number) =>
  onLaptop([
    [x, y],
    [x + w, y],
    [x + w, y + h],
    [x, y + h],
  ]);

/** The sales line, rising to the right in both languages (time runs that way on the chart). */
const SALES: [number, number][] = [
  [22, 128],
  [50, 116],
  [78, 120],
  [108, 98],
  [136, 104],
  [164, 78],
  [192, 56],
];
const LAST = SALES[SALES.length - 1];
const BASELINE = 132;

/**
 * The laptop's screen: a sales chart whose line rises, and the new orders arriving. It is small, so
 * it carries only two headings; the rest is drawn. Its text starts at the language's own side.
 */
function LaptopScreen({ words, rtl }: { words: Words; rtl: boolean }) {
  // A point from the start side of what the photo shows of the drawing, mirrored in Arabic.
  const start = (x: number) => (rtl ? SHEET.seen - x : x);
  // The left of a bar w wide that begins x from the start side.
  const left = (x: number, w: number) => (rtl ? SHEET.seen - x - w : x);
  // The line rises from its baseline's middle.
  const [ox, oy] = laptop.point((SALES[0][0] + LAST[0]) / 2, BASELINE);
  return (
    <svg className="so-laptop" viewBox="0 0 1152 864" aria-hidden="true">
      <path d={box(-2, -2, SHEET.w + 4, SHEET.h + 4)} className="so-lp-bg" />
      <path
        d={onLaptop(
          [
            [0, 20],
            [SHEET.w, 20],
          ],
          false,
        )}
        className="so-lp-rule"
      />
      <circle r="4" transform={laptop.matrix(start(14), 10)} className="so-lp-dot" />
      <path d={box(12, 30, 276, 116)} className="so-lp-card" />
      <text transform={laptop.matrix(start(24), 50)} direction={rtl ? "rtl" : "ltr"} className="so-lp-h">
        {words.sales}
      </text>
      <g className="so-lp-line" style={{ transformOrigin: `${ox}px ${oy}px` }}>
        <path d={onLaptop([...SALES, [LAST[0], BASELINE], [SALES[0][0], BASELINE]])} className="so-lp-area" />
        <path d={onLaptop(SALES, false)} className="so-lp-stroke" />
        <circle r="3.5" transform={laptop.matrix(...LAST)} className="so-lp-end" />
      </g>
      <path d={box(12, 156, 276, 86)} className="so-lp-card" />
      <text transform={laptop.matrix(start(24), 175)} direction={rtl ? "rtl" : "ltr"} className="so-lp-h">
        {words.orders}
      </text>
      {[190, 208, 226].map((y, i) => (
        <g key={y} className="so-lp-row" style={nth(i)}>
          <circle r="4.5" transform={laptop.matrix(start(28), y)} className="so-lp-dot" />
          <path d={box(left(40, 90), y - 3, 90, 6)} className="so-lp-bar" />
          <path d={box(left(146, 40), y - 5, 40, 10)} className="so-lp-pill" />
        </g>
      ))}
    </svg>
  );
}

/** The hearts and comments that rise from the phone: kind, place, colour, size, and which layer. */
const RISING = [
  { icon: "heartFill", x: 660, y: 380, tone: "taupe", size: 44, back: true },
  { icon: "bubbleFill", x: 690, y: 318, tone: "champagne", size: 46, back: true },
  { icon: "heartFill", x: 636, y: 268, tone: "ivory", size: 36, back: true },
  { icon: "heartFill", x: 696, y: 430, tone: "cocoa", size: 38, back: false },
  { icon: "bubbleFill", x: 648, y: 336, tone: "ivory", size: 40, back: false },
  { icon: "heartFill", x: 612, y: 408, tone: "champagne", size: 48, back: false },
] as const;

/** One layer of rising hearts and comments; they keep rising after the scene, until paused. */
function Rising({ back }: { back: boolean }) {
  return (
    <div className="so-photo" data-floats>
      {RISING.map((r, i) =>
        r.back === back ? (
          <span key={i} className={`so-rise so-${r.tone}`} style={{ ...at(r.x, r.y, r.size), ...nth(i) }}>
            <Icon name={r.icon} />
          </span>
        ) : null,
      )}
    </div>
  );
}

/** Where the video starts: the grid's second post (centre 575.7, 455.7; 67.9 wide), from the video's centre (797, 243.75), measured. */
const GROW = { "--gx": -221.3, "--gy": 211.95, "--gs": 0.453 } as CSSProperties;

/** The video that grows out of the phone and plays as a short loop, its views climbing. */
function GrowingVideo({ film }: { film: Film }) {
  const count = useCount();
  return (
    // It grows from the grid's second post (its centre and scale, in photo pixels, as --gx, --gy, --gs).
    <div className="so-video" style={{ ...at(722, 150, 150), ...GROW }}>
      {film.reel.map((src, i) => (
        <i key={src} className="so-shot" style={nth(i)}>
          <Image src={src} alt="" fill sizes="(min-width: 1024px) 120px, 80px" className="object-cover" />
        </i>
      ))}
      <span className="so-play">
        <Icon name="playFill" />
      </span>
      <span className="so-count">
        <Icon name="eye" />
        <span className="so-roll">
          {film.counts.climb.map((n) => (
            <b key={n}>{count(n)}</b>
          ))}
        </span>
      </span>
      <i className="so-progress" />
    </div>
  );
}

/** Marketing's hero scene, layer by layer: the photo and its screens, the hearts, the video, the cards. */
export function SocialPage({ film, words }: { film: Film; words: Words }) {
  const rtl = useLocale() === "ar";
  return (
    <DepthField className="so-show">
      <DepthLayer z={2}>
        <div className="so-photo">
          <Image src={film.still} alt="" fill sizes="(min-width: 1024px) 830px, 100vw" loading="eager" className="object-cover" />
          <PhonePage film={film} words={words} />
          <LaptopScreen words={words} rtl={rtl} />
        </div>
      </DepthLayer>
      <DepthLayer z={5}>
        <Rising back />
      </DepthLayer>
      <DepthLayer z={8}>
        <Rising back={false} />
      </DepthLayer>
      <DepthLayer z={11}>
        <div className="so-photo">
          <GrowingVideo film={film} />
        </div>
      </DepthLayer>
      <DepthLayer z={15}>
        <div className="so-photo">
          <div className="so-card" style={at(905, 352)}>
            <Icon name="bag" />
            <span>
              <b>{words.order}</b>
              <small>{words.orderLine}</small>
            </span>
          </div>
          <div className="so-card" style={at(905, 440)}>
            <Icon name="rise" />
            <span>
              <b>{words.sales}</b>
              <small>{words.salesLine}</small>
            </span>
          </div>
        </div>
      </DepthLayer>
      <ExampleTag className="sp-ex sp-film-ex" />
      {/* Times the scene: it ends when this mark's animation does (8s); the hearts float on. */}
      <i className="so-end" data-scene-end />
    </DepthField>
  );
}
