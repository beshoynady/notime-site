# NO TIME Creative House: website

## Pages built so far

Home, About, Contact and three specialty pages, Events & Hospitality (`/services/events-hospitality`), Marketing & Social Media (`/services/marketing-brand`) and Websites & Apps (`/services/software-digital`), are built from the approved design, in English (`/en`) and Arabic (`/ar`, right to left). Full-page screenshots, with motion at rest:

| Page  | English                                                                                    | Arabic                                                                                     |
| ----- | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ |
| Home  | [1440](docs/review/phase3/home-en-1440.png) · [390](docs/review/phase3/home-en-390.png)    | [1440](docs/review/phase3/home-ar-1440.png) · [390](docs/review/phase3/home-ar-390.png)    |
| About | [1440](docs/review/phase3/about-en-1440.png) · [390](docs/review/phase3/about-en-390.png) | [1440](docs/review/phase3/about-ar-1440.png) · [390](docs/review/phase3/about-ar-390.png) |
| Contact | [1440](docs/review/phase4/en-1440-step1.png) · [390](docs/review/phase4/en-390-step1.png) · [sent](docs/review/phase4/en-1440-sent.png) | [1440](docs/review/phase4/ar-1440-step1.png) · [390](docs/review/phase4/ar-390-step1.png) · [sent](docs/review/phase4/ar-1440-sent.png) |
| Events | [1440](docs/review/phase5/events-en-1440.png) · [768](docs/review/phase5/events-en-768.png) · [390](docs/review/phase5/events-en-390.png) | [1440](docs/review/phase5/events-ar-1440.png) · [768](docs/review/phase5/events-ar-768.png) · [390](docs/review/phase5/events-ar-390.png) |
| Marketing | [1440](docs/review/phase6/marketing-brand-en-1440.png) · [1024](docs/review/phase6/marketing-brand-en-1024.png) · [768](docs/review/phase6/marketing-brand-en-768.png) · [390](docs/review/phase6/marketing-brand-en-390.png) | [1440](docs/review/phase6/marketing-brand-ar-1440.png) · [1024](docs/review/phase6/marketing-brand-ar-1024.png) · [768](docs/review/phase6/marketing-brand-ar-768.png) · [390](docs/review/phase6/marketing-brand-ar-390.png) |

<div dir="rtl" lang="ar">

### الصفحات الجاهزة حتى الآن

صفحات الرئيسية و«من نحن» و«تواصلوا معنا» وثلاث من صفحات التخصصات، «الفعاليات والضيافة» (`/services/events-hospitality`) و«التسويق ووسائل التواصل» (`/services/marketing-brand`) و«المواقع والتطبيقات» (`/services/software-digital`)، مبنية من التصميم المعتمد، بالإنجليزية (`/en`) وبالعربية (`/ar`، من اليمين إلى اليسار). لقطات الصفحات كاملة موجودة في الجدول أعلاه، على عرض 1440 للشاشات الكبيرة و390 للجوال، و768 للأجهزة اللوحية في صفحة الفعاليات، و1024 و768 في صفحة التسويق.

</div>

The full README, with every page in both languages, comes in the last phase (D241).

---

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Screen-fit check

`node scripts/check-fit.mjs` opens every built page in EN and AR on ten screen sizes and lists each picture that is never seen whole at any scroll position, and each section taller than the screen (it exits with 1 if a picture fails). It drives the Chrome already on the machine, with no extra package. Run it against a running server: `--base=http://localhost:3000` (the default); narrow it with `--pages=/,/about`, `--locales=en`, `--sizes=1366x641`, or print JSON with `--json`. In Git Bash, prefix it with `MSYS_NO_PATHCONV=1` so `/` paths stay paths.

### فحص ملاءمة الشاشة

`node scripts/check-fit.mjs` يفتح كل صفحة جاهزة بالعربي والإنجليزي على عشرة مقاسات شاشة، ويعرض كل صورة لا تظهر كاملة في أي موضع تمرير، وكل قسم أطول من الشاشة (ويخرج بالرمز 1 إذا فشلت صورة). يستخدم متصفح Chrome الموجود على الجهاز بلا أي حزمة إضافية. شغّله على سيرفر يعمل: `--base=http://localhost:3000` (الافتراضي)، ويمكن تضييقه بـ `--pages=/,/about` و`--locales=en` و`--sizes=1366x641`، أو طباعة JSON بـ `--json`. في Git Bash أضف قبله `MSYS_NO_PATHCONV=1` حتى تبقى مسارات `/` كما هي.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
