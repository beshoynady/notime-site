/**
 * NO TIME's gift designs (D351), on Work and on Print & Gifts. The words present them as designs: many
 * are design pictures, not photos of the finished piece. Left out until the clients agree: any picture
 * with a client's logo or a portrait of the country's leaders (OQ 91).
 */
import { workPicture, type WorkPicture } from "./work";

const gift = (file: string, width: number, height: number, en: string, ar: string) => workPicture(`occasion-gifts/${file}`, width, height, en, ar);

// TODO: replace placeholder: swap each design picture for a photo of the piece itself (OQ 91).
/** Work, first screen: four Founders' Day gifts, as two rows of two. */
export const foundersGifts: [WorkPicture, WorkPicture][] = [
  [
    gift("founders-retro-case", 1280, 853, "A retro case with a mug, a clock, a notebook, coffee and dates", "حقيبة بطابع قديم فيها كوب وساعة ودفتر وقهوة وتمور"),
    gift("founders-drawers", 800, 1200, "A green cabinet of seven drawers, a gift in each", "خزانة خضراء بسبعة أدراج، في كل درج هدية"),
  ],
  [
    gift("founders-tower", 800, 1200, "Seven round wooden trays on a brass stand, one for each emirate", "سبع صوانٍ خشبية دائرية على حامل نحاسي، لكل إمارة صينية"),
    gift("founders-coffee-tray", 1280, 853, "A wooden tray with a dallah, cups, coffee, dates and incense", "صينية خشبية عليها دلة وفناجين وقهوة وتمور وبخور"),
  ],
];

/** Work, second screen: the gifts that slide past, Ramadan and coffee between the Founders' Day sets. */
export const giftBand: WorkPicture[] = [
  gift("ramadan-lantern", 960, 1200, "A lantern-shaped box with a drawer of dates", "علبة على شكل فانوس بدرج للتمور"),
  gift("founders-seven-boxes", 1280, 853, "Seven small boxes in a curve, with a name card", "سبع علب صغيرة في قوس، ومعها بطاقة اسم"),
  gift("cups-navy", 957, 1200, "Two Arabic coffee cups in a navy box", "فنجانا قهوة عربية في علبة كحلية"),
  gift("ramadan-coffee-case", 960, 1200, "A two-level case with a dallah, cups and sweets", "حقيبة من طابقين فيها دلة وفناجين وحلويات"),
  gift("founders-travel-set", 1280, 853, "A travel set with a pouch, a passport cover and a luggage tag", "طقم سفر فيه حقيبة صغيرة وغلاف جواز وبطاقة أمتعة"),
  gift("ramadan-drawers", 960, 1200, "A cabinet of thirty small drawers for Ramadan", "خزانة رمضانية بثلاثين درجًا صغيرًا"),
  gift("founders-numeral-stand", 960, 1200, "A wooden stand shaped like the numbers 7 and 1, with gifts inside", "حامل خشبي على شكل الرقمين 7 و1، وفي داخله الهدايا"),
  gift("cups-scene", 957, 1200, "An Arabic coffee cup with a drawing of the desert", "فنجان قهوة عربية عليه رسم للبادية"),
  gift("founders-heritage-set", 1280, 853, "A heritage set with a scarf, a bracelet, a bag and a cap", "طقم تراثي فيه وشاح وسوار وحقيبة وقبعة"),
  gift("ramadan-doors", 960, 1200, "A box with two doors, filled with dates and sweets", "علبة ببابين فيها تمور وحلويات"),
  gift("founders-archive-file", 1280, 961, "A box made like an archive file, with gloves, a letter and a diary", "علبة على هيئة ملف أرشيفي فيها قفازان ورسالة وأجندة"),
  gift("cups-green", 957, 1200, "Four coffee cups in a box lined with green velvet", "أربعة فناجين في علبة مبطنة بالمخمل الأخضر"),
  gift("ramadan-dates-case", 960, 1200, "A small case filled with dates", "حقيبة صغيرة مملوءة بالتمور"),
  gift("founders-quiz-game", 1280, 960, "A quiz game about the Emirates, with cards and a wooden puzzle", "لعبة أسئلة عن الإمارات ببطاقات وأحجية خشبية"),
  gift("ramadan-long-tray", 960, 1200, "A long wooden tray of filled dates, with its box", "صينية خشبية طويلة من التمور المحشوة مع علبتها"),
  gift("founders-seven-boxes-flat", 1280, 653, "Seven small boxes in a row, with a name card", "سبع علب صغيرة في صف، ومعها بطاقة اسم"),
];

