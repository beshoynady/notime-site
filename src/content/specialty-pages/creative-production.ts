/** Visual Production's structure: its live-show scene and one story per service (the copy is in the messages). */
import type { SpecialtyPage } from ".";
import { ai } from "./media";

/** One of NO TIME's real films, with its poster (the same files Home shows). */
const film = (name: string) => ({ video: `/video/${name}.webm`, poster: `/images/work/${name}.webp` });

/** The objects that come out of a screen, at their depths. */
const objects = (["ribbon", "sphere", "ring", "film"] as const).map((name) => ({ name, src: ai(`pv-11-${name}`) }));

export const creativeProduction: SpecialtyPage = {
  slug: "creative-production",
  film: {
    kind: "live-show",
    hall: ai("pv-09-hall"),
    blur: "data:image/webp;base64,UklGRpIAAABXRUJQVlA4IIYAAADQAwCdASoYAA4APu1iqU2ppaOiMAgBMB2JYwCdABthrwwY957wnHAA/tCQmaG+3tFxGnf9fs8p8pK60gukakjSyy6BGhD/65vXqrGhdkETHbILJ3pYsM8sH27gONj1he2O9H5zn2pACpKuxis3aTlth/Iu8arCH1gkeRxzJu8tmgsqW/8YAA==",
    crane: ai("pv-10-crane"),
    clapper: { arm: ai("pv-11-clapper-arm"), body: ai("pv-11-clapper-body") },
    objects,
  },
  stories: [
    { anchor: "photography", visual: { kind: "viewfinder", src: ai("pv-09-hall"), prints: [ai("pv-09-hall"), ai("pv-02-product"), ai("pv-03-food")] } },
    { anchor: "video", visual: { kind: "showreel", main: film("showreel"), reels: [film("up-stand"), film("reel-salma")] } },
    { anchor: "motion", visual: { kind: "stage-screen", src: ai("pv-05-screen"), objects: [ai("pv-11-ribbon"), ai("pv-11-sphere"), ai("pv-11-ring")] } },
    { anchor: "ai-content", visual: { kind: "reframe", back: ai("pv-07-dunes"), front: ai("pv-07-bottle") } },
    { anchor: "set-design", visual: { kind: "build-up", drawing: ai("pv-06-stage-drawing"), model: ai("pv-06-stage-model"), src: ai("pv-06-stage") } },
    { anchor: "rental", visual: { kind: "kit", src: ai("pv-08-kit-tall") } },
  ],
  // Far behind the hero and "the way", blurred and faint.
  ground: [
    { src: ai("pv-11-play"), start: "44%", top: "89%", width: "6%", depth: 4, wideOnly: true },
    { src: ai("pv-11-sphere"), start: "3%", top: "86%", width: "6%", depth: 6 },
  ],
};
