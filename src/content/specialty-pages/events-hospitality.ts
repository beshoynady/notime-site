/**
 * Events & Hospitality's structure: its film and one stage per service (the copy is in the
 * messages). Each stage is a Flow scene of the occasion (mood imagery, D202, in its natural
 * colours) with, where NO TIME has one, a real photo of its own work beside it.
 */
import type { Blur, SpecialtyPage } from ".";

/** A real photo from NO TIME's own work, in its project folder. */
const work = (project: string, n: number) => `/images/work/${project}/${project}-${n}.webp`;

/** A Flow scene of a service, with its tiny blurred copy (24px webp), shown until it loads. */
const scene = (name: string, blur: Blur) => ({ scene: `/images/ai/ev-${name}.webp`, blur });

/** The conference's day, band by band: the hour, its photo, and which part of the photo stays in a narrow band. The break is NO TIME's own photo. */
export const CONFERENCE_DAY = [
  { hour: "8:30", photo: "/images/ai/ev-desk.webp", focus: "50% 62%" },
  { hour: "10:00", photo: "/images/ai/ev-02-conference.webp", focus: "50% 30%" },
  { hour: "12:30", photo: work("catering", 7), focus: "50% 50%" },
  { hour: "7:30", photo: "/images/ai/ev-award.webp", focus: "50% 70%" },
];

/** The finished stand, the last step of the Exhibitions section. */
export const STAND_PHOTO = "/images/ai/ev-exhibition.webp";

/** The launch and the display after it, the same car in both, and which part of each stays in view. */
export const LAUNCH_PHOTOS = [
  { photo: "/images/ai/ev-launch.webp", focus: "45% 50%" },
  { photo: "/images/ai/ev-launch-mall.webp", focus: "62% 50%" },
];

/** The robot's four roles, in the order of the section's steps. */
export const ROBOT_PHOTOS = ["welcome", "talk", "stage", "show"].map((role) => `/images/ai/ev-robot-${role}.webp`);

/** The moods a celebration can take: the ground, the fabric's colours, and four photos of NO TIME's own work. */
export const MOODS = [
  { ground: "#dde6ef", fabric: ["#3f5d8c", "#a9bdd6", "#fffaf0"], photos: [4, 9, 2, 6].map((n) => work("private-celebrations", n)) },
  {
    ground: "#f6e1d3",
    fabric: ["#c2402a", "#e9a13b", "#2f6b3f"],
    photos: [work("private-celebrations", 1), work("catering", 8), work("private-celebrations", 10), work("catering", 6)],
  },
  {
    ground: "#f3dfdc",
    fabric: ["#d79a94", "#c8a24f", "#fffaf0"],
    photos: [work("private-celebrations", 5), work("catering", 3), work("catering", 9), work("catering", 5)],
  },
];

/** What the tray brings, all NO TIME's own photos, and which part of each stays in its round plate. */
export const TRAY = [
  { photo: work("heritage", 2), focus: "50% 50%" },
  { photo: work("heritage", 5), focus: "50% 60%" },
  { photo: work("heritage", 4), focus: "40% 55%" },
  { photo: work("catering", 4), focus: "40% 50%" },
  { photo: work("catering", 6), focus: "50% 50%" },
  { photo: work("catering", 12), focus: "50% 60%" },
];

/** The stage the four channels build and light. */
export const STAGE_PHOTO = "/images/ai/ev-stage.webp";

