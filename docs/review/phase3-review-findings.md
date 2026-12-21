# Phase 3 reviews: open findings (About)

Two fresh-subagent reviews ran on 2026-12-21 against the prototype (1440 and 390, EN and AR): a design critique and a WCAG 2.2 AA audit. Axe found no violations. D242 (the map) and D243 (the hero logo) are owner changes, not deviations.

## Fixed in `3f9b83e`

- The NO's depth layers were lighter than its face, so its sides read as a pale outline. They now step darker, like TIME's.
- The current page's nav link has the board's 2px Espresso underline (`inset 0 -2px 0`, 4px padding).
- No sideways scroll at 320px or under the WCAG text-spacing test: the footer email may wrap, and the hero and close action columns use `minmax(0, 1fr)`.

## Fixed in the phase 3 close (2026-12-21)

Every item below is fixed (`697fa69`, `9dbfa43`, `801fc38`, `f61a8f7`); item 4 became D244. Map labels at 390 stay at 11px, because no label set fits every view at 12px. See [phase3-report.md](phase3-report.md).

## The items, as found

1. **High. Map: Qatar's label covers Kuwait's pin** in every view, and on phones Kuwait's label touches Qatar's. Kuwait's pin sits on screen just above-left of Qatar's, so Qatar's label can't go left, and Dubai's label blocks the right. The fix moves several Gulf labels together (`label` in `src/content/markets.ts`). Check by measuring every view (About 1440/1024/390 and Home 1440/390, EN and AR): no label on a label, a pin or another stem, and every label inside `.km-map`. The scratch label search needs about 30 iterations a minute on the dev server.
2. **Medium. Map at 390: Oman's label runs past the sheet** (x 336–389, map ends at 368). Turn it to the start side or centre it on phones.
3. **High (a11y 2.4.7 / 2.4.11). Ring: a focused card can be hidden behind another card or show only its back.** On `focusin`, turn the ring so the focused card faces front (`rotateY(-(--a))`). Under reduced motion, set the angle with no animation.
4. **Medium (a11y 2.2.2). The ring and fan loops have no pause control.** This needs the owner's decision (OQ 43).
5. **Low:**
   - Close heading in AR on phones: 40px on the board, 42px in the build.
   - Services trigger at 1440: 79px wide, 91px on the board, so the next links sit 4–8px left.
   - Image `sizes` at 1440: the ring's front card shows at 317px against `sizes` 250px; the story's main photo shows at 377px against 360px.
   - `.ab-logo-sh`: use logical properties or `translate: -50%` instead of `left` + `margin-left`.
   - The "Marketing & Social Media" card title is 3.93:1 at worst over its photo. Raise the `.ab-cf::after` bottom to about 0.97 up to 25%.
   - The map and logo loops could share the pause control from item 4.
   - Map labels at 390 are 11px; 12px would read better (quality note only).
