/**
 * About page data. The story's three photos are real NO TIME projects (public/images/work/); their
 * captions live in the messages files under aboutPage.story, keyed by `caption`.
 */
export interface StoryPhoto {
  src: string;
  caption: "pavilion" | "majlis" | "awards";
  /** The image `sizes`: the large photo shows about 380px wide on desktop (230px on phones, as it stands forward in
   * the 3D fan), the small ones 220px (120px). */
  sizes: string;
}

/** The fanned photos beside the story: the large one first, then the two small ones. */
const storyPhotos: StoryPhoto[] = [
  { src: "/images/work/egyptair-pavilion-1.webp", caption: "pavilion", sizes: "(min-width: 1024px) 380px, 230px" },
  { src: "/images/work/heritage-5.webp", caption: "majlis", sizes: "(min-width: 1024px) 220px, 120px" },
  { src: "/images/work/uae-pro-league-2.webp", caption: "awards", sizes: "(min-width: 1024px) 220px, 120px" },
];

/** The story photos, in the fan's order. */
export function listStoryPhotos(): StoryPhoto[] {
  return storyPhotos;
}
