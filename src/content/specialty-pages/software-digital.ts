/** Websites & Apps' structure: its scene and one story per service (the copy is in the messages). */
import type { SpecialtyPage } from ".";

/** A small photo inside a drawn screen: stock, shown only on the screens marked "Example". */
const stock = (name: string) => `/images/stock/software-digital/${name}.webp`;

/** The example site's photos (its hero and its three cards), shared by the scene and the websites frame. */
const SITE = { photo: stock("e1"), cards: [stock("e2"), stock("m1"), stock("g2")] as [string, string, string] };

/** The example app's five events, shared by the apps and UX frames. */
const FEED = ["e1", "e3", "e2", "e4", "v1"].map(stock);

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
    { anchor: "websites", visual: { kind: "site", src: "/images/ai/sw-02-monitor.webp", ...SITE } },
    { anchor: "apps", visual: { kind: "app", src: "/images/ai/sw-03-phones.webp", feed: FEED, detail: stock("e3") } },
    {
      anchor: "systems",
      visual: {
        kind: "dashboard",
        src: "/images/ai/sw-04-screen.webp",
        today: 128,
        progress: 9,
        rows: [
          { orders: 42, done: true },
          { orders: 37, done: false },
          { orders: 29, done: true },
        ],
      },
    },
    { anchor: "e-commerce", visual: { kind: "shop", src: "/images/ai/sw-05-store.webp", products: [stock("g1"), stock("g2"), stock("g3"), stock("g4")] } },
    { anchor: "ux", visual: { kind: "ux", src: "/images/ai/sw-06-sketch.webp", feed: FEED } },
    { anchor: "ai-consulting", visual: { kind: "workshop", src: "/images/ai/sw-07-workshop.webp" } },
  ],
};
