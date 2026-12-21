/**
 * The pictures inside the services' frames, one small component per kind of `FrameVisual` (see
 * `specialty-pages.ts`), so a page picks a kind in its data and never brings its own markup. Every
 * endless loop here (stack, push-in, crossfade, reel, beams) pauses off screen and has a pause
 * button (D244); the looping video has its own (D228). Captions double as the photos' alt text,
 * so the visible caption is hidden from screen readers to be read once.
 */
import Image from "next/image";
import type { CSSProperties } from "react";
import { InViewVideo } from "@/components/ui/in-view-video";
import { LoopToggle } from "@/components/ui/loop-toggle";
import type { CaptionedPhoto, FrameVisual } from "@/content/specialty-pages";
import type { Locale } from "@/lib/locale";

/** The photo sizes a frame asks for: the 520px picture on desktop, the phone column below. */
const FRAME_SIZES = "(min-width: 1024px) 520px, (min-width: 768px) 616px, 92vw";

/** A captioned photo filling its box, with the caption as a pill in the corner. */
function Captioned({ photo, locale, sizes = FRAME_SIZES, className, style }: { photo: CaptionedPhoto; locale: Locale; sizes?: string; className?: string; style?: CSSProperties }) {
  return (
    <figure className={className} style={style}>
      <Image src={photo.src} alt={photo.caption[locale]} fill sizes={sizes} className="object-cover" />
      <figcaption aria-hidden="true">{photo.caption[locale]}</figcaption>
    </figure>
  );
}

/** A looping video, with a real photo pinned to its lower corner. */
function VideoInset({ visual, locale }: { visual: Extract<FrameVisual, { kind: "video-inset" }>; locale: Locale }) {
  return (
    <div className="sp-v sp-v-inset">
      <InViewVideo src={visual.video} poster={visual.poster} toggleClassName="sp-v-btn" />
      <Captioned photo={visual.inset} locale={locale} sizes="(min-width: 1024px) 260px, 150px" className="sp-inset" />
    </div>
  );
}

/** Photos that take turns at the front of a tilted stack (12s round, mirrored in Arabic). */
function Stack({ photos, locale }: { photos: CaptionedPhoto[]; locale: Locale }) {
  const turn = 12 / photos.length;
  return (
    <div className="sp-v sp-v-stack">
      {/* The cards share one 3D space, so the one in front is drawn in front. */}
      <div className="sp-stack">
        {photos.map((photo, i) => (
          <Captioned key={photo.src} photo={photo} locale={locale} sizes="(min-width: 1024px) 440px, 270px" className="sp-stack-card" style={{ animationDelay: `${-turn * i}s` }} />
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

/** The level meter's bars: each its own speed and offset, so they never move together. */
const METER = Array.from({ length: 14 }, (_, i) => ({ animationDelay: `${(-0.17 * i).toFixed(2)}s`, animationDuration: `${0.8 + 0.22 * (i % 4)}s` }));

/** A dimmed photo under three sweeping stage lights, with a level meter and its caption. */
function Beams({ photo, locale }: { photo: CaptionedPhoto; locale: Locale }) {
  return (
    <div className="sp-v sp-v-beams">
      <Image src={photo.src} alt={photo.caption[locale]} fill sizes={FRAME_SIZES} className="object-cover" />
      <i className="sp-beam" aria-hidden="true" />
      <i className="sp-beam" aria-hidden="true" />
      <i className="sp-beam" aria-hidden="true" />
      <div className="sp-meter" aria-hidden="true">
        {METER.map((style, i) => (
          <span key={i} style={style} />
        ))}
      </div>
      <span className="sp-v-tag" aria-hidden="true">
        {photo.caption[locale]}
      </span>
    </div>
  );
}

/** The frame's picture for its kind. */
function VisualByKind({ visual, locale }: { visual: FrameVisual; locale: Locale }) {
  switch (visual.kind) {
    case "video-inset":
      return <VideoInset visual={visual} locale={locale} />;
    case "stack":
      return <Stack photos={visual.photos} locale={locale} />;
    case "push-in":
      return <PushIn src={visual.src} />;
    case "crossfade":
      return <Crossfade main={visual.main} side={visual.side} />;
    case "reel":
      return <Reel photos={visual.photos} />;
    case "beams":
      return <Beams photo={visual.photo} locale={locale} />;
  }
}

/**
 * A service's frame: the champagne mat with its picture. Frames with endless CSS loops are a
 * `data-loop` section of their own, with the pause button in the picture's top end corner; the
 * story pauses the frames that are out of sight. `index` is the service's place: the frame sits
 * just before its text in the phone order (texts take the odd places, frames the even ones).
 * `titleId` names the frame after its service, so its pause button says which frame it stops.
 */
export function ServiceFrame({ visual, locale, index, titleId }: { visual: FrameVisual; locale: Locale; index: number; titleId: string }) {
  const loops = visual.kind !== "video-inset";
  return (
    <div className="sp-frame" role="group" aria-labelledby={titleId} data-story-frame data-loop={loops || undefined} style={{ "--o": index * 2 } as CSSProperties}>
      <VisualByKind visual={visual} locale={locale} />
      {loops && <LoopToggle className="sp-v-btn" />}
    </div>
  );
}
