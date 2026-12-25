/**
 * What only PR & Influencers shows (D178, D295), handed to the template by its route: the hero's
 * "news spreads" scene and the services, "the stories". A service, not a roster: creators are seen
 * from behind or only their hands, and no picture names a person, a handle or a count. The pictures
 * are Flow stills (D202), cut into layers where they need it; the film is decorative, as on every
 * specialty page.
 */
import "./pr-influencers.css";
import Image from "next/image";
import { DepthField } from "@/components/ui/depth-field";
import { DepthLayer } from "@/components/ui/depth-layer";
import type { FilmData, NewsObject } from "@/content/specialty-pages";
import { Cutout, Fill, FILM_SIZES, nth, type PageKinds } from "../frame-parts";
import { InfluenceServiceSections } from "./pr-influencers-details";
import { StoriesServices } from "./pr-influencers-services";

/** The `sizes` of the post cards' pictures. */
const POST_SIZES = "(min-width: 1024px) 180px, 120px";

/** A play sign on a post's picture. */
function PlaySign() {
  return (
    <svg className="pi-play" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="12" />
      <path d="M10 8l6 4-6 4z" />
    </svg>
  );
}

/** One digit of the phone's timer: a column of digits 0 to count − 1 that rolls (pr-influencers.css). */
function Digits({ className, count }: { className: string; count: number }) {
  return (
    <span className="pi-roll">
      <span className={className}>
        {Array.from({ length: count }, (_, d) => (
          <b key={d}>{d}</b>
        ))}
      </span>
    </span>
  );
}

/** Where the camera flashes go off in the crowd, on the launch photo (its own percentages), one after another. */
const FLASHES = [
  { x: "19%", y: "38%" },
  { x: "77%", y: "57%" },
  { x: "20%", y: "54%" },
  { x: "90%", y: "61%" },
  { x: "35%", y: "47%" },
];

/** The hero's scene, layer by layer: the launch, its flashes, the objects from the sides, the post cards, the hands filming, the objects leaving the phone. */
function NewsSpread({ film }: { film: Extract<FilmData, { kind: "news-spread" }> }) {
  const placed = (name: NewsObject, z: number) => (
    <DepthLayer key={name} z={z} className={`pi-o pi-o-${name}`}>
      <div className="pi-in">
        <div className="pi-float" data-floats>
          <Cutout src={film.objects[name]} sizes="(min-width: 1024px) 130px, 80px" />
        </div>
      </div>
    </DepthLayer>
  );
  return (
    <DepthField className="pi-show">
      <DepthLayer z={2}>
        <div className="sp-cover pi-launch">
          <Fill src={film.launch} sizes={FILM_SIZES} eager blur={film.blur} />
          {FLASHES.map((f, i) => (
            <i key={f.x + f.y} className="pi-flash" style={{ left: f.x, top: f.y, ...nth(i) }} />
          ))}
        </div>
      </DepthLayer>
      {placed("megaphone", 5)}
      {placed("microphone", 7)}
      {placed("camera", 6)}
      <DepthLayer z={9}>
        {film.posts.map((src, i) => (
          <div key={src} className="pi-card" style={nth(i)}>
            <div className="pi-card-in">
              <Fill src={src} sizes={POST_SIZES} />
              <PlaySign />
            </div>
          </div>
        ))}
      </DepthLayer>
      <DepthLayer z={12}>
        <div className="pi-hands-rise">
          <div className="pi-hands">
            <Image src={film.hands} alt="" width={847} height={558} sizes="(min-width: 1024px) 400px, 92vw" loading="eager" className="pi-hands-img" />
            {/* The phone films this launch: a live copy of the back layer on its screen, with a recording dot and a timer. */}
            <div className="pi-screen">
              <div className="pi-screen-in">
                {/* The same sizes as the back layer, so the browser reuses its download. */}
                <Fill src={film.launch} sizes={FILM_SIZES} />
              </div>
              <span className="pi-rec lat">
                <i />
                <span>
                  {"00:"}
                  <Digits className="pi-tens" count={6} />
                  <Digits className="pi-ones" count={10} />
                </span>
              </span>
            </div>
          </div>
        </div>
      </DepthLayer>
      {placed("star", 14)}
      {placed("comment", 16)}
      {placed("heart", 18)}
      {/* Times the scene: it ends when this mark's animation does (8s); the objects float on. */}
      <i className="sp-scene-end" data-scene-end />
    </DepthField>
  );
}

/** PR & Influencers' own kinds, for its route: the hero's scene and the services, "the stories". */
export const kinds: PageKinds = {
  Scene: ({ film }) => (film.kind === "news-spread" ? <NewsSpread film={film} /> : null),
  Services: StoriesServices,
  Details: InfluenceServiceSections,
  oneScreen: true,
};
