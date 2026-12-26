/**
 * What only Visual Production shows, handed to the template by its route so no other page downloads
 * it: the hero's live-show scene (D295), the services, "the edit", and their own sections. The hero's pictures are Flow
 * stills (D202), cut into layers that move at different depths; the film is decorative, as on every
 * specialty page.
 */
import "./creative-production.css";
import Image from "next/image";
import { DepthField } from "@/components/ui/depth-field";
import { DepthLayer } from "@/components/ui/depth-layer";
import type { FilmData } from "@/content/specialty-pages";
import { Cutout, Fill, FILM_SIZES, nth, type PageKinds } from "../frame-parts";
import { ProductionServiceSections } from "./creative-production-details";
import { EditServices } from "./creative-production-services";

/**
 * The hero's scene, a live production in layers: over the lit hall the big screen comes
 * alive under sweeping beams, a camera jib rolls into place in front,
 * a circle on the screen turns into a square, then a play sign, and three objects burst out of the
 * screen towards us, then float at their depths until paused.
 */
function LiveShow({ film }: { film: Extract<FilmData, { kind: "live-show" }> }) {
  return (
    <DepthField className="pv-show">
      <DepthLayer z={3}>
        <div className="sp-cover pv-hall">
          <Fill src={film.hall} sizes={FILM_SIZES} eager blur={film.blur} />
          <div className="pv-screen">
            <div className="pv-screen-in">
              <Fill src={film.hall} sizes={FILM_SIZES} eager />
            </div>
            <i className="pv-glint" />
            <span className="pv-morph">
              <i className="pv-morph-circle" />
              <i className="pv-morph-square" />
              <i className="pv-morph-play" />
            </span>
          </div>
          {[0, 1, 2].map((n) => (
            <i key={n} className="pv-beam" style={nth(n)} />
          ))}
        </div>
      </DepthLayer>
      {film.objects.map((o, i) => (
        <DepthLayer key={o.name} z={6 + i * 2} className={`pv-o-${o.name}`}>
          <div className="pv-burst" style={nth(i)}>
            <div className="pv-float" data-floats>
              <Cutout src={o.src} />
            </div>
          </div>
        </DepthLayer>
      ))}
      <DepthLayer z={14}>
        <Image src={film.jib} alt="" width={1072} height={714} sizes="(min-width: 1024px) 400px, 260px" loading="eager" className="pv-jib" />
      </DepthLayer>
      {/* Times the scene: it ends when this mark's animation does (17s). */}
      <i className="sp-scene-end" data-scene-end />
    </DepthField>
  );
}

/** Visual Production's own parts, for its route: the hero's scene and its services, "the edit". */
export const kinds: PageKinds = {
  Scene: ({ film }) => (film.kind === "live-show" ? <LiveShow film={film} /> : null),
  Services: EditServices,
  Details: ProductionServiceSections,
  oneScreen: true,
};
