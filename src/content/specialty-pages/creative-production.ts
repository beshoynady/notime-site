/**
 * Visual Production's structure: its live-show scene and one stage per service (the copy is in the
 * messages). Each stage is a Flow picture of the service (mood imagery, D202) in its natural colours.
 */
import type { Blur, SpecialtyPage } from ".";
import { ai, cutout, photo, type ScenePhoto } from "./media";

/** A Flow picture of a service, with its tiny blurred copy (24px webp), shown until it loads. */
const scene = (name: string, blur: Blur) => ({ scene: ai(`pv-${name}`), blur });

/** NO TIME's own reels, shown on the video service as "Our work" (the same files Home shows). */
export const OUR_REELS = ["up-stand", "reel-mariam"].map((name) => ({ video: `/video/${name}.webm`, poster: `/images/work/${name}.webp` }));

/** One of the site's photos of real work, in a scene that doesn't name it as ours. */
const taken = (path: string, focus = "50% 50%"): ScenePhoto => ({ src: `/images/work/${path}.webp`, focus });

/*
 * The services' own sections: what each scene shows, for a different example in each. Temporary
 * pictures, to be replaced by the client's own one service at a time.
 */

/** Video, a wedding: what the three cameras see, and the finished reel. */
export const WEDDING_PHOTOS = {
  frames: [photo("pv-wedding-film"), photo("ev-wedding", "50% 40%"), taken("private-celebrations/private-celebrations-5")],
  reel: photo("pv-frame-wedding", "50% 20%"),
};

/** Photography, a restaurant's menu: the dish, and the prints beside it. */
export const MENU_PHOTOS = {
  dish: photo("pv-03-food"),
  prints: [photo("ir-12-food", "50% 60%"), taken("catering/catering-4"), taken("catering/catering-6", "50% 60%"), photo("pv-dallah")],
};

/** AI content, a perfume brand: the bottle, the dunes, the same bottle on them, and the flowers (width over height). */
export const PERFUME_PHOTOS = {
  bottle: ai("pv-bottle"),
  dunes: photo("pv-07-dunes", "50% 72%"),
  onDune: cutout("pv-07-bottle", "50% 72%"),
  flowers: {
    peony: { src: ai("pv-flower-peony"), ratio: 368 / 331 },
    orange: { src: ai("pv-flower-orange"), ratio: 404 / 426 },
    pink: { src: ai("pv-flower-pink"), ratio: 288 / 295 },
    coral: { src: ai("pv-flower-coral"), ratio: 332 / 247 },
    blue: { src: ai("pv-flower-blue"), ratio: 238 / 228 },
  },
};

/** Sets, an awards stage: drawn, modelled and built. */
export const STAGE_PHOTOS = { drawing: photo("pv-06-stage-drawing"), model: photo("pv-06-stage-model"), built: photo("pv-06-stage") };

