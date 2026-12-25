/**
 * Equipment rental, in a section of its own: an equipment table seen from above, as wide as the page,
 * beside a sheet with the words. The client picks an interview; the camera, lens, light and microphone
 * that suit it come forward with their names, then settle in a case, each checked.
 */
import type { CSSProperties } from "react";
import { SceneSteps, STEP_MS } from "@/components/ui/scene-steps";
import { KIT_PHOTO } from "@/content/specialty-pages/creative-production";
import { nth } from "../frame-parts";
import { Photo, Sign } from "../scene-parts";
import { RequestButton, ServiceGets, ServiceIntro, ServiceSection, ServiceWho, type ServiceSectionProps } from "../service-section";
import "./creative-production-rental.css";

/** The kinds of shoot, as line drawings; the last is the example's. */
const SHOOTS = [
  { name: "event", drawing: "M3 20h18M5 20v-6h14v6M7 14l-3-9M17 14l3-9M12 14V4M9 7l3-3 3 3" },
  { name: "product", drawing: "M4 8l8-4 8 4v9l-8 4-8-4zM4 8l8 4 8-4M12 12v9" },
  {
    name: "interview",
    drawing: "M7 4a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM17 4a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM2.5 20v-4a4.5 4.5 0 0 1 9 0v4M12.5 20v-4a4.5 4.5 0 0 1 9 0v4",
  },
];

/** Where each piece lies on the table's photo, in hundredths of it: from the left, the top, its width and height. */
const PIECES = [
  { name: "camera", box: [37.5, 36, 25, 41] },
  { name: "lens", box: [63.5, 5, 12, 25] },
  { name: "light", box: [24.5, 44, 11, 22.5] },
  { name: "mic", box: [16.5, 10, 20.5, 30] },
];

/** A piece's place, as its CSS reads it. */
const place = ([x, y, w, h]: number[]) => ({ "--x": x, "--y": y, "--bw": w, "--bh": h }) as CSSProperties;

export function RentalSection({ detail, labels, requestHref }: ServiceSectionProps) {
  const { words } = detail;
  return (
    <ServiceSection anchor="rental" className="rt">
      <div className="svc-board pk vp vp-side rt-board">
        <ServiceIntro anchor="rental" detail={detail} />
        <SceneSteps
          steps={detail.steps}
          lines={[words.line1, words.line2, words.line3]}
          alt={detail.alt}
          example={words.example}
          firstMs={STEP_MS}
          className="pk-scene vp-wide rt-scene"
        >
          <div className="rt-table">
            <div className="vp-cover">
              <Photo photo={KIT_PHOTO} sizes="(min-width: 1200px) 80vw, (min-width: 768px) 100vw, 700px" />
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="rt-dim" aria-hidden="true">
                <mask id="rt-pieces">
                  <rect width={100} height={100} fill="#fff" />
                  {PIECES.map(({ name, box: [x, y, w, h] }) => (
                    <rect key={name} x={x} y={y} width={w} height={h} rx={1.1} ry={2} fill="#000" />
                  ))}
                </mask>
                <rect width={100} height={100} fill="#12303f" mask="url(#rt-pieces)" />
              </svg>
              {PIECES.map(({ name, box }, i) => (
                <div key={name} className="rt-piece" style={{ ...place(box), ...nth(i) }}>
                  <b>{words[name]}</b>
                </div>
              ))}
            </div>
          </div>
          <div className="rt-over rt-shoots">
            {SHOOTS.map(({ name, drawing }, i) => (
              <div key={name} style={nth(i)}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d={drawing} />
                </svg>
                {words[name]}
                {i === 2 && (
                  <i className="vp-tick">
                    <Sign name="check" />
                  </i>
                )}
              </div>
            ))}
          </div>
          <div className="rt-over">
            <div className="pk-art rt-case">
              {PIECES.map(({ name, box }, i) => (
                <div key={name} style={{ ...place(box), ...nth(i) }}>
                  <div className="rt-crop">
                    <Photo photo={KIT_PHOTO} sizes="(min-width: 768px) 2000px, 1000px" />
                  </div>
                  <b>
                    <i className="vp-tick">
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
