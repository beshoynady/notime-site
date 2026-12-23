/**
 * PR & Influencers' structure (D178, D295): its "news spreads" scene and one story per service (the
 * copy is in the messages). A service, not a roster: the pictures show a launch, the press and
 * creators from behind or only their hands, never a name, a handle, a count or a face as an influencer.
 */
import type { NewsObject, SpecialtyPage } from ".";
import { ai } from "./media";

/** The three styles of content the page shows: a table filmed, the desert filmed, a perfume unboxed. */
const STYLES = ["ir-12-food", "ir-13-desert", "ir-14-unboxing"];
const [food, travel, gifts] = STYLES.map(ai);
/** Their small copies, for the report's wall screen. */
const [foodThumb, travelThumb, giftsThumb] = STYLES.map((name) => ai(`${name}-thumb`));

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
    posts: [food, travel, gifts],
  },
  stories: [
    { anchor: "pr", visual: { kind: "press", src: ai("ir-11-press"), mic: ai("ir-10-microphone") } },
    { anchor: "campaign-planning", visual: { kind: "plan-board", src: ai("ir-03-plan"), shots: [food, gifts] } },
    { anchor: "matching", visual: { kind: "styles", styles: [food, travel, gifts] } },
    { anchor: "briefs", visual: { kind: "brief", src: gifts } },
    { anchor: "coordination", visual: { kind: "posting", src: ai("ir-06-coord"), posts: [food, travel, gifts, food] } },
    {
      anchor: "reporting",
      visual: { kind: "report", src: ai("ir-07-report"), thumbs: [foodThumb, travelThumb, giftsThumb] },
    },
  ],
  // Far behind the hero and "the way", blurred and faint.
  ground: [
    { src: ai("ir-10-megaphone"), start: "44%", top: "89%", width: "6%", depth: 4, wideOnly: true },
    { src: ai("ir-10-comment"), start: "3%", top: "86%", width: "6%", depth: 6 },
  ],
};
