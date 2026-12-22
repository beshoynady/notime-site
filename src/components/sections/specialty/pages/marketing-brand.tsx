/**
 * What only Marketing & Social Media shows: the hero's scene and its five frame pictures, drawn in
 * code over Flow stills (D202), handed to the template by its route, so no other page downloads
 * them. The drawn screens (search, calendar, ad) are examples and say so; the social frame is real
 * work. Each frame is one picture to screen readers, described by its `alt`.
 */
import "./marketing-brand.css";
import { useTranslations } from "next-intl";
import Image from "next/image";
import type { CSSProperties } from "react";
import { InViewVideo } from "@/components/ui/in-view-video";
import { NoGlyph } from "@/components/ui/no-mark";
import type { FilmData, FrameVisual, SceneWords, ScreenWords, SCREEN_KEYS } from "@/content/specialty-pages";
import { FRAME_SIZES, type PageKinds } from "../frame-parts";

/** A kind's data from `FrameVisual`. */
type Visual<K extends FrameVisual["kind"]> = Extract<FrameVisual, { kind: K }>;

/** A drawn frame's props: its data and its words (`SCREEN_KEYS` lists them for its kind). */
type Drawn<K extends keyof typeof SCREEN_KEYS> = { visual: Visual<K>; words: ScreenWords<K> };

/** The scene's grid: five columns and seven rows on a 300×400 sheet, drawn one line after another. */
const GRID = [...[50, 100, 150, 200, 250].map((x) => `M${x},0 V400`), ...[50, 100, 150, 200, 250, 300, 350].map((y) => `M0,${y} H300`)];

/** An index for a staggered animation, as the `--n` its CSS reads. */
const nth = (n: number) => ({ "--n": n }) as CSSProperties;

/**
 * The hero's scene: a blank sheet on a desk, where the grid draws itself, the words and two real
 * posts drop into place, and the NO mark signs it. The mark's arrival is the scene's end.
 */
function BrandSheet({ film, words }: { film: Extract<FilmData, { kind: "brand-sheet" }>; words: SceneWords<"brand-sheet"> }) {
  return (
    <div className="mk-cam">
      <Image src={film.still} alt="" fill sizes="(min-width: 1024px) 1070px, 790px" loading="eager" className="object-cover" />
      <div className="mk-sheet">
        <svg className="mk-grid" viewBox="0 0 300 400" preserveAspectRatio="none">
          {GRID.map((d, i) => (
            <path key={d} d={d} pathLength={1} style={nth(i + 1)} />
          ))}
        </svg>
        <i className="mk-b1">{words.title}</i>
        <i className="mk-b2">{words.label}</i>
        {/* The line and the time share a column, so a line that wraps pushes the time down. */}
        <span className="mk-body">
          <i className="mk-b3">{words.line}</i>
          <i className="mk-b4">{words.time}</i>
        </span>
        <figure className="mk-t1">
          <Image src={film.posts[0]} alt="" fill sizes="(min-width: 1024px) 170px, 125px" loading="eager" className="object-cover" />
        </figure>
        <figure className="mk-t2">
          <Image src={film.posts[1]} alt="" fill sizes="(min-width: 1024px) 100px, 75px" loading="eager" className="object-cover" />
        </figure>
        <div className="mk-alive" data-scene-end>
          <NoGlyph />
        </div>
      </div>
    </div>
  );
}

/** The photo under a drawn card, pushing in slowly. */
function Still({ src }: { src: string }) {
  return <Image src={src} alt="" fill sizes={FRAME_SIZES} className="mk-kb object-cover" />;
}

/** The "Example" pill on a drawn screen that is not real work. */
function ExampleTag() {
  const t = useTranslations("common");
  return <em className="mk-ex">{t("example")}</em>;
}

/** A brand board: the NO mark rising out of its construction lines, the swatches and the two typefaces. */
function BrandBoard({ visual, words }: Drawn<"brand-board">) {
  return (
    <div className="sp-v mk-v mk-brand" role="img" aria-label={words.alt}>
      <Still src={visual.src} />
      <div className="mk-card" aria-hidden="true">
        <b className="mk-title">{words.label}</b>
        <svg className="mk-cons" viewBox="0 0 240 120">
          <circle cx="62" cy="60" r="44" pathLength={1} />
          <circle cx="178" cy="60" r="44" pathLength={1} />
        </svg>
        <span className="mk-mark">
          <NoGlyph />
        </span>
        <div className="mk-sw">
          {visual.swatches.map((colour, i) => (
            <i key={colour} style={{ ...nth(i), background: colour }} />
          ))}
        </div>
        <div className="mk-ty">
          <span className="mk-ty-ar">Aa</span>
          <span className="mk-ty-en lat">Aa</span>
          <small>
            {visual.fonts[0]} · <span className="lat">{visual.fonts[1]}</span>
          </small>
        </div>
      </div>
    </div>
  );
}

