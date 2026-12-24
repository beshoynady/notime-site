/**
 * Events & Hospitality's structure: its film and one stage per service (the copy is in the
 * messages). Each stage is a Flow scene of the occasion (mood imagery, D202, in its natural
 * colours) with, where NO TIME has one, a real photo of its own work beside it.
 */
import type { SpecialtyPage } from ".";

/** A real photo from NO TIME's own work, in its project folder. */
const work = (project: string, n: number) => `/images/work/${project}/${project}-${n}.webp`;

/** A Flow scene of a service. */
const scene = (name: string) => `/images/ai/ev-${name}.webp`;

export const eventsHospitality: SpecialtyPage = {
  slug: "events-hospitality",
  arabicDigits: true,
  // Google Flow footage (D202): mood imagery, not a NO TIME project, so it carries no tag.
  film: { kind: "video", video: "/video/ai/ev-01-hall.webm", poster: "/images/ai/ev-01-hall.webp" },
  stories: [
    { anchor: "conferences", stage: { scene: scene("award"), work: work("uae-pro-league", 2) } },
    { anchor: "exhibitions", stage: { scene: scene("exhibition"), work: work("egyptair-pavilion", 1) } },
    { anchor: "launches", stage: { scene: scene("launch") } },
    { anchor: "celebrations", stage: { scene: scene("wedding"), work: work("private-celebrations", 3) } },
    { anchor: "hospitality", stage: { scene: scene("majlis"), work: work("heritage", 3) } },
    { anchor: "stage", stage: { scene: scene("stage"), work: work("private-celebrations", 8) } },
  ],
};
