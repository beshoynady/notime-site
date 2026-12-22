/**
 * What only Visual Production shows (D295): the hero's live-show scene, a living ground behind the
 * hero and "the way", and six frame pictures, each in two or three layers that move at different
 * depths (with the pointer on desktop, with the scroll on touch). Every picture but the showreel is
 * an example and says so; the showreel is NO TIME's own films, under "Our work". The pictures are
 * Flow stills (D202), cut into layers. Each frame is one picture to screen readers, described by
 * its `alt`; the film is decorative, as on every specialty page.
 */
import "./creative-production.css";
import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { DepthField } from "@/components/ui/depth-field";
import { ExampleTag } from "@/components/ui/example-tag";
import { LivingGround, type GroundObject } from "@/components/ui/living-ground";
import type { FilmData, FrameVisual, SCREEN_KEYS, ScreenWords } from "@/content/specialty-pages";
import { cn } from "@/lib/cn";
import { FRAME_SIZES, type PageKinds } from "../frame-parts";
import { ReelTrio } from "./creative-production-reels";

/** A kind's data from `FrameVisual`. */
type Visual<K extends FrameVisual["kind"]> = Extract<FrameVisual, { kind: K }>;

/** A drawn frame's props: its data and its words (`SCREEN_KEYS` lists them for its kind). */
type Drawn<K extends keyof typeof SCREEN_KEYS> = { visual: Visual<K>; words: ScreenWords<K> };

/** An index for a staggered animation, as the `--n` its CSS reads. */
const nth = (n: number) => ({ "--n": n }) as CSSProperties;

/** The film's sizes: the 760px film on desktop, the phone column below. */
const FILM_SIZES = "(min-width: 1024px) 1080px, 100vw";

/**
 * A layer at depth: it covers the picture and moves by up to `z` px with the pointer (or the scroll
 * on touch). It is a size container, so what sits in it is placed in the picture's own units.
 */
function Layer({ z, className, style, children }: { z: number; className?: string; style?: CSSProperties; children: ReactNode }) {
  return (
    <div className={cn("depth-layer pv-l", className)} style={{ "--z": z, ...style } as CSSProperties}>
      {children}
    </div>
  );
}

/** A picture filling its box. */
function Fill({ src, sizes = FRAME_SIZES, className }: { src: string; sizes?: string; className?: string }) {
  return <Image src={src} alt="" fill sizes={sizes} className={cn("object-cover", className)} />;
}

/** A cut-out object, at its own width. */
function Cutout({ src, className, sizes = "160px" }: { src: string; className?: string; sizes?: string }) {
  return <Image src={src} alt="" width={260} height={260} sizes={sizes} className={cn("pv-cut", className)} />;
}

/**
 * The hero's scene, a live production in layers: a clapperboard snaps shut, the hall lights up,
 * its big screen comes alive under sweeping beams, the camera crane rises into place in front,
 * and four objects burst out of the screen towards us, then float at their depths until paused.
 */
function LiveShow({ film }: { film: Extract<FilmData, { kind: "live-show" }> }) {
  return (
    <DepthField className="pv-show">
      <Layer z={3} className="pv-hall-l">
        <div className="pv-hall">
          <Fill src={film.hall} sizes={FILM_SIZES} />
          <div className="pv-screen">
            <div className="pv-screen-in">
              <Fill src={film.hall} sizes={FILM_SIZES} />
            </div>
            <i className="pv-glint" />
          </div>
          {[0, 1, 2].map((n) => (
            <i key={n} className="pv-beam" style={nth(n)} />
          ))}
        </div>
      </Layer>
      <i className="pv-dark" />
      {film.objects.map((o, i) => (
        <Layer key={o.name} z={6 + i * 2} className={`pv-o pv-o-${o.name}`}>
          <div className="pv-burst" style={nth(i)}>
            <div className="pv-float">
              <Cutout src={o.src} />
            </div>
          </div>
        </Layer>
      ))}
      <Layer z={14} className="pv-crane">
        <div className="pv-crane-rise">
          <div className="pv-crane-tilt" data-floats>
            <Image src={film.crane} alt="" width={1094} height={696} sizes="(min-width: 1024px) 620px, 300px" className="pv-cut" />
          </div>
        </div>
      </Layer>
      <div className="pv-clap">
        <Cutout src={film.clapper.body} />
        <Cutout src={film.clapper.arm} className="pv-clap-arm" />
      </div>
      {/* Times the scene: it ends when this mark's animation does (8s). */}
      <i className="pv-end" data-scene-end />
    </DepthField>
  );
}

