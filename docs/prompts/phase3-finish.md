# Phase 3 follow-up: the lead's answers, then finish About

You are the same lead frontend engineer as in Phases 1–3. Continue on branch `build/foundation`. Never commit to `main`, never push, and never create a GitHub repo.

The lead reviewed commits `b14bb6e`..`118415b`. The map refactor (D231), the shared `.board` and section motion (D232), the AA fixes (D233), the ring semantics (D236) and Prettier (D238) are approved.

## Read first, and only what you need

- `CLAUDE.md`, `docs/HANDOFF.md` (its "Next action" list), and this file
- D231–D238 in `docs/DECISIONS.md`, and OQ 42 in `docs/OPEN_QUESTIONS.md`

## The lead's answers

Log each answer as a decision (D239 onward). Close OQ 42.

- **OQ 42, the Arabic ring: centred in both languages.** The lead checked `about.html`. `.card` has `margin:-170px 0 0 -125px` and no `left`, so in RTL the card takes its static position from the right edge of the zero-width `.ring`. That moves the ring about one card-width to the left. It's a browser side effect, not a design choice, and the English board is centred. Keep what you built.
- **D237, the About map: match the About board without forking.** The design is frozen, so About's map draws as its own board shows:
  - The arcs use `6 8` dashes, with a flow offset of `-28`. Home keeps `3 4` and `-14`.
  - The phone labels are `22px` with `9px 16px` padding. Home keeps `23px`.
  - Give the shared map CSS variables for these (for example `--km-dash`, `--km-flow`, `--km-label-m`), next to `--km-ground` and `--km-dot`. Home's defaults must not change, so run the pixel diff on Home again at 1440 and 390, AR and EN.
  - Update D237 to say this.
- **The README goes in the last phase, not here.** The full bilingual README with AR and EN screenshots of every page comes after the 404 page, as the plan says. In this phase, add only a short "Pages built so far" section (Home and About) to the current `README.md`, in English and Arabic, with the 1440 and 390 screenshots. If you use the `create-readme` skill, don't fetch its four sample READMEs from the web. Follow this project's rules instead.

## Then finish Phase 3, in this order

1. Run `simplify` on the About work, then `npm run format`.
2. Check About at 1024 and 768 (AR and EN). Let any section that breaks between 1024 and 1238 grow, without changing 1440.
3. Keyboard pass and reduced-motion pass:
   - The ring cards take focus and the ring pauses.
   - Focus rings are visible everywhere.
   - No text stays hidden before scroll.
   - The NO sits at rest.
   - The process line shows in full with no movement.
4. Fresh-subagent reviews: one design review against the prototype (`design:design-critique`) and one WCAG 2.2 AA review (`design:accessibility-review`). Fix the High and Medium findings.
5. Run `npx tsc --noEmit`, `npm run lint`, `npm run format:check`, `npm test` and `npm run build`. `/en/about` and `/ar/about` must stay static.
6. Save full-page screenshots at 1440, 1024, 768 and 390, AR and EN, to `docs/review/phase3/about-{ar,en}-{w}.png`. Also save `home-{ar,en}-{1440,390}.png` after the map change.
7. Write the report, one screen in English, in `docs/review/phase3-report.md`. Use the same shape as the Phase 2 report.
8. Update `docs/HANDOFF.md`.

Small commits. Stop after About. Don't start Contact: its prompt (`docs/prompts/phase4.md`) comes after the lead reviews this report.
