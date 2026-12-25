/**
 * What each specialty page shows, beyond the name and services in `specialties.ts`: the hero
 * film's media, and per service the picture on the page's stage. One template renders every page from this structure and the page's copy, so a new page is data and copy only.
 * The copy (meta, hero, "the way", each service's promise, points and pictures' descriptions, the
 * questions and the close) is in `src/messages/<locale>/specialties/<slug>.json`, under
 * `specialtyPages.<slug>`, in the `SpecialtyCopy` shape below. Each page's structure is its own
 * file in this folder (`<slug>.ts`); this file holds the shapes and the getters. CMS-ready: plain
 * fields, read through the getters below.
 */
import type { Locale } from "@/lib/locale";
import type { Specialty, SpecialtySlug } from "../specialties";
import { eventsHospitality } from "./events-hospitality";
import { marketingBrand } from "./marketing-brand";
import { creativeProduction } from "./creative-production";
import { prInfluencers } from "./pr-influencers";
import { printGifts } from "./production-print-gifts";
import { softwareDigital } from "./software-digital";

/**
 * A service's picture where its page draws it in code, in place of a scene's photo (its module in
 * `pages/` draws it).
 *
 * Websites & Apps' drawn screens (D316, D325), drawn large in the services stage's window and on the
 * phone in front of it, illustrative, with no label; their photos are mood imagery:
 * - `site`: a restaurant's whole website, turning between its Arabic and English pages;
 * - `app`: a trips app on three phones: its icon, its home page and a trip's details;
 * - `dashboard`: a catering company's orders, stock and branches;
 * - `shop`: a sports shop with its basket, prices and order buttons;
 * - `ux`: a clinic's old booking page and what is wrong with it;
 * - `assistant`: a desert camp's website, where an assistant answers a visitor.
 */
export type FrameVisual =
  | { kind: "site"; photo: string; dishes: [string, string, string] }
  | { kind: "app"; photo: string }
  | { kind: "dashboard" }
  | { kind: "shop"; products: [string, string, string, string] }
  | { kind: "ux" }
  | { kind: "assistant"; photo: string };

/**
 * The words each drawn kind needs in its story's `screen` copy. They type the drawing's words
 * (`ScreenWords`), and the tests check every page's copy has them.
 */
export const SCREEN_KEYS = {
  site: ["brand", "home", "menu", "events", "branches", "book", "title", "line", "dish1", "dish1Text", "dish2", "dish2Text", "dish3", "dish3Text", "alt"],
  app: [
    "brand",
    "camera",
    "messages",
    "calendar",
    "files",
    "maps",
    "search",
    "desert",
    "sea",
    "cities",
    "trip",
    "tripLine",
    "book",
    "home",
    "bookings",
    "account",
    "details",
    "from",
    "days",
    "who",
    "transfer",
    "choose",
    "alt",
  ],
  dashboard: [
    "brand",
    "home",
    "orders",
    "branches",
    "stock",
    "team",
    "reports",
    "system",
    "user",
    "search",
    "role",
    "number",
    "order",
    "branch",
    "owner",
    "time",
    "status",
    "order1",
    "order2",
    "order3",
    "order4",
    "order5",
    "owner1",
    "owner2",
    "owner3",
    "owner4",
    "owner5",
    "branch1",
    "branch2",
    "branch3",
    "prep",
    "way",
    "new",
    "done",
    "stockAlert",
    "stockText",
    "branchStatus",
    "open",
    "busy",
    "byBranch",
    "byStatus",
    "card1",
    "card1Now",
    "card2",
    "card2Now",
    "card3",
    "card3Now",
    "card4",
    "card4Now",
    "bar1",
    "bar2",
    "bar3",
    "alt",
  ],
  shop: [
    "brand",
    "shoes",
    "clothes",
    "accessories",
    "latest",
    "search",
    "season",
    "all",
    "product1",
    "product2",
    "product3",
    "product4",
    "price1",
    "price2",
    "price3",
    "price4",
    "add",
    "added",
    "size",
    "alt",
  ],
  ux: [
    "heading",
    "find1",
    "find1Text",
    "find2",
    "find2Text",
    "find3",
    "find3Text",
    "find4",
    "find4Text",
    "oldNav",
    "oldIntro",
    "field1",
    "field2",
    "field3",
    "field4",
    "field5",
    "field6",
    "field7",
    "field8",
    "send",
    "clear",
    "error",
    "alt",
  ],
  assistant: ["brand", "nav1", "nav2", "nav3", "nav4", "title", "see", "bot", "botLine", "chat1", "chat2", "chat3", "chat4", "write", "alt"],
} as const satisfies Partial<Record<FrameVisual["kind"], readonly string[]>>;

