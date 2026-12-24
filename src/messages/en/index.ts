/** The English messages: every file in this folder, joined into the one tree next-intl reads. */
import type { SpecialtyCopy } from "@/content/specialty-pages";
import { joinMessages } from "../join";
import about from "./about.json";
import common from "./common.json";
import contact from "./contact.json";
import home from "./home.json";
import layout from "./layout.json";
import legacy from "./legacy.json";
import legal from "./legal.json";
import notFound from "./not-found.json";
import creative from "./specialties/creative-production.json";
import events from "./specialties/events-hospitality.json";
import marketing from "./specialties/marketing-brand.json";
import pr from "./specialties/pr-influencers.json";
import print from "./specialties/production-print-gifts.json";
import software from "./specialties/software-digital.json";
import specialties from "./specialties/shared.json";
import work from "./work.json";

/** A specialty page's file: its copy under `specialtyPages.<slug>`, checked against the template's shape. */
type SpecialtyFile = { specialtyPages: Record<string, SpecialtyCopy> };

/** Each file by its path in this folder (the messages test checks that none is missing). */
export const files = {
  "common.json": common,
  "layout.json": layout,
  "home.json": home,
  "about.json": about,
  "contact.json": contact,
  "work.json": work,
  "legal.json": legal,
  "not-found.json": notFound,
  "specialties/shared.json": specialties,
  "specialties/events-hospitality.json": events satisfies SpecialtyFile,
  "specialties/marketing-brand.json": marketing satisfies SpecialtyFile,
  "specialties/software-digital.json": software satisfies SpecialtyFile,
  "specialties/creative-production.json": creative satisfies SpecialtyFile,
  "specialties/pr-influencers.json": pr satisfies SpecialtyFile,
  "specialties/production-print-gifts.json": print satisfies SpecialtyFile,
  "legacy.json": legacy,
};

export default joinMessages(files);
