/** Marketing & Social Media's structure: its scene and one stage per service (the copy is in the messages). */
import type { SpecialtyPage } from ".";
import { ai, photo } from "./media";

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
      ai("pv-02-product"),
      ai("pv-03-food"),
      ai("ev-03-launch"),
      ai("mk-07-identity"),
      ai("pv-06-stage"),
      ai("ev-01-hall"),
      ai("mk-02-shoot"),
      ai("pv-09-hall"),
      ai("ev-02-conference"),
    ],
    // The video grows out of the grid's second post, then plays on to these two.
    reel: [ai("ev-03-launch"), ai("mk-07-identity")],
  },
  // The living ground behind the hero and "the way" (D295), with two of the site's faint objects.
  ground: [
    { src: ai("pv-11-play"), start: "44%", top: "89%", width: "6%", depth: 4, wideOnly: true },
    { src: ai("pv-11-ring"), start: "3%", top: "86%", width: "6%", depth: 6 },
  ],
  // The wall: a Flow photo per service (natural colours). The page's own module draws the client's shoe
  // (`mk-unboxing`) onto the screens in the others. The social tile opens with a real post beside it.
  stories: [
    {
      anchor: "branding",
      stage: {
        scene: ai("mk-brand-street"),
        blur: "data:image/webp;base64,UklGRsQAAABXRUJQVlA4ILgAAABQBACdASoYAA0APtFUpEuoJKOhsAgBABoJZQAu/8WwciFQ0swrcncvx+oAAP5r/JYu9c5jub/WShdfqj3jc4keG2IhRB/VJfyJTGw/nDku4StRsH4euuTEELKQUeShaMF/81omBNZ7x3/5z0Exu5Bvi5J/yN6n+398gyu67hD9ntLZ3GG3MFODUIJxVtCtkPpC+0AZxfWTzct9SK2jXYPDy45ib9bf8MkwTOQ38RLZx7SrOF+qAAAA",
      },
    },
    {
      anchor: "content-strategy",
      stage: {
        scene: ai("mk-planning"),
        blur: "data:image/webp;base64,UklGRrQAAABXRUJQVlA4IKgAAABwBACdASoYAA0APtFUo0uoJKMhsAgBABoJZQAD4/HEXhj9I2j3XbVMH4Y0AAD+6pv3zKVmDy77kIRsRGbttdG5AYEpuaEKyXkXgPtpu+VY2aQUgZO6zdrVIMzeyis/nDUWYCucqYhaPK3Y71WTymLZyYDosfjfXtIi8AYjwXLZHCV6OcpggiWr/psjXftqLup8a26+GW2DmSXXbu5nBgaHxc7qVVVAAAA=",
      },
    },
    {
      anchor: "social",
      stage: {
        scene: ai("mk-reel"),
        blur: "data:image/webp;base64,UklGRuYAAABXRUJQVlA4INoAAACQBACdASoYAA0APtFUo0uoJKMhsAgBABoJbACdIE3J/i19WASqEF15x1xceAAA3g8HOHOUKNj7njhzh0AOutot7cXPtrwI9Au71CeqmCvPKONZ9VP9C9cxQCifmdY/vcE0afRLc9RXIni7qXcfGkoKkzvpVtGJ13zjrilwiq9G9jPuxB88VKkxIn/9/g3UAcAj2+Dz9IFojzCWz+UUrHE1boHREUzlldPJ5SSQG/H/Ugd/dHPcPR6XPhIPHed8n4LD03q1TJ2e6cT1FQgODLPiT8mWt4Ku2AAAAA==",
        work: "/images/work/post-sulaiman.webp",
      },
    },
    {
      anchor: "digital-marketing",
      stage: {
        scene: ai("mk-search"),
        blur: "data:image/webp;base64,UklGRsAAAABXRUJQVlA4ILQAAABwBACdASoYAA0APtFUo0uoJKMhsAgBABoJZgCdAYwm1boLaHTikv/Si/t5QAD+tzzLCnh7s+w3+CeIMJWcuGRk+oVG97K4j+z72yHBPwLosUdYOXimWeJf5z9ek44aagPdiPSJ2KB1Ro1gADmHL/PQJN2rrAjXSSIvNDwA6fFmHb4b1UxnhEdQ/bitihjPhH07pY0Kxchqt2xp+L4PLJbXjZVeFVdgdWw/zd8DOEoOJkCgAAA=",
      },
    },
    {
      anchor: "paid-media",
      stage: {
        scene: ai("mk-unboxing"),
        blur: "data:image/webp;base64,UklGRuYAAABXRUJQVlA4INoAAACwBACdASoYAA0APtFUo0uoJKMhsAgBABoJbACdMoJYA9CUiKhIyISfQjjCurKAAP4zgcOaRwQFXsXavOoFH6pF0zVDh8g66g0XLaPAJPRrgzrlD4KSDUcetCV+wMWc5eC2VFx+NlNTPIQUMXKuC9Jk1P8cl4QWAQqmjqcaIzvCTzExFPe4z/0x2JlsHhFN/7WR4cHqMbufraP24pjtnUl4oxcbn2kpJM7De8/Kfj/Hdj/JMkIUyng7k/KqOZASPY1Shwdjcl7grA76/cmVIX7a32+ja/2naklgAA==",
      },
    },
  ],
};

/*
 * The services' own sections (D332) follow one product, the orange shoe, from its identity to its ads.
 * Their pictures are mood imagery, listed per service, so real photos can replace them one service at
 * a time.
 */

/*
 * The services' own sections (D333): each shows another kind of client, named in its scene as an
 * example. Their pictures are mood imagery, listed per service, so real photos can replace them one
 * service at a time.
 */

/** Branding, a new shop: the street that wears its identity (the billboard's panel is drawn over the photo). */
export const STREET = ai("mk-brand-street");

/** Content strategy, a café's new drink: the idea, the video's first frame, the question and the article. */
export const DRINK_PHOTOS = {
  idea: photo("pv-frame-drink", "50% 72%"),
  pieces: [photo("pv-frame-drink", "50% 78%"), photo("pv-frame-drink", "50% 40%"), photo("mk-reel", "20% 70%")],
};

/** Social media, a restaurant: its page's seven photo posts, the video that plays, and the post a customer asks under. */
export const RESTAURANT_PHOTOS = {
  posts: [
    photo("ir-food", "86% 50%"),
    photo("pv-03-food", "80% 50%"),
    photo("ir-12-food", "34% 50%"),
    photo("pv-03-food", "8% 50%"),
    photo("ir-post-table"),
    photo("ir-12-food", "62% 50%"),
    photo("ir-food", "52% 100%"),
  ],
  video: photo("ir-12-food", "42% 50%"),
  asked: photo("pv-03-food", "92% 60%"),
};

/** Digital marketing, a desert tour company: beside its result in the search, and on its page. */
export const DESERT_PHOTOS = { result: photo("ir-desert", "60% 50%"), page: photo("ev-majlis", "50% 50%") };

/** Paid media, a concert: the ad's picture, and its second version's. */
export const CONCERT_PHOTOS = { ad: photo("ev-stage", "50% 50%"), second: photo("pv-frame-event", "50% 60%") };
