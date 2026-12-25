/**
 * Sets and stages, in a section of its own: the page is one floor, where the drawing, the model and
 * the built stage rise at the same place, each covering the last from the ground up.
 */
import { SceneSteps, STEP_MS } from "@/components/ui/scene-steps";
import { STAGE_PHOTOS } from "@/content/specialty-pages/creative-production";
import { nth } from "../frame-parts";
import { Photo } from "../scene-parts";
import { RequestButton, ServiceGets, ServiceIntro, ServiceSection, ServiceWho, type ServiceSectionProps } from "../service-section";
import "./creative-production-sets.css";

const SIZES = "(min-width: 1200px) 1000px, 100vw";

export function SetsSection({ detail, labels, requestHref }: ServiceSectionProps) {
  const { words } = detail;
  return (
    <ServiceSection anchor="set-design" className="sd">
      <div className="svc-board pk vp sd-board">
        <ServiceIntro anchor="set-design" detail={detail} />
        <SceneSteps
          steps={detail.steps}
          lines={[words.line1, words.line2, words.line3]}
          alt={detail.alt}
          example={words.example}
          firstMs={STEP_MS}
          className="pk-scene vp-row sd-scene"
        >
          <div className="pk-art sd-place">
            <Photo photo={STAGE_PHOTOS.drawing} sizes={SIZES} className="sd-drawing" />
            <div className="sd-model">
              <Photo photo={STAGE_PHOTOS.model} sizes={SIZES} />
            </div>
            <div className="sd-built">
              <Photo photo={STAGE_PHOTOS.built} sizes={SIZES} />
              {[0, 1, 2].map((n) => (
                <i key={n} style={nth(n)} />
              ))}
            </div>
            <div className="sd-sizes">
              <span>
                <b>{words.width}</b>
              </span>
              <span>
                <b>{words.height}</b>
              </span>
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
