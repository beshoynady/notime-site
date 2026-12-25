/** A mood picture (Flow, D202), in public/images/ai/, as the page data names it. */
export const ai = (name: string) => `/images/ai/${name}.webp`;

/** A picture in a service's scene, and which part of it stays in view. */
export interface ScenePhoto {
  src: string;
  focus: string;
}
export const photo = (name: string, focus = "50% 50%"): ScenePhoto => ({ src: ai(name), focus });
