/**
 * What each specialty page says and shows, beyond the name and services in `specialties.ts`: the
 * hero film, "the way", the story of each service (its promise, its points and the picture in its
 * frame), the questions and the close. One template renders every page from this data, so a new
 * page is data only. The copy is the prototype's (events.html / events-en.html). CMS-ready: plain
 * localized fields, read through the getters below.
 */
import type { SpecialtySlug } from "./specialties";
import type { Localized } from "./types";

/** A photo with the short caption the frame shows on it (also its alt text). */
export interface CaptionedPhoto {
  src: string;
  caption: Localized<string>;
}

/**
 * The picture inside a service's frame. Each kind is one way of showing the work, drawn by
 * `frame-visuals.tsx`:
 * - `video-inset`: a looping video with a captioned photo pinned to its corner;
 * - `stack`: photos that take turns at the front of a stack;
 * - `push-in`: one still with a slow push-in and a passing light;
 * - `crossfade`: one large photo crossfading through `main`, beside two small ones;
 * - `reel`: a strip of photos that scrolls by on its own;
 * - `beams`: a dimmed photo under sweeping stage lights and a level meter, with its caption.
 */
export type FrameVisual =
  | { kind: "video-inset"; video: string; poster: string; inset: CaptionedPhoto }
  | { kind: "stack"; photos: CaptionedPhoto[] }
  | { kind: "push-in"; src: string }
  | { kind: "crossfade"; main: string[]; side: [string, string] }
  | { kind: "reel"; photos: string[] }
  | { kind: "beams"; photo: CaptionedPhoto };

/** One service in the pinned story. */
interface ServiceStory {
  /** Matches the service's `anchor` in `specialties.ts` (the section id the menus link to). */
  anchor: string;
  promise: Localized<string>;
  points: Localized<string[]>;
  visual: FrameVisual;
  /** A quiet line under the points (on Events: the hospitality photos are real occasions). */
  note?: Localized<string>;
}

/**
 * The hero's film: a clip that plays once when it comes into view and holds its last frame, while
 * the captions take turns over it; the replay button starts it again.
 */
interface FilmData {
  video: string;
  poster: string;
  /** Three lines shown one after another (specialty.css times them); the last one stays. */
  captions: [Localized<string>, Localized<string>, Localized<string>];
}

export interface SpecialtyPage {
  slug: SpecialtySlug;
  meta: { title: Localized<string>; description: Localized<string> };
  hero: {
    lead: Localized<string>;
    /** The quote button, in the hero and the close. */
    quote: Localized<string>;
    /** The button down to the services ("See the six services"). */
    browse: Localized<string>;
    film: FilmData;
  };
  way: { title: Localized<string>; steps: { title: Localized<string>; text: Localized<string> }[] };
  services: { title: Localized<string>; lead: Localized<string>; stories: ServiceStory[] };
  faq: { title: Localized<string>; items: { question: Localized<string>; answer: Localized<string> }[] };
  close: { title: Localized<string>; lead: Localized<string> };
}

/** Shorthand for a field in both languages. */
const l = (en: string, ar: string): Localized<string> => ({ en, ar });

/** A real photo from NO TIME's own work, in its project folder. */
const work = (project: string, n: number) => `/images/work/${project}/${project}-${n}.webp`;

