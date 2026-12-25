/** Websites & Apps' structure: its scene and one story per service (the copy is in the messages). */
import type { SpecialtyPage } from ".";

/** A small photo inside a drawn screen: stock, shown only on the drawn example screens. */
const stock = (name: string) => `/images/stock/software-digital/${name}.webp`;

/** The example site's photos (its hero and its three cards), as the hero's scene shows them; the websites screen has a larger photo. */
const SITE = { photo: stock("e1"), cards: [stock("e2"), stock("m1"), stock("g2")] as [string, string, string] };

/** A mood picture in natural colours: the services stage draws its screens large, so their pictures are too. */
const mood = (name: string) => `/images/ai/${name}.webp`;

/** The example restaurant's pictures: its home page's photo, its three kinds of dish, and the photo its team changes to. */
export const RESTAURANT = {
  photo: mood("pv-03-food"),
  dishes: [mood("ir-12-food"), mood("ir-food"), mood("pv-frame-drink")] as [string, string, string],
  edited: mood("ev-majlis"),
};

/** The sports shop's products, as cut-outs. */
export const PRODUCTS: [string, string, string, string] = [mood("mk-shoe"), mood("pt-shirt"), mood("pt-cap"), mood("pt-bottle")];

/** The trips app's pictures: its first trip, and the other bookings in its desktop version. */
export const TRIPS = { balloons: mood("ir-desert"), dinner: mood("ev-majlis"), waterfront: mood("ir-quay") };

/** The photos the opening scene's design is offered: the first is on the page, and the second (the site's own) replaces it. */
export const PHOTO_CHOICES = [mood("ir-12-food"), RESTAURANT.photo, mood("ir-food")];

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
    { anchor: "websites", visual: { kind: "site", photo: RESTAURANT.photo, dishes: RESTAURANT.dishes } },
    { anchor: "apps", visual: { kind: "app", photo: TRIPS.balloons } },
    { anchor: "systems", visual: { kind: "dashboard" } },
    { anchor: "e-commerce", visual: { kind: "shop", products: PRODUCTS } },
    { anchor: "ux", visual: { kind: "ux" } },
    { anchor: "ai-consulting", visual: { kind: "assistant", photo: mood("ev-majlis") } },
  ],
};
