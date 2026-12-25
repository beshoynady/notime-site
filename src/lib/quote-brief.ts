/**
 * The quote brief on /contact (D211, D222), as pure functions: what a link preselects, what each
 * of the three steps needs, and the WhatsApp message the brief becomes. The words come from the
 * messages files and are passed in, so this module holds no copy of its own.
 */
import { listSpecialties, type SpecialtySlug } from "@/content/specialties";
import type { Locale } from "./locale";
import { buildMessage, normalizeDigits, sourceLine } from "./whatsapp";

/** The seven tiles, in the canvas order: the six specialties, then the whole project. */
export const NEEDS = [...listSpecialties().map((s) => s.slug), "whole"] as readonly (SpecialtySlug | "whole")[];
export type Need = SpecialtySlug | "whole";

/** Whether the project has a fixed day (an event, a delivery date), in the order the step shows them. */
export const DEADLINE_CHOICES = ["fixed", "flexible", "undecided"] as const;
export type DeadlineChoice = (typeof DEADLINE_CHOICES)[number];

/** The start choices, soonest first (owner, 2026-12-23). */
export const START_CHOICES = ["now", "month", "quarter", "undecided"] as const;
export type StartChoice = (typeof START_CHOICES)[number];

/** Everything the visitor fills in, across the three steps. */
export interface Brief {
  needs: Need[];
  deadline: DeadlineChoice | "";
  /** The fixed day as the date field writes it (YYYY-MM-DD); used only while `deadline` is "fixed". */
  date: string;
  start: StartChoice | "";
  place: string;
  details: string;
  name: string;
  company: string;
  whatsapp: string;
  email: string;
}

/** A fresh brief with nothing chosen, so no one sends a choice they never made. */
export const emptyBrief = (): Brief => ({ needs: [], deadline: "", date: "", start: "", place: "", details: "", name: "", company: "", whatsapp: "", email: "" });

