/**
 * The opening scene of Visual Production's stage (14.6s, timed in creative-production-scene-play.css). A
 * wedding entrance fills the stage; it settles into the player, a vertical camera frame closes on the
 * couple and shoots: the frame freezes and drops onto the timeline as a clip. The same with a
 * celebration and a café. The playhead runs along the three clips, the cut plays, and it becomes the
 * finished reel on a phone. Then the phone leaves and the services stay. To screen readers it is one
 * picture, described by `alt`.
 */
import Image from "next/image";
import type { CSSProperties } from "react";
import { nth } from "../frame-parts";

/** A point of a photo (0 to 1 from its left and top), as the variables its box is placed by. */
export const focus = (x: number, y: number) => ({ "--fx": x, "--fy": y }) as CSSProperties;

/** The couple in the wedding photo, as the video service shows it (the scene ends on that picture). */
export const WEDDING = focus(0.5, 0.53);

/** The three moments: the photo, the point the camera frames in it, and the vertical frame it takes there. */
const SHOTS = [
  { photo: "/images/ai/pv-wedding-film.webp", at: focus(0.501, 0.58), frame: "/images/ai/pv-frame-wedding.webp" },
  { photo: "/images/ai/pv-event-film.webp", at: focus(0.475, 0.41), frame: "/images/ai/pv-frame-event.webp" },
  { photo: "/images/ai/pv-reel.webp", at: focus(0.685, 0.725), frame: "/images/ai/pv-frame-drink.webp" },
];

/** The photos are pushed in: up to twice the player's width. */
const SHOT_SIZES = "(min-width: 1024px) 100vw, 200vw";

/** One of the camera's vertical frames, as it was taken. */
function Frame({ src }: { src: string }) {
  return <Image src={src} alt="" width={432} height={768} unoptimized loading="eager" />;
}

export function Opening({ alt, blur }: { alt: string; blur: string }) {
  return (
    <div className="vo" role="img" aria-label={alt}>
      {/* The player during the scene: the three moments, then the wedding out of focus behind the reel. */}
      <div className="vo-view">
        {SHOTS.map(({ photo, at }, n) => (
          <div key={photo} className={`vo-shot vo-shot-${n}`} style={{ ...at, ...nth(n) }}>
            <div className="vo-photo" style={n === 0 ? { backgroundImage: `url("${blur}")` } : undefined}>
              <Image src={photo} alt="" fill sizes={SHOT_SIZES} className="ve-pic" />
            </div>
            <div className="vo-camera">
              <i />
              <i />
              <i />
              <i />
              <b />
              <em />
            </div>
          </div>
        ))}
        <div className="vo-soft">
          <div className="ve-photo" style={{ ...WEDDING, backgroundImage: `url("/images/ai/pv-wedding-soft.webp")` }} />
        </div>
        <i className="vo-flash" />
      </div>

      {/* The timeline fills: each frame lands and its clip runs out from it. */}
      <div className="vo-track">
        {SHOTS.map(({ frame }, n) => (
          <i key={frame} style={{ ...nth(n), backgroundImage: `url("${frame}")` }} />
        ))}
        <div className="vo-run">
          <b />
        </div>
      </div>
      {SHOTS.map(({ frame, at }, n) => (
        <div key={frame} className="vo-frozen" style={{ ...at, ...nth(n) }}>
          <Frame src={frame} />
        </div>
      ))}

      {/* The cut, which becomes the reel on a phone. */}
      <div className="vo-phone">
        <i className="vo-body" />
        <div className="vo-reel">
          {SHOTS.map(({ frame }, n) => (
            <div key={frame} className={`vo-cut-${n}`}>
              <Frame src={frame} />
            </div>
          ))}
          <div className="vo-ui">
            <svg viewBox="0 0 24 54" fill="#fff" aria-hidden="true">
              <path d="M12 20.5C5 15.500 2 12 2 8a5.300 5.300 0 0 1 10-2.600A5.300 5.300 0 0 1 22 8c0 4-3 7.500-10 12.500Z" />
              <path d="M12 34c5.500 0 10 3.700 10 8.300s-4.500 8.200-10 8.200c-1 0-2-.1-3-.4L4 53l1.300-4.700C3.300 46.800 2 44.700 2 42.300 2 37.700 6.500 34 12 34Z" />
            </svg>
            <span>
              <i />
            </span>
          </div>
        </div>
      </div>
      {/* The scene ends with this mark. */}
      <i className="vo-end" data-scene-end />
    </div>
  );
}
