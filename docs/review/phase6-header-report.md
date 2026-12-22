# Phase 6: the capsule header bar — report

Branch `build/foundation`, 2026-12-22. Prompt: `docs/prompts/phase6-header.md`. Decision: D289.

## What changed

- **From 1024px.** At the top of the page the bar is 1328px wide (the page's 48px gutters below 1424px) with no ground: the full logo (156px), the four nav items on a Champagne pill, one link to the other language («العربية» / "EN") and a 48px round quote button. After 60px of scroll it is an Ivory capsule, 1000px × 64px, 16px from the top, with a 1px Espresso line at 10% and a soft Espresso shadow. The logo becomes the NO mark alone (68px, the logo file's colour); the pill behind the items goes.
- **The Espresso pill** slides behind the item under the pointer or keyboard focus, with Ivory text. It rests on the current page's item, on Services on a specialty page and while the mega menu is open, and follows the reading direction in Arabic. Items are one width: the widest label, at least 124px (112px below 1280px).
- **Below 1024px.** The same idea with the parts already there (logo, EN | ع, menu button): a capsule 12px from the sides, 8px from the top, 56px high, with a 54px NO mark. The phone menu still opens as a circle from the menu button.
- **Unchanged:** the mega menu and the phone menu (design, content, size, motion, behaviour), the nav links, their order and words, the hide-on-the-way-down rule, and the quote button's words and link.

## How it is built

- The `<header>` keeps its full width and the place it always had (81px; 69px on phones). The mega menu is placed against it as before, so it keeps its full width and top.
- The bar's box never changes. The capsule is a ground layer that fades in, and the logo, the items and the end buttons move into it with transforms. The bar and the nav are never positioned or transformed, since either would capture the mega menu. Result: the change is no layout shift (the header's CLS is 0 to 0.0004 per page; it was 0.013 per change in a first version that animated sizes).
- For its first 60px the bar scrolls away with the page (`sticky; top: -60px`), then the header slides down by the scroll it lost (`--sy`) and shows the capsule. Without this, at 390 to 1024 the specialty heroes' picture and breadcrumb passed under the logo while the bar had no ground (from 34 to 40px of scroll).
- An open mega menu brings the wide bar back on a full-width Ivory ground with its 1px line, so the open menu looks as it did.
- The change takes 0.6s with `--ease-out`. It is instant under reduced motion and on the first paint of a page opened halfway down.
- Files: `layout/site-header.tsx`, the new `layout/site-header.css`, `LangLink` in `layout/lang-switch.tsx`, `currentNavItem` in `config/nav.ts` (with a test), `HEADER_FLOAT_AT` in `lib/header-hide.ts`, and the `header` button size.

## Checked

Real wheel scroll, pointer, touch taps and keyboard at 1440, 1024, 768 and 390, EN and AR, on all five built pages (Home, About, Contact, Events, Marketing):

- The capsule appears after the scroll, `main` never moves, and a click beside the capsule reaches the page.
- Keyboard: Tab reaches Services and the pill moves there. Enter opens the mega menu in its wide state, and Esc closes it and returns focus. No bar item wraps or overflows.
- Phones: the menu button opens the phone menu (the header stays shown) and Esc closes it.
- axe (WCAG 2.0, 2.1 and 2.2 A/AA) on the header: no violations at any width or in either language. All header text sits on Ivory or Champagne in both states, and nothing passes under the bar while it has no ground.
- Reduced motion: the state change is instant (0s transitions). 200% zoom (a 720px viewport): the phone bar and its capsule, EN and AR.
- `scroll-padding-top: 88px` still clears the capsule (16 + 64 = 80px), and the phone capsule ends at 64px.
- `npx tsc --noEmit`, `npm run lint`, `npm run format:check`, `npm test` (74) and `npm run build` pass.

## Shots (`docs/review/phase6-header/`)

`header-<locale>-<width>-<state>.png`: `top`, `hover` (the pill on Work), `mega` (the open mega menu), `scrolled` (the capsule), `scrolled-mega` (the menu opened from the capsule) at 1440 and 1024; `top`, `scrolled` and `menu` (the phone menu) at 768 and 390. `before-en-1440-mega.png` and `before-ar-1024-mega.png` are the open mega menu before the change, for comparison: only the bar above it differs.

**For the owner:** the phone shots (`header-*-390-*`, `header-*-768-*`) show the part the drawing didn't cover.
