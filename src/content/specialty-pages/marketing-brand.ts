/** Marketing & Social Media's structure: its scene and one story per service (the copy is in the messages). */
import type { SpecialtyPage } from ".";
import { ai } from "./media";

/** The five brand colours, as the brand board shows them (Espresso to Ivory), from the theme's tokens. */
const BRAND_COLOURS = ["espresso", "cocoa", "taupe", "champagne", "ivory"].map((name) => `var(--color-${name})`);

/** A calendar thumbnail: stock, shown only inside the drawn calendar marked "Example". */
const thumb = (name: string) => `/images/stock/marketing-brand/cal-${name}.webp`;

export const marketingBrand: SpecialtyPage = {
  slug: "marketing-brand",
  // The owner's picture of a phone with a brand's page beside a laptop (Flow, D202, D295). The page on
  // its screen is drawn in code, from the site's own mood pictures (never client work) and example numbers.
  film: {
    kind: "social-page",
    still: ai("mk-09-social-page"),
    blur: "data:image/webp;base64,UklGRswAAABXRUJQVlA4IMAAAAAQBQCdASoYABIAPu1sq1EppaOiqAqpMB2JYwCdAYzka7DYrFMXlBblOFp6JCS06AmIAPzsGfSkTDEw2LbyNsSUVuKvVF+ukMcMPWK7PUaUcz76AfdJlvUNDexZyaEi342AFapCV/n75sLHnujb7DAllU1u1x7uDCBbMZIO+08hrhQWF88XIZFgY2Nyt3SJ33L2nkcTjV9e+faf5y0g1oXDViE/CyikmYV1gzamvAM9Y5J0nfGpI60tFyiQ/v4BgAA=",
    avatar: ai("pv-02-product"),
    stories: ["ev-03-launch", "pv-03-food", "pv-06-stage", "ev-01-hall", "pv-09-hall"].map(ai),
    grid: [
      { src: ai("pv-02-product"), views: 12_400 },
      { src: ai("pv-03-food"), views: 86_000 },
      { src: ai("ev-03-launch"), views: 9_800 },
      { src: ai("mk-07-identity"), views: 41_200 },
      { src: ai("pv-06-stage"), views: 7_300 },
      { src: ai("ev-01-hall"), views: 22_600 },
      { src: ai("mk-02-shoot"), views: 5_100 },
      { src: ai("pv-09-hall"), views: 18_900 },
      { src: ai("ev-02-conference"), views: 3_400 },
    ],
    // The video grows out of the grid's second post, then plays on to these two.
    reel: [ai("ev-03-launch"), ai("mk-07-identity")],
    counts: { posts: 128, followers: 48_600, climb: [86_000, 340_000, 760_000, 1_200_000] },
  },
  // The living ground behind the hero and "the way" (D295), with two of the site's faint objects.
  ground: [
    { src: ai("pv-11-play"), start: "44%", top: "89%", width: "6%", depth: 4, wideOnly: true },
    { src: ai("pv-11-ring"), start: "3%", top: "86%", width: "6%", depth: 6 },
  ],
  stories: [
    { anchor: "branding", visual: { kind: "brand-board", src: "/images/ai/mk-07-identity.webp", swatches: BRAND_COLOURS, fonts: ["Alexandria", "Montserrat"] } },
    {
      anchor: "social",
      // Real work for a sports federation (the posts and the reel Home shows), so it says "from our work".
      visual: {
        kind: "social-fan",
        posts: ["/images/work/post-sulaiman.webp", "/images/work/post-fatima.webp"],
        video: "/video/reel-mariam.webm",
        poster: "/images/work/reel-mariam.webp",
      },
    },
    {
      anchor: "digital-marketing",
      visual: { kind: "search", src: "/images/ai/mk-04-analytics.webp", sites: ["guide.ae", "venues.ae", "events.ae"], yours: "yourbrand.ae" },
    },
    {
      anchor: "content-strategy",
      visual: {
        kind: "calendar",
        src: "/images/ai/mk-03-planning.webp",
        days: 28,
        posts: [
          { day: 3, lang: "ar", src: thumb("m1") },
          { day: 6, lang: "en", src: thumb("v1") },
          { day: 9, lang: "ar", src: thumb("e2") },
          { day: 12, lang: "en", src: thumb("m3") },
          { day: 16, lang: "en", src: thumb("g1") },
          { day: 20, lang: "en", src: thumb("v3") },
          { day: 23, lang: "ar", src: thumb("e4") },
          { day: 27, lang: "ar", src: thumb("m2") },
        ],
      },
    },
    {
      anchor: "paid-media",
      // The phone and the ad's photo are Flow stills; the shares are an example, as the card says.
      visual: {
        kind: "ad",
        src: "/images/ai/mk-06-phone.webp",
        shot: "/images/ai/mk-02-shoot.webp",
        shares: [
          { channel: "Google", percent: 58 },
          { channel: "Meta", percent: 42 },
        ],
      },
    },
  ],
};