/** A drawn screen's words, by the keys `SCREEN_KEYS` lists for its kind. */
export type ScreenWords<K extends keyof typeof SCREEN_KEYS> = Record<(typeof SCREEN_KEYS)[K][number], string>;

/**
 * A service's stage on a page with its own services layout (`specialty-layouts.md`): the scene
 * (mood imagery, `ai/`) and, where NO TIME has one, a real photo of that service shown smaller
 * beside it as "Our work" (`work/`). The copy describes both (`scene` and `work`).
 */
export interface ServiceStage {
  scene: string;
  /** The scene's tiny blurred copy, shown until it loads (and under the card on phones). */
  blur: Blur;
  work?: string;
}

/** One service on its page's stage: a picture the page draws (`visual`), or a scene's photo (`stage`). */
interface ServiceStory {
  /** Matches the service's `anchor` in `specialties.ts` (the section id the menus link to) and its key in the copy. */
  anchor: string;
  visual?: FrameVisual;
  stage?: ServiceStage;
}

/**
 * The hero's film: it plays once when it comes into view and holds its last frame, while the
 * captions (in the copy) take turns over it; the replay button starts it again. `video` is a clip;
 * the other kinds are scenes drawn in code over a still, by the page's own module:
 * - `social-page` (Marketing, D295): a phone with an example brand's page, drawn in code over the
 *   photo's screen: its videos fill in, one grows out and plays as its views climb, hearts rise, and
 *   order and sales cards slide out while the laptop's sales line rises. Its pictures are mood
 *   imagery; its numbers are examples, written in each language's own way.
 * - `product-screens` (Websites & Apps, D329): a laptop with a finished site on it, then the shop, the
 *   dashboard and the app it draws elsewhere on the page, and the site again. It rests on the first line.
 * - `live-show` (Visual Production, D295): a live event in layers: the hall, its big screen coming
 *   alive, a camera crane in front, and objects bursting out of the screen, then floating.
 * - `news-spread` (PR & Influencers, D295): a launch in Dubai; flashes go off in the crowd, a pair of
 *   hands rises filming it on a phone, and the news leaves the phone: objects and three post cards.
 * - `print-live` (Print & Gifts, D295): NO TIME's logo is printed on a shirt, stitched on a cap,
 *   engraved on a medal and pressed on cards while you watch, then the whole set stands together.
 * Every drawn scene's `blur` is a tiny blurred copy of its main picture (`still` or `hall`, a 24px webp data
 * URL), shown until the picture loads, so the film is never a dark box on a slow connection.
 */
export type FilmData =
  | { kind: "video"; video: string; poster: string }
  | { kind: "social-page"; still: string; blur: Blur; avatar: string; stories: string[]; grid: string[]; reel: [string, string] }
  | { kind: "product-screens"; still: string; blur: Blur }
  | { kind: "live-show"; hall: string; blur: Blur; crane: string; clapper: { arm: string; body: string }; objects: ShowObject[] }
  | { kind: "news-spread"; launch: string; blur: Blur; hands: string; objects: Record<NewsObject, string>; posts: [string, string, string] }
  | { kind: "print-live"; atelier: string; blur: Blur; pieces: Record<PrintedPiece, string> };

/** A picture's tiny blurred copy, as a data URL (next/image takes it as the `placeholder`). */
export type Blur = `data:image/${string}`;

/** An object that bursts out of the hall's screen, then floats at its own depth. */
export interface ShowObject {
  name: "ribbon" | "sphere" | "ring" | "film";
  src: string;
}

/** An object of the news: the heart, the comment and the star leave the phone; the others come in from the sides. */
export type NewsObject = "heart" | "comment" | "star" | "megaphone" | "microphone" | "camera";

/** What the print scene is made of: the pieces that carry the logo, and the squeegee that prints the shirt. */
export type PrintedPiece = "shirt" | "squeegee" | "cap" | "medal" | "cards" | "bag" | "box" | "mug";

