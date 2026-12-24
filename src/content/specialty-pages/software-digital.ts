/** Websites & Apps' structure: its scene and one story per service (the copy is in the messages). */
import type { SpecialtyPage } from ".";

/** A small photo inside a drawn screen: stock, shown only on the drawn example screens. */
const stock = (name: string) => `/images/stock/software-digital/${name}.webp`;

/** The example site's photos (its hero and its three cards), as the hero's scene shows them; the websites screen has a larger photo. */
const SITE = { photo: stock("e1"), cards: [stock("e2"), stock("m1"), stock("g2")] as [string, string, string] };

/** A mood picture in natural colours: the services stage draws its screens large, so their pictures are too. */
const mood = (name: string) => `/images/ai/${name}.webp`;

/** The example app's five events, shared by the apps and UX screens. */
const FEED = ["ev-launch", "ev-exhibition", "ir-12-food", "ev-majlis", "ev-award"].map(mood);

/** The photos the opening scene's design is offered: the first is on the page, and the second (the site's own) replaces it. */
export const PHOTO_CHOICES = [mood("ev-wedding"), mood("ev-majlis"), mood("ev-stage")];

export const softwareDigital: SpecialtyPage = {
  slug: "software-digital",
  // A Flow still of a laptop (D202) with its screen drawn in code.
  film: {
    kind: "code-screen",
    still: "/images/ai/sw-01-laptop.webp",
    blur: "data:image/webp;base64,UklGRpIAAABXRUJQVlA4IIYAAAAQBACdASoYAA4APu1krU2ppaSiMAgBMB2JQBadBClchxCNjnNJav04gAD+1qP9CYfhN2LT+HWSGWbM+nwH662Hp0tPUwgOBc5ov9uEwle6DFKq6dTsiok5OnldwDOVilbn7k1Iae9dPLVOaWXb3wEiiqizLMxlPUFEzg4c6yny06gvUwAAAA==",
    ...SITE,
  },
  stories: [
    { anchor: "websites", visual: { kind: "site", photo: mood("ev-majlis") } },
    { anchor: "apps", visual: { kind: "app", src: mood("ev-launch"), feed: FEED, detail: mood("ev-exhibition") } },
    {
      anchor: "systems",
      visual: {
        kind: "dashboard",
        rows: [{ done: true }, { done: false }, { done: true }],
      },
    },
    {
      anchor: "e-commerce",
      visual: {
        kind: "shop",
        products: [mood("sw-product-notebook"), mood("sw-product-bottle"), mood("sw-product-giftbox"), mood("sw-product-bag")],
      },
    },
    { anchor: "ux", visual: { kind: "ux", src: "/images/ai/sw-06-sketch.webp", feed: FEED } },
    { anchor: "ai-consulting", visual: { kind: "workshop", src: "/images/ai/sw-07-workshop.webp" } },
  ],
};
