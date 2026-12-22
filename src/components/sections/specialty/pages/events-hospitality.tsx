/** The frame pictures only Events & Hospitality shows, handed to the template by its route. */
import "./events-hospitality.css";
import Image from "next/image";
import type { CaptionedPhoto } from "@/content/specialty-pages";
import { FRAME_SIZES, type PageKinds } from "../frame-parts";

/** The level meter's bars: each its own speed and offset, so they never move together. */
const METER = Array.from({ length: 14 }, (_, i) => ({ animationDelay: `${(-0.17 * i).toFixed(2)}s`, animationDuration: `${0.8 + 0.22 * (i % 4)}s` }));

/** A dimmed photo under three sweeping stage lights, with a level meter and its caption. */
function Beams({ photo }: { photo: CaptionedPhoto }) {
  return (
    <div className="sp-v sp-v-beams">
      <Image src={photo.src} alt={photo.caption} fill sizes={FRAME_SIZES} className="object-cover" />
      <i className="sp-beam" aria-hidden="true" />
      <i className="sp-beam" aria-hidden="true" />
      <i className="sp-beam" aria-hidden="true" />
      <div className="sp-meter" aria-hidden="true">
        {METER.map((style, i) => (
          <span key={i} style={style} />
        ))}
      </div>
      <span className="sp-v-tag" aria-hidden="true">
        {photo.caption}
      </span>
    </div>
  );
}

/** Events & Hospitality's own kinds, for its route. */
export const kinds: PageKinds = {
  Visual: ({ visual }) => (visual.kind === "beams" ? <Beams photo={visual.photo} /> : null),
};
