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
import { type Locale, localeDir } from "@/lib/locale";
import { compactCount } from "@/lib/numerals";
import { onQuad, type Quad } from "@/lib/perspective";
import { FILM_SIZES, nth } from "../frame-parts";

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

/** A small picture on the drawn page: one 64px width everywhere, so the page asks for each picture once. */
function Thumb({ src }: { src: string }) {
  return <Image src={src} alt="" width={64} height={80} className="absolute inset-0 size-full object-cover" />;
}

/** The phone's screen in the photo (measured): x 472.5–679, y 216.5–666.5. */
const PHONE = { x: 472.5, y: 216.5, w: 206.5 };

/** The example brand's page, drawn on the phone's screen; its grid fills in, video by video. */
function PhonePage({ film, words, locale }: { film: Film; words: Words; locale: Locale }) {
  const count = (n: number) => compactCount(n, locale);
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
          <Thumb src={film.avatar} />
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
            <Thumb src={src} />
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
            <Thumb src={post.src} />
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
/** The rule under the laptop's top bar. */
const RULE = onLaptop(
  [
    [0, 20],
    [SHEET.w, 20],
  ],
  false,
);

/**
 * The laptop's screen: a sales chart whose line rises, and the new orders arriving. It is small, so
 * it carries only two headings; the rest is drawn. Its text starts at the language's own side.
 */
function LaptopScreen({ words, dir }: { words: Words; dir: "rtl" | "ltr" }) {
  // The left of a part w wide that begins x from the start side of what the photo shows, mirrored in Arabic.
  const fromStart = (x: number, w = 0) => (dir === "rtl" ? SHEET.seen - x - w : x);
  // The line rises from its baseline's middle.
  const [ox, oy] = laptop.point((SALES[0][0] + LAST[0]) / 2, BASELINE);
  return (
    <svg className="so-laptop" viewBox="0 0 1152 864" aria-hidden="true">
      <path d={box(-2, -2, SHEET.w + 4, SHEET.h + 4)} className="so-lp-bg" />
      <path d={RULE} className="so-lp-rule" />
      <circle r="4" transform={laptop.matrix(fromStart(14), 10)} className="so-lp-dot" />
      <path d={box(12, 30, 276, 116)} className="so-lp-card" />
      <text transform={laptop.matrix(fromStart(24), 50)} direction={dir} className="so-lp-h">
        {words.sales}
      </text>
      <g className="so-lp-line" style={{ transformOrigin: `${ox}px ${oy}px` }}>
        <path d={onLaptop([...SALES, [LAST[0], BASELINE], [SALES[0][0], BASELINE]])} className="so-lp-area" />
        <path d={onLaptop(SALES, false)} className="so-lp-stroke" />
        <circle r="3.5" transform={laptop.matrix(...LAST)} className="so-lp-end" />
      </g>
      <path d={box(12, 156, 276, 86)} className="so-lp-card" />
      <text transform={laptop.matrix(fromStart(24), 175)} direction={dir} className="so-lp-h">
        {words.orders}
      </text>
      {[190, 208, 226].map((y, i) => (
        <g key={y} className="so-lp-row" style={nth(i)}>
          <circle r="4.5" transform={laptop.matrix(fromStart(28), y)} className="so-lp-dot" />
          <path d={box(fromStart(40, 90), y - 3, 90, 6)} className="so-lp-bar" />
          <path d={box(fromStart(146, 40), y - 5, 40, 10)} className="so-lp-pill" />
        </g>
      ))}
    </svg>
  );
}

/**
 * The hearts and comments that rise out of the top of the phone into the wall above it, left of the
 * video: kind, place (where each rests mid-rise, as reduced motion shows it), colour, size, layer.
 * Only Taupe and Cocoa, which read on the light wall.
 */
const RISING = [
  { icon: "heartFill", x: 560, y: 180, tone: "taupe", size: 44, back: true },
  { icon: "bubbleFill", x: 618, y: 150, tone: "taupe", size: 46, back: true },
  { icon: "heartFill", x: 510, y: 130, tone: "cocoa", size: 36, back: true },
  { icon: "heartFill", x: 660, y: 190, tone: "cocoa", size: 38, back: false },
  { icon: "bubbleFill", x: 540, y: 165, tone: "taupe", size: 40, back: false },
  { icon: "heartFill", x: 600, y: 120, tone: "taupe", size: 48, back: false },
] as const;

/** One layer of rising hearts and comments; they keep rising after the scene (`data-floats`), until paused. */
function Rising({ back }: { back: boolean }) {
  // Each keeps its place in the list (--n) for its timing.
  return RISING.map((r, n) =>
    r.back === back ? (
      <span key={n} className="so-rise" data-floats style={{ ...at(r.x, r.y, r.size), ...nth(n), color: `var(--color-${r.tone})` }}>
        <Icon name={r.icon} />
      </span>
    ) : null,
  );
}

/**
 * Where the cards stack: just past the phone's right bezel (it ends at about 690), under the video
 * (it ends at 338). How wide they may grow before the laptop's chart is in the CSS (.so-card).
 */
const CARDS = { x: 700, y: 346 };

/** The video's place on the photo; it is 4:5. */
const VIDEO = { x: 722, y: 150, w: 150 };
/** The grid post it grows out of (the second), as the phone page lays it out: its centre and width, measured. */
const POST = { index: 1, cx: 575.7, cy: 455.7, w: 67.9 };
/** The video starts on that post: the post's centre from the video's, and its scale. */
const GROW = {
  "--gx": POST.cx - (VIDEO.x + VIDEO.w / 2),
  "--gy": POST.cy - (VIDEO.y + (VIDEO.w * 5) / 8),
  "--gs": POST.w / VIDEO.w,
} as CSSProperties;

/** The video that grows out of the phone and plays as a short loop (the post, then two more), its views climbing. */
function GrowingVideo({ film, locale }: { film: Film; locale: Locale }) {
  const shots = [film.grid[POST.index].src, ...film.reel];
  return (
    <div className="so-video" style={{ ...at(VIDEO.x, VIDEO.y, VIDEO.w), ...GROW }}>
      {shots.map((src, i) => (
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
            <b key={n}>{compactCount(n, locale)}</b>
          ))}
        </span>
      </span>
      <i className="so-progress" />
    </div>
  );
}

/**
 * Marketing's hero scene, layer by layer: the photo and its screens, the hearts, the video, the
 * cards. One photo box holds every layer, so they push in together and share its pixels.
 */
export function SocialPage({ film, words }: { film: Film; words: Words }) {
  const locale = useLocale() as Locale;
  const cards = [
    { icon: "bag", title: words.order, line: words.orderLine },
    { icon: "rise", title: words.sales, line: words.salesLine },
  ] as const;
  return (
    <DepthField className="so-show">
      <div className="so-photo">
        <DepthLayer z={2}>
          <Image src={film.still} alt="" fill sizes={FILM_SIZES} loading="eager" placeholder={film.blur} className="object-cover" />
          <PhonePage film={film} words={words} locale={locale} />
          <LaptopScreen words={words} dir={localeDir(locale)} />
        </DepthLayer>
        <DepthLayer z={5}>
          <Rising back />
        </DepthLayer>
        <DepthLayer z={8}>
          <Rising back={false} />
        </DepthLayer>
        <DepthLayer z={11}>
          <GrowingVideo film={film} locale={locale} />
        </DepthLayer>
        <DepthLayer z={15}>
          <div className="so-cards" style={at(CARDS.x, CARDS.y)}>
            {cards.map((card, i) => (
              <div key={card.icon} className="so-card" style={nth(i)}>
                <Icon name={card.icon} />
                <span>
                  <b>{card.title}</b>
                  <small>{card.line}</small>
                </span>
              </div>
            ))}
          </div>
        </DepthLayer>
      </div>
      <ExampleTag className="sp-ex sp-film-ex" />
      {/* Times the scene: it ends when this mark's animation does (8s); the hearts float on. */}
      <i className="sp-scene-end" data-scene-end />
    </DepthField>
  );
}
