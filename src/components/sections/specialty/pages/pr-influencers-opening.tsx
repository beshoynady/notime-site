/**
 * The opening scene of PR & Influencers' stories (13s, timed in pr-influencers-opening.css). A cover is
 * lifted from the client's news, a glowing artwork on the waterside, while a phone raised in front films
 * it. The phone's picture comes out as a post, which travels to the press conference's screen, to the
 * creators' phones and to a phone over a table, and from there to more people; then the empty waterside
 * fills with a crowd, and the picture settles as the campaign planning story. To screen readers it is
 * one picture, described by `alt`.
 */
import Image from "next/image";
import type { AnimationEvent, CSSProperties, ReactNode } from "react";
import type { StageItem } from "@/content/specialty-pages";
import { nth } from "../frame-parts";
import { focusOf, LIKES_AT, NEWS, NEWS_AT, PHOTO, StoryPhoto } from "./pr-influencers-pictures";

/** The service whose story the scene opens and ends as: its photo is the unveiling. */
export const UNVEILED = "campaign-planning";

/** The empty waterside's tiny blurred copy, shown until it loads. */
const QUAY_BLUR =
  "data:image/webp;base64,UklGRm4AAABXRUJQVlA4IGIAAADwAwCdASoYAA0APtFWo0uoJKMhsAgBABoJQBWABDtJR9ivbzRCK0UAAP7xDBsa/RQCQNeBX9c4QOcFrRy6AETS5MDj0f3CP2BegTY+GRQnrjQGgDtQoqkbdfVaxlnIogAAAA==";

/** The scene's pictures fill the stage, the phone's upright one from the middle of a wider photo. */
const SCENE_SIZES = "(min-width: 1024px) 130vw, 1300px";

/** One framing of a photo: how close it is, the point it is framed around, and where the news lands on a screen in it. */
interface Shot {
  name: string;
  zoom: number;
  focus: readonly [number, number];
  news?: readonly [number, number];
}

/** The scene's framings: the artwork close, the whole waterside, the press, the creators, the table. */
const SHOTS: Shot[] = [
  { name: "near", zoom: 1.4, focus: [763, 392] },
  { name: "wide", zoom: 1, focus: [763, 446] },
  { name: "press", zoom: 1, focus: [690, 190], news: NEWS_AT.press },
  { name: "creators", zoom: 1.25, focus: [860, 376], news: NEWS_AT.creators },
  { name: "table", zoom: 1.45, focus: [600, 282], news: NEWS_AT.table },
];

/**
 * The CSS variables of the framings, by name: the photo's width (`--w-press`) and place (`--l-`, `--t-`)
 * so that it covers the scene's box around its focus, and where the news lands on the stage (`--x-`, `--y-`).
 */
const framings = Object.fromEntries(
  SHOTS.flatMap(({ name, zoom, focus: [fx, fy], news }) => {
    /** A length in the photo's pixels, at the framing's size. */
    const scaled = (px: number) => `${(px / PHOTO.w).toFixed(4)} * var(--w-${name})`;
    const framing = [
      [`--w-${name}`, `calc(max(100cqw, var(--h) * ${(PHOTO.w / PHOTO.h).toFixed(4)}) * ${zoom})`],
      [`--l-${name}`, `clamp(100cqw - var(--w-${name}), 50cqw - ${scaled(fx)}, 0px)`],
      [`--t-${name}`, `clamp(var(--h) - ${scaled(PHOTO.h)}, var(--h) / 2 - ${scaled(fy)}, 0px)`],
    ];
    if (news) {
      const [x, y] = news;
      framing.push([`--x-${name}`, `calc(var(--l-${name}) + ${scaled(x)})`], [`--y-${name}`, `calc(var(--t-${name}) + ${scaled(y)})`]);
    }
    return framing;
  }),
) as CSSProperties;

/** Where the camera flashes go off at the press conference, by its cameras, one after another. */
const FLASHES = [
  { left: "7.5%", top: "36%" },
  { left: "94%", top: "39%" },
  { left: "21.5%", top: "35%" },
  { left: "83%", top: "40%" },
  { left: "41%", top: "54%" },
];

/** The parts of the full photo that arrive one after another: people from both sides, the middle, the fireworks, then all of it. */
const ARRIVALS = ["left", "right", "middle", "sky", "all"];

/** A drawn heart, the sign of a post people like; its colour and outline are the CSS's. */
const HEART = "M12 20.5C5 15.6 2.5 12.2 2.5 8.7A4.9 4.9 0 0 1 12 6.9a4.9 4.9 0 0 1 9.5 1.8c0 3.5-2.5 6.9-9.5 11.8Z";

