/**
 * The opening scene of Marketing's wall (14.8s, timed in marketing-brand-opening.css). The client
 * picks a product; that same shoe leaps onto the street billboard, into a search result and onto a
 * phone, each picture large and then settling into its tile of the wall; two more phones light
 * up with it, one thumb orders, and a new order arrives. Then the wall is whole. To screen readers it is
 * one picture, described by `alt`.
 */
import Image from "next/image";
import type { StageItem } from "@/content/specialty-pages";
import { nth } from "../frame-parts";
import { HandPhone, SHOE, WallPhoto } from "./marketing-brand-pictures";

/** The services whose pictures the shoe visits, in the scene's order; the first is the client's product. */
const ROUTE = ["paid-media", "branding", "digital-marketing", "social"];

/** The products to pick from, with the shoe in the middle. */
const PRODUCTS = ["/images/ai/mk-pick-cap.webp", SHOE.src, "/images/ai/mk-pick-bottle.webp"];

/** A small picture used as it is (the shoe's file is the one the drawings already load). */
function Small({ src, className }: { src: string; className?: string }) {
  return <Image src={src} alt="" width={200} height={158} unoptimized className={className} />;
}

export function Opening({ items, words, sizes, rtl }: { items: readonly StageItem[]; words: Record<string, string>; sizes: string; rtl: boolean }) {
  return (
    <div className="mw-scene" role="img" aria-label={words.alt}>
      {ROUTE.map((anchor, n) => {
        const item = items.find((one) => one.anchor === anchor);
        return (
          item && (
            <div key={anchor} className={`mw-big mw-big-${n} mw-pic`} data-big={anchor}>
              <WallPhoto item={item} sizes={sizes} rtl={rtl} />
            </div>
          )
        );
      })}

      <div className="mw-pick">
        <b>{words.pick}</b>
        <div>
          {PRODUCTS.map((src) => (
            <span key={src} className={src === SHOE.src ? "mw-pick-one is-it" : "mw-pick-one"}>
              <Small src={src} />
            </span>
          ))}
        </div>
        <i className="mw-touch" />
      </div>

      {/* Two more people see it: their hands come in from the sides, and their phones light up. */}
      {[0, 1].map((n) => (
        <div key={n} className={`mw-hand mw-hand-${n}`} style={nth(n)}>
          <div>
            <HandPhone />
          </div>
        </div>
      ))}
      <i className="mw-tap" />
      <div className="mw-order">
        <Small src={SHOE.src} />
        <b>{words.order}</b>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 12.5l4.5 4.5L19 7.5" />
        </svg>
      </div>

      <Small src={SHOE.src} className="mw-shoe" />
      {/* The scene ends with this mark. */}
      <i className="mw-end" data-scene-end />
    </div>
  );
}
