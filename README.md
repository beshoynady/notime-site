<p align="center">
  <img src="public/images/brand/logo/logo-light-bg.svg" alt="NO TIME Creative House" width="260">
</p>

<h1 align="center">NO TIME Creative House: website</h1>

<p align="center"><a href="#english">English</a> · <a href="#arabic">العربية</a></p>

![The Home page in English](docs/screenshots/home-en-1440.jpg)

<a id="english"></a>

## English

The website of NO TIME Creative House, a creative house in Dubai: events and hospitality, marketing, websites and apps, visual production, PR, print and gifts. It is written in English (`/en`) and Arabic (`/ar`, right to left), each as its own text.

### Pages

| Page | Address | English | Arabic |
| --- | --- | --- | --- |
| Home | `/` | [desktop](docs/screenshots/home-en-1440.jpg) · [phone](docs/screenshots/home-en-390.jpg) | [desktop](docs/screenshots/home-ar-1440.jpg) · [phone](docs/screenshots/home-ar-390.jpg) |
| About | `/about` | [desktop](docs/screenshots/about-en-1440.jpg) · [phone](docs/screenshots/about-en-390.jpg) | [desktop](docs/screenshots/about-ar-1440.jpg) · [phone](docs/screenshots/about-ar-390.jpg) |
| Work | `/work` | [desktop](docs/screenshots/work-en-1440.jpg) · [phone](docs/screenshots/work-en-390.jpg) | [desktop](docs/screenshots/work-ar-1440.jpg) · [phone](docs/screenshots/work-ar-390.jpg) |
| Contact | `/contact` | [desktop](docs/screenshots/contact-en-1440.jpg) · [phone](docs/screenshots/contact-en-390.jpg) | [desktop](docs/screenshots/contact-ar-1440.jpg) · [phone](docs/screenshots/contact-ar-390.jpg) |
| Events & Hospitality | `/services/events-hospitality` | [top](docs/screenshots/events-en-1440.jpg) · [services](docs/screenshots/events-services-en-1440.jpg) · [phone](docs/screenshots/events-en-390.jpg) | [top](docs/screenshots/events-ar-1440.jpg) · [services](docs/screenshots/events-services-ar-1440.jpg) · [phone](docs/screenshots/events-ar-390.jpg) |
| Marketing & Social Media | `/services/marketing-brand` | [top](docs/screenshots/marketing-en-1440.jpg) · [services](docs/screenshots/marketing-services-en-1440.jpg) · [phone](docs/screenshots/marketing-en-390.jpg) | [top](docs/screenshots/marketing-ar-1440.jpg) · [services](docs/screenshots/marketing-services-ar-1440.jpg) · [phone](docs/screenshots/marketing-ar-390.jpg) |
| Websites & Apps | `/services/software-digital` | [top](docs/screenshots/websites-en-1440.jpg) · [services](docs/screenshots/websites-services-en-1440.jpg) · [phone](docs/screenshots/websites-en-390.jpg) | [top](docs/screenshots/websites-ar-1440.jpg) · [services](docs/screenshots/websites-services-ar-1440.jpg) · [phone](docs/screenshots/websites-ar-390.jpg) |
| Visual Production | `/services/creative-production` | [top](docs/screenshots/visual-en-1440.jpg) · [services](docs/screenshots/visual-services-en-1440.jpg) · [phone](docs/screenshots/visual-en-390.jpg) | [top](docs/screenshots/visual-ar-1440.jpg) · [services](docs/screenshots/visual-services-ar-1440.jpg) · [phone](docs/screenshots/visual-ar-390.jpg) |
| PR & Influencers | `/services/pr-influencers` | [top](docs/screenshots/pr-en-1440.jpg) · [services](docs/screenshots/pr-services-en-1440.jpg) · [phone](docs/screenshots/pr-en-390.jpg) | [top](docs/screenshots/pr-ar-1440.jpg) · [services](docs/screenshots/pr-services-ar-1440.jpg) · [phone](docs/screenshots/pr-ar-390.jpg) |
| Print & Gifts | `/services/production-print-gifts` | [top](docs/screenshots/print-en-1440.jpg) · [services](docs/screenshots/print-services-en-1440.jpg) · [phone](docs/screenshots/print-en-390.jpg) | [top](docs/screenshots/print-ar-1440.jpg) · [services](docs/screenshots/print-services-ar-1440.jpg) · [phone](docs/screenshots/print-ar-390.jpg) |

There are also Privacy, Terms and Cookies pages, and a 404 page in each language.

### Run it

