/**
 * Contact details, social links and the WhatsApp number. This is the only place they live
 * (CLAUDE.md): components read from here and never repeat these values.
 */

/** The company's official WhatsApp and mobile number (D351). NEXT_PUBLIC_WHATSAPP_NUMBER overrides it. */
const OFFICIAL_NUMBER = { digits: "971544534333", display: "+971 54 453 4333" };

const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || OFFICIAL_NUMBER.digits;

/** The official number with its spaces; any other number shows as "+" and its digits. */
const whatsappDisplay = whatsapp === OFFICIAL_NUMBER.digits ? OFFICIAL_NUMBER.display : `+${whatsapp}`;

export const contact = {
  /** The company inbox (D89). */
  email: "info@notimehub.com",
  /**
   * WhatsApp number in E.164 digits (no +). With an empty number every WhatsApp link shows the
   * «رقم مؤقت» preview instead of opening wa.me (D211, D221).
   */
  whatsapp,
  /** The number as shown on the page. */
  whatsappDisplay,
  /** Phone for tel: links. Not shown anywhere yet. */
  phone: `+${OFFICIAL_NUMBER.digits}`,
  /** Social accounts sent by the owner on 2026-12-17 (D218). */
  instagram: "https://www.instagram.com/notimehub/",
  facebook: "https://www.facebook.com/profile.php?id=61593224858070",
} as const;