/** I. An event through a camera's viewfinder, which moves and takes shots; each lands as a print in front. */
function Viewfinder({ visual, words }: Drawn<"viewfinder">) {
  return (
    <DepthField className="sp-v pv-v pv-vf" role="img" aria-label={words.alt}>
      <Layer z={3} className="pv-vf-back">
        <div className="pv-pan">
          <Fill src={visual.src} />
        </div>
      </Layer>
      <Layer z={7} className="pv-vf-ui">
        {["tl", "tr", "bl", "br"].map((c) => (
          <i key={c} className={`pv-corner pv-${c}`} />
        ))}
        <i className="pv-focus" />
        <b className="pv-rec lat">REC</b>
        <i className="pv-flash" />
      </Layer>
      <Layer z={13} className="pv-prints">
        {visual.prints.map((src, i) => (
          <figure key={src} className="pv-print" style={nth(i)}>
            <span>
              <Fill src={src} sizes="200px" />
            </span>
          </figure>
        ))}
      </Layer>
      <ExampleTag className="pv-ex" />
    </DepthField>
  );
}

/** II. NO TIME's own films: the showreel on a large screen, two vertical reels closer at its sides, one playing at a time. */
function Showreel({ visual, words }: Drawn<"showreel">) {
  return (
    <DepthField className="sp-v pv-v pv-sr" role="img" aria-label={words.alt}>
      <ReelTrio main={visual.main} reels={visual.reels} />
      <em className="pv-ex pv-ours">{words.ours}</em>
    </DepthField>
  );
}

/** III. A stage screen alive with drawn motion (shapes, a title, a chart), and three objects coming out of it. */
function StageScreen({ visual, words }: Drawn<"stage-screen">) {
  return (
    <DepthField className="sp-v pv-v pv-ss" role="img" aria-label={words.alt}>
      <Layer z={3} className="pv-ss-back">
        <div className="pv-push">
          <Fill src={visual.src} />
          <div className="pv-led">
            <i className="pv-wave pv-wave-a" />
            <i className="pv-wave pv-wave-b" />
            <div className="pv-led-t">
              <small>{words.title}</small>
              <strong>{words.brand}</strong>
            </div>
            <div className="pv-bars">
              {[0, 1, 2, 3, 4].map((n) => (
                <i key={n} style={nth(n)} />
              ))}
            </div>
          </div>
        </div>
      </Layer>
      {visual.objects.map((src, i) => (
        <Layer key={src} z={8 + i * 3} className={`pv-so pv-so-${i}`}>
          <div className="pv-emerge" style={nth(i)}>
            <Cutout src={src} sizes="120px" />
          </div>
        </Layer>
      ))}
      <ExampleTag className="pv-ex" />
    </DepthField>
  );
}

