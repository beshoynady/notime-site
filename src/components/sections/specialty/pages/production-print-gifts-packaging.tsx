/**
 * Packaging, in a section of its own: a skincare bottle's box lies flat like a cross in the middle,
 * measured around the bottle; its pattern prints and its sides fold up; then the bottle goes in, the
 * lid closes, and a bag and a gift box in the same pattern stand beside it. The words are in the corners.
 */
import { SceneSteps, STEP_MS } from "@/components/ui/scene-steps";
import { OUR_PIECES } from "@/content/specialty-pages/production-print-gifts";
import { nth } from "../frame-parts";
import { RequestButton, ServiceGets, ServiceIntro, ServiceSection, ServiceWho, type ServiceSectionProps } from "../service-section";
import { Carton, Logo, Mark, OurPieces, Pattern } from "./production-print-gifts-marks";
import "./production-print-gifts-packaging.css";

const COLOURS = ["#3f6b57", "#a9c4a4", "#f3cdb9", "#fbf1e2", "#e59a7d"];

/** A skincare bottle with its pump. `id` names its own shading. */
function Bottle({ id }: { id: string }) {
  return (
    <div className="pa-bottle">
      <svg viewBox="0 0 100 218" aria-hidden="true">
        <linearGradient id={`pa-${id}`}>
          <stop offset="0" stopColor="#dfeadb" />
          <stop offset="0.35" stopColor="#fff" />
          <stop offset="1" stopColor="#b9cfb6" />
        </linearGradient>
        <path d="M40 8H66V20H92V32H56V52H66V68H34V52H40Z" fill="#2f5443" />
        <path d="M12 96C12 78 26 68 36 68H64C74 68 88 78 88 96V200A14 14 0 0 1 74 214H26A14 14 0 0 1 12 200Z" fill={`url(#pa-${id})`} />
        <rect x="24" y="104" width="52" height="78" rx="5" fill="#fbf1e2" />
      </svg>
      <Mark client="skincare" />
    </div>
  );
}

/** The box laid flat: its base and its four walls, plain or printed. */
const Flat = ({ printed = false }: { printed?: boolean }) => (
  <div className={printed ? "pa-flat pa-printed" : "pa-flat"}>
    <i />
    {[0, 1, 2, 3].map((wall) => (
      <div key={wall} style={nth(wall)}>
        {printed && <Pattern size={wall < 2 ? [4, 2] : [2, 4]} colours={COLOURS} seed={wall + 3} />}
      </div>
    ))}
  </div>
);

export function PackagingSection({ detail, labels, requestHref }: ServiceSectionProps) {
  const { words } = detail;

  /** A printed face with the client's label on it. */
  const face = (size: [number, number], seed: number) => (
    <div className="pa-face">
      <Pattern size={size} colours={COLOURS} seed={seed} />
      <Logo client="skincare" name={words.logo} tall />
    </div>
  );

  return (
    <ServiceSection anchor="packaging" className="pa">
      <div className="svc-board pk sl pa-board">
        <ServiceIntro anchor="packaging" detail={detail} />
        <SceneSteps steps={detail.steps} lines={[words.line1, words.line2, words.line3]} alt={detail.alt} example={words.example} firstMs={STEP_MS} className="pk-scene pa-scene">
          <div className="pk-view">
            <div className="pk-art">
              <Flat />
              <Bottle id="flat" />
              <span className="pa-size">
                <b>{words.width}</b>
              </span>
              <span className="pa-size">
                <b>{words.height}</b>
              </span>
            </div>
          </div>
          <div className="pk-view">
            <div className="pk-art">
              <Flat printed />
            </div>
          </div>
          <div className="pk-view">
            <div className="pk-art pa-set">
              <Carton className="pa-box" size={[168, 290, 140]} front={face([3, 5], 1)} side={<Pattern size={[2, 4]} colours={COLOURS} seed={3} />} top={<i />}>
                <Bottle id="in" />
              </Carton>
              <div className="pa-bag">{face([4, 7], 5)}</div>
              <Carton
                className="pa-gift"
                size={[170, 112, 140]}
                front={<Pattern size={[3, 2]} colours={COLOURS} seed={7} />}
                side={<Pattern size={[3, 2]} colours={COLOURS} seed={4} />}
                top={<i />}
              />
              <Bottle id="out" />
            </div>
          </div>
        </SceneSteps>
        <ServiceGets detail={detail} heading={labels.gets} className="svc-half" />
        <ServiceWho detail={detail} heading={labels.who} className="svc-half" />
        <OurPieces photos={OUR_PIECES.packaging} alt={words.oursAlt} label={words.ours} sizes="220px" />
        <RequestButton label={detail.request ?? labels.request} href={requestHref} />
      </div>
    </ServiceSection>
  );
}
