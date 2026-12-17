/**
 * The Home page's lists, as the approved prototype shows them: the hero's photo sets, the
 * journey, the projects, the UAEAF case study and the reels. Headings and single lines live in
 * the messages files (`home.*`); lists live here so a CMS can take them over later.
 *
 * Photos: the hero frames are stock (temporary, docs/content/temporary-images.md). Projects, the
 * case study and the reels use only NO TIME's own photos and videos (D106).
 */
import { getSpecialty, type SpecialtySlug } from "./specialties";
import type { Localized } from "./types";

/** Shorthand for a localized string. */
const l = (en: string, ar: string): Localized<string> => ({ en, ar });

export interface HeroFrame {
  src: string;
  caption: Localized<string>;
}

export interface HeroSet {
  slug: SpecialtySlug;
  /** The big frame first, then the three small ones. */
  frames: [HeroFrame, HeroFrame, HeroFrame, HeroFrame];
}

/** A frame from the specialty's stock folder; `menu` is the photo the menus already use. */
const f = (slug: SpecialtySlug, file: "menu" | "hero-1" | "hero-2" | "hero-3" | "hero-4", en: string, ar: string): HeroFrame => ({
  src: `/images/stock/${slug}/${file}.webp`,
  caption: l(en, ar),
});

/** The hero collage: one set of four photos per specialty, in the canvas order. */
export const heroSets: HeroSet[] = [
  {
    slug: "events-hospitality",
    frames: [
      f("events-hospitality", "menu", "Private celebrations", "الحفلات والاحتفالات الخاصة"),
      f("events-hospitality", "hero-2", "Conferences and summits", "المؤتمرات والقمم"),
      f("events-hospitality", "hero-3", "Exhibitions and pavilions", "المعارض والأجنحة"),
      f("events-hospitality", "hero-4", "Heritage hospitality and majlis", "الضيافة والمجالس التراثية"),
    ],
  },
  {
    slug: "marketing-brand",
    frames: [
      f("marketing-brand", "menu", "Social media management", "إدارة وسائل التواصل الاجتماعي"),
      f("marketing-brand", "hero-2", "Brand identity", "الهوية التجارية"),
      f("marketing-brand", "hero-3", "Digital marketing", "التسويق الرقمي"),
      f("marketing-brand", "hero-4", "Content strategy", "استراتيجية المحتوى"),
    ],
  },
  {
    slug: "software-digital",
    frames: [
      f("software-digital", "menu", "Websites", "المواقع الإلكترونية"),
      f("software-digital", "hero-2", "Mobile apps", "تطبيقات الجوّال"),
      f("software-digital", "hero-3", "Custom systems and dashboards", "أنظمة ولوحات تحكم مخصّصة"),
      f("software-digital", "hero-4", "Online stores", "المتاجر الإلكترونية"),
    ],
  },
  {
    slug: "creative-production",
    frames: [
      f("creative-production", "hero-1", "Photography", "التصوير الفوتوغرافي"),
      f("creative-production", "menu", "Video production", "إنتاج الفيديو"),
      f("creative-production", "hero-3", "Motion graphics", "الموشن جرافيك"),
      f("creative-production", "hero-4", "Set and stage design", "تصميم الديكور والمسرح"),
    ],
  },
  {
    slug: "pr-influencers",
    frames: [
      f("pr-influencers", "menu", "Media coverage", "التغطية الإعلامية"),
      f("pr-influencers", "hero-2", "Media relations", "العلاقات الإعلامية"),
      f("pr-influencers", "hero-3", "Influencer campaigns", "حملات المؤثرين"),
      f("pr-influencers", "hero-4", "Event PR", "العلاقات العامة في الفعاليات"),
    ],
  },
  {
    slug: "production-print-gifts",
    frames: [
      f("production-print-gifts", "menu", "Corporate gifts", "هدايا الشركات"),
      f("production-print-gifts", "hero-2", "Commercial and large-format print", "الطباعة التجارية وكبيرة الحجم"),
      f("production-print-gifts", "hero-3", "Packaging design", "تصميم التغليف"),
      f("production-print-gifts", "hero-4", "Stand and signage fabrication", "تصنيع الأجنحة واللافتات"),
    ],
  },
];

