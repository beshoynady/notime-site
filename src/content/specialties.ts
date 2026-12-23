/**
 * The six specialties as the approved canvas names them: name, one line, the menu photo and the
 * services, in the canvas order. The menus, the footer and the WhatsApp sheet read this list.
 * Specialty pages add their own fields here when they are built.
 */
import type { Localized } from "./types";

export type SpecialtySlug = "events-hospitality" | "marketing-brand" | "software-digital" | "creative-production" | "pr-influencers" | "production-print-gifts";

export interface SpecialtyService {
  /** The id of the service's section on its specialty page. */
  anchor: string;
  title: Localized<string>;
}

export interface Specialty {
  slug: SpecialtySlug;
  name: Localized<string>;
  /** The name as it reads inside a sentence, where Arabic grammar changes it. Defaults to `name`. */
  inSentence?: Localized<string>;
  /** The one line under the name in the menus. */
  line: Localized<string>;
  /** Menu picture, a mood illustration of what the specialty does (AI, temporary: docs/content/temporary-images.md). Also on the Home cards, the phone menu and About's ring. */
  menuImage: string;
  services: SpecialtyService[];
}

/** Shorthand for one service row. */
const s = (anchor: string, en: string, ar: string): SpecialtyService => ({ anchor, title: { en, ar } });