/** Two real posts fanned behind a phone playing a real reel, which pauses with the frame. */
function SocialFan({ visual, words }: Drawn<"social-fan">) {
  return (
    <div className="sp-v mk-v mk-social" role="img" aria-label={words.alt}>
      <div className="mk-fan" aria-hidden="true">
        {visual.posts.map((src) => (
          <Image key={src} src={src} alt="" width={820} height={1025} sizes="(min-width: 1024px) 190px, 130px" />
        ))}
      </div>
      <div className="mk-phone" aria-hidden="true">
        <InViewVideo src={visual.video} poster={visual.poster} followLoop />
      </div>
      <span className="mk-pub" aria-hidden="true">
        {words.published}
      </span>
      <em className="mk-note" aria-hidden="true">
        {words.note}
      </em>
    </div>
  );
}

/** An example search: yours rising past three results to its own place at the top, and three site speed scores. */
function Search({ visual, words }: Drawn<"search">) {
  const results = [words.result1, words.result2, words.result3];
  const scores = [
    { label: words.load, share: 0.82 },
    { label: words.response, share: 0.9 },
    { label: words.stability, share: 0.96 },
  ];
  return (
    <div className="sp-v mk-v mk-seo" role="img" aria-label={words.alt}>
      <Still src={visual.src} />
      <div className="mk-card mk-serp" aria-hidden="true">
        <ExampleTag />
        <div className="mk-q">{words.query}</div>
        <div className="mk-me">
          <small className="mk-u lat">{visual.yours}</small>
          <b>{words.yours}</b>
        </div>
        <ol>
          {visual.sites.map((site, i) => (
            <li key={site}>
              <small className="mk-u lat">{site}</small>
              <strong>{results[i]}</strong>
            </li>
          ))}
        </ol>
        <div className="mk-cwv">
          {scores.map((score) => (
            <span key={score.label}>
              <i style={{ "--p": score.share } as CSSProperties} />
              {score.label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/** An example month: its posting days fill in with their posts, marked Arabic or English. */
function Calendar({ visual, words }: Drawn<"calendar">) {
  const days = Array.from({ length: visual.days }, (_, i) => i + 1);
  return (
    <div className="sp-v mk-v mk-content" role="img" aria-label={words.alt}>
      <Still src={visual.src} />
      <div className="mk-card mk-cal" aria-hidden="true">
        <ExampleTag />
        <b className="mk-title">{words.month}</b>
        <div className="mk-g">
          {days.map((day) => {
            // A posting day shows its post, the n-th to fill in.
            const n = visual.posts.findIndex((p) => p.day === day);
            const post = visual.posts[n];
            return (
              <i key={day} className={post && `mk-on mk-${post.lang}`} style={post && nth(n)}>
                {post && <Image src={post.src} alt="" fill sizes="40px" className="object-cover" />}
                <small className="lat">{day}</small>
              </i>
            );
          })}
        </div>
        <div className="mk-lg">
          <span className="mk-ar">{words.arabic}</span>
          <span className="mk-en lat">{words.english}</span>
        </div>
      </div>
    </div>
  );
}

/** An example sponsored post playing on the phone in the photo, beside the budget by channel. */
function Ad({ visual, words }: Drawn<"ad">) {
  return (
    <div className="sp-v mk-v mk-paid" role="img" aria-label={words.alt}>
      <div className="mk-cam mk-paid-cam" aria-hidden="true">
        <Image src={visual.src} alt="" fill sizes="(min-width: 1024px) 800px, 540px" className="object-cover" />
        <div className="mk-scr">
          <div className="mk-ad">
            <div className="mk-hd">
              <i>
                <NoGlyph />
              </i>
              <b>
                {words.brand}
                <small>{words.sponsored}</small>
              </b>
            </div>
            <Image src={visual.shot} alt="" width={1344} height={756} sizes="(min-width: 1024px) 140px, 95px" />
            <b className="mk-ln">{words.line}</b>
            <b className="mk-cta">{words.cta}</b>
          </div>
        </div>
      </div>
      <div className="mk-card mk-bud" aria-hidden="true">
        <ExampleTag />
        <b className="mk-title">{words.budget}</b>
        {visual.shares.map((share) => (
          <div key={share.channel} className="mk-bar">
            <span className="lat">{share.channel}</span>
            <i style={{ "--w": `${share.percent}%` } as CSSProperties} />
            <em className="lat">{share.percent}%</em>
          </div>
        ))}
        <div className="mk-fl">
          <i>{words.seen}</i>
          <i>{words.visit}</i>
          <i>{words.order}</i>
        </div>
      </div>
    </div>
  );
}

/** Marketing & Social Media's own kinds, for its route: the five drawn frames and the scene. */
// The copy is checked against SCREEN_KEYS and SCENE_KEYS by the tests, so its words can be typed by them.
export const kinds: PageKinds = {
  Visual({ visual, screen }) {
    switch (visual.kind) {
      case "brand-board":
        return <BrandBoard visual={visual} words={screen as ScreenWords<"brand-board">} />;
      case "social-fan":
        return <SocialFan visual={visual} words={screen as ScreenWords<"social-fan">} />;
      case "search":
        return <Search visual={visual} words={screen as ScreenWords<"search">} />;
      case "calendar":
        return <Calendar visual={visual} words={screen as ScreenWords<"calendar">} />;
      case "ad":
        return <Ad visual={visual} words={screen as ScreenWords<"ad">} />;
      default:
        return null;
    }
  },
  Scene: ({ film, words }) => (film.kind === "brand-sheet" ? <BrandSheet film={film} words={words as SceneWords<"brand-sheet">} /> : null),
};