export interface JourneyStep {
  title: Localized<string>;
  text: Localized<string>;
  /** The specialty that leads this step (its name is the step's tag). */
  specialty: SpecialtySlug;
}

/** "From first idea to launch day": how the six specialties come together on one project. */
export const journey: JourneyStep[] = [
  {
    title: l("Idea and plan", "الفكرة والخطة"),
    text: l("We start with your goal, audience and date, and turn them into a clear plan and budget.", "نبدأ من هدفكم وجمهوركم وموعدكم، ونحوّلها إلى خطة وميزانية واضحة."),
    specialty: "marketing-brand",
  },
  {
    title: l("Identity and print", "الهوية والمطبوعات"),
    text: l("Logo, identity, print and gifts that carry your name from day one.", "شعار وهوية ومطبوعات وهدايا تحمل اسمكم من اليوم الأول."),
    specialty: "production-print-gifts",
  },
  {
    title: l("Website and platforms", "الموقع والمنصّات"),
    text: l("A website or app, live before the announcement and ready for your customers.", "موقع أو تطبيق جاهز قبل الإعلان لاستقبال عملائكم."),
    specialty: "software-digital",
  },
  {
    title: l("Content and filming", "المحتوى والتصوير"),
    text: l("Photography, reels and motion graphics for your channels and campaigns.", "تصوير وريلز وموشن جرافيك لحساباتكم وإعلاناتكم."),
    specialty: "creative-production",
  },
  {
    title: l("Media and PR", "الإعلام والعلاقات العامة"),
    text: l("We take your news to the right media and the right audience.", "نوصل خبركم إلى وسائل الإعلام والجمهور المناسب."),
    specialty: "pr-influencers",
  },
  {
    title: l("Event and launch", "الفعالية والإطلاق"),
    text: l("We set up the venue, décor and hospitality for launch day, then report back on the results.", "نجهّز يوم الإطلاق بالمكان والديكور والضيافة، ثم نرفع لكم تقريرًا بالنتائج."),
    specialty: "events-hospitality",
  },
];

export interface Project {
  src: string;
  alt: Localized<string>;
  title: Localized<string>;
  line: Localized<string>;
}

/** "Real projects": NO TIME's own photos. The first one is the big tile. */
export const projects: Project[] = [
  {
    src: "/images/work/uae-pro-league-2.webp",
    alt: l("Pre-match ceremony at the UAE Super Cup", "حفل ما قبل مباراة كأس السوبر الإماراتي"),
    title: l("UAE Pro League", "رابطة المحترفين الإماراتية"),
    line: l("Tournament events and award ceremonies, from tournament branding to delivery on the pitch.", "فعاليات البطولات وحفلات التتويج، من هوية البطولة إلى التنفيذ في الملعب."),
  },
  {
    src: "/images/work/egyptair-pavilion-1.webp",
    alt: l("EgyptAir pavilion at an exhibition", "جناح مصر للطيران في معرض"),
    title: l("EgyptAir", "مصر للطيران"),
    line: l("Pavilion design and build at Arabian Travel Market and the Dubai Airshow.", "تصميم الجناح وتنفيذه في سوق السفر العربي ومعرض دبي للطيران."),
  },
  {
    src: "/images/work/private-celebrations-8.webp",
    alt: l("Stage and lighting being set up in a hall", "تجهيز مسرح وإضاءة داخل قاعة"),
    title: l("Venue setup", "تجهيز القاعات"),
    line: l("Stage, lighting and technical setup, ready before the big night.", "مسرح وإضاءة وتجهيزات فنية، جاهزة قبل يوم الحفل."),
  },
  {
    src: "/images/work/private-celebrations-1.webp",
    alt: l("Wedding hall set with tables and flowers", "قاعة زفاف مجهزة بالطاولات والزهور"),
    title: l("Weddings and private occasions", "الأعراس والمناسبات الخاصة"),
    line: l("Décor, floral styling and tables designed for each occasion.", "ديكور وتنسيق زهور وطاولات بتصميم خاص لكل مناسبة."),
  },
  {
    src: "/images/work/heritage-5.webp",
    alt: l("Heritage majlis tent set for guests", "خيمة مجلس تراثي مجهزة لاستقبال الضيوف"),
    title: l("Heritage hospitality", "الضيافة التراثية"),
    line: l("Majlis, tents and Emirati hospitality.", "مجالس وخيام وضيافة إماراتية."),
  },
];

