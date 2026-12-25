/**
 * Merchandise, in a section of its own: a clothes rail runs along the top. Shirts slide along it and
 * the middle one tries two more colours; a needle stitches the logo and a squeegee prints it; then the
 * crew's shirt, cap, bag and bottle hang together with one identity.
 */
import Image from "next/image";
import { SceneSteps, STEP_MS } from "@/components/ui/scene-steps";
import { OUR_PIECES, WEAR_CUTS } from "@/content/specialty-pages/production-print-gifts";
import { nth } from "../frame-parts";
import { RequestButton, ServiceGets, ServiceIntro, ServiceSection, ServiceWho, type ServiceSectionProps } from "../service-section";
import { Logo, Mark, OurPieces } from "./production-print-gifts-marks";
import "./production-print-gifts-merchandise.css";

type Wear = keyof typeof WEAR_CUTS;

const Piece = ({ name }: { name: Wear }) => <Image {...WEAR_CUTS[name]} alt="" sizes="(min-width: 768px) 260px, 200px" />;

const Hanger = () => (
  <svg viewBox="0 0 100 50" className="mr-hanger" aria-hidden="true">
    <path d="M50 26V18C50 12 60 14 60 7C60 1 48 0 46 7M50 24L96 48H4Z" />
  </svg>
);

/** What hangs on the rail first, the one that changes colour in the middle. */
const RAIL: Wear[][] = [["navy"], ["ivory"], ["ivory", "orange", "teal"], ["orange"], ["navy"]];

/** A thread's weave, for one of the mark's two colours. */
const Thread = ({ id, colour, light }: { id: string; colour: string; light: string }) => (
  <pattern id={id} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(28)">
    <rect width="5" height="5" fill={colour} />
    <path d="M0 1.5H5" stroke={light} strokeWidth="1.6" />
  </pattern>
);

export function MerchandiseSection({ detail, labels, requestHref }: ServiceSectionProps) {
  const { words } = detail;
  return (
    <ServiceSection anchor="merchandise" className="mr">
      <div className="svc-board pk sl mr-board">
        <ServiceIntro anchor="merchandise" detail={detail} />
        <SceneSteps
          steps={detail.steps}
          lines={[words.line1, words.line2, words.line3]}
          alt={detail.alt}
          example={words.example}
          firstMs={STEP_MS}
          className="pk-scene sl-wide mr-scene"
        >
          <div className="pk-view">
            <div className="pk-art mr-shirts">
              {RAIL.map((colours, i) => (
                <div key={i} className="mr-hung" style={nth(i)}>
                  <Hanger />
                  <div>
                    {colours.map((colour) => (
                      <Piece key={colour} name={colour} />
                    ))}
                  </div>
                </div>
              ))}
              <div className="mr-colours">
                <i />
                <i />
                <i />
              </div>
            </div>
          </div>
          <div className="pk-view">
            <div className="pk-art mr-close">
              <div className="mr-stitch">
                <Mark client="crew" fills={["url(#mr-orange)", "url(#mr-white)"]}>
                  <Thread id="mr-orange" colour="#f07830" light="#ffab6e" />
                  <Thread id="mr-white" colour="#f4efe4" light="#c9c0ae" />
                </Mark>
                <span>
                  <svg viewBox="0 0 26 208" aria-hidden="true">
                    <rect x="4" width="18" height="70" rx="4" fill="#c9ced2" />
                    <path d="M11 66H15L14 200L13 208L12 200Z" fill="#eef1f3" stroke="#8d979e" />
                  </svg>
                </span>
                <b>{words.stitched}</b>
              </div>
              <div className="mr-print">
                <Piece name="tote" />
                <Logo client="crew" name={words.logo} />
                <span>
                  <Piece name="squeegee" />
                </span>
                <b>{words.printed}</b>
              </div>
            </div>
          </div>
          <div className="pk-view">
            <div className="pk-art mr-set">
              <div className="mr-hung" style={nth(0)}>
                <Hanger />
                <div>
                  <Piece name="teal" />
                  <Logo client="crew" name={words.logo} />
                </div>
              </div>
              <div className="mr-cap" style={nth(1)}>
                <Piece name="cap" />
                <Mark client="crew" />
              </div>
              <div className="mr-tote" style={nth(2)}>
                <Piece name="tote" />
                <Logo client="crew" name={words.logo} />
              </div>
              <div className="mr-bottle" style={nth(3)}>
                <Piece name="bottle" />
                <Mark client="crew" />
              </div>
            </div>
          </div>
          <div className="mr-rail" />
        </SceneSteps>
        <ServiceGets detail={detail} heading={labels.gets} className="svc-half" />
        <ServiceWho detail={detail} heading={labels.who} className="svc-half" />
        <OurPieces photos={OUR_PIECES.merchandise} alt={words.oursAlt} label={words.ours} sizes="220px" />
        <RequestButton label={detail.request ?? labels.request} href={requestHref} />
      </div>
    </ServiceSection>
  );
}
