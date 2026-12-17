# Phase 1 report: foundation, UI kit, chrome

Branch `build/foundation` (cut from `build/setup`), commits `1572e4d` to the commit that adds this report. Nothing pushed. Checks: `npm test` (26 passed), `tsc`, `lint` and `build` all clean. `/en` and `/ar` are static.

## Built

- **Plan:** `docs/superpowers/plans/2026-12-17-notime-site-build.md`. The Fable Plan agent failed ("requires usage credits"), so the same brief ran on Opus. My review edits are marked `[review]`.
- **Foundation:**
  - i18n for `/en` and `/ar` (`dir="rtl"`): `src/i18n/`, `src/proxy.ts`.
  - Tokens and base styles: `src/app/globals.css`. Fonts: `src/app/fonts.ts` plus `src/app/fonts/`.
  - Contact: `src/config/contact.ts` (WhatsApp number and phone are TODO placeholders; the number comes from `NEXT_PUBLIC_WHATSAPP_NUMBER`). Nav list: `src/config/nav.ts`.
  - Copy: `src/messages/{en,ar}.json`, changed to eight markets (D219), with the canvas chrome strings added. Data: `src/content/specialties.ts`.
- **Pure logic and tests (vitest):** `src/lib/` holds `whatsapp.ts`, `header-hide.ts` and `locale.ts`. A messages test checks that both languages have the same keys, no empty strings, and no "six".
- **Motion base:** `src/components/motion/`. GSAP and ScrollTrigger are registered once. Lenis runs on `gsap.ticker` and is off when the visitor asks for reduced motion. The provider also owns the scroll lock.
- **UI kit (`src/components/ui/`):** button, icons (RTL flip), logo, dune edge, section shell, contour layer, tag.
- **Chrome (`src/components/layout/`):**
  - Header: auto-hides on scroll.
  - Mega menu.
  - Phone menu: circle reveal and accordion.
  - Footer: champagne (D210), IG and FB links (D218), no Products link (D217).
  - WhatsApp: floating button, sheet (D221) and phone bottom bar.
  - Page transition: cover and the NOTIME mark.
- **Bare Home:** `src/app/[locale]/page.tsx`, a TODO placeholder.
- **Screenshots:** `docs/review/phase1/chrome-{en,ar}-{1440,390}.png`. They show the EN mega menu, the full AR page with its footer, the EN phone menu, and the AR WhatsApp preview.

## Decisions (one line each)

- The locale comes from `next/root-params` instead of `setRequestLocale`. Pages stay static with no per-page call.
- The chrome switches at 1024px, not 768. The desktop nav needs about 800px. See OQ 32.
- Ported hover states use CSS transitions, not Motion. They are simple and match the prototype exactly.
- The latin-ext font files are dropped: the copy has no latin-ext characters. The Arabic face gets a `unicode-range`, so Latin text on AR pages renders in Montserrat.
- Mega menu photos load on header hover or focus, and phone menu photos load after the first open. Neither is fetched on first paint.
- WhatsApp triggers are `<button>`s, not `href="#"`. They open a dialog.
- The © year is a constant in `src/config/site.ts`, so pages stay static.
- Products is not built (D217). The lead-source channel waits for the Contact phase (`topicMessage` already supports it).
- The simplify pass is applied. Skipped, as cross-cutting work for later: z-index, header-height and breakpoint tokens, and server-rendering the menus or lazy-loading the sheet and GSAP. The page transition keeps `next/navigation`'s router on purpose (the hrefs already carry the locale).

## Differences from the prototype, and why

- The header auto-hides on scroll down. The brief asks for it; the prototype's header is fixed.
- The phone menu covers the bottom bar. It is a modal dialog; in the prototype the bar stays on top.
- Transition timing is 0.8s in and 0.8s out. The board's slow loop is for the demo (OQ 31).
- In the sheet message, «عن العلاقات العامة والمؤثرين» fixes the case after «عن» (OQ 30).
- The sheet note uses D222's approved line. The tag reads "Temporary number" instead of "Placeholder" (D222).
- "All 35 services" goes to `/#specialties`; the prototype's link is empty (OQ 29).
- Not followed: the Page-transition board still shows Products (D217 wins).

## Open questions (added to docs/OPEN_QUESTIONS.md)

29, the "All 35 services" target. 30, the Arabic case in the sheet message. 31, the transition timing. 32, tablet widths 768 to 1023px. 33, the taupe label contrast (about 2.3:1, kept as designed). Still open: the WhatsApp number (OQ 26, CONTENT_CHECKLIST #7).

Known and not fixed:
- There is no localized 404 yet, so `/en/about` and the other inner routes return the default 404 until their phases.
- If the phone menu is open and the window is widened past 1024px, it stays open.

## Proposed next phase

Phase 2 is the Home page, following the plan: hero, specialties, the eight-market map (D219), the copper 3D NO (D220), and the Home sections, with GSAP scroll hand-overs. Then review at 1440 and 390, in AR and EN.