/** The UAEAF case study: what each of the six specialties did for the federation. */
export const caseStudyScope: { specialty: SpecialtySlug; line: Localized<string> }[] = [
  { specialty: "events-hospitality", line: l("Conferences, celebrations and occasions", "المؤتمرات والاحتفالات والمناسبات") },
  { specialty: "marketing-brand", line: l("Account management and achievement posts", "إدارة الحسابات وتصاميم الإنجازات") },
  { specialty: "software-digital", line: l("The federation’s website", "الموقع الإلكتروني للاتحاد") },
  { specialty: "creative-production", line: l("Athlete reels and motion graphics", "ريلز اللاعبين والموشن جرافيك") },
  { specialty: "pr-influencers", line: l("Media relations and coverage", "العلاقات الإعلامية والتغطية") },
  { specialty: "production-print-gifts", line: l("Federation print and gifts", "مطبوعات الاتحاد وهداياه") },
];

/** The three achievement posts dealt out beside the case study (the middle one is the largest). */
export const caseStudyPosts: { src: string; alt: Localized<string>; name: Localized<string> }[] = [
  {
    src: "/images/work/post-sulaiman.webp",
    alt: l("Achievement post for athlete Sulaiman Abdulrahman", "تصميم إنجاز للاعب سليمان عبدالرحمن"),
    name: l("Sulaiman Abdulrahman", "سليمان عبدالرحمن"),
  },
  {
    src: "/images/work/post-mariam.webp",
    alt: l("Achievement post for athletes Mariam Karim and Omniyat Qamar Al Din", "تصميم إنجاز للاعبتين مريم كريم وأمنيات قمر الدين"),
    name: l("Mariam Karim and Omniyat Qamar Al Din", "مريم كريم وأمنيات قمر الدين"),
  },
  {
    src: "/images/work/post-fatima.webp",
    alt: l("Achievement post for athlete Fatima Al Hosani", "تصميم إنجاز للاعبة فاطمة الحوسني"),
    name: l("Fatima Al Hosani", "فاطمة الحوسني"),
  },
];

export interface Reel {
  video: string;
  poster: string;
  title: Localized<string>;
  line: Localized<string>;
}

/** The reels row: the first one plays by itself, the others play on hover (or in view on touch). */
export const reels: Reel[] = [
  {
    video: "/video/reel-mariam.webm",
    poster: "/images/work/reel-mariam.webp",
    title: l("Mariam Karim", "مريم كريم"),
    line: l("Achievement reel · UAE Athletics Federation", "ريل إنجاز · اتحاد الإمارات لألعاب القوى"),
  },
  {
    video: "/video/reel-sulaiman.webm",
    poster: "/images/work/reel-sulaiman.webp",
    title: l("Sulaiman Abdulrahman", "سليمان عبدالرحمن"),
    line: l("Achievement reel · UAE Athletics Federation", "ريل إنجاز · اتحاد الإمارات لألعاب القوى"),
  },
  {
    video: "/video/reel-salma.webm",
    poster: "/images/work/reel-salma.webp",
    title: l("Salma", "سلمى"),
    line: l("Motion graphics · UAE Athletics Federation", "موشن جرافيك · اتحاد الإمارات لألعاب القوى"),
  },
  {
    video: "/video/up-stand.webm",
    poster: "/images/work/up-stand.webp",
    title: l("Ultimate Power Solution", "Ultimate Power Solution"),
    line: l("Daily reels from their stand at an energy exhibition", "ريلز يومية من جناحهم في معرض الطاقة"),
  },
];

/** The specialty's display name, for tags that name one. */
export function specialtyName(slug: SpecialtySlug): Localized<string> {
  return getSpecialty(slug)!.name;
}
