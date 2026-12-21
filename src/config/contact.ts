/**
 * Contact details, social links and the WhatsApp number. This is the only place they live
 * (CLAUDE.md): components read from here and never repeat these values.
 */
export const contact = {
  /** The company inbox (D89). */
  email: "info@notimehub.com",
  /**
   * WhatsApp number in E.164 digits (no +). For now it is the owner's own test number in Egypt,
   * so the brief and the WhatsApp sheet really open WhatsApp (D253). With an empty number every
   * WhatsApp link shows the «رقم مؤقت» preview instead of opening wa.me (D211, D221).
   */
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "201122455010", // TODO: replace placeholder with the company's official number (OQ 26, CONTENT_CHECKLIST #7)
  /** The number as shown on the page. */
  whatsappDisplay: "+20 112 245 5010", // TODO: replace placeholder (OQ 26)
  /** True while the number is a test number: the page shows it with the «رقم مؤقت» tag (D253). */
  whatsappIsTemporary: true, // TODO: set to false with the company's official number (OQ 26)
  /** Phone for tel: links. Not shown anywhere yet. */
  phone: "", // TODO: replace placeholder (CONTENT_CHECKLIST #7)
  /** Social accounts sent by the owner on 2026-12-17 (D218). */
  instagram: "https://www.instagram.com/notimehub/",
  facebook: "https://www.facebook.com/profile.php?id=61593224858070",
} as const;