const events: SpecialtyPage = {
  slug: "events-hospitality",
  meta: {
    title: l("Events & Hospitality · NO TIME Creative House", "الفعاليات والضيافة · NO TIME Creative House"),
    description: l(
      "Conferences, exhibitions, launches, galas and heritage hospitality in Dubai and across eight markets, from the concept and the décor to the guest’s experience on the day.",
      "مؤتمرات ومعارض وإطلاقات وحفلات وضيافة تراثية في دبي وثمانية أسواق، من الفكرة والديكور حتى تجربة الضيف يوم الحدث.",
    ),
  },
  hero: {
    lead: l(
      "Conferences and summits, exhibitions, launches, galas and heritage hospitality. We take each one from the concept and the décor through production to the guest’s experience on the day, under one roof.",
      "مؤتمرات وقمم، ومعارض، وإطلاقات، وحفلات، وضيافة تراثية. نتولّى كل مناسبة من الفكرة والديكور، مرورًا بالإنتاج، حتى تجربة الضيف يوم الحدث، تحت سقف واحد.",
    ),
    quote: l("Get a quote for your event", "اطلبوا عرض سعر لفعاليتكم"),
    browse: l("See the six services", "تصفّحوا الخدمات الست"),
    film: {
      // Google Flow footage (D202): mood imagery, not a NO TIME project, so it carries no tag.
      video: "/video/ai/ev-01-hall.webm",
      poster: "/images/ai/ev-01-hall.webp",
      captions: [
        l("It starts with an empty room.", "تبدأ الحكاية بقاعة فارغة."),
        l("Tables, flowers and candlelight, each in place.", "طاولات وزهور وشموع، كلٌّ في مكانه."),
        l("Every detail, ready before the first guest.", "كل التفاصيل جاهزة قبل وصول أول ضيف."),
      ],
    },
  },
  way: {
    title: l("From the concept to the guest’s experience, under one roof.", "من الفكرة حتى تجربة الضيف، تحت سقف واحد."),
    steps: [
      {
        title: l("Concept", "الفكرة"),
        text: l("Your date, your guests and the occasion, turned into a concept and a theme.", "موعدكم وضيوفكم ونوع المناسبة، نحوّلها إلى تصوّر وطابع."),
      },
      {
        title: l("Décor", "الديكور"),
        text: l("Tables, florals, light and the event’s identity, drawn before anything is built.", "الطاولات والزهور والإضاءة وهوية الحدث، نرسمها قبل أن نبنيها."),
      },
      { title: l("Production", "الإنتاج"), text: l("Stage, sound, screens and hospitality, set up by one crew.", "المسرح والصوت والشاشات والضيافة، يجهّزها فريق واحد.") },
      {
        title: l("Guest experience", "تجربة الضيف"),
        text: l("From the welcome to the last guest, our team is on the ground all day.", "من الاستقبال حتى آخر ضيف، فريقنا في أرض الحدث طوال اليوم."),
      },
    ],
  },
  services: {
    title: l("Everything the occasion needs, in six services.", "كل ما تحتاجه مناسبتكم، في ست خدمات."),
    lead: l(
      "Pick one or bring us the whole event. Either way, the décor, the hospitality and the technical crew work to one plan.",
      "اختاروا خدمة واحدة أو سلّمونا المناسبة كلها. في الحالتين يعمل فريق الديكور وفريق الضيافة والفريق التقني وفق خطة واحدة.",
    ),
    stories: [
      {
        anchor: "conferences",
        promise: l("Programme, venue, speakers and the running of the day, planned as one.", "البرنامج والمكان والمتحدثون وإدارة اليوم، في خطة واحدة."),
        points: {
          en: ["Programme and running order", "Venue and room layout", "Speaker and guest care", "Event branding on site", "Ceremonies and award nights"],
          ar: ["البرنامج وتسلسل الفقرات", "المكان وتوزيع القاعة", "استقبال المتحدثين ورعاية الضيوف", "تطبيق هوية الحدث في المكان", "حفلات التكريم وليالي الجوائز"],
        },
        visual: {
          kind: "video-inset",
          // Flow footage of a hall filling (D202); the inset is a real award night.
          video: "/video/ai/ev-02-conference.webm",
          poster: "/images/ai/ev-02-conference.webp",
          inset: { src: work("uae-pro-league", 2), caption: l("Award night for a football league", "حفل تكريم لدوري كرة القدم") },
        },
      },
      {
        anchor: "exhibitions",
        promise: l("Stands designed, built and staffed to draw people in.", "أجنحة نصمّمها ونبنيها ونديرها لتجذب الزوّار."),
        points: {
          en: ["Stand concept and design", "Fabrication and installation", "Mall and exhibition stands", "Staffing on the stand", "On-site PR management"],
          ar: ["فكرة الجناح وتصميمه", "التصنيع والتركيب", "أجنحة المراكز التجارية والمعارض", "فريق عمل الجناح", "إدارة العلاقات العامة في أرض الحدث"],
        },
        visual: {
          kind: "stack",
          photos: [
            { src: work("egyptair-pavilion", 1), caption: l("A pavilion at the Dubai Airshow", "جناح في معرض دبي للطيران") },
            { src: work("smith-gulf", 1), caption: l("A stand with light and screens", "جناح بإضاءة وشاشات") },
            { src: work("sandoz", 1), caption: l("A stand with a lit display", "جناح بواجهة عرض مضيئة") },
          ],
        },
      },
      {
        anchor: "launches",
        promise: l(
          "Launches and brand activations in malls, venues and exhibitions, including technology and robotics experiences.",
          "إطلاقات وتفعيلات للعلامات في المراكز التجارية والقاعات والمعارض، بما فيها تجارب التقنية والروبوتات.",
        ),
        points: {
          en: ["Launch concept and the reveal", "Brand activations in malls and venues", "Technology and robotics experiences", "Sponsor activations", "Branded environments"],
          ar: ["فكرة الإطلاق ولحظة الكشف", "تفعيل العلامات في المراكز التجارية والقاعات", "تجارب التقنية والروبوتات", "تفعيلات الرعاة", "مساحات بهوية العلامة"],
        },
        // A Flow still of the reveal (D202).
        visual: { kind: "push-in", src: "/images/ai/ev-03-launch.webp" },
      },
      {
        anchor: "celebrations",
        promise: l(
          "Galas, weddings, baby receptions and intimate gatherings: theming, décor, florals, keepsakes and the full day.",
          "حفلات وأعراس واستقبالات مواليد وتجمّعات عائلية: الفكرة والديكور والزهور والتذكارات، وتنفيذ اليوم كاملًا.",
        ),
        points: {
          en: [
            "Concept decks and theming",
            "Gala and wedding décor",
            "Floral design and styling",
            "Giveaways and keepsakes",
            "Photobooths and guest moments",
            "Full on-day production",
          ],
          ar: ["ملف الفكرة واختيار الطابع", "ديكور الحفلات والأعراس", "تصميم الزهور وتنسيق المكان", "الهدايا والتذكارات", "ركن التصوير ولحظات الضيوف", "تنفيذ اليوم كاملًا"],
        },
        visual: {
          kind: "crossfade",
          main: [work("private-celebrations", 3), work("private-celebrations", 5), work("private-celebrations", 2)],
          side: [work("private-celebrations", 9), work("catering", 6)],
        },
      },
      {
        anchor: "hospitality",
        promise: l(
          "Private and corporate catering, signature desserts and beverages, majlis setups, desert tents and Arabic coffee service.",
          "ضيافة للمناسبات الخاصة والشركات، وحلويات ومشروبات مميّزة، ومجالس وخيام صحراوية وتقديم القهوة العربية.",
        ),
        points: {
          en: [
            "Majlis setups and desert tents",
            "Arabic coffee and welcome ceremonies",
            "Heritage carts and live stations",
            "Signature desserts and beverages",
            "Buffet and table styling",
            "Private service and boardroom hospitality",
          ],
          ar: [
            "تجهيز المجالس والخيام الصحراوية",
            "القهوة العربية ومراسم الاستقبال",
            "العربات التراثية ومحطات الطهي الحية",
            "حلويات ومشروبات مميّزة",
            "تنسيق البوفيه والطاولات",
            "الخدمة الخاصة وضيافة الاجتماعات التنفيذية",
          ],
        },
        visual: {
          kind: "reel",
          photos: [work("heritage", 3), work("catering", 13), work("heritage", 4), work("catering", 4), work("heritage", 5), work("catering", 12), work("heritage", 2)],
        },
        note: l("Photos from occasions we delivered", "صور من مناسبات نفّذناها"),
      },
      {
        anchor: "stage",
        promise: l("Stage, sound, light and screens, rigged and run by one crew.", "المسرح والصوت والإضاءة والشاشات، يجهّزها ويديرها فريق واحد."),
        points: {
          en: ["Stage design", "Rigging", "Live sound", "Lighting", "Screens", "Technical setup, run by one crew"],
          ar: ["تصميم المسرح", "تركيب الهياكل وتعليق المعدات", "الصوت المباشر", "الإضاءة", "الشاشات", "تجهيز تقني يديره فريق واحد"],
        },
        visual: { kind: "beams", photo: { src: work("private-celebrations", 8), caption: l("Rigging a hall before the lights", "تجهيز الهياكل في قاعة قبل الإضاءة") } },
      },
    ],
  },
  faq: {
    title: l("Questions we’re asked about events", "أسئلة تصلنا عن الفعاليات"),
    items: [
      {
        question: l("Which events do you run?", "ما أنواع الفعاليات التي تنظّمونها؟"),
        answer: l(
          "Conferences and summits, exhibitions, product launches and brand activations, galas, weddings and private celebrations, and ceremonies and award nights, for companies, government entities and private clients.",
          "المؤتمرات والقمم، والمعارض، وإطلاق المنتجات وتفعيل العلامات، والحفلات والأعراس والاحتفالات الخاصة، وحفلات التكريم وليالي الجوائز، للشركات والجهات الحكومية والأفراد.",
        ),
      },
      {
        question: l("Can one team handle the décor, the catering and the stage?", "هل يتولى فريق واحد الديكور والضيافة والمسرح؟"),
        answer: l(
          "Yes. Concept, décor, production and guest experience sit under one roof, so the décor, the hospitality and the technical crew work to one plan.",
          "نعم. الفكرة والديكور والإنتاج وتجربة الضيف عندنا تحت سقف واحد، فيعمل فريق الديكور وفريق الضيافة والفريق التقني وفق خطة واحدة.",
        ),
      },
      {
        question: l("Do you offer heritage hospitality?", "هل تقدّمون الضيافة التراثية؟"),
        answer: l(
          "Yes: majlis setups, desert tents, Arabic coffee service, heritage carts, live stations and welcome ceremonies.",
          "نعم: تجهيز المجالس والخيام الصحراوية، وتقديم القهوة العربية، والعربات التراثية، ومحطات الطهي الحية، ومراسم الاستقبال.",
        ),
      },
      {
        question: l("Where do you work?", "أين تعملون؟"),
        answer: l(
          "We’re based in Dubai and work across eight markets: the UAE, Saudi Arabia, Qatar, Kuwait, Bahrain, Oman, Egypt and Syria.",
          "مقرّنا في دبي، ونعمل في ثمانية أسواق: الإمارات والسعودية وقطر والكويت والبحرين وعُمان ومصر وسوريا.",
        ),
      },
      {
        question: l("Can you photograph and film the event?", "هل تصوّرون الفعالية؟"),
        answer: l(
          "Yes. Event coverage is part of our Creative Production services: photography and video, from the shoot to the final edit.",
          "نعم. تغطية الفعاليات جزء من خدمات الإنتاج الإبداعي لدينا: التصوير الفوتوغرافي والفيديو، من التصوير حتى المونتاج النهائي.",
        ),
      },
      {
        question: l("What do you need from me to start?", "ماذا تحتاجون منّا للبدء؟"),
        answer: l(
          "Tell us the date, the type of event, the city and roughly how many guests. We’ll come back with a concept and a proposal.",
          "أخبرونا بالموعد ونوع المناسبة والمدينة والعدد التقريبي للضيوف، ونعود إليكم بتصوّر وعرض.",
        ),
      },
    ],
  },
  close: {
    title: l("Tell us the date. We’ll ready the room.", "أخبرونا بالموعد، ونجهّز لكم القاعة."),
    lead: l(
      "The date, the type of event, the city and roughly how many guests are enough to start. We’ll come back with a concept and a proposal.",
      "يكفينا الموعد ونوع المناسبة والمدينة والعدد التقريبي للضيوف لنبدأ، ونعود إليكم بتصوّر وعرض.",
    ),
  },
};

/** The specialty pages built so far; the other five are added as data when they are built. */
const pages: SpecialtyPage[] = [events];

/** Every built specialty page. */
export function listSpecialtyPages(): SpecialtyPage[] {
  return pages;
}

/** One built page by slug, or undefined for a slug with no page yet. */
export function getSpecialtyPage(slug: string): SpecialtyPage | undefined {
  return pages.find((p) => p.slug === slug);
}

/** The quote page with the specialty already chosen (D222). */
export function quoteHref(slug: SpecialtySlug): string {
  return `/contact?need=${slug}`;
}
