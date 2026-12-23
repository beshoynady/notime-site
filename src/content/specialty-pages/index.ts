/**
 * What each specialty page shows, beyond the name and services in `specialties.ts`: the hero
 * film's media, and one story per service with the picture in its frame. One template renders
 * every page from this structure and the page's copy, so a new page is data and copy only.
 * The copy (meta, hero, "the way", each service's promise, points, captions and note, the
 * questions and the close) is in `src/messages/<locale>/specialties/<slug>.json`, under
 * `specialtyPages.<slug>`, in the `SpecialtyCopy` shape below. Each page's structure is its own
 * file in this folder (`<slug>.ts`); this file holds the shapes and the getters. CMS-ready: plain
 * fields, read through the getters below.
 */
import type { SpecialtySlug } from "../specialties";
import { eventsHospitality } from "./events-hospitality";
import { marketingBrand } from "./marketing-brand";
import { creativeProduction } from "./creative-production";
import { prInfluencers } from "./pr-influencers";
import { softwareDigital } from "./software-digital";

/**
 * A photo with a short caption on it (also its alt text). In the data `caption` is its key in the
 * story's `captions`; `captionVisual` swaps the key for the text before the frame draws it.
 */
export interface CaptionedPhoto {
  src: string;
  caption: string;
}

/**
 * The picture inside a service's frame. Each kind is one way of showing the work, drawn by
 * `frame-visuals.tsx`:
 * - `video-inset`: a looping video with a captioned photo pinned to its corner;
 * - `stack`: photos that take turns at the front of a stack;
 * - `push-in`: one still with a slow push-in and a passing light;
 * - `crossfade`: one large photo crossfading through `main`, beside two small ones;
 * - `reel`: a strip of photos that scrolls by on its own;
 * - `beams`: a dimmed photo under sweeping stage lights and a level meter, with its caption.
 *
 * Marketing & Social Media's drawn pictures, each a card drawn in code over a slow push-in on
 * `src`, their words in the story's `screen` (keys in `SCREEN_KEYS`):
 * - `brand-board`: construction lines, the NO mark, the brand's swatches and its two typefaces;
 * - `social-fan`: two real posts fanned behind a phone playing a real reel;
 * - `search`: an example search, with your result rising to the top, and three speed scores;
 * - `calendar`: an example month, its posting days filling in, marked Arabic or English;
 * - `ad`: an example sponsored post on the phone in the photo, beside a budget card.
 *
 * Websites & Apps' drawn screens, each drawn on a blank screen in a Flow still (`src`), marked
 * "Example"; the small photos inside them (`photo`, `cards`, `feed`, `products`) are stock:
 * - `site`: one example site on a monitor, turning between its Arabic and English pages;
 * - `app`: an example events app on two phones, its feed scrolling and a booking tapped;
 * - `dashboard`: an example orders dashboard on a wall screen, filling in, with three team roles;
 * - `shop`: an example store, where a product is picked, added to the cart and ordered;
 * - `ux`: the sketched screens on a desk light up in turn, then the finished app screen arrives;
 * - `workshop`: three sticky notes on a whiteboard, joined by marker arrows.
 *
 * Visual Production's layered pictures (D295), each in two or three layers that move at different
 * depths; every one but `showreel` is marked "Example":
 * - `viewfinder`: an event seen through a moving camera's viewfinder; each shot lands as a print in front;
 * - `showreel`: NO TIME's real films, one large screen with two vertical reels closer at its sides,
 *   playing one at a time, under "Our work";
 * - `stage-screen`: a stage screen alive with drawn motion, and three objects coming out of it;
 * - `reframe`: a campaign picture with the bottle in front of drifting dunes, reframed to three sizes;
 * - `build-up`: a stage building up from a line drawing, to a white model, to the lit stage;
 * - `kit`: the kit seen from above, each label pointing at its item.
 *
 * PR & Influencers' layered pictures (D178, D295), all marked "Example", the words the board's:
 * - `press`: a press conference behind, a press release landing in front, the microphone closest;
 * - `plan-board`: a campaign board, its goal, audience and platforms, five phases filling in along a timeline;
 * - `styles`: three styles of content (food, travel, gifts), checked against the brand; the one that fits comes forward;
 * - `brief`: a perfume being filmed behind, the written brief on its clipboard in front;
 * - `posting`: a posting calendar whose four posts go from awaiting approval to live, a phone showing the last;
 * - `report`: a meeting room's screen filled with the report (`thumbs` are the posts' small squares,
 *   drawn in its SVG), the next campaign's notes in front.
 */