/** IV. A campaign picture with real depth (the bottle in front, the dunes drifting behind), reframed to three sizes. */
function Reframe({ visual, words }: Drawn<"reframe">) {
  const sizes = ["16:9", "1:1", "9:16"];
  return (
    <DepthField className="sp-v pv-v pv-rf" role="img" aria-label={words.alt}>
      <Layer z={3}>
        <div className="pv-push">
          <div className="pv-drift">
            <Fill src={visual.back} />
          </div>
        </div>
      </Layer>
      <Layer z={10}>
        <div className="pv-push">
          <Fill src={visual.front} />
        </div>
      </Layer>
      <div className="pv-crops">
        {sizes.map((size, i) => (
          <i key={size} className={`pv-crop pv-crop-${i}`}>
            <span className="lat">{size}</span>
          </i>
        ))}
      </div>
      <Layer z={14}>
        <div className="pv-dir">
          <b>{words.direction}</b>
          <small>{words.palette}</small>
          <span className="pv-sw">
            {[0, 1, 2, 3, 4].map((n) => (
              <i key={n} />
            ))}
          </span>
          <small>{words.sizes}</small>
          <span className="pv-sz lat">
            {sizes.map((size) => (
              <span key={size}>{size}</span>
            ))}
          </span>
        </div>
      </Layer>
      <ExampleTag className="pv-ex" />
    </DepthField>
  );
}

/** V. A stage building up in three layers: the line drawing, then the white model, then the lit stage. */
function BuildUp({ visual, words }: Drawn<"build-up">) {
  const steps = [words.drawing, words.model, words.build];
  return (
    <DepthField className="sp-v pv-v pv-bu" role="img" aria-label={words.alt}>
      {[visual.drawing, visual.model, visual.src].map((src, i) => (
        <Layer key={src} z={3 + i * 4} className="pv-bu-l">
          <Fill src={src} />
        </Layer>
      ))}
      <div className="pv-steps">
        {steps.map((step, i) => (
          <span key={step} style={nth(i)}>
            {step}
          </span>
        ))}
      </div>
      <ExampleTag className="pv-ex" />
    </DepthField>
  );
}

/** VI. The camera crane in front of the kit, at two depths, with each label pointing at its item (the camera on the crane). */
function Kit({ visual, words }: Drawn<"kit">) {
  const pin = (label: string, i: number) => (
    <span key={label} className={`pv-pin pv-pin-${i}`} style={nth(i)}>
      <i />
      <b>{label}</b>
    </span>
  );
  return (
    <DepthField className="sp-v pv-v pv-kit" role="img" aria-label={words.alt}>
      <Layer z={3}>
        <div className="pv-push">
          <Fill src={visual.src} />
          {[words.lenses, words.lighting, words.audio].map((label, i) => pin(label, i + 1))}
        </div>
      </Layer>
      <Layer z={12}>
        <Image src={visual.crane} alt="" width={1094} height={696} sizes="(min-width: 1024px) 320px, 220px" className="pv-cut pv-kit-crane" />
        {pin(words.cameras, 0)}
      </Layer>
      <ExampleTag className="pv-ex" />
    </DepthField>
  );
}

/** The objects that float far behind the hero and "the way", blurred and faint. */
const GROUND: GroundObject[] = [
  { src: "/images/ai/pv-11-play.webp", start: "44%", top: "12%", width: "9%", depth: 4, wideOnly: true },
  { src: "/images/ai/pv-11-sphere.webp", start: "4%", top: "64%", width: "7%", depth: 6 },
];

/** Visual Production's own kinds, for its route: the scene, the six layered frames and the living ground. */
// The copy is checked against SCREEN_KEYS by the tests, so its words can be typed by them.
export const kinds: PageKinds = {
  Visual({ visual, screen }) {
    switch (visual.kind) {
      case "viewfinder":
        return <Viewfinder visual={visual} words={screen as ScreenWords<"viewfinder">} />;
      case "showreel":
        return <Showreel visual={visual} words={screen as ScreenWords<"showreel">} />;
      case "stage-screen":
        return <StageScreen visual={visual} words={screen as ScreenWords<"stage-screen">} />;
      case "reframe":
        return <Reframe visual={visual} words={screen as ScreenWords<"reframe">} />;
      case "build-up":
        return <BuildUp visual={visual} words={screen as ScreenWords<"build-up">} />;
      case "kit":
        return <Kit visual={visual} words={screen as ScreenWords<"kit">} />;
      default:
        return null;
    }
  },
  Scene: ({ film }) => (film.kind === "live-show" ? <LiveShow film={film} /> : null),
  Ground: () => <LivingGround objects={GROUND} />,
};
