/**
 * Contact details, social links and the WhatsApp number. This is the only place they live
 * (CLAUDE.md): components read from here and never repeat these values.
 */
export const contact = {
  /** The company inbox (D89). */
  email: "info@notimehub.com",
  /**
   * WhatsApp number in E.164 digits. Empty until Rand sends it: every WhatsApp link then shows
   * the «رقم مؤقت» preview instead of opening wa.me (D211, D221).
   */
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "", // TODO: replace placeholder (CONTENT_CHECKLIST #7)
  /** Phone for tel: links. Not shown anywhere yet. */
  phone: "", // TODO: replace placeholder (CONTENT_CHECKLIST #7)
  /** Social accounts sent by the owner on 2026-12-17 (D218). */
  instagram: "https://www.instagram.com/notimehub/",
  facebook: "https://www.facebook.com/profile.php?id=61593224858070",
} as const;