You need Node.js 22 or later.

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>.

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build`, `npm start` | Production build, and the server that runs it |
| `npm test` | Unit tests (Vitest) |
| `npm run typecheck` | TypeScript |
| `npm run lint` | ESLint |
| `npm run format` | Prettier |
| `node scripts/check-fit.mjs` | Checks on a running site that every picture can be seen whole on ten screen sizes |

`NEXT_PUBLIC_WHATSAPP_NUMBER` sets the company's WhatsApp number (see `.env.example`). Without it, the site uses a test number marked as temporary.

### How it is built

- **Next.js 16** (App Router), **React 19** and **TypeScript**. Every page is static.
- **Tailwind CSS 4**, with the brand's five colours as the only colour tokens.
- **next-intl** for the two languages.
- **GSAP** for what the scroll drives, **Motion** for small interactions, **Lenis** for smooth scrolling. With reduced motion on, every page shows its final state.
- **No backend.** The quote form writes a WhatsApp message and opens WhatsApp.

| Folder | What is in it |
| --- | --- |
| `src/app/[locale]` | The routes |
| `src/components` | `ui` (shared parts), `layout` (header, menus, footer), `sections` (each page's sections), `motion` |
| `src/content` | Services, projects, markets and each specialty page's structure |
| `src/messages/{en,ar}` | All the text, one file per page |
| `src/config` | Contact details, navigation and the site's address |
| `docs` | Decisions, handoff notes, open questions and the approved copy |

A new page must be reachable from `src/lib/known-paths.ts`: the sitemap and the 404 read it, and a test fails if it is missing.

### Documents

- [Decisions](docs/DECISIONS.md), [handoff](docs/HANDOFF.md) and [open questions](docs/OPEN_QUESTIONS.md)
- [What the client still needs to send](docs/CONTENT_CHECKLIST.md)
- [How NO TIME writes](docs/content/copy-style.md) and [the temporary pictures](docs/content/temporary-images.md)
- [Working rules](CLAUDE.md)

<a id="arabic"></a>

<div dir="rtl" lang="ar">

## العربية

موقع NO TIME Creative House، دار إبداعية في دبي: الفعاليات والضيافة، والتسويق، والمواقع والتطبيقات، والإنتاج المرئي، والعلاقات العامة، والمطبوعات والهدايا. الموقع بالإنجليزية (`/en`) وبالعربية (`/ar`، من اليمين إلى اليسار)، ولكل لغة نصّها الخاص.

![الصفحة الرئيسية بالعربية](docs/screenshots/home-ar-1440.jpg)

### الصفحات

لقطات كل صفحة باللغتين، على الكمبيوتر والجوال، في [الجدول أعلاه](#pages): الرئيسية، ومن نحن، وأعمالنا، وتواصلوا معنا، وصفحات التخصصات الست. وفي الموقع أيضًا صفحات الخصوصية والشروط وملفات تعريف الارتباط، وصفحة 404 بكل لغة.

### التشغيل

يحتاج المشروع إلى Node.js 22 أو أحدث.

```bash
npm install
npm run dev
```

ثم افتحوا <http://localhost:3000>.

| الأمر | وظيفته |
| --- | --- |
| `npm run dev` | خادم التطوير |
| `npm run build` ثم `npm start` | بناء النسخة النهائية وتشغيلها |
| `npm test` | الاختبارات |
| `npm run typecheck` | فحص TypeScript |
| `npm run lint` | فحص ESLint |
| `npm run format` | تنسيق الكود |
| `node scripts/check-fit.mjs` | يفحص على موقع يعمل أن كل صورة تظهر كاملة على عشرة مقاسات |

يُضبط رقم واتساب الشركة في `NEXT_PUBLIC_WHATSAPP_NUMBER` (انظروا `.env.example`). ومن دونه يستخدم الموقع رقمًا تجريبيًا عليه علامة «رقم مؤقت».

### البناء

- **Next.js 16** و**React 19** و**TypeScript**، وكل الصفحات ثابتة.
- **Tailwind CSS 4**، وألوانه ألوان الهوية الخمسة فقط.
- **next-intl** للغتين.
- **GSAP** لحركة التمرير، و**Motion** للتفاعلات الصغيرة، و**Lenis** للتمرير السلس. ومع إعداد «تقليل الحركة» تظهر كل صفحة في شكلها النهائي.
- **بلا خادم خلفي:** نموذج عرض السعر يكتب رسالة واتساب ويفتح واتساب.

| المجلد | محتواه |
| --- | --- |
| `src/app/[locale]` | مسارات الصفحات |
| `src/components` | الأجزاء المشتركة، والقوائم والتذييل، وأقسام كل صفحة، والحركة |
| `src/content` | الخدمات والمشاريع والأسواق وبنية صفحات التخصصات |
| `src/messages/{en,ar}` | كل النصوص، ملف لكل صفحة |
| `src/config` | بيانات التواصل والتنقّل وعنوان الموقع |
| `docs` | القرارات وملاحظات التسليم والأسئلة المفتوحة والنصوص المعتمدة |

يجب أن تُضاف كل صفحة جديدة إلى `src/lib/known-paths.ts`، فمنه تقرأ خريطة الموقع وصفحة 404، ويفشل أحد الاختبارات إن غابت.

### الوثائق

- [القرارات](docs/DECISIONS.md) و[التسليم](docs/HANDOFF.md) و[الأسئلة المفتوحة](docs/OPEN_QUESTIONS.md)
- [ما نحتاجه من العميل](docs/CONTENT_CHECKLIST.md)
- [أسلوب الكتابة](docs/content/copy-style.md) و[الصور المؤقتة](docs/content/temporary-images.md)
- [قواعد العمل](CLAUDE.md)

</div>
