/**
 * Choosing influencers, in a section of its own: a table with seven prints of content, never a face
 * (D178). A loupe passes over them, three move aside and four stay with the reason for each, then the
 * client ticks three.
 */
import { SceneSteps, STEP_MS } from "@/components/ui/scene-steps";
import { PRINT_PHOTOS } from "@/content/specialty-pages/pr-influencers";
import { nth } from "../frame-parts";
import { RequestButton, ServiceGets, ServiceIntro, ServiceSection, ServiceWho, type ServiceSectionProps } from "../service-section";
import { Photo, Sign } from "../scene-parts";
import "./pr-influencers-matching.css";

export function MatchingSection({ detail, labels, requestHref }: ServiceSectionProps) {
  const { words } = detail;
  const reasons = [words.why1, words.why2, words.why3, words.why4];
  return (
    <ServiceSection anchor="matching" className="mt">
      <div className="svc-board pk mt-board">
        <ServiceIntro anchor="matching" detail={detail} />
        <SceneSteps
          steps={detail.steps}
          lines={[words.line1, words.line2, words.line3]}
          alt={detail.alt}
          example={words.example}
          firstMs={STEP_MS}
          className="pk-scene pk-band mt-scene"
        >
          <div className="pk-art">
            {PRINT_PHOTOS.map((photo, i) => (
              <div key={photo.src} className="mt-print" style={nth(i)}>
                <Photo photo={photo} sizes="(min-width: 1200px) 260px, 220px" />
                <span>{words[`print${i + 1}`]}</span>
              </div>
            ))}
            {reasons.map((reason, i) => (
              <p key={reason} className="mt-why" style={nth(i)}>
                {reason}
                {/* the client's choice: the first three */}
                {i < 3 && (
                  <i>
                    <Sign name="check" />
                  </i>
                )}
              </p>
            ))}
            <small className="mt-aside">{words.aside}</small>
            <svg viewBox="0 0 190 190" className="mt-lens" fill="none" stroke="#2e2017" strokeLinecap="round">
              <path d="M112 112l58 58" strokeWidth={17} />
              <circle cx={68} cy={68} r={58} fill="#fff" fillOpacity={0.28} strokeWidth={9} />
              <path d="M36 58a36 36 0 0 1 24-24" stroke="#fff" strokeWidth={7} />
            </svg>
          </div>
        </SceneSteps>
        <ServiceGets detail={detail} heading={labels.gets} className="svc-half" />
        <ServiceWho detail={detail} heading={labels.who} className="svc-half" />
        <RequestButton label={detail.request ?? labels.request} href={requestHref} />
      </div>
    </ServiceSection>
  );
}
