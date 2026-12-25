/**
 * Branding, in a section of its own: the picture on two thirds of the screen, the words in a column
 * beside it. The logo is drawn and chosen, the colours, lettering and tone of voice fall into place,
 * then a Dubai street wears the identity.
 */
import { SceneSteps, STEP_MS } from "@/components/ui/scene-steps";
import { nth } from "../frame-parts";
import { Sign } from "../scene-parts";
import { RequestButton, ServiceGets, ServiceIntro, ServiceSection, ServiceWho, type ServiceSectionProps } from "../service-section";
import { Mark } from "./marketing-brand-parts";
import { BrandStreet } from "./marketing-brand-pictures";
import "./marketing-brand-identity.css";

export function IdentitySection({ detail, labels, requestHref }: ServiceSectionProps) {
  const { words } = detail;
  return (
    <ServiceSection anchor="branding" className="bi">
      <div className="svc-board pk mk mk-side bi-board">
        <ServiceIntro anchor="branding" detail={detail} />
        <SceneSteps steps={detail.steps} lines={[words.line1, words.line2, words.line3]} alt={detail.alt} example={words.example} firstMs={STEP_MS} className="pk-scene bi-scene">
          <div className="pk-view bi-table">
            <div className="pk-art">
              <div className="bi-sheet bi-logo">
                <div className="bi-grid">
                  <Mark />
                </div>
                <div className="bi-options">
                  <span style={nth(0)}>
                    <Mark />
                    <i>
                      <Sign name="check" />
                    </i>
                  </span>
                  <span style={nth(1)} className="bi-ink">
                    <Mark />
                  </span>
                  <span style={nth(2)}>
                    <svg viewBox="0 0 100 100" className="mk-mark" fill="none" stroke="#2e2017" strokeWidth={9}>
                      <circle cx={50} cy={50} r={34} />
                      <path d="M30 62l20-26 20 26" />
                    </svg>
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="pk-view bi-table">
            <div className="pk-art">
              <div className="bi-sheet bi-look">
                <div className="bi-colors">
                  {[words.color1, words.color2, words.color3, words.color4].map((color, i) => (
                    <span key={color} style={nth(i)}>
                      {color}
                    </span>
                  ))}
                </div>
                <div className="bi-lockup">
                  <Mark />
                  <b>{words.brand}</b>
                </div>
                <div className="bi-voice">
                  <p>
                    <b>{words.letters}</b>
                    {words.typeface}
                  </p>
                  <p>
                    {words.voice}
                    <strong>{words.tone}</strong>
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="pk-view bi-applied">
            <BrandStreet brand={words.brand} sizes="(min-width: 1200px) 1100px, 100vw" />
          </div>
        </SceneSteps>
        <ServiceGets detail={detail} heading={labels.gets} className="svc-half" />
        <ServiceWho detail={detail} heading={labels.who} className="svc-half" />
        <RequestButton label={detail.request ?? labels.request} href={requestHref} />
      </div>
    </ServiceSection>
  );
}
