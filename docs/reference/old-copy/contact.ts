/**
 * Contact details, social links and the WhatsApp number — the only place they live
 * (CLAUDE.md, DECISIONS D11). Components read from here; never duplicate these values.
 */
export interface ContactConfig {
  email: string;
  /** E.164 digits with or without "+" and spaces, e.g. "+971 5x xxx xxxx". */
  whatsapp: string;
  instagram: string;
  facebook: string;
}

export const contact: ContactConfig = {
  email: "info@notimehub.com", // the company inbox (D89)
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "", // TODO: replace placeholder — CONTENT_CHECKLIST #7
  instagram: "https://www.instagram.com/notimehub/", // owner, 2026-12-17 (D218)
  facebook: "https://www.facebook.com/profile.php?id=61593224858070", // owner, 2026-12-17 (D218)
};
