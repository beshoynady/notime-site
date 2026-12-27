/**
 * The Work page's projects and pictures (D346): which photos and clips each project shows, in the
 * drawing's order. The words are in the messages (`workPage`). Only NO TIME's own photos and clips
 * (D106): nothing here may be an AI or stock picture.
 */
import { l, type Localized } from "./types";

/** The projects, in the page's order. Each slug is also its section's #anchor. */
export const workSlugs = ["sea-celebration", "pro-league", "weddings", "athletics", "heritage", "catering", "egyptair", "ultimate-power"] as const;
export type WorkSlug = (typeof workSlugs)[number];

export interface WorkPicture {
  src: string;
  width: number;
  height: number;
  alt: Localized<string>;
}

/** A silent clip; its `picture` is the still shown before it plays. */
export interface WorkClip {
  src: string;
  picture: WorkPicture;
}

const work = (file: string, width: number, height: number, en: string, ar: string): WorkPicture => ({ src: `/images/work/${file}.webp`, width, height, alt: l(en, ar) });

/** The celebration by the sea. The hosts, the venue and the date are never named. */
export const seaCelebration = {
  longTable: work("beach-celebration/long-table", 960, 1280, "A long styled table by the sea, among palm trees", "مائدة طويلة منسّقة على البحر بين النخيل"),
  placeCard: work("beach-celebration/place-card", 960, 1280, "A place card with a green velvet bow and a chocolate", "بطاقة ضيف بربطة مخملية خضراء وقطعة شوكولاتة"),
  starTable: work("beach-celebration/star-table", 960, 1280, "A gold star and candles on a table that runs towards the sea", "نجمة ذهبية وشموع على مائدة تمتد نحو البحر"),
  candle: work("beach-celebration/candle", 960, 1280, "A candle with gold and silver baubles on the table", "شمعة وكرات ذهبية وفضية على المائدة"),
  flowers: work("beach-celebration/flowers-pine", 960, 1280, "White flowers and pine in a glass bowl", "زهور بيضاء وأغصان صنوبر في إناء زجاجي"),
  details: work("beach-celebration/table-details", 960, 1280, "Details of the table by the sea", "تفاصيل من المائدة على البحر"),
  walk: {
    src: "/video/beach-walk.webm",
    picture: work("beach-celebration/walk", 576, 1024, "A walk along the table, with the sea behind it", "جولة على طول المائدة والبحر خلفها"),
  } satisfies WorkClip,
};

export const proLeague = {
  pitch: work("uae-pro-league-2", 1060, 575, "The pre-match ceremony at the UAE Super Cup", "حفل ما قبل مباراة كأس السوبر الإماراتي"),
  identity: work("uae-pro-league/uae-pro-league-1", 1224, 664, "The Sponsor’s Tournament identity on fabric", "هوية بطولة شركاء رابطة المحترفين على قماش"),
  fanZone: work("uae-pro-league/uae-pro-league-3", 643, 738, "The Fan Zone post", "تصميم منطقة الجماهير"),
  results: work("uae-pro-league/uae-pro-league-4", 643, 738, "A round-results post", "تصميم نتائج الجولة"),
  // TODO: replace placeholder: the league's own small web photos. Before the live site, get the originals and its OK (OQ 86).
  cupLift: work("uae-pro-league/cup-lift", 528, 414, "Lifting the cup at the Sponsors’ Tournament", "لحظة رفع الكأس في بطولة شركاء الرابطة"),
  cupAward: work("uae-pro-league/cup-award", 528, 414, "The award handed over in front of the tournament backdrop", "تسليم الجائزة أمام خلفية تحمل هوية البطولة"),
  giftSet: work("uae-pro-league/uae-pro-league-5", 1280, 882, "A gift set with the league’s logo", "طقم هدايا يحمل شعار الرابطة"),
  awardsBox: work("print/awards-box", 620, 515, "The league awards gift box", "علبة هدايا حفل جوائز الرابطة"),
};

/** From several occasions and halls: never shown as before and after of one place. */
export const weddings = {
  setup: work("private-celebrations-8", 953, 715, "A crew setting up stage and lighting in a hall", "فريق يركّب المسرح والإضاءة داخل قاعة"),
  flowers: work("private-celebrations/private-celebrations-2", 859, 1290, "White and blue flowers on a table", "تنسيق زهور بيضاء وزرقاء على الطاولة"),
  hall: work("private-celebrations-1", 1600, 1066, "A hall set with tables, flowers and candles", "قاعة مجهزة بالطاولات والزهور والشموع"),
};

export const athletics = {
  postPair: work("post-mariam", 820, 1025, "An achievement post for two athletes", "تصميم إنجاز للاعبتي المنتخب"),
  postRunner: work("post-sulaiman", 820, 1025, "An achievement post for an athlete", "تصميم إنجاز للاعب من المنتخب"),
  postThrower: work("post-fatima", 820, 1025, "An achievement post for an athlete", "تصميم إنجاز للاعبة من المنتخب"),
  reelHurdles: {
    src: "/video/reel-mariam.webm",
    picture: work("reel-mariam", 540, 960, "An achievement reel for an athlete", "ريل إنجاز للاعبة من المنتخب"),
  } satisfies WorkClip,
  reelFlag: {
    src: "/video/reel-sulaiman.webm",
    picture: work("reel-sulaiman", 540, 960, "An achievement reel for an athlete", "ريل إنجاز للاعب من المنتخب"),
  } satisfies WorkClip,
};

