/**
 * The WhatsApp links and messages (D211, D212, D213), as pure functions. The words come from the
 * messages files and are passed in, so this module holds no copy of its own.
 */

/** The strings a topic message needs (`waSheet` in the messages files). */
export interface TopicLabels {
  /** "Hello NO TIME, I’d like to ask about {topic}." */
  about: string;
  /** "Hello NO TIME, I have a question." */
  general: string;
  /** "I found you through {channel}." */
  source: string;
}

/** Fills one `{key}` slot in a message template. */
const fill = (template: string, key: string, value: string) => template.replace(`{${key}}`, value);

/** The closing "I found you through {channel}." line, in the caller's words. */
export const sourceLine = (template: string, channel: string) => fill(template, "channel", channel);

/** Turns Arabic-Indic (٠–٩) and Persian (۰–۹) digits into ASCII, so a number typed on an Arabic keyboard still works. */
export function normalizeDigits(value: string): string {
  return value.replace(/[٠-٩۰-۹]/g, (d) => String(d.charCodeAt(0) & 0xf));
}

/**
 * Builds a wa.me link, or returns null while there is no usable number (8–15 digits).
 * The caller then shows the preview state instead of a broken link.
 */
export function waHref(number: string | null | undefined, text: string): string | null {
  if (!number) return null;
  const digits = normalizeDigits(number).replace(/[\s()+.-]/g, "");
  if (!/^\d{8,15}$/.test(digits)) return null;
  const base = `https://wa.me/${digits}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

/**
 * The one-line message for a topic in the WhatsApp sheet: a specialty's name, or null for the
 * general question. The channel the visit came from is added on the same line when known.
 */
export function topicMessage(topic: string | null, labels: TopicLabels, channel?: string | null): string {
  const message = topic ? fill(labels.about, "topic", topic) : labels.general;
  return channel ? `${message} ${sourceLine(labels.source, channel)}` : message;
}

/**
 * A form as one WhatsApp message: the greeting, a blank line, one "label: value" line per filled
 * field, and an optional closing line after another blank line. Empty fields are dropped.
 */
export function buildMessage(hi: string, rows: [label: string, value: string | undefined][], closing?: string | null): string {
  const lines = rows
    .map(([label, value]) => [label, (value ?? "").trim()] as const)
    .filter(([, value]) => value)
    .map(([label, value]) => `${label}: ${value}`);
  const end = closing?.trim();
  return [hi, ...(lines.length ? ["", ...lines] : []), ...(end ? ["", end] : [])].join("\n");
}

/** Moves the topic of the page you are on to the front of the list (D212); the rest keep their order. */
export function orderTopics<T>(topics: T[], keyOf: (topic: T) => string, current: string | null): T[] {
  const first = topics.filter((t) => keyOf(t) === current);
  return [...first, ...topics.filter((t) => keyOf(t) !== current)];
}
