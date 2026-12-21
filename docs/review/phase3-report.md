# Phase 3 report: the About page

Branch `build/foundation`, commits `b14bb6e` to the commit that adds this report. Nothing pushed. Last updated 2026-12-21.

## Built

- **About, in prototype order** (`src/components/sections/about/`, one component per section, CSS in `about.css`): hero with the 3D NO TIME logo, story with the photo fan, the six-specialty 3D ring, process with the self-drawing line, principles, the shared markets map, close.
- **Shared with Home:** board units, section reveals and off-screen loop pausing (D232); the markets map, now rendered on the server (D231).
- **Tablets:** below 1240px the markets text sits above the map, so the sheet never runs under it; on phones and tablets the story fan keeps its phone width, centred.
- **Screenshots:** `docs/review/phase3/about-{ar,en}-{1440,1024,768,390}.png` and `home-{ar,en}-{1440,390}.png` (full page, reduced motion).

## Decisions D231–D244 (one line each)

- D231 map as a server component · D232 shared page scaffolding · D233 About AA fixes (ring hint, close label) · D234 hero meets the story on a straight edge · D235 About motion (CSS loops, GSAP scroll) · D236 ring cards are a real list of links · D237/D240 map dashes in drawing pixels · D238 Prettier · D239 ring centred in Arabic too · D241 README scope.
- **Owner changes:** **D242** the markets map redesigned for Home and About (real region as dots, labels on stems, richer motion). **D243** the hero shows the full NO TIME logo in 3D in the brand file's colours; no copper anywhere.
- **D244** (owner, OQ 43): one shared pause button on every endless loop (hero logo, story fan, ring, map on both pages). It sits in an end-side corner, pauses CSS and SMIL in its section, stays paused off screen, and is hidden under reduced motion. The ring hint now reads "Hover or press pause" / «مرّروا المؤشر أو اضغطوا الإيقاف».

## Review results and fixes

The design critique and the WCAG 2.2 AA audit (axe: no violations) ran with fresh subagents. Everything they found is fixed:

- **Map labels (High):** label placement was searched against every view. No label touches another label, a pin or a stem, and all stay on the sheet at About 1440/1024/390 and Home 1440/390, AR and EN. Oman now fits at 390 (`9dbfa43`).
- **Map labels at 12px on phones:** no single label set fit every view at 12px (best: one collision). They stay at **11px**, now fixed on both pages (Home was 10.1px).
- **Ring focus (High):** a keyboard-focused card turns to the front the short way round. Under reduced motion it is set at once. Checked for all six cards (`697fa69`).
- **Low items (`801fc38`):**
  - AR close heading is 40px on phones.
  - The Services trigger is 91px, as on the board.
  - Image `sizes` match the shown widths.
  - The logo shadow uses `translate`.
  - Ring card titles reach at least 5.91:1 over their photos (was 3.93:1).
- **Found on the way:** the map's loops never paused, even off screen. An `animation` shorthand reset the play-state, and the Dubai pulse is a pseudo-element. Both are fixed in the global pause rule.

## Simplify pass

Applied (`f61a8f7`):
- The ring reads its loop length from the CSS animation and turns with a GSAP tween that is killed on unmount.
- Each section's SMIL list is cached.
- The fan and map buttons are placed with Tailwind classes.

Skipped:
- The hero button's calc repeats the content column's width; removing it needs a new wrapper.
- Home's map gutter override.
- Narrowing the global `*` pause rule.
- The label search as a repo test, and phone-only label values: both change the data model.

## Checks, after the last code commit (`f61a8f7`)

- `tsc`, `lint`, `format:check`, `npm test` (29 passed) and `build` are clean; `/en/about`, `/ar/about`, `/en` and `/ar` are static.
- Keyboard: Tab reaches every pause button (About 1440 EN/AR, Home 1440 EN and 390 AR). Each shows its 2px focus ring, and Enter and Space toggle it. The ring focus turn was re-checked in EN and AR, with and without reduced motion.
- Pause behaviour: click, scroll away and back, click again, on all four About sections in EN and AR. Under reduced motion no button is visible.
- Map label overlap (10 views) and button placement (About 1440 down to 320, Home 1440/390, AR and EN): clear. The ring button only meets the hint's full-width box, not its text.
- The contrast and Low-item measurements ran before the simplify pass, which didn't touch those styles.

## Open questions

Still open: 26 (WhatsApp number), 33 (taupe menu label contrast). OQ 42 and 43 are closed (D239, D244).

## Proposed next phase

Phase 4, Contact (`docs/prompts/phase4.md`), after the lead reviews this report.
