/** Marketing & Social Media's structure: its scene and one story per service (the copy is in the messages). */
import type { SpecialtyPage } from ".";

/** The five brand colours, as the brand board shows them (Espresso to Ivory), from the theme's tokens. */
const BRAND_COLOURS = ["espresso", "cocoa", "taupe", "champagne", "ivory"].map((name) => `var(--color-${name})`);

/** A calendar thumbnail: stock, shown only inside the drawn calendar marked "Example". */
const thumb = (name: string) => `/images/stock/marketing-brand/cal-${name}.webp`;

export const marketingBrand: SpecialtyPage = {
  slug: "marketing-brand",
  // A Flow still of a desk (D202) under the drawn sheet; the two posts on it are real work.
  film: { kind: "brand-sheet", still: "/images/ai/mk-01-desk.webp", posts: ["/images/work/post-mariam.webp", "/images/work/post-fatima.webp"] },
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
