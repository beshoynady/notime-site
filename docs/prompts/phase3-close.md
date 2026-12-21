# Phase 3 close: the lead's answers, then the last About checks

You are the same lead frontend engineer as in Phases 1–3. Continue on branch `build/foundation`. Never commit to `main`, never push, and never create a GitHub repo.

The lead reviewed commits `788a1c3`..`61a0cf1` and `docs/review/phase3-review-findings.md`. Two owner changes are accepted and are not deviations from the prototype: D242 (the map redesign) and D243 (the 3D NO TIME logo in the About hero).

## Read first, and only what you need

- `docs/HANDOFF.md`, `docs/review/phase3-review-findings.md` and this file
- D228 (the video pause button), D242 and D243 in `docs/DECISIONS.md`

## The owner's answer to OQ 43: one small pause button

Log it as D244 and close OQ 43.

- **One shared component** in `src/components/ui/`, for example `LoopToggle`. It looks and behaves like D228's video button: 36px, round, Espresso at 60% with a faint ivory ring, the same play and pause icons, labelled in AR and EN, with a visible focus ring. Reuse D228's styles; don't draw a second button.
- **It goes on every section with an endless loop:** the About ring, the story fan, the markets map (Home and About, inside the shared map, once) and the About hero logo. Put it in a quiet corner of each section, on the end side, so it flips in Arabic. It must never cover text, a card or a label.
- **One click stops every loop in that section,** both CSS and SMIL. Hover and focus still pause the ring, as now. Under reduced motion, loops are already at rest, so hide the button.
- **Reword the ring hint** «مرّروا المؤشر للإيقاف» / "Hover to pause" (`aboutPage` ring `hint`) so it fits touch too. Keep the same length and style, add the AR and EN copy to the messages files, and log the new wording in D244.

## Then fix the open review items, in this order

1. **Map labels (High):** Qatar's label covers Kuwait's pin, and Kuwait's touches Qatar's on phones. Move the Gulf labels together through `label` in `src/content/markets.ts`.
2. **Oman at 390 (Medium):** keep its label on the sheet. For both items, measure every view (About 1440/1024/390 and Home 1440/390, AR and EN): no label on a label, a pin or a stem, and every label inside `.km-map`. Keep the search cheap: work it out from the pin positions first, then check in the browser once per view.
3. **Ring focus (High):** on `focusin`, turn the ring so the focused card faces front. Under reduced motion, set the angle with no animation.
4. **The Low items, all of them,** as listed in the findings file. For the map labels at 390, use 12px where every label still fits after items 1–2. If not, keep 11px and say so in the report.

## Then close Phase 3

1. Run `npm run format`, then `simplify` on this round's changes.
2. Run `npx tsc --noEmit`, `npm run lint`, `npm run format:check`, `npm test` and `npm run build`. `/en/about` and `/ar/about` must stay static.
3. Do a short keyboard and reduced-motion pass on the new buttons and the ring focus.
4. Save full-page shots with reduced motion to `docs/review/phase3/`: `about-{ar,en}-{1440,1024,768,390}.png` and `home-{ar,en}-{1440,390}.png`. The Home map changed under D242.
5. Write `docs/review/phase3-report.md`, one screen in English, in the shape of the Phase 2 report. Its decisions run D231–D244. Cover:
   - D242 and D243 as owner changes
   - the review results, and what was fixed
   - the checks, including which ones ran after the last code commit
6. Add a short "Pages built so far" section to the README: Home and About, English and Arabic, with the 1440 and 390 shots (D241).
7. Update `docs/HANDOFF.md`.

Small commits. Stop after this. Don't start Contact: `docs/prompts/phase4.md` comes after the lead reviews the report.
