/**
 * The pictures inside the services' frames, one small component per kind of `FrameVisual` (see
 * `src/content/specialty-pages/`), so a page picks a kind in its data and never brings its own
 * markup. The kinds several pages can use are here; a kind only one page shows is in that page's
 * module in `pages/`, loaded with `next/dynamic` so its code and CSS reach only that page. Every
 * endless loop (stack, push-in, crossfade, reel, and the page kinds) pauses off screen and has a
 * pause button (D244); the looping video has its own (D228). Captions double as the photos' alt text,
 * so the visible caption is hidden from screen readers to be read once.
 */
import dynamic from "next/dynamic";
import Image from "next/image";
import type { CSSProperties } from "react";
import { InViewVideo } from "@/components/ui/in-view-video";
import { LoopToggle } from "@/components/ui/loop-toggle";
import type { CaptionedPhoto, FrameVisual } from "@/content/specialty-pages";
import { Captioned, FRAME_SIZES } from "./frame-parts";

/** Events & Hospitality's own kinds. */
const Beams = dynamic(() => import("./pages/events-hospitality").then((page) => page.Beams));

/** Marketing & Social Media's own kinds. */
const marketing = () => import("./pages/marketing-brand");
const BrandBoard = dynamic(() => marketing().then((page) => page.BrandBoard));
const SocialFan = dynamic(() => marketing().then((page) => page.SocialFan));
const Search = dynamic(() => marketing().then((page) => page.Search));
const Calendar = dynamic(() => marketing().then((page) => page.Calendar));
const Ad = dynamic(() => marketing().then((page) => page.Ad));

/** A looping video, with a real photo pinned to its lower corner. */
function VideoInset({ visual }: { visual: Extract<FrameVisual, { kind: "video-inset" }> }) {
  return (
    <div className="sp-v sp-v-inset">
      <InViewVideo src={visual.video} poster={visual.poster} toggleClassName="sp-v-btn" />
      <Captioned photo={visual.inset} sizes="(min-width: 1024px) 260px, 150px" className="sp-inset" />
    </div>
  );
}

/** Photos that take turns at the front of a tilted stack (12s round, mirrored in Arabic). */
function Stack({ photos }: { photos: CaptionedPhoto[] }) {
  const turn = 12 / photos.length;
  return (
    <div className="sp-v sp-v-stack">
      {/* The cards share one 3D space, so the one in front is drawn in front. */}
      <div className="sp-stack">
        {photos.map((photo, i) => (
          <Captioned key={photo.src} photo={photo} sizes="(min-width: 1024px) 440px, 270px" className="sp-stack-card" style={{ animationDelay: `${-turn * i}s` }} />
        ))}
      </div>
    </div>
  );
}

/** One still, pushing in slowly, with a band of light passing over it. */
function PushIn({ src }: { src: string }) {
  return (
    <div className="sp-v sp-v-push">
      <Image src={src} alt="" fill sizes={FRAME_SIZES} className="sp-kb object-cover" />
      <i className="sp-sweep" aria-hidden="true" />
    </div>
  );
}

/** A large photo crossfading through its set (5s each), beside two small ones. */
function Crossfade({ main, side }: { main: string[]; side: [string, string] }) {
  return (
    <div className="sp-v sp-v-cross">
      <div className="sp-cross-main">
        {main.map((src, i) => (
          <Image key={src} src={src} alt="" fill sizes="(min-width: 1024px) 310px, 55vw" className="object-cover" style={{ animationDelay: `${i * 5}s` }} />
        ))}
      </div>
      <div className="sp-cross-side">
        {side.map((src) => (
          <div key={src}>
            <Image src={src} alt="" fill sizes="(min-width: 1024px) 200px, 35vw" className="object-cover" />
          </div>
        ))}
      </div>
    </div>
  );
}

/** A strip of photos that scrolls by on its own (the other way in Arabic), and holds on hover. */
function Reel({ photos }: { photos: string[] }) {
  return (
    // The strip runs left to right in both languages; Arabic plays it in reverse.
    <div className="sp-v sp-v-reel" dir="ltr" aria-hidden="true">
      <div className="sp-reel-track">
        {[...photos, ...photos].map((src, i) => (
          <div key={i} className="sp-reel-photo">
            <Image src={src} alt="" fill sizes="(min-width: 1024px) 260px, 190px" className="object-cover" />
          </div>
        ))}
      </div>
    </div>
  );
}

/** The frame's picture for its kind; a drawn one takes its words from `screen`. */
function VisualByKind({ visual, screen = {} }: { visual: FrameVisual; screen?: Record<string, string> }) {
  switch (visual.kind) {
    case "video-inset":
      return <VideoInset visual={visual} />;
    case "stack":
      return <Stack photos={visual.photos} />;
    case "push-in":
      return <PushIn src={visual.src} />;
    case "crossfade":
      return <Crossfade main={visual.main} side={visual.side} />;
    case "reel":
      return <Reel photos={visual.photos} />;
    case "beams":
      return <Beams photo={visual.photo} />;
    case "brand-board":
      return <BrandBoard visual={visual} words={screen} />;
    case "social-fan":
      return <SocialFan visual={visual} words={screen} />;
    case "search":
      return <Search visual={visual} words={screen} />;
    case "calendar":
      return <Calendar visual={visual} words={screen} />;
    case "ad":
      return <Ad visual={visual} words={screen} />;
  }
}

/**
 * A service's frame: the champagne mat with its picture. Frames with endless CSS loops are a
 * `data-loop` section of their own, with the pause button in the picture's top end corner; the
 * story pauses the frames that are out of sight. `index` is the service's place: the frame sits
 * just before its text in the phone order (texts take the odd places, frames the even ones).
 * `titleId` names the frame after its service, so its pause button says which frame it stops.
 * `screen` holds the words of a drawn picture.
 */
export function ServiceFrame({ visual, screen, index, titleId }: { visual: FrameVisual; screen?: Record<string, string>; index: number; titleId: string }) {
  const loops = visual.kind !== "video-inset";
  return (
    <div className="sp-frame" role="group" aria-labelledby={titleId} data-story-frame data-loop={loops || undefined} style={{ "--o": index * 2 } as CSSProperties}>
      <VisualByKind visual={visual} screen={screen} />
      {loops && <LoopToggle className="sp-v-btn" />}
    </div>
  );
}