/** The federation's campaign posts, in the order they slide past. */
export const federationPosts: WorkPicture[] = [
  work("uae-athletics/final-awaits", 659, 879, "“The final awaits” post", "تصميم التأهل إلى النهائي"),
  work("uae-athletics/relay-team", 720, 900, "The mixed 4x400 relay team", "تصميم فريق التتابع المختلط 4×400"),
  work("uae-athletics/result-hurdles", 675, 900, "An athlete’s result at the World U20 Championships", "تصميم نتيجة لاعبة في بطولة العالم للشباب"),
  work("uae-athletics/fact-100m", 720, 900, "A post about the 100 metres", "منشور معلومة عن سباق 100 متر"),
  work("uae-athletics/qualified", 675, 900, "An athlete qualifies for the World Championships", "تصميم تأهل لاعبة إلى بطولة العالم"),
  work("uae-athletics/team-asian-games", 720, 900, "National team athletes, with the Asian Games logo", "صورة لاعبي المنتخب بشعار دورة الألعاب الآسيوية"),
  work("uae-athletics/emirati-womens-day", 675, 900, "The Emirati Women’s Day post", "تصميم يوم المرأة الإماراتية"),
  work("uae-athletics/relay-final", 720, 900, "The relay team reaches the final", "تصميم تأهل فريق التتابع للنهائي"),
  work("uae-athletics/result-hammer", 675, 900, "A hammer thrower’s result", "تصميم نتيجة لاعبة إطاحة المطرقة"),
  work("uae-athletics/asian-games-squad", 683, 900, "The team prepares for the Asian Games", "تصميم استعداد المنتخب لدورة الألعاب الآسيوية"),
];

export const heritage = {
  tent: work("heritage-5", 891, 668, "A heritage majlis tent set for guests at night", "خيمة مجلس تراثي مجهزة للضيوف ليلًا"),
  cart: work("heritage/heritage-4", 956, 1275, "A decorated heritage cart", "عربة ضيافة تراثية مزخرفة"),
  sunset: work("heritage/heritage-3", 688, 516, "A majlis on the sand at sunset", "جلسة مجلس على الرمال عند الغروب"),
  carts: work("heritage/heritage-1", 1050, 788, "Heritage carts with brass dallahs", "عربات ضيافة تراثية بدلال نحاسية"),
  coffee: work("heritage/heritage-2", 688, 516, "Arabic coffee pots on a brass tray", "دلال القهوة العربية على صينية نحاسية"),
};

export const catering = {
  buffet: work("catering/catering-1", 1408, 794, "A dessert buffet in crystal and gold", "بوفيه حلويات بأوانٍ كريستالية وذهبية"),
  cups: work("catering/catering-9", 927, 1156, "Dessert in glass cups", "حلوى في كؤوس زجاجية"),
  drinks: work("catering/catering-6", 1188, 1196, "Green drinks among flowers", "مشروبات خضراء منعشة بين الزهور"),
  host: work("catering/catering-12", 718, 759, "A host serving a tray of canapés", "مضيف يقدّم صينية مقبلات"),
  table: work("catering/catering-3", 1247, 702, "A dessert table dressed with flowers", "طاولة حلويات تزينها الزهور"),
};

export const egyptair = {
  pavilion: work("egyptair-pavilion-1", 751, 501, "The EgyptAir pavilion at an exhibition", "جناح مصر للطيران في معرض"),
};

export const ultimatePower = {
  stand: {
    src: "/video/up-stand.webm",
    picture: work("up-stand", 540, 960, "A reel from the Ultimate Power Solution stand", "ريل من جناح Ultimate Power Solution"),
  } satisfies WorkClip,
};

/** A photo of the hero's ring: `back` shows when it turns over, `width` is its width in the drawing. */
export interface RingPhoto {
  project: WorkSlug;
  width: number;
  front: WorkPicture;
  back: WorkPicture;
}

/** The hero's ring, in order round the circle; the first photo starts at the front. */
export const ringPhotos: RingPhoto[] = [
  { project: "sea-celebration", width: 147, front: seaCelebration.candle, back: seaCelebration.longTable },
  { project: "pro-league", width: 199, front: proLeague.cupLift, back: proLeague.cupAward },
  { project: "athletics", width: 157, front: athletics.postRunner, back: athletics.postThrower },
  { project: "heritage", width: 203, front: heritage.carts, back: heritage.tent },
  { project: "weddings", width: 130, front: weddings.flowers, back: weddings.flowers },
  { project: "catering", width: 234, front: catering.buffet, back: catering.table },
  { project: "ultimate-power", width: 110, front: ultimatePower.stand.picture, back: ultimatePower.stand.picture },
  { project: "egyptair", width: 216, front: egyptair.pavilion, back: egyptair.pavilion },
  { project: "sea-celebration", width: 147, front: seaCelebration.flowers, back: seaCelebration.details },
  { project: "weddings", width: 216, front: weddings.hall, back: weddings.hall },
  { project: "pro-league", width: 164, front: proLeague.fanZone, back: proLeague.results },
  { project: "heritage", width: 203, front: heritage.sunset, back: heritage.coffee },
  { project: "athletics", width: 157, front: athletics.postPair, back: athletics.postPair },
  { project: "catering", width: 157, front: catering.cups, back: catering.cups },
];