export type FrameVisual =
  | { kind: "video-inset"; video: string; poster: string; inset: CaptionedPhoto }
  | { kind: "stack"; photos: CaptionedPhoto[] }
  | { kind: "push-in"; src: string }
  | { kind: "crossfade"; main: string[]; side: [string, string] }
  | { kind: "reel"; photos: string[] }
  | { kind: "beams"; photo: CaptionedPhoto }
  | { kind: "brand-board"; src: string; swatches: string[]; fonts: [string, string] }
  | { kind: "social-fan"; posts: [string, string]; video: string; poster: string }
  | { kind: "search"; src: string; sites: [string, string, string]; yours: string }
  | { kind: "calendar"; src: string; days: number; posts: { day: number; lang: "ar" | "en"; src: string }[] }
  | { kind: "ad"; src: string; shot: string; shares: { channel: string; percent: number }[] }
  | { kind: "site"; src: string; photo: string; cards: [string, string, string] }
  | { kind: "app"; src: string; feed: string[]; detail: string }
  | { kind: "dashboard"; src: string; today: number; progress: number; rows: { orders: number; done: boolean }[] }
  | { kind: "shop"; src: string; products: [string, string, string, string] }
  | { kind: "ux"; src: string; feed: string[] }
  | { kind: "workshop"; src: string }
  | { kind: "viewfinder"; src: string; prints: [string, string, string] }
  | { kind: "showreel"; main: Clip; reels: [Clip, Clip] }
  | { kind: "stage-screen"; src: string; objects: [string, string, string] }
  | { kind: "reframe"; back: string; front: string }
  | { kind: "build-up"; drawing: string; model: string; src: string }
  | { kind: "kit"; src: string }
  | { kind: "press"; src: string; mic: string }
  | { kind: "plan-board"; src: string; shots: [string, string] }
  | { kind: "styles"; styles: [string, string, string] }
  | { kind: "brief"; src: string }
  | { kind: "posting"; src: string; posts: [string, string, string, string] }
  | { kind: "report"; src: string; thumbs: [string, string, string] };

/** A real film: its video and its poster. */
export interface Clip {
  video: string;
  poster: string;
}

/** The example app's words, shared by its feed in the apps and UX frames: five events and four tabs. */
export const APP_KEYS = ["title", "event1", "time1", "event2", "time2", "event3", "time3", "event4", "time4", "event5", "time5", "home", "bookings", "tickets", "account"] as const;

/**
 * The words each drawn kind needs in its story's `screen` copy. They type the drawing's words
 * (`ScreenWords`), and the tests check every page's copy has them.
 */
export const SCREEN_KEYS = {
  "brand-board": ["label", "alt"],
  "social-fan": ["published", "note", "alt"],
  search: ["query", "result1", "result2", "result3", "yours", "load", "response", "stability", "alt"],
  calendar: ["month", "arabic", "english", "alt"],
  ad: ["brand", "sponsored", "line", "cta", "budget", "seen", "visit", "order", "alt"],
  // The site's words are the hero scene's, in both languages (it shows both pages).
  site: ["alt"],
  app: [...APP_KEYS, "seats", "book", "alt"],
  dashboard: [
    "overview",
    "orders",
    "branches",
    "reports",
    "today",
    "progress",
    "prep",
    "prepTime",
    "week",
    "days",
    "branch",
    "status",
    "branch1",
    "branch2",
    "branch3",
    "done",
    "busy",
    "admin",
    "editor",
    "viewer",
    "alt",
  ],
  shop: ["product1", "product2", "product3", "product4", "name", "detail", "qty", "add", "placed", "alt"],
  // The finished screen is the app's feed, in the apps story's words.
  ux: ["alt"],
  workshop: ["review", "reviewText", "pilot", "pilotText", "team", "teamText", "alt"],
  viewfinder: ["alt"],
  showreel: ["ours", "alt"],
  "stage-screen": ["title", "brand", "alt"],
  reframe: ["direction", "palette", "sizes", "alt"],
  "build-up": ["drawing", "model", "build", "alt"],
  kit: ["cameras", "lenses", "lighting", "audio", "alt"],
  press: ["label", "release", "headline", "place", "body", "availability", "contact", "alt"],
  "plan-board": ["goal", "goalText", "audience", "audienceText", "platforms", "instagram", "tiktok", "snapchat", "youtube", "plan", "match", "brief", "publish", "report", "alt"],
  styles: ["food", "travel", "gifts", "audience", "audienceText", "style", "styleText", "values", "valuesText", "platform", "platformText", "shortlist", "alt"],
  brief: ["title", "messages", "message1", "message2", "message3", "say", "say1", "say2", "say3", "avoid", "avoid1", "avoid2", "avoid3", "alt"],
  posting: ["post", "awaiting", "approved", "live", "alt"],
  report: ["title", "reach", "reachValue", "saves", "savesValue", "clicks", "clicksValue", "next", "next1", "next2", "alt"],
} as const satisfies Partial<Record<FrameVisual["kind"], readonly string[]>>;

