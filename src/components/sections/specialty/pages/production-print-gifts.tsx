/**
 * What only Print & Gifts shows, handed to the template by its route so no other page downloads it:
 * the hero, printed in front of you (D295), the services, "the table", and their own sections. The pieces are Flow
 * cut-outs (D202) and the logo on them is NO TIME's own, from the brand files; the film is
 * decorative, as on every specialty page.
 */
import "./production-print-gifts.css";
import Image from "next/image";
import type { ReactNode } from "react";
import { DepthField } from "@/components/ui/depth-field";
import { DepthLayer } from "@/components/ui/depth-layer";
import type { FilmData, PrintedPiece } from "@/content/specialty-pages";
import { cn } from "@/lib/cn";
import { Fill, FILM_SIZES, type PageKinds } from "../frame-parts";
import { PrintServiceSections } from "./production-print-gifts-details";
import { TableServices } from "./production-print-gifts-services";

/** The logo as each piece carries it (light and texture added to the brand files, never new colours). */
const LOGO = {
  print: "/images/brand/logo/logo-light-bg.svg",
  dark: "/images/ai/pt-logo-dark.webp",
  stitched: "/images/ai/pt-logo-stitched.webp",
  engraved: "/images/ai/pt-logo-engraved.webp",
  foil: "/images/ai/pt-logo-foil.webp",
};

/** The shirt's tiny blurred copy, so the printing screen never stands over nothing while it loads. */
const SHIRT_BLUR =
  "data:image/webp;base64,UklGRjYBAABXRUJQVlA4WAoAAAAQAAAAEwAAGAAAQUxQSHgAAAART6CgjSQ1dCqYHyMiALHWR9OGE9u2neZAmm0q7iuiI+P7ELC4uN5mwJd03njff2sxhIj+TwDwENmgMxGRBMgkmODEjG/WrLDWlbWrrUtjpZ317y2/PYT2K+iVB+jUf7hGpapVV9Upr/pBJAjMQxG4UAzum4vkvxhWUDggmAAAANAEAJ0BKhQAGQA+7WirTymmI6IoDVEwHYlnAMTZi15hftm9oUc661kKBdiGFgYAAP6w02O1+3+egkzdIbUV3moe/gb2ROFzslOLqrRGg7z6E4G2p3357L+WLxHShUrnjLR0TU5b7qVA7ccQl+tSXY1YrJA7Bo5tjIn3UcMPkkmNi+odBUeAmncGSHwch//3521i/+yw0hAA";

/** One of the logos, at its box's width. */
function Mark({ kind }: { kind: keyof typeof LOGO }) {
  return <Image src={LOGO[kind]} alt="" width={260} height={70} unoptimized loading="eager" />;
}

/** The logo uncovered as a tool passes over it: its box and the logo in it move in opposite directions, so the print stays still. */
function Reveal({ kind, tool }: { kind: keyof typeof LOGO; tool: ReactNode }) {
  return (
    <div className={`pp-mark pp-mark-${kind}`}>
      <span className="pp-mask">
        <span>
          <Mark kind={kind} />
        </span>
      </span>
      <span className="pp-tool">{tool}</span>
    </div>
  );
}

/** A piece at its depth: it arrives, then floats. Phones hide the `wide` ones, so those load only where they show. */
function Piece({ name, src, z, size, wide, children }: { name: PrintedPiece; src: string; z: number; size: [number, number]; wide?: boolean; children: ReactNode }) {
  return (
    <DepthLayer z={z} className={cn(`pp-${name}`, wide && "pp-wide")}>
      <div className="pp-in">
        <div className="pp-float">
          <Image
            src={src}
            alt=""
            width={size[0]}
            height={size[1]}
            sizes={name === "shirt" ? "(min-width: 1024px) 440px, 280px" : "210px"}
            loading={wide ? undefined : "eager"}
            placeholder={name === "shirt" ? SHIRT_BLUR : undefined}
            className="sp-cut"
          />
          {children}
        </div>
      </div>
    </DepthLayer>
  );
}

/**
 * The hero's scene, about 9 seconds: a squeegee crosses a printing screen and the logo appears on
 * the shirt behind its blade; it is stitched on a cap, engraved on a medal and pressed on cards;
 * then a bag, a gift box and a mug join, each with the logo, and the whole set floats gently.
 */
function PrintLive({ film }: { film: Extract<FilmData, { kind: "print-live" }> }) {
  const { pieces } = film;
  return (
    <DepthField className="pp-show">
      <DepthLayer z={3}>
        <div className="sp-cover">
          <Fill src={film.atelier} sizes={FILM_SIZES} eager blur={film.blur} />
        </div>
      </DepthLayer>
      <Piece name="bag" src={pieces.bag} z={7} size={[342, 371]}>
        <div className="pp-panel">
          <Mark kind="dark" />
        </div>
      </Piece>
      <Piece name="shirt" src={pieces.shirt} z={6} size={[730, 914]}>
        <div className="pp-chest">
          <span className="pp-ink">
            <span>
              <Mark kind="print" />
            </span>
          </span>
          <i className="pp-wet" />
          <div className="pp-screen">
            <span className="pp-blade">
              <Image src={pieces.squeegee} alt="" width={448} height={206} sizes="260px" loading="eager" />
              <i />
            </span>
          </div>
        </div>
      </Piece>
      <Piece name="cap" src={pieces.cap} z={10} size={[331, 298]}>
        <Reveal kind="stitched" tool={<i className="pp-needle" />} />
      </Piece>
      <Piece name="medal" src={pieces.medal} z={12} size={[168, 339]}>
        <Reveal kind="engraved" tool={<i className="pp-spark" />} />
      </Piece>
      <Piece name="cards" src={pieces.cards} z={12} size={[329, 211]}>
        <div className="pp-mark pp-mark-foil">
          <Mark kind="foil" />
        </div>
        <span className="pp-glint">
          <i />
        </span>
      </Piece>
      <Piece name="box" src={pieces.box} z={16} size={[314, 300]} wide>
        <div className="pp-tag">
          <Mark kind="print" />
        </div>
      </Piece>
      <Piece name="mug" src={pieces.mug} z={16} size={[304, 280]} wide>
        <div className="pp-panel">
          <Mark kind="dark" />
        </div>
      </Piece>
      {/* Times the scene: it ends when this mark's animation does (9s); the set floats on. */}
      <i className="sp-scene-end" data-scene-end data-floats />
    </DepthField>
  );
}

/** Print & Gifts' own parts, for its route: the hero's scene and its services, "the table" and their sections. */
export const kinds: PageKinds = {
  Scene: ({ film }) => (film.kind === "print-live" ? <PrintLive film={film} /> : null),
  Services: TableServices,
  Details: PrintServiceSections,
  oneScreen: true,
};
