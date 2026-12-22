/**
 * The quote brief on /contact (D211, D222), as pure functions: what a link preselects, what each
 * of the three steps needs, and the WhatsApp message the brief becomes. The words come from the
 * messages files and are passed in, so this module holds no copy of its own.
 */
import { listSpecialties, type SpecialtySlug } from "@/content/specialties";
import { buildMessage, normalizeDigits, sourceLine } from "./whatsapp";

/** The seven tiles, in the canvas order: the six specialties, then the whole project. */
export const NEEDS = [...listSpecialties().map((s) => s.slug), "whole"] as readonly (SpecialtySlug | "whole")[];
export type Need = SpecialtySlug | "whole";

/** The start choices, in the canvas order. */
export const START_CHOICES = ["month", "quarter", "later", "undecided"] as const;
export type StartChoice = (typeof START_CHOICES)[number];

/** Everything the visitor fills in, across the three steps. */
export interface Brief {
  needs: Need[];
  start: StartChoice | "";
  place: string;
  details: string;
  name: string;
  company: string;
  whatsapp: string;
  email: string;
}

/** A fresh brief, with the prototype's default start choice already checked. */
export const emptyBrief = (): Brief => ({ needs: [], start: "month", place: "", details: "", name: "", company: "", whatsapp: "", email: "" });

/** Service anchors that were renamed, old → new, so a link already shared still preselects its tile. */
const RENAMED_ANCHORS: ReadonlyMap<string, string> = new Map([["print-store", "print-ordering"]]);

/** Each service anchor → the specialty it belongs to, for the old `?service=` links. */
const SERVICE_NEED: ReadonlyMap<string, SpecialtySlug> = new Map(listSpecialties().flatMap((s) => s.services.map((sv) => [sv.anchor, s.slug] as const)));

/** A known tile, or null. */
const asNeed = (value: string | null): Need | null => (value && (NEEDS as readonly string[]).includes(value) ? (value as Need) : null);

/**
 * The tile a link preselects: `?need=` (a specialty slug or `whole`), then the old `?category=`
 * and `?service=` links. Anything else gives null and is never shown back (D222.1).
 */
export function parseNeed(search: string): Need | null {
  const query = new URLSearchParams(search);
  const direct = asNeed(query.get("need")) ?? asNeed(query.get("category"));
  if (direct) return direct;
  const service = query.get("service");
  if (!service) return null;
  return SERVICE_NEED.get(RENAMED_ANCHORS.get(service) ?? service) ?? null;
}

/** The quote page with a tile already chosen (D222): the link `parseNeed` reads back. */
export function quoteHref(need: Need): string {
  return `/contact?need=${need}`;
}

/** The fields a step can block on, and the message key of each error (`contactPage.errors`). */
export type BriefField = "needs" | "start" | "name" | "whatsapp" | "email";
export type BriefError = "needsRequired" | "startRequired" | "nameRequired" | "whatsappRequired" | "whatsappInvalid" | "emailInvalid";
export type BriefErrors = Partial<Record<BriefField, BriefError>>;

/** Sets one field of the brief (the step components' change handler). */
export type UpdateBrief = <K extends keyof Brief>(field: K, value: Brief[K]) => void;

/** The fields each step checks, in the order they appear on screen. */
const STEP_FIELDS: readonly (readonly BriefField[])[] = [["needs"], ["start"], ["name", "whatsapp", "email"]];

/** The error a field has right now, or null when it is fine. */
function fieldError(field: BriefField, brief: Brief): BriefError | null {
  switch (field) {
    case "needs":
      return brief.needs.length ? null : "needsRequired";
    case "start":
      return brief.start ? null : "startRequired";
    case "name":
      return brief.name.trim() ? null : "nameRequired";
    case "whatsapp": {
      const number = normalizeDigits(brief.whatsapp).trim();
      if (!number) return "whatsappRequired";
      // Digits with the usual separators, 8 to 15 digits in all (E.164).
      return /^\+?[\d\s().-]+$/.test(number) && /^\d{8,15}$/.test(number.replace(/\D/g, "")) ? null : "whatsappInvalid";
    }
    case "email": {
      const email = brief.email.trim();
      return !email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? null : "emailInvalid";
    }
  }
}

/** One error key per field that blocks the step (0–2), or the whole brief when no step is given. */
export function validateBrief(brief: Brief, step?: number): BriefErrors {
  const fields = step === undefined ? STEP_FIELDS.flat() : (STEP_FIELDS[step] ?? []);
  const errors: BriefErrors = {};
  for (const field of fields) {
    const error = fieldError(field, brief);
    if (error) errors[field] = error;
  }
  return errors;
}

/** The words a message needs (`contactPage.message` in the messages files). */
export interface QuoteLabels {
  /** "Hello NO TIME, I’d like to request a quote." */
  hi: string;
  /** Between two services: ", " or "، ". */
  separator: string;
  /** "I found you through {channel}." */
  source: string;
  rows: Record<QuoteRowKey, string>;
  needs: Record<Need, string>;
  starts: Record<StartChoice, string>;
}

export type QuoteRowKey = "needs" | "start" | "place" | "details" | "name" | "company" | "email";

/** One "label: value" row of the message; `required` rows show a blank bar in the preview while empty. */
export interface QuoteRow {
  key: QuoteRowKey;
  label: string;
  value: string;
  required: boolean;
}

/**
 * The message rows in the prototype's order, empty ones included, so the live preview and the
 * sent text come from the same list. The visitor's own number is left out: WhatsApp shows it.
 */
export function quoteRows(brief: Brief, labels: QuoteLabels): QuoteRow[] {
  const needs = NEEDS.filter((need) => brief.needs.includes(need)).map((need) => labels.needs[need]);
  const values: [QuoteRowKey, string, boolean][] = [
    ["needs", needs.join(labels.separator), true],
    ["start", brief.start ? labels.starts[brief.start] : "", true],
    ["place", brief.place, false],
    ["details", brief.details, false],
    ["name", brief.name, true],
    ["company", brief.company, false],
    ["email", brief.email, false],
  ];
  return values.map(([key, value, required]) => ({ key, label: labels.rows[key], value: value.trim(), required }));
}

/** The channel line that closes the message, or null when the visit shows no channel (D222.6). */
export const channelLine = (labels: QuoteLabels, channel?: string | null): string | null => (channel ? sourceLine(labels.source, channel) : null);

/** The brief as one WhatsApp message: exactly what the live preview shows, without its blank bars. */
export function buildQuoteMessage(brief: Brief, labels: QuoteLabels, channel?: string | null): string {
  const rows = quoteRows(brief, labels).map((row): [string, string] => [row.label, row.value]);
  return buildMessage(labels.hi, rows, channelLine(labels, channel));
}