/** Work, third screen: Emirati Women's Day, six gifts. */
export const womensDayGifts: WorkPicture[] = [
  gift("womens-day-bracelets-macarons", 1024, 564, "Bracelets and macarons in the flag's colours", "أساور وماكرون بألوان العلم"),
  gift("womens-day-jewellery-case", 712, 380, "A jewellery case with a drawing of an Emirati woman", "علبة مجوهرات عليها رسم لامرأة إماراتية"),
  gift("womens-day-coin-card", 1024, 564, "A commemorative coin beside a card", "عملة تذكارية بجانب بطاقة"),
  gift("womens-day-necklace", 704, 380, "A gold necklace in its box", "قلادة ذهبية في علبتها"),
  gift("womens-day-candles", 1024, 564, "Two candles in a gift box", "شمعتان في علبة هدية"),
  gift("womens-day-passport-chocolates", 704, 380, "A passport cover and four chocolates", "غلاف جواز سفر وأربع قطع شوكولاتة"),
];

/** Print & Gifts, under Corporate gifts: official and hospitality gifts, in two rows. */
export const officialGifts: WorkPicture[][] = [
  [
    gift("cane-case", 1400, 781, "A leather case for a ceremonial cane", "حقيبة جلدية لعصا المناسبات"),
    gift("coin-box", 719, 1000, "A commemorative coin in its box, with a matching bag", "عملة تذكارية في علبتها ومعها حقيبة من الخامة نفسها"),
    gift("hospitality-box", 1095, 611, "A burgundy box whose drawers hold pastries and small burgers", "علبة عنابية بأدراج فيها معجنات وبرغر صغير"),
  ],
  [
    gift("gift-bag", 540, 890, "An ivory gift bag with leather handles", "حقيبة هدايا عاجية بمقابض جلدية"),
    gift("cane-open", 1400, 781, "The cane in its open case, with verses on the lid", "العصا في حقيبتها المفتوحة وعلى الغطاء أبيات شعر"),
    gift("cane-detail", 1400, 781, "The cane's carved wooden handle", "مقبض العصا الخشبي عن قرب"),
  ],
];

/** Print & Gifts, under Clothing: one heritage shooting identity on jackets, caps and ribbon. */
export const apparelDesigns: WorkPicture[][] = [
  [
    gift("apparel-jacket-beige", 588, 884, "A beige zip jacket with the logo", "سترة بيج بسحّاب تحمل الشعار"),
    gift("apparel-jacket-green", 588, 884, "Green and beige jackets", "سترتان، خضراء وبيج"),
    gift("apparel-jacket-caps", 588, 884, "A green jacket and two ivory caps", "سترة خضراء وقبعتان عاجيتان"),
    gift("apparel-cap-green", 675, 1200, "A green cap with the logo", "قبعة خضراء تحمل الشعار"),
    gift("apparel-ribbon", 966, 1200, "Cotton ribbon printed with the logo", "شريط قطني مطبوع بالشعار"),
  ],
  [
    gift("apparel-caps-ivory", 1120, 520, "Two ivory caps", "قبعتان عاجيتان"),
    gift("apparel-sweatshirt", 591, 360, "The sweatshirt's design, front and back", "تصميم الكنزة من الأمام والخلف"),
  ],
];
