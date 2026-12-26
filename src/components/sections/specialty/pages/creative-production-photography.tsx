/**
 * Photography, in a section of its own: a photographer at work, large, beside the words, and the
 * photos they took. First a table of dishes, then guests at an event: the camera focuses, its light
 * flashes and the finished photos come out. Last, a phone shows them as posts on the client's page.
 */
import { SceneSteps, STEP_MS } from "@/components/ui/scene-steps";
import { SHOOT_PHOTOS } from "@/content/specialty-pages/creative-production";
import type { ScenePhoto } from "@/content/specialty-pages/media";
import { nth } from "../frame-parts";
import { Photo, Sign } from "../scene-parts";
import { RequestButton, ServiceGets, ServiceIntro, ServiceSection, ServiceWho, type ServiceSectionProps } from "../service-section";
import "./creative-production-photography.css";

/** The photographer at work, large, with the camera's focus corners and its flash of light. */
const Shoot = ({ photo }: { photo: ScenePhoto }) => (
  <div className="sl-cover">
    <Photo photo={photo} sizes="(min-width: 1200px) 70vw, 100vw" />
    <i className="ph-focus" />
    <i className="ph-flash" />
  </div>
);

/** The finished photos that come out of the camera. */
const Prints = ({ photos }: { photos: ScenePhoto[] }) =>
  photos.map((photo, i) => (
    <div key={photo.src} className="ph-print" style={nth(i)}>
      <Photo photo={photo} sizes="(min-width: 768px) 340px, 140px" />
    </div>
  ));

/** The client's page on a phone: its mark, its name, and the finished photos over its older posts. */
const ClientPage = ({ brand }: { brand: string }) => (
  <div className="pk-phone ph-phone">
    <p className="ph-brand">
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="M8 23V15a8 8 0 0 1 16 0v8M13 23v-7a3 3 0 0 1 6 0v7M6 23h20" />
      </svg>
      {brand}
    </p>
    <div className="ph-posts">
      {SHOOT_PHOTOS.posts.map((post, i) => (
        <Photo key={post.src} photo={post} sizes="(min-width: 768px) 420px, 180px" className={i < SHOOT_PHOTOS.newPosts ? "ph-new" : undefined} />
      ))}
    </div>
    <div className="ph-nav">
      {(["home", "search", "plus", "person"] as const).map((name) => (
        <Sign key={name} name={name} />
      ))}
    </div>
  </div>
);

export function PhotographySection({ detail, labels, requestHref }: ServiceSectionProps) {
  const { words } = detail;
  return (
    <ServiceSection anchor="photography" className="ph">
      <div className="svc-board pk sl sl-side ph-board">
        <ServiceIntro anchor="photography" detail={detail} />
        <SceneSteps steps={detail.steps} lines={[words.line1, words.line2, words.line3]} alt={detail.alt} firstMs={STEP_MS} className="pk-scene sl-row sl-wide ph-scene">
          <div className="scn-room">
            <div className="pk-view ph-food">
              <Shoot photo={SHOOT_PHOTOS.food} />
              <Prints photos={SHOOT_PHOTOS.foodPrints} />
            </div>
            <div className="pk-view ph-event">
              <Shoot photo={SHOOT_PHOTOS.event} />
              <Prints photos={SHOOT_PHOTOS.eventPrints} />
            </div>
            <div className="pk-view">
              <ClientPage brand={words.brand} />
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