/** A drawn screen's words, by the keys `SCREEN_KEYS` lists for its kind. */
export type ScreenWords<K extends keyof typeof SCREEN_KEYS> = Record<(typeof SCREEN_KEYS)[K][number], string>;

/** One service in the pinned story. */
interface ServiceStory {
  /** Matches the service's `anchor` in `specialties.ts` (the section id the menus link to) and its key in the copy. */
  anchor: string;
  visual: FrameVisual;
}

/**
 * The hero's film: it plays once when it comes into view and holds its last frame, while the
 * captions (in the copy) take turns over it; the replay button starts it again. `video` is a clip;
 * the other kinds are scenes drawn in code over a still, by the page's own module:
 * - `social-page` (Marketing, D295): a phone with an example brand's page, drawn in code over the
 *   photo's screen: its videos fill in, one grows out and plays as its views climb, hearts rise, and
 *   order and sales cards slide out while the laptop's sales line rises. Its pictures are mood
 *   imagery; its numbers are examples, written in each language's own way.
 * - `code-screen` (Websites & Apps): a cursor blinks on a laptop's blank screen, lines of code type
 *   in, a wireframe draws, and the example site goes live (`photo` and `cards` are stock).
 * - `live-show` (Visual Production, D295): a live event in layers: the hall, its big screen coming
 *   alive, a camera crane in front, and objects bursting out of the screen, then floating.
 * - `news-spread` (PR & Influencers, D295): a launch in Dubai; flashes go off in the crowd, a pair of
 *   hands rises filming it on a phone, and the news leaves the phone: objects and three post cards.
 * Every drawn scene's `blur` is a tiny blurred copy of its main picture (`still` or `hall`, a 24px webp data
 * URL), shown until the picture loads, so the film is never a dark box on a slow connection.
 */
export type FilmData =
  | { kind: "video"; video: string; poster: string }
  | { kind: "social-page"; still: string; blur: Blur; avatar: string; stories: string[]; grid: SocialPost[]; reel: [string, string]; counts: SocialCounts }
  | { kind: "code-screen"; still: string; blur: Blur; photo: string; cards: [string, string, string] }
  | { kind: "live-show"; hall: string; blur: Blur; crane: string; clapper: { arm: string; body: string }; objects: ShowObject[] }
  | { kind: "news-spread"; launch: string; blur: Blur; hands: string; objects: Record<NewsObject, string>; posts: [string, string, string] };

/** A picture's tiny blurred copy, as a data URL (next/image takes it as the `placeholder`). */
export type Blur = `data:image/${string}`;

/** A video on the social page's grid, with its example views. */
export interface SocialPost {
  src: string;
  views: number;
}

/** The social page's example numbers: its posts and followers, and the four views its video climbs through (the CSS rolls four). */
export interface SocialCounts {
  posts: number;
  followers: number;
  climb: [number, number, number, number];
}

/** An object that bursts out of the hall's screen, then floats at its own depth. */
export interface ShowObject {
  name: "ribbon" | "sphere" | "ring" | "film";
  src: string;
}

/** An object of the news: the heart, the comment and the star leave the phone; the others come in from the sides. */
export type NewsObject = "heart" | "comment" | "star" | "megaphone" | "microphone" | "camera";

