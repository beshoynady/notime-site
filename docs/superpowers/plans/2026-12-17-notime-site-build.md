# NO TIME site: build plan (2026-12-17)

Repo `E:/NO Time/notime-site`, branch `build/foundation` (from `build/setup`). The design is frozen and the site is frontend only (CLAUDE.md, D213). Where this plan and the build brief (`docs/design/build/README.md`) disagree, the newest decision wins and the gap is listed in section 10.

Drafted by a `Plan` agent on Opus (Fable needed usage credits this session), then reviewed against the prototype by the build session. Review changes are marked **[review]**.

## 1. Stack

| Package | Use |
|---|---|
| next 16.4.5 | App Router, `cacheComponents: true`, `partialPrefetching: true` |
| react / react-dom 19.3 | |
| tailwindcss 4 | `@theme` tokens (Turbopack loader rule in `next.config.ts`) |
| next-intl 4.17 | routing, messages, `src/proxy.ts` |
| gsap 3.15 + @gsap/react | everything scroll-driven, the page-transition timeline |
| motion 15 | JS-driven hover, tap and layout micro-interactions |
| lenis 1.3 | smooth scroll, driven by the GSAP ticker |
| clsx + tailwind-merge | `cn()` |
| vitest 5 (dev) | pure logic in `src/lib/` only |

No form, schema or icon packages: the icons are hand-written SVG components.

### next-intl with Cache Components

