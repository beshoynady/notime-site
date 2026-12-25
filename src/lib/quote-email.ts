/**
 * The quote brief as an email from the visitor's own email app (D341): a `mailto:` link with the
 * subject and the body written, as pure functions. The words are passed in, as in `quote-brief`.
 */
import { messageFromRows, type Brief, type QuoteLabels, type QuoteRow } from "./quote-brief";

/**
 * The longest link we open. Some Windows email apps cut or refuse links of about 2,000 characters,
 * and an Arabic letter takes six of them.
 */
export const MAX_MAILTO = 1900;

/** The words only the email needs. */
export interface EmailLabels {
  /** "Quote request", before the services. */
  subject: string;
  /** The label of the WhatsApp number's line. */
  whatsapp: string;
  /** The body of an email whose request has to be pasted. */
  paste: string;
}

export interface QuoteEmail {
  href: string;
  /** The whole request, to copy. */
  text: string;
  /** The request is too long for a link: the email opens with `paste` in it, and the visitor pastes the text. */
  paste: boolean;
}

/** A mailto link; email apps want each line break as CRLF. */
const mailto = (to: string, subject: string, body: string) => `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.replace(/\r?\n/g, "\r\n"))}`;

/** The rows a short email still labels: their values don't say what they are ("within a month"). */
const LABELLED: readonly QuoteRow["key"][] = ["deadline", "start"];

/**
 * The email's body in fewer letters, with everything the visitor typed: no greeting, no services (the
 * subject names them), and a label only where the value needs one.
 */
const shortBody = (rows: QuoteRow[]) =>
  rows
    .filter((row) => row.value && row.key !== "needs")
    .map((row) => (LABELLED.includes(row.key) ? `${row.label}: ${row.value}` : row.value))
    .join("\n");

/**
 * The email for a brief, from the rows of its WhatsApp message, plus the number WhatsApp would have
 * shown by itself. The body is the whole message, else its short form, else the line that asks to paste it.
 */
export function quoteEmail(to: string, brief: Brief, rows: QuoteRow[], labels: QuoteLabels, words: EmailLabels, channel?: string | null): QuoteEmail {
  const number: QuoteRow = { key: "whatsapp", label: words.whatsapp, value: brief.whatsapp.trim(), required: false };
  const all = [...rows, number];
  const text = messageFromRows(all, labels, channel).replace(/\r\n/g, "\n");
  const subject = `${words.subject}: ${rows.find((row) => row.key === "needs")?.value ?? ""}`;
  for (const body of [text, shortBody(all)]) {
    const href = mailto(to, subject, body);
    if (href.length <= MAX_MAILTO) return { href, text, paste: false };
  }
  return { href: mailto(to, subject, words.paste), text, paste: true };
}
