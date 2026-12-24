/**
 * What only Marketing & Social Media shows, handed to the template by its route so no other page
 * downloads it: the hero's scene (the social page) and the services, "the wall".
 */
import type { SceneWords } from "@/content/specialty-pages";
import type { PageKinds } from "../frame-parts";
import { SocialPage } from "./marketing-brand-scene";
import { MarketingServices } from "./marketing-brand-services";

// The copy is checked against SCENE_KEYS by the tests, so the scene's words can be typed by them.
export const kinds: PageKinds = {
  Scene: ({ film, words }) => (film.kind === "social-page" ? <SocialPage film={film} words={words as SceneWords<"social-page">} /> : null),
  Services: MarketingServices,
  oneScreen: true,
};