/** Today in the visitor's own time zone, written as the date field writes it (YYYY-MM-DD). */
export function localToday(now = new Date()): string {
  const two = (n: number) => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${two(now.getMonth() + 1)}-${two(now.getDate())}`;
}

/** Each language's dates: Gregorian, with Latin digits. */
const DATE_LOCALES: Record<Locale, string> = { en: "en-GB", ar: "ar-u-ca-gregory-nu-latn" };

/**
 * A YYYY-MM-DD day in the page's language: "15 March 2027", «15 مارس 2027». The format is made here,
 * not when the file loads: every page loads this file for its quote links, and making one is slow.
 */
export function formatDate(iso: string, locale: Locale): string {
  const [year, month, day] = iso.split("-").map(Number);
  // The day is read, and written, in UTC.
  const format = new Intl.DateTimeFormat(DATE_LOCALES[locale], { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  return format.format(Date.UTC(year, month - 1, day));
}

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
export type BriefField = "needs" | "date" | "name" | "whatsapp" | "email";
export type BriefError = "needsRequired" | "dateRequired" | "datePast" | "nameRequired" | "whatsappRequired" | "whatsappInvalid" | "emailInvalid";
/** How the brief is sent. */
export type SendWay = "whatsapp" | "email";
export type BriefErrors = Partial<Record<BriefField, BriefError>>;

/** Sets one field of the brief (the step components' change handler). */
export type UpdateBrief = <K extends keyof Brief>(field: K, value: Brief[K]) => void;

/** The fields each step checks, in the order they appear on screen. */
const STEP_FIELDS: readonly (readonly BriefField[])[] = [["needs"], ["date"], ["name", "whatsapp", "email"]];

/** The error a field has right now, or null when it is fine; `today` is YYYY-MM-DD. */
function fieldError(field: BriefField, brief: Brief, today: string, way: SendWay): BriefError | null {
  switch (field) {
    case "needs":
      return brief.needs.length ? null : "needsRequired";
    case "date":
      // Only a fixed deadline asks for its day, which can't be in the past (ISO days sort as text).
      if (brief.deadline !== "fixed") return null;
      if (!brief.date) return "dateRequired";
      return brief.date < today ? "datePast" : null;
    case "name":
      return brief.name.trim() ? null : "nameRequired";
    case "whatsapp": {
      const number = normalizeDigits(brief.whatsapp).trim();
      // An email brings the visitor's address with it, so there the number may stay empty.
      if (!number) return way === "email" ? null : "whatsappRequired";
      // Digits with the usual separators, 8 to 15 digits in all (E.164).
      return /^\+?[\d\s().-]+$/.test(number) && /^\d{8,15}$/.test(number.replace(/\D/g, "")) ? null : "whatsappInvalid";
    }
    case "email": {
      const email = brief.email.trim();
      return !email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? null : "emailInvalid";
    }
  }
}

/**
 * One error key per field that blocks the step (0–2), or the whole brief when no step is given.
 * `today` (YYYY-MM-DD) is the visitor's own day unless a test sets it; `way` is how it is being sent.
 */
export function validateBrief(brief: Brief, step?: number, today = localToday(), way: SendWay = "whatsapp"): BriefErrors {
  const fields = step === undefined ? STEP_FIELDS.flat() : (STEP_FIELDS[step] ?? []);
  const errors: BriefErrors = {};
  for (const field of fields) {
    const error = fieldError(field, brief, today, way);
    if (error) errors[field] = error;
  }
  return errors;
}

/** The words a message needs (`contactPage.message` in the messages files). */
export interface QuoteLabels {
  /** The page's language, for the date. */
  locale: Locale;
  /** "Hello NO TIME, I’d like to request a quote." */
  hi: string;
  /** Between two services: ", " or "، ". */
  separator: string;
  /** "I found you through {channel}." */
  source: string;
  rows: Record<Exclude<QuoteRowKey, "whatsapp">, string>;
  needs: Record<Need, string>;
  deadlines: Record<DeadlineChoice, string>;
  starts: Record<StartChoice, string>;
}

export type QuoteRowKey = "needs" | "deadline" | "start" | "place" | "details" | "name" | "company" | "email" | "whatsapp";

/** One "label: value" row of the message; `required` rows show a blank bar in the preview while empty. */
export interface QuoteRow {
  key: QuoteRowKey;
  label: string;
  value: string;
  required: boolean;
}

/**
 * The message rows in the prototype's order, empty ones included, so the live preview and the
 * sent text come from the same list. The visitor's own number is left out: WhatsApp shows it (an
 * email doesn't, so `quote-email` adds it).
 */
export function quoteRows(brief: Brief, labels: QuoteLabels): QuoteRow[] {
  const needs = NEEDS.filter((need) => brief.needs.includes(need)).map((need) => labels.needs[need]);
  const values: [keyof QuoteLabels["rows"], string, boolean][] = [
    ["needs", needs.join(labels.separator), true],
    ["deadline", deadlineValue(brief, labels), false],
    ["start", brief.start ? labels.starts[brief.start] : "", false],
    ["place", brief.place, false],
    ["details", brief.details, false],
    ["name", brief.name, true],
    ["company", brief.company, false],
    ["email", brief.email, false],
  ];
  return values.map(([key, value, required]) => ({ key, label: labels.rows[key], value: value.trim(), required }));
}

/** The deadline row: a fixed day written out once it is given, else the choice, else nothing. */
function deadlineValue({ deadline, date }: Brief, labels: QuoteLabels): string {
  if (deadline === "fixed" && date) return formatDate(date, labels.locale);
  return deadline ? labels.deadlines[deadline] : "";
}

/** The channel line that closes the message, or null when the visit shows no channel (D222.6). */
export const channelLine = (labels: QuoteLabels, channel?: string | null): string | null => (channel ? sourceLine(labels.source, channel) : null);

/** The message from rows already built, so a render that also shows them builds them once. */
export function messageFromRows(rows: QuoteRow[], labels: QuoteLabels, channel?: string | null): string {
  return buildMessage(
    labels.hi,
    rows.map((row): [string, string] => [row.label, row.value]),
    channelLine(labels, channel),
  );
}

/** The brief as one WhatsApp message: exactly what the live preview shows, without its blank bars. */
export const buildQuoteMessage = (brief: Brief, labels: QuoteLabels, channel?: string | null): string => messageFromRows(quoteRows(brief, labels), labels, channel);
