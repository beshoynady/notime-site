/**
 * The markets section (D219, D306), one component for Home and About: the heading and lead beside
 * the 3D map, in Home's layout and sizes. It owns the grid, the type and the map's size; a page
 * passes only its words and its ground. On a Champagne ground the sheet is Ivory, on an Ivory
 * ground it is Champagne.
 */
import { SectionDune } from "@/components/ui/dune-edge";
import { MarketsMap } from "./markets-map";

type MarketsSectionProps = {
  title: string;
  lead: string;
  /** The section's ground; the map's sheet takes the other colour. */
  ground: "champagne" | "ivory";
  /** Whether the section rises over the one before it on a dune (Home). */
  dune?: boolean;
};

export function MarketsSection({ title, lead, ground, dune = false }: MarketsSectionProps) {
  return (
    <section className="km-sec" data-ground={ground} data-loop aria-labelledby="markets-title">
      {dune && <SectionDune shape="drift" ground={ground} />}
      <div className="km-sec-in">
        <div>
          <h2 id="markets-title" className="km-h2">
            {title}
          </h2>
          <p className="km-lead">{lead}</p>
        </div>
        <MarketsMap />
      </div>
    </section>
  );
}
