/**
 * Photography, in a section of its own: one large photo of a restaurant's dish through a viewfinder,
 * beside the words. The light comes on from one side then the other, the photo is taken and prints
 * pile up next to the words, then a line passes over it from before retouching to after.
 */
import { SceneSteps, STEP_MS } from "@/components/ui/scene-steps";
import { MENU_PHOTOS } from "@/content/specialty-pages/creative-production";
import { nth } from "../frame-parts";
import { Photo } from "../scene-parts";
import { RequestButton, ServiceGets, ServiceIntro, ServiceSection, ServiceWho, type ServiceSectionProps } from "../service-section";
import "./creative-production-photography.css";

/** The dish, large. */
const Dish = () => <Photo photo={MENU_PHOTOS.dish} sizes="(min-width: 1200px) 75vw, (min-width: 768px) 100vw, 560px" />;

export function PhotographySection({ detail, labels, requestHref }: ServiceSectionProps) {
  const { words } = detail;
  return (
    <ServiceSection anchor="photography" className="ph">
      <div className="svc-board pk sl sl-side ph-board">
        <ServiceIntro anchor="photography" detail={detail} />
        <SceneSteps
          steps={detail.steps}
          lines={[words.line1, words.line2, words.line3]}
          alt={detail.alt}
          example={words.example}
          firstMs={STEP_MS}
          className="pk-scene sl-row sl-wide ph-scene"
        >
          <div className="ph-photo">
            <div className="sl-cover">
              <Dish />
              <i className="ph-shade" />
              <i className="ph-shade" />
              <i className="ph-focus" />
            </div>
            <div className="ph-after">
              <div className="sl-cover">
                <Dish />
              </div>
            </div>
            <i className="ph-line" />
          </div>
          <div className="ph-taken">
            <i className="ph-finder" />
            <i className="ph-flash" />
            <div className="pk-art">
              {MENU_PHOTOS.prints.map((print, i) => (
                <div key={print.src} className="ph-print" style={nth(i)}>
                  <Photo photo={print} sizes="280px" />
                </div>
              ))}
            </div>
          </div>
          <div className="ph-tags">
            <b>{words.after}</b>
            <b>{words.before}</b>
          </div>
        </SceneSteps>
        <ServiceGets detail={detail} heading={labels.gets} className="svc-half" />
        <ServiceWho detail={detail} heading={labels.who} className="svc-half" />
        <RequestButton label={detail.request ?? labels.request} href={requestHref} />
      </div>
    </ServiceSection>
  );
}
