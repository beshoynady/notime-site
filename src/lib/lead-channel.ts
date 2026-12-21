/**
 * Where a visit came from, as a channel the WhatsApp messages can name ("I found you through
 * Instagram", decision #35). Pure: the browser glue (`LeadChannelCapture`) keeps the result for
 * the visit, and only the channel's name ever leaves the device, inside a message the visitor sends.
 */
export const LEAD_CHANNELS = ["instagram", "linkedin", "facebook", "tiktok", "snapchat", "x", "youtube", "google", "print"] as const;
export type LeadChannel = (typeof LEAD_CHANNELS)[number];

/** Whether a stored value is one of the channels, so a tampered value names nothing. */
export const isLeadChannel = (value: string | null): value is LeadChannel => value !== null && (LEAD_CHANNELS as readonly string[]).includes(value);

/** Common short forms of a utm_source; the channel names themselves count as they are. "meta" is left out: the referrer decides. */
const SOURCE_ALIASES: ReadonlyMap<string, LeadChannel> = new Map([
  ["ig", "instagram"],
  ["fb", "facebook"],
  ["twitter", "x"],
  ["qr", "print"],
]);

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
 * Only the known names count (no object lookup), so "constructor" or "__proto__" names nothing (D221.7).
 */
export function leadChannel(search: string, referrer: string): LeadChannel | null {
  const source = new URLSearchParams(search).get("utm_source")?.trim().toLowerCase() ?? null;
  if (isLeadChannel(source)) return source;
  const alias = source && SOURCE_ALIASES.get(source);
  if (alias) return alias;
  const host = referrerHost(referrer);
  return HOST_CHANNEL.find(([pattern]) => pattern.test(host))?.[1] ?? null;
}
