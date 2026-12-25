/**
 * Printing, in a section of its own: a printer runs across the whole width. A new branch's design is
 * checked on a screen against a colour fan; the printer's head passes and the sheet comes down; then
 * the same design is a card, a brochure, a roll-up banner, a flag and a wall.
 */
import { SceneSteps, STEP_MS } from "@/components/ui/scene-steps";
import { nth } from "../frame-parts";
import { Sign } from "../scene-parts";
import { RequestButton, ServiceGets, ServiceIntro, ServiceSection, ServiceWho, type ServiceSectionProps } from "../service-section";
import { Logo, Pattern } from "./production-print-gifts-marks";
import "./production-print-gifts-printing.css";

const COLOURS = ["#2456c8", "#f5b914", "#e4452f", "#17a2b8", "#fff6e2"];

/** The colour fan's strips. */
const FAN = ["#d7263d", "#f46036", "#f5b914", "#7fb800", "#17a2b8", "#2456c8", "#5a3fa0", "#c2418a"];

export function PrintingSection({ detail, labels, requestHref }: ServiceSectionProps) {
  const { words } = detail;
  const inks = [words.blue, words.yellow, words.red, words.teal];

  /** The branch's design: its pattern, its logo and, where there is room, its news. */
  const poster = (className: string, size: [number, number], news = true) => (
    <div className={`pr-poster ${className}`}>
      <Pattern size={size} colours={COLOURS} />
      <div>
        <Logo client="branch" name={words.logo} />
        {news && <b>{words.news}</b>}
      </div>
    </div>
  );

  return (
    <ServiceSection anchor="printing" className="pr">
      <div className="svc-board svc-bare pk sl sl-side pr-board">
        <ServiceIntro anchor="printing" detail={detail} />
        <SceneSteps
          steps={detail.steps}
          lines={[words.line1, words.line2, words.line3]}
          alt={detail.alt}
          example={words.example}
          firstMs={STEP_MS}
          className="pk-scene sl-wide sl-full pr-scene"
        >
          <div className="pk-view pr-file">
            <div className="pr-screen">{poster("", [4, 3])}</div>
            <div className="pr-fan">
              {FAN.map((colour, i) => (
                <i key={colour} style={{ ...nth(i), background: `linear-gradient(${colour} 72%, #fff 72%)` }} />
              ))}
            </div>
            <div className="pr-inks">
              {inks.map((ink, i) => (
                <span key={ink} style={nth(i)}>
                  <i style={{ background: COLOURS[i] }} />
                  {ink}
                  <Sign name="check" />
                </span>
              ))}
            </div>
          </div>
          <div className="pk-view">{poster("pr-sheet", [8, 4])}</div>
          <div className="pk-view pr-results">
            <div className="pr-floor" />
            <div className="pr-group">
              <div className="pr-wall">{poster("", [5, 3])}</div>
              <div className="pr-flag">
                <Pattern size={[2, 8]} colours={COLOURS.slice(0, 3)} seed={4} />
                <b>{words.logo}</b>
              </div>
              <div className="pr-rollup">{poster("", [2, 3])}</div>
              <div className="pr-brochure">
                {[0, 1, 2].map((panel) => (
                  <div key={panel}>{poster("", [2, 3], false)}</div>
                ))}
              </div>
              <div className="pr-cards">
                <div>
                  <Pattern size={[5, 3]} colours={COLOURS} />
                </div>
                <div>
                  <Logo client="branch" name={words.logo} />
                </div>
              </div>
            </div>
          </div>
          <div className="pr-printer">
            <span className="pr-head">
              {["#00a7d6", "#e0218a", "#f7d417", "#222"].map((ink) => (
                <i key={ink} style={{ background: ink }} />
              ))}
            </span>
            <span className="pr-progress">
              <i />
            </span>
          </div>
        </SceneSteps>
        <ServiceGets detail={detail} heading={labels.gets} className="svc-half" />
        <ServiceWho detail={detail} heading={labels.who} className="svc-half" />
        <RequestButton label={detail.request ?? labels.request} href={requestHref} />
      </div>
    </ServiceSection>
  );
}