- `src/proxy.ts` (Next 16's name for middleware) default-exports `createMiddleware(routing)`; the matcher skips `_next`, `_vercel` and files with an extension.
- `src/i18n/routing.ts`: `defineRouting({ locales: ['en','ar'], defaultLocale: 'en', localePrefix: 'always' })`.
- `src/i18n/navigation.ts`: `createNavigation(routing)` gives `Link`, `usePathname`, `useRouter`, `redirect`, `getPathname`. The app never imports `next/link` directly.
- **[review]** `src/i18n/request.ts` reads the locale from `next/root-params` (`locale()`), the path next-intl's own deprecation notice points to. No request headers are read, so pages stay static without a `setRequestLocale` call in every file. If a build ever shows a locale route as dynamic, add `setRequestLocale` as the fallback.
- `app/[locale]/layout.tsx` is the root layout: `generateStaticParams()` returns both locales (Cache Components rejects an empty list), checks `hasLocale`, else `notFound()`.
- `services/[slug]` returns all six slugs, with `dynamicParams = false`.
- `/contact?need=<slug>` is read on the client (`useSearchParams()` inside `<Suspense>`), so the page stays static.
- `NextIntlClientProvider` gets only the namespaces client components use; server components pass strings down as props.
- The footer © year can't come from `new Date()` during prerender: it is a constant in `src/config/site.ts`.

## 2. Folder structure

```
src/
  proxy.ts
  app/
    globals.css            tokens (@theme), base layer, browser surfaces
    fonts/                 woff2 files for next/font/local   [review: moved from public/fonts]
    [locale]/
      layout.tsx  page.tsx  not-found.tsx
      about/  contact/  services/[slug]/  work/  privacy/  terms/  cookies/
    sitemap.ts  robots.ts
  i18n/        routing.ts  request.ts  navigation.ts
  messages/    en.json  ar.json  (+ messages.test.ts: same keys in both)
  config/      contact.ts  site.ts
  content/     types.ts  specialties.ts  markets.ts  (+ page data as pages arrive)
  lib/         cn.ts  locale.ts  whatsapp.ts  header-hide.ts  quote-brief.ts  lead-source.ts  (+ tests)
  hooks/       use-dialog.ts  use-reduced-motion.ts
  components/
    ui/        button-link, section-shell, dune-edge, contour-layer, icons, logo, tag, …
    layout/    site-header, mega-menu, mobile-menu, lang-switch, site-footer,
               whatsapp-sheet, bottom-bar, page-transition
    motion/    gsap.ts (register once), smooth-scroll.tsx (Lenis provider)
    sections/  home/  about/  contact/  specialty/
public/images/{ai,stock,work,brand}/   public/video/
```

### Content model (CMS-ready)

```ts
type Localized<T> = Record<'en' | 'ar', T>
type SpecialtySlug = 'events-hospitality' | 'marketing-brand' | 'software-digital'
  | 'creative-production' | 'pr-influencers' | 'production-print-gifts'
interface Specialty { slug; name: Localized<string>; inSentence?: Localized<string>;
  line: Localized<string>; menuImage: string; services: { anchor; title: Localized<string> }[] }
```

Pages read data through small getters (`listSpecialties()`, `getSpecialty(slug)`), so a CMS can replace the module later. Hero, "the way", services story and FAQ fields are added in the specialty phase.

## 3. Tokens (`globals.css`, `@theme`)

- **Colours:** `espresso #2E2017`, `cocoa #634731`, `taupe #BB9A79`, `champagne #EAD4AB`, `ivory #F5E9D3`. Hairlines are espresso at 10–16% opacity (`border-espresso/10`).
- **Grounds:** sections sit on ivory or champagne only (D201). Long sections ivory; closers and the footer champagne (`.nt-foot` is `#EAD4AB`, D210).
- **Copper (D220)** lives in the NO-mark component only, never as a theme token.
- **Fonts (`next/font/local`, variable 100–900, `display: swap`):** Montserrat latin for English; Alexandria arabic + latin for Arabic. Arabic pages put Montserrat on the Latin runs the prototype marks `.lat` (the `font-latin` utility). **[review]** The latin-ext files are dropped: no page uses those glyphs.
- **Type scale (from the prototype; desktop / mobile):** body 15px/1.7; lead 17–18px; small 14px; tag 13px; h1 58px/1.18/700 (Home), specialty heroes 60–72px; h2 44–52px; mobile h1 30–46px, h2 28–34px. Add a token only once a size is used twice; take exact sizes from each page's prototype file.
- **Radii:** 4px (header buttons), 999px (pills), 14px (menu panels), 16px (cards), 24px (sheets).
- **Ease:** `--ease-out: cubic-bezier(.16,1,.3,1)`; the cover ease `cubic-bezier(.76,0,.24,1)`.
- **Layout:** container 1344px with 48px inline padding (24px on phones).
- **[review] Breakpoints:** page content follows the prototype's 768px switch (`md`). The chrome switches at 1024px (`lg`): the desktop header needs about 800px and the mega menu's open panel about 1000px, so 768–1023 gets the mobile header and menu.

## 4. i18n and direction

- `/en/...` (default) and `/ar/...`; `/` redirects through the proxy with next-intl's locale detection.
- `<html lang dir>` from the locale. Logical properties only (Tailwind `ms/me/ps/pe/start/end`, CSS `inset-inline`, `margin-inline`, …).
- The language switch uses `Link` with the `locale` prop and the current path.
- Directional icons flip in RTL (`rtl:-scale-x-100`); photos never mirror.
- Marquees and horizontal tracks reverse in Arabic.
- Arabic is copied exactly from the prototype (Gulf Arabic, plural). SplitText splits Arabic by words or lines, never characters (letters must stay joined).

## 5. UI kit and motion base

| Piece | What it does |
|---|---|
| `ButtonLink` | pill or 4px-radius button/link; `solid` (espresso) or `outline`; sizes from the prototype |
| `SectionShell` | section on an ivory or champagne ground, optional dune edge, container |
| `DuneEdge` | the SVG dune curve between grounds |
| `ContourLayer` | the contour-line layer (`contours.svg`) that drifts behind the page |
| `icons.tsx` | arrow, chevron, close, menu, WhatsApp, Instagram, Facebook, back-to-top |
| `Logo` | the light-ground logo |
| `Tag` | «مثال» / «من عملنا» / «رقم مؤقت» |
| later: `Chip`, `TileCheck`, `Field`, `FaqItem`, `Rail` | added with the page that first needs them |

- `hooks/use-dialog.ts`: Esc closes, Tab stays inside, focus returns to the opener, scroll (Lenis) stops while open. Shared by the WhatsApp sheet and the mobile menu.
- `motion/gsap.ts`: client-only; registers ScrollTrigger (and SplitText when first used) once.
- `motion/smooth-scroll.tsx`: Lenis with `autoRaf: false`, driven by `gsap.ticker`; Lenis scroll calls `ScrollTrigger.update`; off under reduced motion; exposes `stop`, `start`, `scrollTo` through context.
- **[review]** Hover and focus states ported from the prototype stay CSS transitions (exact values, no JS). Motion is used where a hover or tap needs JS (springs, layout); GSAP only for scroll and the page cover. No element is animated by two of them.
- Reduced motion: every effect shows its final state.

## 6. Layout chrome

- **Header:** logo, nav (Services trigger, Work, About, Contact; no Products, D217), EN/ع switch, the 4px quote button. Sticky; hides on scroll down and returns on scroll up (`header-hide.ts`); stays while a menu is open.
- **Mega menu (`.mm`):** the six specialties as an expanding row of picture panels (hover or focus opens one), with their services and "Explore the specialty", the "All 35 services" link, the dune edge and the blurred backdrop. The «منتجاتنا الرقمية» row is gone (D217).
- **Mobile menu (`.mo`):** full-screen, opens as a circle from the menu button, six accordion rows with photo, Work / About / Contact, the quote and WhatsApp buttons, and the language switch.
- **Footer (`.nt-foot`, D210):** champagne ground with a dune edge on top; brand column (logo, line, quote + WhatsApp buttons); six specialties (current one `aria-current`); company (Work, About, Contact); contact (mailto, WhatsApp, Dubai, Instagram + Facebook 44px round icons, D218); bottom row (©, privacy, terms, language switch, back to top).
- **WhatsApp sheet (`.wa-sh`, D212):** every WhatsApp link opens it; topics are the current specialty first, then the six, then "A general question". With a number it opens `wa.me`; without one it shows the message with «رقم مؤقت» / "Temporary number" and opens nothing (D221, D222).
- **Bottom bar (`.nf-bar`):** under 1024px, every page but `/contact`: the quote button and a WhatsApp icon button.
- **Page transition:** the `Page-transition` board's champagne wave rises over the page with the NOTIME mark, the route changes under it, the wave leaves upward and the new page rises in. Internal link clicks only (no modifier keys, not hash-only). Back/forward and reduced motion change instantly.

## 7. Pure logic with unit tests (`src/lib/`)

| Function | Contract |
|---|---|
| `normalizeDigits(s)` | Arabic-Indic and Persian digits → ASCII |
| `waHref(number, text)` | `https://wa.me/<digits>?text=…`; null without a valid 8–15 digit number |
| `topicMessage(topic, labels, channel?)` | the sheet's one-line message, plus the channel when known |
| `orderTopics(topics, key, current)` | the current page's topic first |
| `buildMessage(hi, rows, closing?)` | greeting, one "label: value" per filled field, closing line |
| `buildQuoteMessage(brief, labels, channel?)` | the /contact brief (Contact phase) |
| `validateBrief(brief)` / `parseNeed(search)` | Contact phase (D211, D222) |
| `nextHeaderHidden(prev, y, opts)` | header auto-hide |
| `localeDir`, `otherLocale`, `specialtyFromPath` | locale helpers |
| `leadChannel(search, referrer)` | Contact phase; own keys only (D221.7) |

Tests come first. `messages.test.ts` checks that both files have the same keys and no empty value.

## 8. Page order

One page at a time: build, check at 1440×900 and 390×844 in AR and EN against the prototype, fresh-subagent review, commit, then the next.

1. **Phase 1:** packages, i18n and proxy, tokens and fonts, `contact.ts`, messages (eight markets, D219), motion base, UI kit, the full chrome, a bare Home placeholder.
2. **Home** (`index.html` / `en.html` / `m.html` / `m-en.html`): hero, about, six specialties, the screen-to-lens showcase, the journey, projects, the UAEAF case study, reels (first one autoplays, all pause out of view), film, the markets map (D219, replaces the marquee), close. Trust strip hidden (fill-or-hide); example figures carry «مثال».
3. **About:** hero with the copper 3D NO (CSS 3D, D220), story, the 3D ring, process with the self-drawing line, principles, the markets map (shared with Home), close.
4. **Contact** (D211, D222): the three-step brief with the live preview, the sent state, "what happens after you send", FAQ. No bottom bar.
5. **Specialty template**, built and checked on Events first, then the other five: hero, "the way", the D209 pinned story (the page grows with the pin so the footer is never clipped), FAQ, close. Code-drawn screens marked «مثال».
6. **Work placeholder** until Rand's material, marked `TODO: replace placeholder`.
7. **Legal pages** from `docs/content/legal/`.
8. **404**, localized, with the chrome.

**Products (D217):** not built. This is a new project with no product routes to keep; build them when the products are ready.

## 9. Done checks (every phase)

- `npx tsc --noEmit`, `npm run lint`, `npm run build` clean; no locale route listed as dynamic.
- `npm test` green when logic changed.
- Side-by-side check with the prototype at 1440 and 390, AR and EN; every difference fixed or listed.
- Screenshots in `docs/review/<phase>/`.
- Fresh-subagent review (`design:design-critique`, `design:accessibility-review`); High and Medium findings fixed.
- Reduced motion and keyboard pass (menus, sheet, focus return).
- One commit per step; `docs/HANDOFF.md` updated; `docs/review/<phase>-report.md` written.

## 10. Risks and open questions

1. **768–1439px has no board.** The prototype zooms the 1440 board. We use fluid layouts and check 1024 and 1280.
2. **The prototype scrolls an inner frame** (`.k-scroll`); the build scrolls the window with Lenis, so scroll timings need checking against real scroll.
3. **Page-transition board** predates D201/D217 (it still shows Products). Only the cover and the mark are taken from it; its loop timings are a demo, so real navigation uses shorter ones (confirm with the owner).
4. **Locale detection:** an Arabic browser on `/` goes to `/ar` (next-intl default). Confirm.
5. **Placeholders:** WhatsApp number and phone (CONTENT_CHECKLIST #7). The sheet and the brief stay in preview mode until Rand sends them.
6. **`/links` page (D221.5)** is not in the page list. Rebuild it?
7. **Old November images** in `public/images/{scenes,services,stories}` are sorted into ai/stock/work page by page.
8. **Fonts:** both families can load on every page; check mobile LCP and preload only the active locale's face if needed.
9. **Lenis on iOS:** if touch scroll feels off, turn Lenis off on touch and keep ScrollTrigger on native scroll.
