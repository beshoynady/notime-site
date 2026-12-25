/**
 * PR & Influencers' structure (D178, D295): its "news spreads" scene and one story per service (the
 * copy is in the messages). A service, not a roster: the pictures show a launch, the press and
 * creators from behind or only their hands, never a name, a handle, a count or a face as an influencer.
 */
import type { NewsObject, SpecialtyPage } from ".";
import { ai } from "./media";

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
        scene: ai("ir-press"),
        blur: "data:image/webp;base64,UklGRqYAAABXRUJQVlA4IJoAAADQAwCdASoYAA0APtFUpEuoJKOhsAgBABoJQBOgBDlvxF+uhvI3OxAA/vXSSPs2gmqCpaMDE+HZ1UcqsBus5CB2kyMkQ1scx1bE53jvT+6v2Q3Yzh72hZOqnqHHilX90X+Rjin4IbaEU8hA6we7ZPFuCHUru68ptzaZC7T2AqhnQYDtxnW8tfhx9+860OGj0D/Te4HkO5oV4AAA",
      },
    },
    {
      anchor: "campaign-planning",
      stage: {
        scene: ai("ir-unveiling"),
        blur: "data:image/webp;base64,UklGRowAAABXRUJQVlA4IIAAAAAQBACdASoYAA0APtFUo0uoJKMhsAgBABoJQBOgBD4LldVGq196pTswAAD+8QwbLkz+5up4MZp+j40NiS+kffUwWmH8RwRiobl/m2eVRtynSl45UvkasEig3ntT6ceA8iYaLeqyacUAH+lCAWYb6Wv6KmWKvEsZ8oFqaLSkbgAAAA==",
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

/** A picture in a service's section, and which part of it stays in view. */
export interface CampaignPhoto {
  src: string;
  focus: string;
}
const photo = (name: string, focus = "50% 50%"): CampaignPhoto => ({ src: ai(name), focus });

/*
 * The services' own sections (D331) tell one campaign, a new perfume's launch. Their pictures are
 * mood imagery, listed per service, so real photos can replace them one service at a time.
 */

/** Public relations: the release's product photo, the press conference and the three cuttings. */
export const PRESS_PHOTOS = {
  product: photo("pv-02-product"),
  conference: photo("ir-press"),
  cuttings: [photo("pv-02-product", "50% 60%"), photo("ir-press", "50% 40%"), photo("pt-box")],
};

/** Choosing influencers: seven prints of content; the first four suit the campaign. */
export const PRINT_PHOTOS = [
  photo("pv-02-product", "50% 60%"),
  photo("ir-14-unboxing", "70% 50%"),
  photo("ir-desert", "75% 50%"),
  photo("ev-majlis", "55% 50%"),
  photo("ir-food"),
  photo("mk-unboxing", "60% 50%"),
  photo("ev-launch-mall", "42% 50%"),
];

/** Briefs: what the draft video opens on, then the final version. */
export const VIDEO_PHOTOS = { draft: photo("pv-02-product"), final: photo("ir-14-unboxing", "68% 50%") };

/** Coordination: the product's box, its filming and the post. */
export const DELIVERY_PHOTOS = { box: photo("pt-box"), filming: photo("ir-14-unboxing", "60% 50%"), post: photo("ir-14-unboxing", "70% 50%") };

/** Reports: the campaign's four posts. */
export const POST_PHOTOS = [photo("pv-02-product", "50% 60%"), photo("ir-14-unboxing", "70% 50%"), photo("ir-desert", "70% 50%"), photo("pt-box")];
