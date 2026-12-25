/**
 * Video, in a section of its own: three wide frames film one wedding over an editing strip. The best
 * shots drop onto the strip and their colours warm, then the video stands in the sizes it is posted
 * in, beside two of NO TIME's own reels, the only pictures here marked as our work.
 */
import Image from "next/image";
import { SceneSteps, STEP_MS } from "@/components/ui/scene-steps";
import { OUR_REELS, WEDDING_PHOTOS } from "@/content/specialty-pages/creative-production";
import { nth } from "../frame-parts";
import { Photo, Sign } from "../scene-parts";
import { RequestButton, ServiceGets, ServiceIntro, ServiceSection, ServiceWho, type ServiceSectionProps } from "../service-section";
import "./creative-production-video.css";

/** The shots on the strip: which frame each comes from, and its length. */
const CLIPS = [
  { shot: 0, length: 1.1 },
  { shot: 1, length: 0.8 },
  { shot: 2, length: 1.2 },
  { shot: 0, length: 0.7 },
  { shot: 1, length: 1.1 },
  { shot: 2, length: 1.1 },
];

/** The sound under the shots: a row of bars, always the same, as one path. */
const SOUND = Array.from({ length: 176 }, (_, i) => {
  const half = 1.5 + (Math.abs(((i * 37) % 23) - 11) / 11) * 5;
  return `M${i * 7 + 2} ${7 - half}V${7 + half}`;
}).join("");

export function VideoSection({ detail, labels, requestHref }: ServiceSectionProps) {
  const { words } = detail;
  const { frames, reel } = WEDDING_PHOTOS;
  return (
    <ServiceSection anchor="video" className="vd">
      <div className="svc-board svc-bare pk sl vd-board">
        <ServiceIntro anchor="video" detail={detail} />
        <SceneSteps
          steps={detail.steps}
          lines={[words.line1, words.line2, words.line3]}
          alt={detail.alt}
          example={words.example}
          firstMs={STEP_MS}
          className="pk-scene sl-row vd-scene"
        >
          <div className="pk-art vd-cut">
            {frames.map((frame, i) => (
              <div key={frame.src} className="vd-frame" style={nth(i)}>
                <Photo photo={frame} sizes="(min-width: 1200px) 560px, 360px" />
                <i />
                <span dir="ltr">REC</span>
              </div>
            ))}
            <div className="vd-strip">
              <div className="vd-clips">
                {CLIPS.map(({ shot, length }, i) => (
                  <div key={i} style={{ ...nth(i), flexGrow: length }}>
                    <Photo photo={frames[shot]} sizes="240px" />
                  </div>
                ))}
              </div>
              <svg viewBox="0 0 1232 14" preserveAspectRatio="none" aria-hidden="true">
                <path d={SOUND} />
              </svg>
              <div className="vd-head" />
            </div>
          </div>
          <div className="pk-art vd-sizes">
            <div className="vd-tall">
              <div className="pk-phone">
                <Photo photo={reel} sizes="240px" />
                <p>
                  <b>{words.title}</b>
                  {words.subtitle}
                </p>
                <u />
              </div>
              <p>{words.tall}</p>
            </div>
            <div className="vd-wide" style={nth(1)}>
              <div>
                <Photo photo={frames[0]} sizes="(min-width: 1200px) 560px, 200px" />
                <Sign name="play" />
              </div>
              <p>
                {words.wide} <span>{words.wideMore}</span>
              </p>
            </div>
            <div className="vd-square" style={nth(2)}>
              <div>
                <Photo photo={frames[1]} sizes="(min-width: 1200px) 480px, 240px" />
                <Sign name="play" />
              </div>
              <p>{words.square}</p>
            </div>
            <div className="vd-ours" style={nth(3)}>
              <div>
                {OUR_REELS.map(({ poster }) => (
                  <Image key={poster} src={poster} alt="" width={540} height={960} sizes="180px" />
                ))}
              </div>
              <p>{words.ours}</p>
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
