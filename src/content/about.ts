/**
 * About page data. The story's three photos are real NO TIME projects (public/images/work/); their
 * captions live in the messages files under aboutPage.story, keyed by `caption`.
 */
export interface StoryPhoto {
  src: string;
  caption: "pavilion" | "majlis" | "awards";
}

/** The fanned photos beside the story: the large one first, then the two small ones. */
const storyPhotos: StoryPhoto[] = [
  { src: "/images/work/egyptair-pavilion-1.webp", caption: "pavilion" },
  { src: "/images/work/heritage-5.webp", caption: "majlis" },
  { src: "/images/work/uae-pro-league-2.webp", caption: "awards" },
];

/** The story photos, in the fan's order. */
export function listStoryPhotos(): StoryPhoto[] {
  return storyPhotos;
}
