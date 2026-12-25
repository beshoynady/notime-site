/**
 * PR & Influencers' structure (D178, D295): its "news spreads" scene and one story per service (the
 * copy is in the messages). A service, not a roster: the pictures show a launch, the press and
 * creators from behind or only their hands, never a name, a handle, a count or a face as an influencer.
 */
import type { NewsObject, SpecialtyPage } from ".";
import { ai, cutout, photo } from "./media";

/** The objects the news is made of: three that leave the phone, three that come in from the sides. */
const objects = Object.fromEntries((["heart", "comment", "star", "megaphone", "microphone", "camera"] as const).map((name) => [name, ai(`ir-10-${name}`)])) as Record<
  NewsObject,
  string
>;

export const prInfluencers: SpecialtyPage = {
  slug: "pr-influencers",
  film: {
    kind: "news-spread",
    launch: ai("ir-08-unveiling"),
    blur: "data:image/webp;base64,UklGRqoAAABXRUJQVlA4IJ4AAABwBACdASoYAA4APu1iqU2ppaOiMAgBMB2JZgCdAYyUtpzwNYzfnwUSaeeEAAD+oxrA7Gz2OZyd/fWXObR3pfVHzgq9qUZChKudlwRkuzM2qq7vyXXYu+Wxvv2/gXkOx1suyfYvcZ7kA+XmjOfnJ5aFLJ7Hq6L2u+cVhIsyn2K/MXc2tj8uFaYXEkuCGj5K4DkoXIynQhJhRpZUfQdAAA==",
    hands: ai("ir-09-hands"),
    objects,
    // A table filmed, the desert filmed, a perfume unboxed.
    posts: [ai("ir-12-food"), ai("ir-13-desert"), ai("ir-14-unboxing")],
  },
  // The stories: a Flow photo per service (natural colours). The page's own module draws the client's
  // news, what `ir-unveiling` unveils, onto the screens in the others.
  stories: [
    {
      anchor: "pr",
      stage: {
        scene: ai("ir-unveiling"),
        blur: "data:image/webp;base64,UklGRowAAABXRUJQVlA4IIAAAAAQBACdASoYAA0APtFUo0uoJKMhsAgBABoJQBOgBD4LldVGq196pTswAAD+8QwbLkz+5up4MZp+j40NiS+kffUwWmH8RwRiobl/m2eVRtynSl45UvkasEig3ntT6ceA8iYaLeqyacUAH+lCAWYb6Wv6KmWKvEsZ8oFqaLSkbgAAAA==",
      },
    },
    {
      anchor: "campaign-planning",
      stage: {
        scene: ai("ir-03-plan"),
        blur: "data:image/webp;base64,UklGRqAAAABXRUJQVlA4IJQAAABQBACdASoYAA0APrVInkmnJCKhMAgA4BaJYwCdMoGv/gPfRRQlCF5zKPLAAP7gvaLQuO+kspYwGEKhIxXy8JoDIYsI9qOS95KaQuuMDyts5txNQ6clhgOhir/EA3i2HaB1Pg1PGmqEBi/Bnu69xElq8hfnVqZlZ+RLcNoGy0KKhWN8Uzl4SONmhp7e9wK2jKlXvywA",
      },
    },
    {
      anchor: "matching",
      stage: {
        scene: ai("ir-creators-event"),
        blur: "data:image/webp;base64,UklGRuYAAABXRUJQVlA4INoAAACwBACdASoYAA0APtFUo0uoJKMhsAgBABoJZACdMoAywDIDl205nnTDfnHcgMWAAP2+wPq8jBNrM8/lMOs9yF0gDPqlR2hY5RBEXV44a/EftwUfIoyYAbdyDUoWkhLOuoPvkywNewhuES9BPZxTr7GWA8la+4aSM3+ZcgHyfA5RhufCrUjM0vIDgW2IZk/eCXw51dFQrmCzzyTNUwSx/qHjT2NCzHSRlAMd255/NVTBwffo7ouUPbYIG4SQCFh1oAIn1IZ0070kOmDvh3I8IgQqsqh35PBI3CAAAA==",
      },
    },
    {
      anchor: "briefs",
      stage: {
        scene: ai("ir-desert"),
        blur: "data:image/webp;base64,UklGRrgAAABXRUJQVlA4IKwAAACwBACdASoYAA0APtFWo0uoJKMhsAgBABoJbACdMoMYHYAAUg+219vyETZBMrAAAP6xUuDC8vb2Hzv8WLD1HZ+DhkJkRcZRnhcH2D68fok8Host+iM0ss2X6lkbqp2m0Z6LOiYqGooP8giAJcMtfhSDaKsclQ5QNeZdxo/nxRo/O7Q65utRga9Y/Tfo0z5r54fuAU6ex9+n4KE9m71Nn1G8zHNT4X8z/8M2uOAA",
      },
    },
    {
      anchor: "coordination",
      stage: {
        scene: ai("ir-food"),
        blur: "data:image/webp;base64,UklGRs4AAABXRUJQVlA4IMIAAABQBACdASoYAA0APtFUo0uoJKMhsAgBABoJQBOiP/xa5rSzp53ZzSqWBdgAAP6t8BNUfZ8aite64ioCYiaPiJmNw/0FOH9iVCb+LxdSNCL8KOppfQB5rKXnzg13HVBCp8NAfw5DbCwD0wU6jzw7YhQKb1bqG71DhO773G/mYgVf5mAhHjExj4Q5POh+lVOD7+f8KmKTY1Nu90RV18zXB1uX8+cH1hKo+U/Vmp/WIRGAlhcM5mraZ5ykDvO5D4tZYOIAAA==",
      },
    },
    {
      anchor: "reporting",
      stage: {
        scene: ai("ir-07-report"),
        blur: "data:image/webp;base64,UklGRsAAAABXRUJQVlA4ILQAAABwBACdASoYAA0APtFUo0uoJKMhsAgBABoJQBOmUAXoJn4YeaqDnvV78YugeADOPqwOnWnA9jyKaH7BfOr/5tXsB54OfSjwI3w0xk9+yTTEaIeMkwWojG62NY5W1F5IsqpsdgWOlPmey6ZLVwGxsLk5lLs69q3hNn3WRlEvuNbHwOfKZS/VyBQHgTRFfTeghQG4KNhB4Fsv/3qHYzIBo0kWJ4pz/4Mtb875BHy6OjSK4UpQoAA=",
      },
    },
  ],
  // Far behind the hero and "the way", blurred and faint.
  ground: [
    { src: ai("ir-10-megaphone"), start: "44%", top: "89%", width: "6%", depth: 4, wideOnly: true },
    { src: ai("ir-10-comment"), start: "3%", top: "86%", width: "6%", depth: 6 },
  ],
};