/** The cover over the artwork, lifted in the picture and on the phone that films it. */
function Cloth() {
  return (
    <div className="pst-cloth">
      <Image src="/images/ai/ir-cloth.webp" alt="" width={1000} height={520} sizes="(min-width: 1024px) 40vw, 400px" />
    </div>
  );
}

/** Two hands filming the unveiling: the phone shows the same moment, and blinks as it takes the picture. */
function FilmingHands() {
  return (
    <div className="pst-filming">
      <div className="pst-hands">
        <Image src="/images/ai/ir-09-hands.webp" alt="" fill sizes="(min-width: 1024px) 36vw, 320px" />
        <div className="pst-viewfinder">
          <Image src={NEWS.wide} alt="" fill unoptimized className="object-cover" />
          <i className="pst-dim" />
          <Cloth />
          <i className="pst-shutter" />
        </div>
      </div>
    </div>
  );
}

/** The news as a post: the artwork's picture on a small card, a heart and a speech bubble under it. */
function Post() {
  return (
    <>
      <div className="pst-post-photo">
        <Image src={NEWS.wide} alt="" fill unoptimized className="object-cover" />
      </div>
      <svg className="pst-post-signs" viewBox="0 0 54 24">
        <path className="pst-heart" d={HEART} />
        <path className="pst-bubble" d="M42 4c5.2 0 9 3.2 9 7.4s-3.8 7.4-9 7.4c-1 0-2-.1-2.9-.4L35 20.5l1-3.5c-1.9-1.3-3-3.3-3-5.6C33 7.2 36.8 4 42 4Z" />
      </svg>
    </>
  );
}

/** One picture of the scene, framed as its shot says; `onShow` is called as it turns into view, and once it has (a busy page can miss the first). */
function Picture({ shot, onShow, children }: { shot: string; onShow: () => void; children: ReactNode }) {
  const onTurn = (event: AnimationEvent) => event.animationName === "pst-enter" && onShow();
  return (
    <div className={`pst-shot pst-shot-${shot}`} onAnimationStart={onTurn} onAnimationEnd={onTurn}>
      <div className="pst-frame" style={{ left: `var(--l-${shot})`, top: `var(--t-${shot})`, width: `var(--w-${shot})` }}>
        {children}
      </div>
    </div>
  );
}

/** `onShow` is called with the service whose picture comes into view, so its name and bar light up above. */
export function Opening({ items, words, rtl, onShow }: { items: readonly StageItem[]; words: Record<string, string>; rtl: boolean; onShow: (anchor: string) => void }) {
  /** A service's photo with the news on its screens. */
  const photo = (anchor: string) => {
    const item = items.find((one) => one.anchor === anchor);
    return item && <StoryPhoto item={item} sizes={SCENE_SIZES} reportTitle={words.report} rtl={rtl} />;
  };

  return (
    <div className="pst-scene" role="img" aria-label={words.alt} style={{ ...framings, ...focusOf(UNVEILED) }}>
      <Picture shot="wide" onShow={() => onShow(UNVEILED)}>
        <Image src="/images/ai/ir-quay.webp" alt="" fill sizes={SCENE_SIZES} placeholder={QUAY_BLUR} className="object-cover" />
        <i className="pst-dim" />
        <i className="pst-glow" />
        <Cloth />
        {ARRIVALS.map((part) => (
          <div key={part} className={`pst-arrive pst-arrive-${part}`}>
            {photo(UNVEILED)}
          </div>
        ))}
      </Picture>
      <FilmingHands />
      <Picture shot="press" onShow={() => onShow("pr")}>
        {photo("pr")}
        {FLASHES.map((at, i) => (
          <i key={at.left} className="pst-flash" style={{ ...at, ...nth(i) }} />
        ))}
      </Picture>
      <Picture shot="creators" onShow={() => onShow("matching")}>
        {photo("matching")}
        {LIKES_AT.map(([x, y], i) => (
          <svg key={x} className="pst-like" viewBox="0 0 24 24" style={{ left: `${(x / PHOTO.w) * 100}%`, top: `${(y / PHOTO.h) * 100}%`, ...nth(i) }}>
            <path className="pst-heart" d={HEART} />
          </svg>
        ))}
      </Picture>
      <Picture shot="table" onShow={() => onShow("coordination")}>
        {photo("coordination")}
      </Picture>

      {/* From the phone over the table, the post goes on to more people. */}
      {[0, 1, 2, 3, 4].map((n) => (
        <div key={n} className={`pst-post pst-share pst-share-${n}`} style={nth(n)}>
          <Post />
        </div>
      ))}
      <div className="pst-post pst-news">
        <Post />
      </div>
      {/* Times the scene: it ends when this mark's animation does. */}
      <i className="pst-end" data-scene-end onAnimationStart={() => onShow(UNVEILED)} />
    </div>
  );
}
