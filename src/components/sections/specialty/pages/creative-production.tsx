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

/** The clapperboard's sizes: a fifth of the film, never above its 264px source at 1x. */
const CLAPPER_SIZES = "(min-width: 1024px) 170px, 140px";

/**
 * The hero's scene, a live production in layers: a clapperboard snaps shut, the hall lights up,
 * its big screen comes alive under sweeping beams, the camera crane rises into place in front,
 * a circle on the screen turns into a square, then a play sign, and four objects burst out of the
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
      <i className="pv-dark" />
      {film.objects.map((o, i) => (
        <DepthLayer key={o.name} z={6 + i * 2} className={`pv-o-${o.name}`}>
          <div className="pv-burst" style={nth(i)}>
            <div className="pv-float">
              <Cutout src={o.src} />
            </div>
          </div>
        </DepthLayer>
      ))}
      <DepthLayer z={14}>
        <div className="pv-crane-rise">
          <div className="pv-crane-tilt" data-floats>
            <Image src={film.crane} alt="" width={1094} height={696} sizes="(min-width: 1024px) 620px, 300px" loading="eager" className="sp-cut" />
          </div>
        </div>
      </DepthLayer>
      <DepthLayer z={2}>
        <div className="pv-clap">
          <Cutout src={film.clapper.body} sizes={CLAPPER_SIZES} />
          <Cutout src={film.clapper.arm} sizes={CLAPPER_SIZES} className="pv-clap-arm" />
        </div>
      </DepthLayer>
      {/* Times the scene: it ends when this mark's animation does (8s). */}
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