/** The press conference: in the opening scene, and in the Public relations section. */
export const PRESS = ai("ir-press");

/*
 * The services' own sections (D331, D332): each shows another kind of client, named in its scene as an
 * example. Their pictures are mood imagery, listed per service, so real photos can replace them one
 * service at a time.
 */

/** Public relations, a car showroom's opening: the news's photo, the press conference and the three cuttings. */
export const PRESS_PHOTOS = {
  news: photo("ev-launch-mall", "45% 60%"),
  conference: photo("ir-press"),
  cuttings: [photo("ev-launch-mall", "40% 60%"), photo("ir-press", "50% 40%"), photo("ev-launch-mall", "88% 60%")],
};

/** Choosing influencers, a restaurant's opening: seven prints of content; the first four suit the campaign. */
export const PRINT_PHOTOS = [
  photo("ir-food", "62% 50%"),
  photo("ev-majlis", "55% 50%"),
  photo("mk-reel", "50% 50%"),
  photo("ir-desert", "75% 50%"),
  photo("mk-unboxing", "60% 50%"),
  photo("ev-launch-mall", "42% 50%"),
  photo("ir-14-unboxing", "70% 50%"),
];

/** Briefs, a sports shoe's launch: what the draft video opens on (a cut-out), then the final version. */
export const VIDEO_PHOTOS = { draft: cutout("mk-shoe"), final: photo("mk-unboxing", "64% 50%") };

/** Coordination, a perfume's launch: the product's box, its filming and the post. */
export const DELIVERY_PHOTOS = { box: cutout("pt-box"), filming: photo("ir-14-unboxing", "60% 50%"), post: photo("ir-14-unboxing", "70% 50%") };

/** Reports, a trade show's campaign: its four posts. */
export const POST_PHOTOS = [photo("ev-exhibition", "45% 50%"), photo("ir-creators-event", "35% 50%"), photo("ev-award", "50% 60%"), photo("pv-event-film", "60% 50%")];