/** The words a drawn scene needs from the hero copy's `scene`, per kind (they type them, and the tests check them). */
export const SCENE_KEYS = {
  // The example brand's page on the phone, the two cards and the laptop's headings.
  "social-page": ["brand", "bio", "follow", "message", "order", "orderLine", "sales", "salesLine", "orders"],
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
  film: FilmData;
  stories: ServiceStory[];
  /** A living ground behind the hero and "the way" (D295), in place of the still contour lines. */
  ground?: GroundObject[];
}

/** One service's copy, keyed by its anchor. */
export interface StoryCopy {
  promise: string;
  points: string[];
  /** The words inside a drawn picture, by key (`SCREEN_KEYS` lists them per kind), with `alt` describing it. */
  screen?: Record<string, string>;
  /** A staged service's short name, on its thumbnail (words from its full name, which the button reads). */
  short?: string;
  /** What a staged service's scene shows (its alt text). */
  scene?: string;
  /** What its real "Our work" photo shows (its alt text). */
  work?: string;
}

/** A picture with its description, as the stage shows it. */
export interface StagePicture {
  src: string;
  alt: string;
}

/** One service in the page's language, for a page's own stage: what the stage, its card and its thumbnail show. */
export interface StageItem {
  anchor: string;
  title: string;
  short: string;
  promise: string;
  points: string[];
  /** Its scene, unless the page draws the service (its `visual`). */
  scene?: StagePicture & { blur: Blur };
  work?: StagePicture;
}

/** The services of a page with its own stage, in the menu's order, with their copy in the page's language. */
export function stageItems(specialty: Specialty, stories: SpecialtyPage["stories"], copy: SpecialtyCopy["services"], locale: Locale): StageItem[] {
  return stories.map(({ anchor, stage }) => {
    const text = copy.stories[anchor];
    const title = specialty.services.find((s) => s.anchor === anchor)?.title[locale] ?? anchor;
    const scene = stage && { src: stage.scene, alt: text.scene ?? "", blur: stage.blur };
    const work = stage?.work ? { src: stage.work, alt: text.work ?? "" } : undefined;
    return { anchor, title, short: text.short ?? title, promise: text.promise, points: text.points, scene, work };
  });
}

/** One service's own section: its full explanation, and its scene's steps and description. */
export interface ServiceDetail {
  /** The service's name, where the title is a sentence about it. */
  name?: string;
  title: string;
  what: string;
  /** What the client receives. */
  gets: string[];
  /** Who it is for; the websites list their kinds instead, in `words`. */
  who?: string;
  /** The section's own button label, where it differs from the page's. */
  request?: string;
  /** The scene's steps, as their buttons name them. */
  steps: string[];
  /** What happens in the scene, for those who can't see it. */
  alt: string;
  /** The words only this section's scene writes. */
  words: Record<string, string>;
}

/** The copy of a page's service sections: the headings they share, and each service's own by its anchor. */
export interface ServiceDetails {
  labels: { gets: string; who: string; request: string };
  sections: Record<string, ServiceDetail>;
}

/** A page's copy in one language: `specialtyPages.<slug>` in the messages. */
export interface SpecialtyCopy {
  meta: { title: string; description: string };
  hero: {
    /** What the page does for the visitor, in one line under the title (PR & Influencers, D331). */
    promise?: string;
    lead: string;
    /** The quote button, in the hero and the close. */
    quote: string;
    /** The button down to the services, or to their list where there is one. */
    browse: string;
    /** Every service with a section on the page, by its anchor and its short name (Websites & Apps, D329). */
    list?: { title: string; links: { anchor: string; name: string }[] };
    /** The film's lines, shown one after another (the film kind's CSS times them); the last one stays, or the first for `product-screens`. */
    captions: string[];
    /** The words a drawn scene writes, by key. */
    scene?: Record<string, string>;
  };
  way: { title: string; steps: { title: string; text: string }[] };
  services: {
    title: string;
    lead: string;
    stories: Record<string, StoryCopy>;
    /** The words the stage's opening scene writes, by key, with `alt` telling what happens in it. */
    scene?: Record<string, string>;
    /** The services' own sections under the stage, where the page has them (Websites & Apps, D325). */
    details?: ServiceDetails;
  };
  faq: { title: string; items: { question: string; answer: string }[] };
  close: { title: string; lead: string };
}

/** The specialty pages built so far; the others are added as data when they are built. */
const pages: SpecialtyPage[] = [eventsHospitality, marketingBrand, softwareDigital, creativeProduction, prInfluencers, printGifts];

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
