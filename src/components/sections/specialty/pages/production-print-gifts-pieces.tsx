/**
 * The pieces on Print & Gifts' table: for each service, the small one in the row and the group that
 * stands large in front of the workshop when it is chosen. NO TIME's real work (the client's own
 * designs and the company profile's pieces) is in `images/work/`, under "Our work"; the others are
 * mood pictures that carry NO TIME's logo.
 */
import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { Tag } from "@/components/ui/tag";
import { nth } from "../frame-parts";

/** A cut-out: its file and its own size. */
interface Cut {
  src: string;
  size: [number, number];
}

/** A cut-out in a group: its left edge, foot and width, in % of the group's box (its width for all three). */
interface Placed extends Cut {
  at: [number, number, number];
}

const ai = (name: string, width: number, height: number): Cut => ({ src: `/images/ai/pt-${name}.webp`, size: [width, height] });
// TODO: replace placeholder: these are the design pictures; swap each for a photo of the piece itself.
const real = (name: string, width: number, height: number): Cut => ({ src: `/images/work/print/${name}.webp`, size: [width, height] });

const rollup = ai("rollup", 380, 839);
const standModel = ai("stand-model", 900, 776);
const proof = ai("proof", 520, 672);
const setBox = real("set-box", 900, 991);
const giftSet = real("gift-set", 640, 643);
const horseCap = real("cap-horses", 760, 481);

/** The small piece of each service in the row, by anchor. */
export const ROW: Record<string, Cut> = {
  printing: rollup,
  fabrication: standModel,
  packaging: setBox,
  gifts: giftSet,
  "print-ordering": proof,
  merchandise: horseCap,
};

/** Each service's group, from the back to the front. */
const GROUPS: Record<string, Placed[]> = {
  printing: [
    { ...ai("flag", 270, 924), at: [57, 5, 25] },
    { ...rollup, at: [12, 3, 38] },
    { ...ai("cards-printed", 420, 269), at: [45, 0, 41] },
  ],
  fabrication: [
    { ...standModel, at: [0, 12, 72] },
    { ...ai("sign", 220, 582), at: [72, 9, 27] },
  ],
  packaging: [
    { ...setBox, at: [2, 3, 76] },
    { ...real("awards-box", 620, 515), at: [58, 0, 42] },
  ],
  gifts: [
    { ...real("gift-bag", 560, 875), at: [51, 6, 49] },
    { ...giftSet, at: [0, 3, 64] },
  ],
  "print-ordering": [
    { ...proof, at: [2, 5, 61] },
    { ...ai("shirt", 730, 914), at: [50, 0, 50] },
  ],
  merchandise: [
    { ...real("bottle-horses", 190, 659), at: [44, 13, 21] },
    { ...real("cap-patch", 760, 557), at: [0, 14, 48] },
    { ...real("cap-plate", 760, 690), at: [60, 13, 40] },
    { ...horseCap, at: [15, 0, 66] },
  ],
};

/** The largest a piece is drawn. */
const PIECE_SIZES = "(min-width: 1024px) 340px, 240px";

/** A service's group on the table. `ours` marks real work with its label; `children` go with the group. */
export function Pieces({ anchor, ours, children }: { anchor: string; ours?: ReactNode; children?: ReactNode }) {
  return (
    <div className="pg-group" data-service={anchor}>
      {GROUPS[anchor]?.map(({ src, size, at: [left, foot, width] }, i) => (
        <div key={src} className="pg-piece" style={{ ...nth(i), "--left": left, "--foot": foot, "--width": width } as CSSProperties}>
          <Image src={src} alt="" width={size[0]} height={size[1]} sizes={PIECE_SIZES} />
          {src.endsWith("pt-shirt.webp") && <Image src="/images/brand/logo/logo-light-bg.svg" alt="" width={200} height={53} unoptimized className="pg-print" />}
        </div>
      ))}
      {children}
      {ours && <Tag className="pg-ours">{ours}</Tag>}
    </div>
  );
}
