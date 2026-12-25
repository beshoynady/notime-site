/**
 * Content strategy, in a section of its own: a tree under a centred heading. One idea with its three
 * messages grows three branches, a piece for each platform, then each piece shows its other language.
 */
import { SceneSteps, STEP_MS } from "@/components/ui/scene-steps";
import { VIDEO_FRAME } from "@/content/specialty-pages/marketing-brand";
import { nth } from "../frame-parts";
import { Photo, Platform, Sign, type PlatformName } from "../scene-parts";
import { RequestButton, ServiceGets, ServiceIntro, ServiceSection, ServiceWho, type ServiceSectionProps } from "../service-section";
import { Shoe } from "./marketing-brand-parts";
import "./marketing-brand-content.css";

const PLATFORMS: PlatformName[] = ["instagram", "tiktok", "website"];

export function ContentSection({ detail, labels, requestHref }: ServiceSectionProps) {
  const { words } = detail;
  /** Each piece's picture: a video's first frame, the shoe under a question, and an article. */
  const pictures = [
    <>
      <Photo photo={VIDEO_FRAME} sizes="200px" />
      <i>
        <Sign name="play" />
      </i>
    </>,
    <>
      <Shoe />
      <b>{words.ask}</b>
    </>,
    <>
      <Shoe />
      <u />
    </>,
  ];
  return (
    <ServiceSection anchor="content-strategy" className="cs">
      <div className="svc-board svc-bare pk mk cs-board">
        <ServiceIntro anchor="content-strategy" detail={detail} />
        <SceneSteps steps={detail.steps} lines={[words.line1, words.line2, words.line3]} alt={detail.alt} firstMs={STEP_MS} className="pk-scene cs-scene">
          <div className="pk-art">
            <svg viewBox="0 0 1366 318" className="cs-branches" aria-hidden="true">
              {["M683 100C683 150 246 90 246 146", "M683 100V146", "M683 100C683 150 1120 90 1120 146"].map((d, i) => (
                <path key={d} d={d} pathLength={100} style={nth(i)} />
              ))}
            </svg>
            <div className="cs-idea">
              <Shoe />
              <p>
                {words.label}
                <b>{words.idea}</b>
              </p>
            </div>
            {[words.message1, words.message2, words.message3].map((message, i) => (
              <p key={message} className="cs-message mk-card" style={nth(i)}>
                {message}
              </p>
            ))}
            {PLATFORMS.map((platform, i) => (
              <div key={platform} className="cs-piece mk-card" style={nth(i)}>
                <div className={`cs-picture cs-${platform}`}>{pictures[i]}</div>
                <div className="cs-words">
                  <span>
                    <Platform name={platform} />
                    {words[`kind${i + 1}`]}
                  </span>
                  <b>{words[`title${i + 1}`]}</b>
                  <em dir="auto">{words[`other${i + 1}`]}</em>
                </div>
              </div>
            ))}
          </div>
        </SceneSteps>
        <ServiceGets detail={detail} heading={labels.gets} className="svc-half" />
        <ServiceWho detail={detail} heading={labels.who} className="svc-half" />
        <RequestButton label={detail.request ?? labels.request} href={requestHref} />
      </div>
    </ServiceSection>
  );
}
