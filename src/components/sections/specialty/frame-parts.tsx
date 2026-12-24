/**
 * What the template and each page's own module share: the kinds a page hands in (`PageKinds`), the
 * services section's id, a services stage's props, and the pieces every frame picture uses.
 */
import Image from "next/image";
import type { ComponentType, CSSProperties, ReactNode } from "react";
import type { Blur, FilmData, FrameVisual, SCREEN_KEYS, ScreenWords, ServiceDetails, StageItem } from "@/content/specialty-pages";
import { cn } from "@/lib/cn";

/**
 * What a page's own module draws, handed to the template by the page's route: the frame pictures
 * of the kinds only it shows, and its hero scene. Only that route imports the module, so no other
 * page downloads its code or its CSS (Next collects a route's CSS from what it imports).
 */
export interface PageKinds {
  /** Draws a frame of one of the page's own kinds, with the words of a drawn screen. */
  Visual?: ComponentType<{ visual: FrameVisual; screen: Record<string, string> }>;
  /** Draws the hero's scene for a drawn film, with its words. */
  Scene?: ComponentType<{ film: FilmData; words: Record<string, string> }>;
  /** The page's own services layout (`specialty-layouts.md`). */
  Services: ComponentType<StageProps>;
  /** The services' own sections under the stage, for a page whose copy has them (`services.details`). */
  Details?: ComponentType<DetailsProps>;
  /** The heading and the stage share one screen from 1024px (`.sp-one`), the stage in a `.stg-fit` box. */
  oneScreen?: boolean;
}

/** The id of the services section (the hero's "See the six services" button jumps to it). */
export const SERVICES_ID = "services";

/** What the services' own sections receive: their copy, and the request's address (Contact with the specialty chosen). */
export interface DetailsProps {
  details: ServiceDetails;
  requestHref: string;
}

/** What a page's own services stage receives (the template draws the section and its heading). */
export interface StageProps {
  items: StageItem[];
  /** The page's drawn pictures by service anchor (`PageKinds.Visual`), for a stage that shows them. */
  visuals: Record<string, ReactNode>;
  /** The words of the stage's opening scene (the copy's `services.scene`). */
  words: Record<string, string>;
  /** The anchors of the services with a section of their own under the stage, where their details are. */
  sections: string[];
  /** The request button: the page's quote label, to Contact with the specialty chosen. */
  request: { href: string; label: string };
  labels: { services: string; details: string; ourWork: string; replay: string };
}

/** A kind's data from `FrameVisual`. */
export type Visual<K extends FrameVisual["kind"]> = Extract<FrameVisual, { kind: K }>;

/** A drawn frame's props: its data and its words (`SCREEN_KEYS` lists them for its kind). */
export type Drawn<K extends keyof typeof SCREEN_KEYS> = { visual: Visual<K>; words: ScreenWords<K> };

/** An index for a staggered animation, as the `--n` its CSS reads. */
export const nth = (n: number) => ({ "--n": n }) as CSSProperties;

/** The sizes a hero film's photo asks for: the 760px film on desktop (pushed in to about 810px), the phone column below. */
export const FILM_SIZES = "(min-width: 1024px) 830px, 100vw";

/** The photo sizes a frame asks for: the 520px picture on desktop, the phone column below. */
export const FRAME_SIZES = "(min-width: 1024px) 520px, (min-width: 768px) 616px, 92vw";

/**
 * A picture filling its box; `eager` for a hero's, which is on screen at once (its title stays the
 * LCP), with a `blur` copy shown until it loads.
 */
export function Fill({ src, sizes = FRAME_SIZES, eager, blur }: { src: string; sizes?: string; eager?: boolean; blur?: Blur }) {
  return <Image src={src} alt="" fill sizes={sizes} loading={eager ? "eager" : undefined} placeholder={blur} className="object-cover" />;
}

/** A cut-out object (`.sp-cut`), at its box's width. */
export function Cutout({ src, className, sizes = "160px" }: { src: string; className?: string; sizes?: string }) {
  return <Image src={src} alt="" width={260} height={260} sizes={sizes} className={cn("sp-cut", className)} />;
}
