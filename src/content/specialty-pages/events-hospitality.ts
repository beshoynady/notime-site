/** Events & Hospitality's structure: its film and one story per service (the copy is in the messages). */
import type { SpecialtyPage } from ".";

/** A real photo from NO TIME's own work, in its project folder. */
const work = (project: string, n: number) => `/images/work/${project}/${project}-${n}.webp`;

export const eventsHospitality: SpecialtyPage = {
  slug: "events-hospitality",
  arabicDigits: true,
  // Google Flow footage (D202): mood imagery, not a NO TIME project, so it carries no tag.
  film: { kind: "video", video: "/video/ai/ev-01-hall.webm", poster: "/images/ai/ev-01-hall.webp" },
  stories: [
    {
      anchor: "conferences",
      visual: {
        kind: "video-inset",
        // Flow footage of a hall filling (D202); the inset is a real award night.
        video: "/video/ai/ev-02-conference.webm",
        poster: "/images/ai/ev-02-conference.webp",
        inset: { src: work("uae-pro-league", 2), caption: "awardNight" },
      },
    },
    {
      anchor: "exhibitions",
      visual: {
        kind: "stack",
        photos: [
          { src: work("egyptair-pavilion", 1), caption: "airshow" },
          { src: work("smith-gulf", 1), caption: "screens" },
          { src: work("sandoz", 1), caption: "display" },
        ],
      },
    },
    // A Flow still of the reveal (D202).
    { anchor: "launches", visual: { kind: "push-in", src: "/images/ai/ev-03-launch.webp" } },
    {
      anchor: "celebrations",
      visual: {
        kind: "crossfade",
        main: [work("private-celebrations", 3), work("private-celebrations", 5), work("private-celebrations", 2)],
        side: [work("private-celebrations", 9), work("catering", 6)],
      },
    },
    {
      anchor: "hospitality",
      visual: {
        kind: "reel",
        photos: [work("heritage", 3), work("catering", 13), work("heritage", 4), work("catering", 4), work("heritage", 5), work("catering", 12), work("heritage", 2)],
      },
    },
    { anchor: "stage", visual: { kind: "beams", photo: { src: work("private-celebrations", 8), caption: "rigging" } } },
  ],
};
