/**
 * Stand fabrication, in a section of its own: one long view travels sideways beside the words, from
 * the small model on a table, to the workshop that builds its parts, to the hall where they lock
 * together and the sign lights up.
 */
import { SceneSteps, STEP_MS } from "@/components/ui/scene-steps";
import { OUR_PIECES, STAND_PHOTOS } from "@/content/specialty-pages/production-print-gifts";
import { nth } from "../frame-parts";
import { Photo, Sign } from "../scene-parts";
import { RequestButton, ServiceGets, ServiceIntro, ServiceSection, ServiceWho, type ServiceSectionProps } from "../service-section";
import { Logo, OurPieces } from "./production-print-gifts-marks";
import { StandModel } from "./production-print-gifts-model";
import "./production-print-gifts-fabrication.css";

const SIZES = "(min-width: 1200px) 1100px, (min-width: 768px) 900px, 560px";

export function FabricationSection({ detail, labels, requestHref }: ServiceSectionProps) {
  const { words } = detail;
  return (
    <ServiceSection anchor="fabrication" className="fa">
      <div className="svc-board pk sl sl-side fa-board">
        <ServiceIntro anchor="fabrication" detail={detail} />
        <SceneSteps
          steps={detail.steps}
          lines={[words.line1, words.line2, words.line3]}
          alt={detail.alt}
          example={words.example}
          firstMs={STEP_MS}
          className="pk-scene sl-wide fa-scene"
        >
          <div className="fa-window">
            <div className="fa-view">
              <div className="fa-place fa-table">
                <StandModel name={words.logo} />
              </div>
              <div className="fa-place fa-shop">
                <Photo photo={STAND_PHOTOS.workshop} sizes={SIZES} />
                <i />
                {[words.cut, words.paint, words.light].map((part, i) => (
                  <b key={part} style={nth(i)}>
                    <Sign name="check" />
                    {part}
                  </b>
                ))}
              </div>
              <div className="fa-place fa-hall">
                {[0, 1, 2, 3].map((slice) => (
                  <div key={slice} style={nth(slice)}>
                    <Photo photo={STAND_PHOTOS.hall} sizes={SIZES} />
                  </div>
                ))}
                <span>
                  <Logo client="property" name={words.logo} />
                </span>
              </div>
            </div>
          </div>
        </SceneSteps>
        <ServiceGets detail={detail} heading={labels.gets} className="svc-half" />
        <ServiceWho detail={detail} heading={labels.who} className="svc-half" />
        <OurPieces photos={OUR_PIECES.fabrication} alt={words.oursAlt} label={words.ours} sizes="240px" />
        <RequestButton label={detail.request ?? labels.request} href={requestHref} />
      </div>
    </ServiceSection>
  );
}
