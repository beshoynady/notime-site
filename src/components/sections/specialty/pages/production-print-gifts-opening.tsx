/**
 * The opening scene of Print & Gifts' stage (14.2s, timed in production-print-gifts-scene-play.css):
 * one gift, from the choice to the hands that receive it. Plain pieces stand on the table; a
 * notebook and a bottle are picked; the logo is printed on the notebook, engraved on the bottle by a
 * laser and pressed on the gift box; both go into the box, it closes, its ribbon is tied, and two
 * hands open it, with the same notebook and bottle inside. That last photo is the corporate gifts
 * service's own, so the table comes back under it with no jump. To screen readers it is one picture,
 * described by `alt`.
 */
import Image from "next/image";
import type { CSSProperties } from "react";

const src = (name: string) => `/images/ai/pt-${name}.webp`;

/** The plain pieces that are not picked: their place from the middle and width, in the scene's own unit. */
const OTHERS = [
  { name: "tote", x: -70, w: 28, size: [204, 334] },
  { name: "jersey", x: 0, w: 34, size: [391, 318] },
  { name: "cap", x: 68, w: 34, size: [328, 159] },
];

/** The logo, for the coloured pieces and for the steel bottle. */
const Mark = ({ kind }: { kind: "dark" | "engraved" }) => <Image src={src(`logo-${kind}`)} alt="" width={260} height={70} unoptimized />;

/** The gift box, drawn in 3D so its lid really closes. The front is drawn apart, so the gifts go in behind it. */
function GiftBox({ part }: { part: "back" | "front" }) {
  return (
    <div className={`po-box po-box-${part}`}>
      <div className="po-box-in">
        {part === "back" ? (
          <>
            <i className="po-floor" />
            <i className="po-wall" />
            <i className="po-end" />
            <i className="po-end po-end-b" />
            <div className="po-lid">
              <div className="po-lid-in">
                <Mark kind="dark" />
                <i className="po-gleam" />
              </div>
              <div className="po-lid-out">
                <Mark kind="dark" />
                <i className="po-ribbon" />
              </div>
            </div>
          </>
        ) : (
          <div className="po-front">
            <i className="po-ribbon" />
          </div>
        )}
      </div>
    </div>
  );
}

export function Opening({ alt, blurs, focus }: { alt: string; blurs: (string | undefined)[]; focus: string }) {
  return (
    <div className="po" role="img" aria-label={alt}>
      <div className="po-shop">
        <div className="pg-photo" style={{ backgroundImage: `url("${blurs[0]}")` }}>
          <Image src={src("merch")} alt="" fill sizes="(min-width: 1024px) 80vw, 170vw" className="object-cover" />
        </div>
        <div className="pg-table" />
      </div>

      {OTHERS.map(({ name, x, w, size }) => (
        <div key={name} className="po-o po-other" style={{ "--x": x, "--w": w } as CSSProperties}>
          <Image src={src(name)} alt="" width={size[0]} height={size[1]} sizes="160px" />
        </div>
      ))}

      <div className="po-boxes">
        <GiftBox part="back" />
        {/* The press that stamps the logo on the lid. */}
        <div className="po-press">
          <i />
        </div>
      </div>

      <div className="po-o po-notebook">
        <div className="po-hop">
          <Image src={src("notebook")} alt="" width={356} height={526} sizes="240px" />
          <div className="po-cover">
            <Mark kind="dark" />
          </div>
          {/* The logo on its transfer sheet: it drops, prints, and its sheet lifts away. */}
          <div className="po-sheet">
            <Mark kind="dark" />
          </div>
        </div>
      </div>

      <div className="po-o po-bottle">
        <div className="po-hop">
          <Image src={src("bottle")} alt="" width={178} height={556} sizes="120px" />
          <div className="po-side">
            <span className="po-mask">
              <span>
                <Mark kind="engraved" />
              </span>
            </span>
            {/* The laser's line, at the edge of what it has engraved. */}
            <span className="po-tool">
              <i />
            </span>
          </div>
        </div>
      </div>

      <div className="po-boxes">
        <GiftBox part="front" />
        <Image src={src("bow")} alt="" width={157} height={125} sizes="100px" className="po-bow" />
      </div>

      <svg className="po-pointer" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 2.500 19.500 14l-7 .9 4 6.700-3 1.700-3.900-6.800L5 21.500Z" fill="#fff" stroke="#2e2017" strokeWidth="1.500" strokeLinejoin="round" />
      </svg>

      <div className="po-hands">
        <div className="pg-photo" style={{ backgroundImage: `url("${blurs[1]}")` }}>
          <Image src={src("gifts")} alt="" fill sizes="(min-width: 1024px) 80vw, 170vw" className="object-cover" style={{ objectPosition: focus }} />
        </div>
      </div>
      {/* The scene ends with this mark. */}
      <i className="po-end-mark" data-scene-end />
    </div>
  );
}
