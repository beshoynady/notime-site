/**
 * Equipment rental, in a section of its own: a picture as wide as the page beside a sheet with the
 * words. Over the camera table the client picks a stage show; the view opens to a full-size show,
 * where the stage, the large screens, the lights, the sound desk and the cameras are framed and named
 * in turn; then the five stand as tiles, each checked.
 */
import type { CSSProperties } from "react";
import { SceneSteps, STEP_MS } from "@/components/ui/scene-steps";
import { RENTAL_PHOTOS } from "@/content/specialty-pages/creative-production";
import { nth } from "../frame-parts";
import { Photo, Sign } from "../scene-parts";
import { RequestButton, ServiceGets, ServiceIntro, ServiceSection, ServiceWho, type ServiceSectionProps } from "../service-section";
import "./creative-production-rental.css";

/** What the client may be planning, as line drawings; the last is the example's. */
const PLANS = [
  { name: "product", drawing: "M4 8l8-4 8 4v9l-8 4-8-4zM4 8l8 4 8-4M12 12v9" },
  {
    name: "interview",
    drawing: "M7 4a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM17 4a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM2.5 20v-4a4.5 4.5 0 0 1 9 0v4M12.5 20v-4a4.5 4.5 0 0 1 9 0v4",
  },
  { name: "show", drawing: "M3 20h18M5 20v-6h14v6M7 14l-3-9M17 14l3-9M12 14V4M9 7l3-3 3 3" },
];

/** A part of a photo, in hundredths of it: from the left, the top, its width and height. */
type Area = [x: number, y: number, width: number, height: number];

/** Where the show's equipment is in its photo: the frame drawn round it, and the part its tile shows. */
const EQUIPMENT: { name: string; frame: Area; tile: Area }[] = [
  { name: "stage", frame: [35, 39.5, 30, 6.5], tile: [27, 2, 46, 50] },
  { name: "screens", frame: [39, 23.5, 21.8, 14.5], tile: [36, 20, 28, 24] },
  { name: "lighting", frame: [32, 4, 36, 9.5], tile: [30, 2, 40, 24] },
  { name: "sound", frame: [31, 72.5, 40, 25], tile: [57, 71, 28, 27] },
];

/** The camera on the table's photo. */
const CAMERA: Area = [37.5, 36, 25, 41];

/** An area, as the CSS reads it. */
const place = ([x, y, w, h]: Area) => ({ "--x": x, "--y": y, "--bw": w, "--bh": h }) as CSSProperties;

/** A photo, moved and enlarged until one part of it fills the box it is in. */
const Crop = ({ photo, area }: { photo: (typeof RENTAL_PHOTOS)["show"]; area: Area }) => (
  <div className="rt-crop" style={place(area)}>
    <Photo photo={photo} sizes="1400px" />
  </div>
);

const SIZES = "(min-width: 1200px) 80vw, (min-width: 768px) 100vw, 700px";

export function RentalSection({ detail, labels, requestHref }: ServiceSectionProps) {
  const { words } = detail;
  const tiles = [...EQUIPMENT.map(({ name, tile }) => ({ name, photo: RENTAL_PHOTOS.show, area: tile })), { name: "cameras", photo: RENTAL_PHOTOS.table, area: CAMERA }];
  return (
    <ServiceSection anchor="rental" className="rt">
      <div className="svc-board pk sl sl-side rt-board">
        <ServiceIntro anchor="rental" detail={detail} />
        <SceneSteps
          steps={detail.steps}
          lines={[words.line1, words.line2, words.line3]}
          alt={detail.alt}
          example={words.example}
          firstMs={STEP_MS}
          className="pk-scene sl-wide rt-scene"
        >
          <div className="rt-view rt-table">
            <div className="sl-cover">
              <Photo photo={RENTAL_PHOTOS.table} sizes={SIZES} />
            </div>
          </div>
          <div className="rt-over rt-plans">
            {PLANS.map(({ name, drawing }, i) => (
              <div key={name} style={nth(i)}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d={drawing} />
                </svg>
                {words[name]}
                {i === PLANS.length - 1 && (
                  <i className="sl-tick">
                    <Sign name="check" />
                  </i>
                )}
              </div>
            ))}
          </div>
          <div className="rt-view rt-show">
            <div className="sl-cover">
              <Photo photo={RENTAL_PHOTOS.show} sizes={SIZES} />
              {EQUIPMENT.map(({ name, frame }, i) => (
                <div key={name} className={`rt-piece rt-${name}`} style={{ ...place(frame), ...nth(i) }}>
                  <b>{words[name]}</b>
                </div>
              ))}
            </div>
            <div className="rt-piece rt-cameras" style={nth(EQUIPMENT.length)}>
              <Crop photo={RENTAL_PHOTOS.table} area={CAMERA} />
              <b>{words.cameras}</b>
            </div>
          </div>
          <div className="rt-over">
            <div className="pk-art rt-tiles">
              {tiles.map(({ name, photo, area }, i) => (
                <div key={name} style={nth(i)}>
                  <Crop photo={photo} area={area} />
                  <b>
                    <i className="sl-tick">
                      <Sign name="check" />
                    </i>
                    {words[name]}
                  </b>
                </div>
              ))}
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
