/**
 * Corporate gifts, in a section of its own: a table seen from above fills it, the words on a card.
 * Four gifts move into the box; the logo is engraved on the bottle, pressed into the notebook and
 * foiled on the lid; then the box is tied and labelled for the team, with more behind it.
 */
import Image from "next/image";
import { SceneSteps, STEP_MS } from "@/components/ui/scene-steps";
import { GIFT_CUTS, OUR_PIECES } from "@/content/specialty-pages/production-print-gifts";
import { nth } from "../frame-parts";
import { RequestButton, ServiceGets, ServiceIntro, ServiceSection, ServiceWho, type ServiceSectionProps } from "../service-section";
import { Logo, OurPieces } from "./production-print-gifts-marks";
import "./production-print-gifts-gifts.css";

/** One of the gifts on the table. */
const Gift = ({ name }: { name: keyof typeof GIFT_CUTS }) => <Image {...GIFT_CUTS[name]} alt="" sizes="(min-width: 768px) 260px, 130px" />;

/** The pen, drawn: there is no picture of one. */
const Pen = () => (
  <svg viewBox="0 0 18 192" aria-hidden="true">
    <rect x="2" y="16" width="14" height="150" rx="6" fill="#17372b" />
    <path d="M3 160H15L9 190ZM2 84H16V91H2ZM13 22a2 2 0 0 1 4 0V72a2 2 0 0 1-4 0ZM5 7a3 3 0 0 1 8 0V18H5Z" fill="#c79c3c" />
  </svg>
);

/** The ribbon's bow, from above. */
const Bow = () => (
  <svg viewBox="0 0 150 96" className="gi-bow" aria-hidden="true">
    <path d="M75 48C40 0 6 4 8 40C10 78 48 76 75 48ZM75 48C110 0 144 4 142 40C140 78 102 76 75 48Z" fill="#b98a2f" />
    <path d="M75 48C52 22 26 20 26 40C28 58 52 60 75 48ZM75 48C98 22 124 20 124 40C122 58 98 60 75 48Z" fill="#f3d787" />
    <rect x="62" y="34" width="26" height="28" rx="8" fill="#d9ad50" />
  </svg>
);

export function GiftsSection({ detail, labels, requestHref }: ServiceSectionProps) {
  const { words } = detail;
  const logo = <Logo client="star" name={words.logo} tall />;
  return (
    <ServiceSection anchor="gifts" className="gi">
      <div className="svc-board pk sl sl-side gi-board">
        <ServiceIntro anchor="gifts" detail={detail} />
        <SceneSteps
          steps={detail.steps}
          lines={[words.line1, words.line2, words.line3]}
          alt={detail.alt}
          example={words.example}
          firstMs={STEP_MS}
          className="pk-scene sl-wide sl-full gi-scene"
        >
          <div className="gi-table" />
          <div className="pk-art gi-art">
            <div className="pk-view gi-choice">
              <Gift name="mug" />
              <Gift name="medal" />
              <div className="gi-box" />
              {[<Gift key="notebook" name="notebook" />, <Gift key="bottle" name="bottle" />, <Pen key="pen" />, <Gift key="dates" name="dates" />].map((gift, i) => (
                <div key={i} className="gi-in" style={nth(i)}>
                  {gift}
                </div>
              ))}
            </div>
            <div className="pk-view gi-marked">
              <div>
                <Gift name="bottle" />
                {logo}
                <b>{words.engraved}</b>
              </div>
              <div style={nth(1)}>
                <Gift name="notebook" />
                {logo}
                <b>{words.pressed}</b>
              </div>
              <div style={nth(2)}>
                <i />
                {logo}
                <b>{words.foiled}</b>
              </div>
            </div>
            <div className="pk-view gi-tied">
              {[0, 1, 2].map((i) => (
                <div key={i} className="gi-closed" style={nth(i)} />
              ))}
              <div className="gi-closed gi-first">
                <i />
                <i />
                <Bow />
                <p>
                  {words.to}
                  <b>{words.team}</b>
                  {words.thanks}
                </p>
              </div>
            </div>
          </div>
        </SceneSteps>
        <ServiceGets detail={detail} heading={labels.gets} className="svc-half" />
        <ServiceWho detail={detail} heading={labels.who} className="svc-half" />
        <OurPieces photos={OUR_PIECES.gifts} alt={words.oursAlt} label={words.ours} sizes="220px" />
        <RequestButton label={detail.request ?? labels.request} href={requestHref} />
      </div>
    </ServiceSection>
  );
}