export const eventsHospitality: SpecialtyPage = {
  slug: "events-hospitality",
  // Google Flow footage (D202): mood imagery, not a NO TIME project, so it carries no tag.
  film: { kind: "video", video: "/video/ai/ev-01-hall.webm", poster: "/images/ai/ev-01-hall.webp" },
  stories: [
    {
      anchor: "conferences",
      stage: {
        ...scene(
          "award",
          "data:image/webp;base64,UklGRqoAAABXRUJQVlA4IJ4AAAAwBACdASoYAA0APtFUo0uoJKMhsAgBABoJbACdEyAAOrdlmcFSOQ1H/AAA/vWt94NF1f/9jmoOgmk0SHLG/WoFLEoa+F4HOuBVqT3ui1q1pJI1gv9ib0JVXVHRn+D4gulXk0L+aa3rfwYs7HReEe51zlp4zyOOEYIunByRGGBPGVX9OrgdTP7ir6xlbvq3raKc8fSQJ5Y3G2PouAAAAA==",
        ),
        work: work("uae-pro-league", 2),
      },
    },
    {
      anchor: "exhibitions",
      stage: {
        ...scene(
          "exhibition",
          "data:image/webp;base64,UklGRrgAAABXRUJQVlA4IKwAAABQBACdASoYAA0APtFUo0uoJKMhsAgBABoJZQDE2Yu4m2x1qhRwJVKDZSm0AP7p3LCRJ1RFi6z5B1Ny5ZYG010rcoVfvhh9tiN2HqPBCZtjwwavwP6TWs1zL0UgHvCq/EJljPpiheQD1clCM8k3x+A1V2l/ewZ5i2T/6weLx2I5+69Z9z2HNNl/I4OSQf5LKZCk8oxnDTR0mrFP6IJqMHtnzSAo+/QBPLGcdQAA",
        ),
        work: work("egyptair-pavilion", 1),
      },
    },
    {
      anchor: "launches",
      stage: {
        ...scene(
          "launch",
          "data:image/webp;base64,UklGRrwAAABXRUJQVlA4ILAAAABQBACdASoYAA0APtFWo0uoJKMhsAgBABoJQBOgMYYZrtrzUfbmHjfrv8jQAP7qTQsRNblfoQ3DyW/s/He0vwTvGW8cvF7PR9A9Q5tjlSD6MvT9SGehAuIBWQpddJrvax8A5X/fvpW7cXESaDRLB9dTbTDwh+BJkjpZxNlq6uH6aJ0Tfh6yPxvDQbAA+vM08UhaDeh+Au8z2SBUm+ZPP/N9SCutbXZxi7E11J5BWqAAAA==",
        ),
      },
    },
    {
      anchor: "celebrations",
      stage: {
        ...scene(
          "wedding",
          "data:image/webp;base64,UklGRtYAAABXRUJQVlA4IMoAAACQBACdASoYAA0APtFUpEuoJKOhsAgBABoJagCdMoAlmRi67hxhstg9p8rMsgAA/bOiKH/mXLnlBdBNYqCfhgLLMX+LOM6Sn4wYvlqAWTUQXjPLJ8X2WujiUhs56wpC/cqzjULGOU08wI8mr2DyQYsR4ML1QqVgaW3ez7a8YoTh7oGLkliYfHmCBkoIU6KLREgnnJ/0Wh20UltWxvumn69bFLS+BfyK1FJMul3na3Ya5aQTnraEHK3WgEN0qSRDJohnlH+Kw+UxqAAA",
        ),
        work: work("private-celebrations", 3),
      },
    },
    {
      anchor: "hospitality",
      stage: {
        ...scene(
          "majlis",
          "data:image/webp;base64,UklGRsoAAABXRUJQVlA4IL4AAACQBACdASoYAA0APtFUo0uoJKMhsAgBABoJZgCdMoGvji2Im+sc+9td3Hc/lzAA/s4BIXn0WdmgQf0ZQdbFatagTHjH9NEoDtzcMc5vhX/PzDcdmrR0ntdZ+UHnbYHldllOyCRsClQvVTDYxWM+vflmKdenO6TIQXsvuSAl7K9tOsHFfEFJ9ly+ZK512eHTT7ufnbht7E4CaqyUnlQGk5rZ8J/YkucfK1btL5fvK5PqeUgE91wRAuMdh8egAAAA",
        ),
        work: work("heritage", 3),
      },
    },
    {
      anchor: "stage",
      stage: {
        ...scene(
          "stage",
          "data:image/webp;base64,UklGRrYAAABXRUJQVlA4IKoAAABwBACdASoYAA0APtFUo0uoJKMhsAgBABoJYgCdH8AgvhExDiuTYVDQFHafgAD+8xylwbEtNSnZTNZYVtnzXFjo5dWs8nr5ccM6BzGM4LuxlNgQm0Ww6r+kk2icGPmc8qOeB9qG3VNo5vYV3G2byfen1sP2sP2FlwF9fOTUVU8JRB/9Rhqjei6+4NSUNCVslWGZ+hBD0riFAqlsTSDdwflGILdX7IIh2gAAAA==",
        ),
        work: work("private-celebrations", 8),
      },
    },
  ],
};