/** Equipment rental: the camera table from above, and the show with its stage, lights and sound desk. */
export const RENTAL_PHOTOS = { table: photo("pv-kit"), show: photo("ev-stage") };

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
    {
      anchor: "video",
      stage: {
        ...scene(
          "wedding-film",
          "data:image/webp;base64,UklGRtIAAABXRUJQVlA4IMYAAADwBACdASoYAA0APtFUo0uoJKMhsAgBABoJYgCdFQAuwAcq42oQ3nS7JUeDAnN2HIAA3lOJyRatXWxnVtEerkkMJeXZdJjpFGlIjO9HPHGSdzF/ZfNmq4qQ9oFjW2zqu36ifU97bc2GQ55SPgU+C4dLOHivn8LqI8GzKCwhHBowI4esH8+UtBG2eJMNdfvA+X1R6apIUaG74/LR7tm0Vs+nezbITmEpXT/xpGk4BE8jRmhje78EMmOoDp/FaLDIWi2ugNIAAAA=",
        ),
        work: OUR_REELS[0].poster,
      },
    },
    {
      anchor: "photography",
      stage: {
        ...scene(
          "photo-shoot",
          "data:image/webp;base64,UklGRtQAAABXRUJQVlA4IMgAAABQBACdASoYAA0APtFUo0uoJKMhsAgBABoJQBUesW+U1FHRO2Zu/G8d2YcQAOJ9izfTG/NOLFmzLLWo1cteeUOyCmZsbepYUb9utqkfaXInmm9JQe3Me66JjNVJgnuc5ba+NrbBszl+Du9LVbUrPjA2HiKF1uvwqAAVIGruirPbcX2jIn14qBWn3Flu9hb3LeH9ij3e7BR/KaKMX5KSJmzx97t2C9a3l/Talc/sOa+LOe6K78oSUvZMswN0OYTlo+AJeZ/MGkwgAA==",
        ),
      },
    },
    {
      anchor: "motion",
      stage: {
        ...scene(
          "motion",
          "data:image/webp;base64,UklGRrgAAABXRUJQVlA4IKwAAACQBACdASoYAA0APtFUo0uoJKMhsAgBABoJZwATwBQbjF6qhFp4EKm/Y+wQH0AA/uyT7gXHnGZETShnxLLqyz9Hj40szmcssakDo94w9kOBXPSZuI0kZa6T+wrZ6zHpy9qOUm8scqFo6DoZpp/YZ0HRdM7wMH491rV7BYmHpSF6osUl9Q7EpuO0cn2Q3XXW4K6VW1j7B4UAOhGa2xv5n/QNtGmlAXnBJvyqQAAA",
        ),
      },
    },
    {
      anchor: "ai-content",
      stage: {
        ...scene(
          "ai",
          "data:image/webp;base64,UklGRqgAAABXRUJQVlA4IJwAAACQBACdASoYAA0APtFUo0uoJKMhsAgBABoJQBdgMYsZsNWMwFSHMIHFqaTwpgAA/s7P0zDOLUO9QEcgLfeu9yYmJAZG3HzW6k7fN7FY06JEFlAIqAWc87j7zIfRqtJ4qyC3vCC0DIJ9N/NV7nIy0t5MZO3a1QG/hnBEFinCHliVP6Vw/ZVYdlmeCB2IJm1ZkqkYN9CHoHotk27gAAA=",
        ),
      },
    },
    {
      anchor: "set-design",
      stage: {
        ...scene(
          "decor",
          "data:image/webp;base64,UklGRsgAAABXRUJQVlA4ILwAAABQBACdASoYAA0APtFUo0uoJKMhsAgBABoJQAB8XUW0zSCDJYLFHfUPqvZAAP6z7/+4o4pNJRUPq4/ARTiq0zOYKBv5h1fTEkOoGG+NITO9pDAwidWGXL6oQjZxKJLWECw1jJBMdIjNt22IvMAUVer3XSlrkMA1BD1os66lOO2VRjJwZBmx3IPkFPBWQ4IjMav/vhwfsI+vEv22bfnYpNGr/Q3gdATSGF60XcNE3pYrl/8bcWqQzWNxiVYAAA==",
        ),
      },
    },
    {
      anchor: "rental",
      stage: {
        ...scene(
          "kit",
          "data:image/webp;base64,UklGRrgAAABXRUJQVlA4IKwAAACQBACdASoYAA0APtFUo0uoJKMhsAgBABoJYgCdMoAluRZARQjXa6fYc1ViggAA4NihniZeBNjtfWwso8gC0evE9jnHhUkw4F5Z6R7VeQI/xsxpIEiolFGdoShFgGSlNvO/TbgaVbMRqXEDGjj7uR039ekJBVrqJ0xMwOeXnTKzWu4dIBox6RO+cOFCch9s9fh4KhJs25LHz+S1tr+tI33xqy5mjCUC7IavBAAA",
        ),
      },
    },
  ],
  // Far behind the hero and "the way", blurred and faint.
  ground: [
    { src: ai("pv-11-play"), start: "44%", top: "89%", width: "6%", depth: 4, wideOnly: true },
    { src: ai("pv-11-sphere"), start: "3%", top: "86%", width: "6%", depth: 6 },
  ],
};