const specialties: Specialty[] = [
  {
    slug: "events-hospitality",
    name: { en: "Events & Hospitality", ar: "الفعاليات والضيافة" },
    line: {
      en: "Celebrations, conferences and exhibitions, with hospitality to match.",
      ar: "حفلات ومؤتمرات ومعارض، بضيافة على أعلى مستوى.",
    },
    menuImage: "/images/ai/menu-01-events.webp",
    services: [
      s("conferences", "Conferences & summits", "المؤتمرات والقمم"),
      s("exhibitions", "Exhibitions & booths", "المعارض والأجنحة"),
      s("launches", "Product launches & brand activations", "إطلاق المنتجات وتفعيل العلامات"),
      s("celebrations", "Galas & private celebrations", "الحفلات والاحتفالات الخاصة"),
      s("hospitality", "Catering & heritage hospitality", "الضيافة والمجالس التراثية"),
      s("stage", "Stage & technical production", "الإنتاج الفني والتقني للمسرح"),
    ],
  },
  {
    slug: "marketing-brand",
    name: { en: "Marketing & Social Media", ar: "التسويق ووسائل التواصل" },
    line: {
      en: "Brand identity, social media management and paid ads with measurable results.",
      ar: "هوية بصرية وإدارة حسابات وإعلانات ممولة بنتائج تُقاس.",
    },
    menuImage: "/images/ai/menu-02-marketing.webp",
    services: [
      s("branding", "Branding & identity", "الهوية التجارية"),
      s("social", "Social media management", "إدارة وسائل التواصل الاجتماعي"),
      s("digital-marketing", "Digital marketing & SEO", "التسويق الرقمي وتحسين الظهور في محركات البحث (SEO)"),
      s("content-strategy", "Content strategy", "استراتيجية المحتوى"),
      // The و stays apart from Meta (glued to a Latin word it scrambles the line), and keeps to Google, as the board writes it.
      s("paid-media", "Paid media & media planning (Google & Meta ads)", "الإعلانات المدفوعة وتخطيط الإعلام (Google\u00a0و Meta)"),
    ],
  },
  {
    slug: "software-digital",
    name: { en: "Websites & Apps", ar: "المواقع والتطبيقات" },
    line: {
      en: "Websites, apps and systems designed for your business.",
      ar: "مواقع وتطبيقات وأنظمة تُصمَّم حسب احتياج أعمالكم.",
    },
    menuImage: "/images/ai/menu-03-software.webp",
    services: [
      s("websites", "Websites", "المواقع الإلكترونية"),
      s("apps", "Mobile apps", "تطبيقات الجوّال"),
      s("systems", "Custom systems", "أنظمة مخصّصة"),
      s("e-commerce", "E-commerce", "المتاجر الإلكترونية"),
      s("ux", "UI/UX design", "تصميم الواجهات وتجربة المستخدم"),
      s("ai-consulting", "AI consulting", "استشارات الذكاء الاصطناعي"),
    ],
  },
  {
    slug: "creative-production",
    name: { en: "Visual Production", ar: "الإنتاج المرئي" },
    line: {
      en: "Photography, video and motion graphics, from concept to final cut.",
      ar: "تصوير وفيديو وموشن جرافيك، من الفكرة حتى المونتاج.",
    },
    menuImage: "/images/ai/menu-04-visual.webp",
    services: [
      s("photography", "Photography", "التصوير الفوتوغرافي"),
      s("video", "Video production", "إنتاج الفيديو"),
      s("motion", "Motion graphics", "الموشن جرافيك"),
      s("ai-content", "AI content creation", "صناعة المحتوى بالذكاء الاصطناعي"),
      s("set-design", "Set & stage design", "تصميم الديكور والمسرح"),
      s("rental", "Equipment & camera rental", "تأجير المعدّات والكاميرات"),
    ],
  },
  {
    slug: "pr-influencers",
    name: { en: "PR & Influencers", ar: "العلاقات العامة والمؤثرون" },
    // After «عن» Arabic needs the genitive: the prototype's sheet reads «عن … والمؤثرون».
    inSentence: { en: "PR & Influencers", ar: "العلاقات العامة والمؤثرين" },
    line: {
      en: "Media relations, coverage and influencer campaigns.",
      ar: "علاقات إعلامية وتغطية وحملات مع المؤثرين.",
    },
    menuImage: "/images/ai/menu-05-pr.webp",
    services: [
      s("pr", "Public relations & media coverage", "العلاقات العامة والتغطية الإعلامية"),
      s("campaign-planning", "Influencer campaign planning", "تخطيط حملات المؤثرين"),
      s("matching", "Matching the right influencers to your brand", "اختيار المؤثرين المناسبين لعلامتكم"),
      s("briefs", "Campaign briefs & content direction", "إعداد موجز الحملة وتوجيه المحتوى"),
      s("coordination", "Campaign coordination", "تنسيق الحملة ومتابعتها"),
      s("reporting", "Post-campaign reporting", "تقارير ما بعد الحملة"),
    ],
  },
  {
    slug: "production-print-gifts",
    name: { en: "Print & Gifts", ar: "المطبوعات والهدايا" },
    line: {
      en: "Print, packaging and gifts that carry your brand.",
      ar: "مطبوعات وتغليف وهدايا تحمل هويتكم.",
    },
    menuImage: "/images/ai/menu-06-print.webp",
    services: [
      s("printing", "Commercial & large-format printing", "الطباعة التجارية وكبيرة الحجم"),
      s("fabrication", "Stand fabrication & signage", "تصنيع الأجنحة واللافتات"),
      s("packaging", "Packaging design", "تصميم التغليف"),
      s("gifts", "Corporate gifts", "هدايا الشركات"),
      s("print-ordering", "Print ordering", "طلب المطبوعات"),
      s("merchandise", "Branded merchandise", "منتجات بهوية العلامة"),
    ],
  },
];

/** All six specialties in the canvas order. */
export function listSpecialties(): Specialty[] {
  return specialties;
}

/** One specialty by slug, or undefined for an unknown slug. */
export function getSpecialty(slug: string): Specialty | undefined {
  return specialties.find((sp) => sp.slug === slug);
}

/** A specialty's display name, by slug (the slug type guarantees it exists). */
export function specialtyName(slug: SpecialtySlug): Localized<string> {
  return getSpecialty(slug)!.name;
}

/** The number of services across the six (the mega menu's "All 35 services"). */
export function serviceCount(): number {
  return specialties.reduce((n, sp) => n + sp.services.length, 0);
}

/** The path of a specialty page, without the locale. */
export function specialtyHref(slug: SpecialtySlug, anchor?: string): string {
  return `/services/${slug}${anchor ? `#${anchor}` : ""}`;
}

/** The specialty of a path like `/services/<slug>` (without the locale), or null on any other page or an unknown slug. */
export function specialtyFromPath(pathname: string): SpecialtySlug | null {
  const match = /^\/services\/([^/]+)\/?$/.exec(pathname);
  return (match && getSpecialty(match[1])?.slug) ?? null;
}
