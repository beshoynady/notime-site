/** The pieces every frame picture shares, the general kinds and each page's own kinds alike. */
import Image from "next/image";
import type { ComponentType, CSSProperties } from "react";
import type { CaptionedPhoto, FilmData, FrameVisual } from "@/content/specialty-pages";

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
  /** A living ground behind the hero and "the way" (D295), in place of the still contour lines. */
  Ground?: ComponentType;
}

/** The photo sizes a frame asks for: the 520px picture on desktop, the phone column below. */
export const FRAME_SIZES = "(min-width: 1024px) 520px, (min-width: 768px) 616px, 92vw";

/** A captioned photo filling its box, with the caption as a pill in the corner. */
export function Captioned({ photo, sizes = FRAME_SIZES, className, style }: { photo: CaptionedPhoto; sizes?: string; className?: string; style?: CSSProperties }) {
  return (
    <figure className={className} style={style}>
      <Image src={photo.src} alt={photo.caption} fill sizes={sizes} className="object-cover" />
      <figcaption aria-hidden="true">{photo.caption}</figcaption>
    </figure>
  );
}