/** The words a drawn scene needs from the hero copy's `scene`, per kind (they type them, and the tests check them). */
export const SCENE_KEYS = {
  // The example brand's page on the phone, the two cards and the laptop's headings.
  "social-page": ["brand", "bio", "posts", "followers", "views", "follow", "message", "order", "orderLine", "sales", "salesLine", "orders"],
  // The example site, as the scene and the websites frame draw it.
  "code-screen": ["brand", "home", "services", "work", "contact", "title", "line", "cta", "events", "marketing", "gifts", "live"],
} as const satisfies Partial<Record<FilmData["kind"], readonly string[]>>;

/** A drawn scene's words, by the keys `SCENE_KEYS` lists for its kind. */
export type SceneWords<K extends keyof typeof SCENE_KEYS> = Record<(typeof SCENE_KEYS)[K][number], string>;

/**
 * One faint object of a page's living ground (D295): its picture, its place (from the start edge and
 * the top), its width and its depth (its pointer movement in px; further objects move less).
 */
export interface GroundObject {
  src: string;
  start: string;
  top: string;
  width: string;
  depth: number;
  /** Hidden on phones, where the text fills the screen. */
  wideOnly?: boolean;
}

export interface SpecialtyPage {
  slug: SpecialtySlug;
  /** Number the services 01, 02… in Arabic, as only the Events board does; the others keep I, II… */
  arabicDigits?: true;
  film: FilmData;
  stories: ServiceStory[];
  /** A living ground behind the hero and "the way" (D295), in place of the still contour lines. */
  ground?: GroundObject[];
}

/** One service's copy, keyed by its anchor. */
export interface StoryCopy {
  promise: string;
  points: string[];
  /** The captions of the frame's photos, by the keys the photos give. */
  captions?: Record<string, string>;
  /** A quiet line under the points (on Events: the hospitality photos are real occasions). */
  note?: string;
  /** The words inside a drawn picture, by key (`SCREEN_KEYS` lists them per kind), with `alt` describing it. */
  screen?: Record<string, string>;
}

/** A page's copy in one language: `specialtyPages.<slug>` in the messages. */
export interface SpecialtyCopy {
  meta: { title: string; description: string };
  hero: {
    lead: string;
    /** The quote button, in the hero and the close. */
    quote: string;
    /** The button down to the services ("See the six services"). */
    browse: string;
    /** The film's lines, shown one after another (the film kind's CSS times them); the last one stays. */
    captions: string[];
    /** The words a drawn scene writes, by key. */
    scene?: Record<string, string>;
  };
  way: { title: string; steps: { title: string; text: string }[] };
  services: { title: string; lead: string; stories: Record<string, StoryCopy> };
  faq: { title: string; items: { question: string; answer: string }[] };
  close: { title: string; lead: string };
}

/** The specialty pages built so far; the others are added as data when they are built. */
const pages: SpecialtyPage[] = [eventsHospitality, marketingBrand, softwareDigital, creativeProduction, prInfluencers];

/** Every built specialty page. */
export function listSpecialtyPages(): SpecialtyPage[] {
  return pages;
}

/** One built page by slug, or undefined for a slug with no page yet. */
export function getSpecialtyPage(slug: string): SpecialtyPage | undefined {
  return pages.find((p) => p.slug === slug);
}

/**
 * A page's copy from one language's messages (`specialtyPages.<slug>`). Its shape is checked where
 * each file is joined (`src/messages/<locale>/index.ts`), and the tests check every built page has it.
 */
export function getSpecialtyCopy(messages: Record<string, unknown>, slug: string): SpecialtyCopy {
  return (messages.specialtyPages as Record<string, SpecialtyCopy>)[slug];
}

/** A frame's picture with its photos' caption keys swapped for the story's captions in the page's language. */
export function captionVisual(visual: FrameVisual, captions: StoryCopy["captions"] = {}): FrameVisual {
  const caption = (photo: CaptionedPhoto) => ({ ...photo, caption: captions[photo.caption] });
  switch (visual.kind) {
    case "video-inset":
      return { ...visual, inset: caption(visual.inset) };
    case "stack":
      return { ...visual, photos: visual.photos.map(caption) };
    case "beams":
      return { ...visual, photo: caption(visual.photo) };
    default:
      return visual;
  }
}
