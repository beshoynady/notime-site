/**
 * AI content, in a section of its own: the picture fills the section and the words sit on a card over
 * it. A perfume bottle stands on a plain table beside the client's request; dunes and giant flowers
 * grow around the same bottle, in three versions of which one is chosen; then it moves and is an ad.
 */
import Image from "next/image";
import type { CSSProperties } from "react";
import { SceneSteps, STEP_MS } from "@/components/ui/scene-steps";
import { PERFUME_PHOTOS } from "@/content/specialty-pages/creative-production";
import { cn } from "@/lib/cn";
import { nth } from "../frame-parts";
import { Photo, Sign } from "../scene-parts";
import { RequestButton, ServiceGets, ServiceIntro, ServiceSection, ServiceWho, type ServiceSectionProps } from "../service-section";
import "./creative-production-ai.css";

type Flower = keyof typeof PERFUME_PHOTOS.flowers;

/** A flower's place in the world's own pixels: from the end edge, from the top, and its width. */
type Place = [flower: Flower, end: number, top: number, width: number];

/** The chosen world's flowers, the ones behind the bottle first. */
const BEHIND: Place[] = [
  ["pink", -60, 100, 220],
  ["coral", 470, 430, 250],
  ["blue", 690, 60, 190],
  ["orange", 690, 400, 190],
];
const IN_FRONT: Place[] = [
  ["peony", 50, 250, 290],
  ["orange", 520, 205, 270],
];

/** The two directions the client leaves. */
const EVENING: Place[] = [
  ["blue", 30, 320, 320],
  ["blue", 480, 270, 340],
  ["peony", 250, 440, 270],
];
const ROSE: Place[] = [
  ["pink", 0, 70, 400],
  ["coral", 480, 280, 400],
  ["pink", 190, 450, 300],
];

/** Flowers at their places; `first` is where their order of appearance starts. */
const Flowers = ({ places, first = 0 }: { places: Place[]; first?: number }) =>
  places.map(([name, end, top, width], i) => {
    const { src, ratio } = PERFUME_PHOTOS.flowers[name];
    const place = { "--end": end, "--top": top, "--width": width, aspectRatio: ratio, ...nth(first + i) } as CSSProperties;
    return (
      <span key={i} className="ac-flower" style={place}>
        <Image src={src} alt="" fill sizes="(min-width: 768px) 420px, 280px" />
      </span>
    );
  });

/** The bottle alone, where it stands in the world. */
const Bottle = () => <Image src={PERFUME_PHOTOS.bottle} alt="" width={244} height={379} sizes="400px" className="ac-bottle" />;

/** The bottle among dunes of flowers, `--wk` being one of its pixels on screen. */
function World({ className }: { className?: string }) {
  const sizes = "(min-width: 1200px) 100vw, 1000px";
  return (
    <div className={cn("ac-world", className)}>
      <Photo photo={PERFUME_PHOTOS.dunes} sizes={sizes} />
      <Flowers places={BEHIND} />
      <Photo photo={PERFUME_PHOTOS.onDune} sizes={sizes} />
      <Flowers places={IN_FRONT} first={BEHIND.length} />
    </div>
  );
}

export function AiSection({ detail, labels, requestHref }: ServiceSectionProps) {
  const { words } = detail;
  return (
    <ServiceSection anchor="ai-content" className="ac">
      <div className="svc-board pk vp ac-board">
        <ServiceIntro anchor="ai-content" detail={detail} />
        <SceneSteps
          steps={detail.steps}
          lines={[words.line1, words.line2, words.line3]}
          alt={detail.alt}
          example={words.example}
          firstMs={STEP_MS}
          className="pk-scene vp-wide ac-scene"
        >
          <div className="ac-stage">
            <World className="ac-whole" />
            <div className="ac-world ac-plain">
              <Bottle />
            </div>
          </div>
          <div className="ac-over ac-asked">
            <p>
              {words.yours}
              <b>{words.request}</b>
            </p>
          </div>
          <div className="ac-over ac-choices">
            {[
              <World key="dunes" />,
              <div key="evening" className="ac-world ac-evening">
                <Flowers places={EVENING.slice(0, 2)} />
                <Bottle />
                <Flowers places={EVENING.slice(2)} />
              </div>,
              <div key="rose" className="ac-world ac-rose">
                <Flowers places={ROSE.slice(0, 2)} />
                <Bottle />
                <Flowers places={ROSE.slice(2)} />
              </div>,
            ].map((version, i) => (
              <div key={i} style={nth(i)}>
                {version}
                {i === 0 && (
                  <i className="vp-tick">
                    <Sign name="check" />
                  </i>
                )}
              </div>
            ))}
          </div>
          <div className="ac-over ac-ad">
            <div className="pk-phone">
              <World />
              <b>{words.slogan}</b>
              <span>{words.discover}</span>
            </div>
          </div>
        </SceneSteps>
        <ServiceGets detail={detail} heading={labels.gets} className="svc-half" />
        <ServiceWho detail={detail} heading={labels.who} className="svc-half" />
        <RequestButton label={detail.request ?? labels.request} href={requestHref} />
      </div>
    </ServiceSection>
  );
}
