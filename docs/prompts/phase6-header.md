# Phase 6 prompt: the capsule header bar

You are the same lead frontend engineer as in Phases 1–6. Work in `E:\NO Time\notime-site` on `main`, the only branch (owner, 2026-12-22), and don't push.

The owner chose this header on 2026-12-22 from three drawn options. It is an approved visible change to the header **bar only**. Do it before `docs/prompts/phase6-fit.md`, because the bar's height is part of that work.

## Don't touch the menus

The owner hasn't decided about the menus yet and will look at them again. The mega menu and the phone menu keep their design, content, size, motion and behaviour. The links, their order and their words don't change either.

- The mega menu is placed against the `<header>` element (`top: 100%`, full width). Keep that element full width, and make the capsule a bar inside it, so the menu doesn't shrink to the capsule.
- While the mega menu is open, the bar goes to its wide state on a full-width Ivory ground, 80px high, so the open menu looks exactly as it does today.
- Compare the open menus before and after, EN and AR. Only the bar above them may differ.

## The bar from 1024px

Two states. The change between them takes about 0.6s with `--ease-out`, and is instant under reduced motion.

| | At the top of the page | After scrolling 60px |
|---|---|---|
| Bar | 1328px wide at 1440, no ground, line or shadow; it keeps its 80px place in the page | A floating capsule: 1000px wide, 64px high, 16px from the top, centred, fully round |
| Ground | none | Ivory, a 1px Espresso line at 10%, and a soft Espresso shadow (`0 18px 40px -18px` at 45%) |
| Logo | the full logo, 156px wide | the NO mark alone, 68px wide (`NO_PATH`, in the logo file's colour). The two cross-fade with a 10px move up |
| Nav | a Champagne pill behind the four items, 5px padding | the same items, with no pill behind them |
| End side | the language link, then a round quote button | the same |

- **Hover and keyboard focus:** one Espresso pill slides behind the item under the pointer, whose text turns Ivory. It follows the reading direction in Arabic. Items were 124px wide in the drawing; size them so the longest Arabic label fits.
- **Current page:** the pill rests on the current page's item. On a specialty page it rests on Services. While the mega menu is open, it stays on Services.
- **Language:** one text link to the other language («العربية» on English pages, "EN" on Arabic ones), with the right `lang`, `hreflang` and accessible name. The phone menu keeps the switch it has.
- **Quote button:** the same words and link, 48px high and fully round.
- At 1024–1328 the bar uses the page's gutters. Nothing wraps or touches.
- It still hides on the way down and comes back on the way up, and it never hides while a menu is open. Clicks beside the capsule reach the page under it.

## Below 1024px

The drawing covers desktop only, so carry the same idea over with the parts that are there now: logo, EN | ع switch, menu button. At the top, a bar with no ground. After scrolling, a floating capsule 12px from the sides and 8px from the top, about 56px high, with the NO mark. Opening the phone menu still grows the circle from the menu button. Send the owner phone shots of it, since they haven't seen this part.

## Done means

- Checked with real scroll, pointer, touch and keyboard at 1440, 1024, 768 and 390, EN and AR, on every built page: hover and focus, the open menus, Esc, reduced motion, and 200% zoom.
- No layout shift when the state changes. Text and focus rings pass AA over every ground the capsule crosses, photos included.
- `scroll-padding-top` and the values that assume an 80px or 68px bar are still right.
- `npx tsc --noEmit`, `npm run lint`, `npm run format:check`, `npm test` and `npm run build` pass, then `npm run format` and `simplify` on your changes.
- Its own commits, the decision in `docs/DECISIONS.md`, `docs/HANDOFF.md` current, and shots of both states and the open mega menu in `docs/review/phase6-header/`.
- A short English report in `docs/review/phase6-header-report.md`.
