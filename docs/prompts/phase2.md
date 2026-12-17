# Phase 2 prompt: the Home page

You are the same lead frontend engineer as in Phase 1. Continue on branch `build/foundation`. Never commit to `main`, never push, and never create a GitHub repo.

## Read first, and only what you need

- `CLAUDE.md`, `docs/HANDOFF.md`, `docs/review/phase1-report.md`
- The Home item (step 2) of `docs/superpowers/plans/2026-12-17-notime-site-build.md`
- The prototype Home files: `index.html` (AR desktop), `en.html`, `m.html` and `m-en.html` in `assets-inbox/canvas-2026-12-16/prototype/`. Serve them with `python -m http.server` on 127.0.0.1 and stop the server afterwards.

## Fix first (from the Phase 1 review)

- Close the phone menu when the window is widened past the 1024px breakpoint.

## Build the Home page, exactly as the prototype shows

Build these sections in order:

1. Hero
2. About
3. The six specialties
4. The screen-to-lens showcase
5. The journey
6. Projects
7. The UAEAF case study
8. Reels: the first one autoplays, and all of them pause when out of view.
9. Film
10. **The eight-market map (D219).** It replaces the old country strip. It's a 3D tilted plane with Dubai as HQ, arcs that draw from Dubai to the eight countries, pins that drop in, and labels that stay upright.

    Make it a reusable component in `src/components/sections/markets-map/`, because About reuses it in Phase 3.
11. The close

Rules for the build:

- **Fill-or-hide:** the trust strip stays hidden. Example figures carry «مثال» / "Example".
- **No traditional stacked sections:** sections overlap and hand over, as in the prototype.
  - GSAP and ScrollTrigger own everything scroll-driven, and Motion owns hover and tap.
  - Reduced motion shows the final state.
  - On touch devices, cursor effects become scroll-driven.
- **Images:** use `next/image`. The hero is eager; everything else is lazy. Video loads only in view.
- **The LCP is the hero text.** No layout shift.
- **Code:** each section is its own small component under `src/components/sections/home/`, with a short English comment. Shared pieces go to `src/components/ui/`. Copy goes in the messages files, in AR and EN.

## Working style

- Do small things directly. Use subagents only for independent sections that touch different files, each with a tight brief, then integrate their work yourself.
- Run `simplify` after the page is complete.

## Done means

- `npx tsc --noEmit`, `npm run lint`, `npm test` and `npm run build` all pass.
- The Home page matches the prototype at 1440 and 390, in AR and EN. Compare them side by side in the browser.
- Save four full-page screenshots to `docs/review/phase2/`.
- Commits are small, and `docs/HANDOFF.md` is updated.
- The report, one screen in English, is in `docs/review/phase2-report.md`. It covers what was built, the decisions you made (one line each), the differences from the prototype and why, open questions, and the proposed next phase.

Stop after the Home page. Don't start About.
