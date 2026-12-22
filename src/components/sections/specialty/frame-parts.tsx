/** The pieces every frame picture shares, the general kinds and each page's own kinds alike. */
import Image from "next/image";
import type { CSSProperties } from "react";
import type { CaptionedPhoto } from "@/content/specialty-pages";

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
