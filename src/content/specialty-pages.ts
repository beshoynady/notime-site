/**
 * What each specialty page shows, beyond the name and services in `specialties.ts`: the hero
 * film's media, and one story per service with the picture in its frame. One template renders
 * every page from this structure and the page's copy, so a new page is data and copy only.
 * The copy (meta, hero, "the way", each service's promise, points, captions and note, the
 * questions and the close) is in `src/messages/<locale>/specialties/<slug>.json`, under
 * `specialtyPages.<slug>`, in the `SpecialtyCopy` shape below. CMS-ready: plain fields, read
 * through the getters below.
 */
import type { SpecialtySlug } from "./specialties";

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
 */
export type FrameVisual =
  | { kind: "video-inset"; video: string; poster: string; inset: CaptionedPhoto }
  | { kind: "stack"; photos: CaptionedPhoto[] }
  | { kind: "push-in"; src: string }
  | { kind: "crossfade"; main: string[]; side: [string, string] }
  | { kind: "reel"; photos: string[] }
  | { kind: "beams"; photo: CaptionedPhoto };

/** One service in the pinned story. */
interface ServiceStory {
  /** Matches the service's `anchor` in `specialties.ts` (the section id the menus link to) and its key in the copy. */
  anchor: string;
  visual: FrameVisual;
}

/**
 * The hero's film: a clip that plays once when it comes into view and holds its last frame, while
 * the captions (in the copy) take turns over it; the replay button starts it again.
 */
interface FilmData {
  video: string;
  poster: string;
}

export interface SpecialtyPage {
  slug: SpecialtySlug;
  film: FilmData;
  stories: ServiceStory[];
}

/** One service's copy, keyed by its anchor. */
export interface StoryCopy {
  promise: string;
  points: string[];
  /** The captions of the frame's photos, by the keys the photos give. */
  captions?: Record<string, string>;
  /** A quiet line under the points (on Events: the hospitality photos are real occasions). */
  note?: string;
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
    /** The film's lines, shown one after another (specialty.css times them); the last one stays. */
    captions: string[];
  };
  way: { title: string; steps: { title: string; text: string }[] };
  services: { title: string; lead: string; stories: Record<string, StoryCopy> };
  faq: { title: string; items: { question: string; answer: string }[] };
  close: { title: string; lead: string };
}

/** A real photo from NO TIME's own work, in its project folder. */
const work = (project: string, n: number) => `/images/work/${project}/${project}-${n}.webp`;

const events: SpecialtyPage = {
  slug: "events-hospitality",
  // Google Flow footage (D202): mood imagery, not a NO TIME project, so it carries no tag.
  film: { video: "/video/ai/ev-01-hall.webm", poster: "/images/ai/ev-01-hall.webp" },
  stories: [
    {
      anchor: "conferences",
      visual: {
        kind: "video-inset",
        // Flow footage of a hall filling (D202); the inset is a real award night.
        video: "/video/ai/ev-02-conference.webm",
        poster: "/images/ai/ev-02-conference.webp",
        inset: { src: work("uae-pro-league", 2), caption: "awardNight" },
      },
    },
    {
      anchor: "exhibitions",
      visual: {
        kind: "stack",
        photos: [
          { src: work("egyptair-pavilion", 1), caption: "airshow" },
          { src: work("smith-gulf", 1), caption: "screens" },
          { src: work("sandoz", 1), caption: "display" },
        ],
      },
    },
    // A Flow still of the reveal (D202).
    { anchor: "launches", visual: { kind: "push-in", src: "/images/ai/ev-03-launch.webp" } },
    {
      anchor: "celebrations",
      visual: {
        kind: "crossfade",
        main: [work("private-celebrations", 3), work("private-celebrations", 5), work("private-celebrations", 2)],
        side: [work("private-celebrations", 9), work("catering", 6)],
      },
    },
    {
      anchor: "hospitality",
      visual: {
        kind: "reel",
        photos: [work("heritage", 3), work("catering", 13), work("heritage", 4), work("catering", 4), work("heritage", 5), work("catering", 12), work("heritage", 2)],
      },
    },
    { anchor: "stage", visual: { kind: "beams", photo: { src: work("private-celebrations", 8), caption: "rigging" } } },
  ],
};

/** The specialty pages built so far; the other five are added as data when they are built. */
const pages: SpecialtyPage[] = [events];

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
