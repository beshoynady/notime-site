/**
 * Where a visit came from, as a channel the WhatsApp messages can name ("I found you through
 * Instagram", decision #35). Pure: the browser glue (`LeadChannelCapture`) keeps the result for
 * the visit, and only the channel's name ever leaves the device, inside a message the visitor sends.
 */
export const LEAD_CHANNELS = ["instagram", "linkedin", "facebook", "tiktok", "snapchat", "x", "youtube", "google", "print"] as const;
export type LeadChannel = (typeof LEAD_CHANNELS)[number];

/** utm_source values and their common short forms. "meta" is left out: the referrer decides. */
const SOURCE_CHANNEL: Readonly<Record<string, LeadChannel>> = {
  instagram: "instagram",
  ig: "instagram",
  linkedin: "linkedin",
  facebook: "facebook",
  fb: "facebook",
  tiktok: "tiktok",
  snapchat: "snapchat",
  x: "x",
  twitter: "x",
  youtube: "youtube",
  google: "google",
  print: "print",
  qr: "print",
};

/** Referring hosts (no www.), matched on the host itself or any parent domain. */
const HOST_CHANNEL: readonly [RegExp, LeadChannel][] = [
  [/(^|\.)instagram\.com$/, "instagram"],
  [/(^|\.)(linkedin\.com|lnkd\.in)$/, "linkedin"],
  [/(^|\.)(facebook\.com|fb\.com|fb\.me)$/, "facebook"],
  [/(^|\.)tiktok\.com$/, "tiktok"],
  [/(^|\.)snapchat\.com$/, "snapchat"],
  [/(^|\.)(x\.com|twitter\.com|t\.co)$/, "x"],
  [/(^|\.)(youtube\.com|youtu\.be)$/, "youtube"],
  [/(^|\.)google\.[a-z.]+$/, "google"],
];

/** The referrer's host, or "" when it isn't a URL. */
function referrerHost(referrer: string): string {
  try {
    return new URL(referrer).hostname.toLowerCase();
  } catch {
    return "";
  }
}

/**
 * The channel of a visit: the UTM source first, then the referring site; null when unknown.
 * Only the table's own keys count, so "constructor" or "__proto__" names nothing (D221.7).
 */
export function leadChannel(search: string, referrer: string): LeadChannel | null {
  const source = new URLSearchParams(search).get("utm_source")?.trim().toLowerCase();
  if (source && Object.hasOwn(SOURCE_CHANNEL, source)) return SOURCE_CHANNEL[source];
  const host = referrerHost(referrer);
  return HOST_CHANNEL.find(([pattern]) => pattern.test(host))?.[1] ?? null;
}

/** Whether a stored value is one of the channels, so a tampered value names nothing. */
export const isLeadChannel = (value: string | null): value is LeadChannel => value !== null && (LEAD_CHANNELS as readonly string[]).includes(value);
