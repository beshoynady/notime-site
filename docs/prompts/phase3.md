# Phase 3 prompt: the About page

You are the same lead frontend engineer as in Phases 1 and 2. Continue on branch `build/foundation`. Never commit to `main`, never push, and never create a GitHub repo. If you already started About, check your work against this file and carry on from where you are.

The lead reviewed the Phase 2 fixes and the screenshots at 1440, 1024, 768 and 390: Home is approved.

## Read first, and only what you need

- `CLAUDE.md`, `docs/HANDOFF.md`, the "Fixes from the lead's answers" section of `docs/review/phase2-report.md`
- The About item (step 3) of `docs/superpowers/plans/2026-12-17-notime-site-build.md`
- D220 (the copper 3D NO) and D225 (breakpoints) in `docs/DECISIONS.md`
- The prototype About files: `about.html` (AR desktop), `about-en.html`, `m-about.html` and `m-about-en.html` in `assets-inbox/canvas-2026-12-16/prototype/`. Serve them with `python -m http.server` on 127.0.0.1, compare side by side, and stop the server afterwards.

## Step 1: the markets map refactor

Move the markets map in `src/components/sections/markets-map/` to a server component: the SVG, the labels and the copy render on the server, and only the animation lives in a small client child. Home must look and move exactly as before; check it with a pixel diff at 1440 and 390, AR and EN. Commit this step on its own.

## Step 2: build the About page, exactly as the prototype shows

Build these sections in order, each as its own small component under `src/components/sections/about/`:

1. **Hero with the copper 3D NO (D220).** Pure CSS 3D, no WebGL and no extra library. Take every value from the prototype's `nt3d` block: the face gradient, the sheen, the three bevel layers, the 36 depth layers, the rim stroke, the self-drawing outline, and the slow float and sway (`ntFloat` 8s, `ntSway` 14s). The copper is for this mark only. With reduced motion, show the finished mark at rest.
2. **The story.**
3. **The 3D ring.**
4. **The process with the self-drawing line.** The line draws with scroll (GSAP ScrollTrigger, scrub). It reverses in Arabic.
5. **The principles.**
6. **The markets map**, reused from Step 1 with About's copy. Don't fork it.
7. **The close.**

Rules for the build:

- **Breakpoints, as on Home (D225):** the desktop board from 1024px, the phone layout below it in a centred column. Text never goes under 13px. Fix any section that breaks between 1024 and 1238 by letting it grow, without changing 1440.
- **Accessibility, as decided on Home:** AA contrast on all text (darken only as AA needs; log it), a pause/play button on any looping video (D228), keyboard-reachable scrollers only when they overflow, and focus rings everywhere.
- **Fill-or-hide:** no invented years, counts, clients or awards. Any example figure carries «مثال» / "Example". Mark every placeholder `TODO: replace placeholder`.
- **Images:** `next/image`, the hero eager and the rest lazy. Mood images come only from `public/images/ai/`, with no AI label.
- **The LCP is the hero text.** No layout shift. The 3D NO must not delay it.
- **Code:** copy goes in the messages files in AR and EN. Anything shared with Home moves to `src/components/ui/`. A short English comment on every component, function and hook.
- If anything in the prototype can't be built as designed, stop and add it to `docs/OPEN_QUESTIONS.md`. Don't redesign.

## Working style

- Do small things directly. Use subagents only for independent sections that touch different files, each with a tight brief, then integrate their work yourself.
- Run `simplify` once after the page is complete.

## Done means

- `npx tsc --noEmit`, `npm run lint`, `npm test` and `npm run build` all pass, and `/en/about` and `/ar/about` stay static.
- About matches the prototype at 1440 and 390, in AR and EN, compared side by side in the browser. Also check 1024 and 768.
- A fresh-subagent design review and an accessibility review, with High and Medium findings fixed. A keyboard and reduced-motion pass.
- Full-page screenshots at 1440, 1024, 768 and 390, AR and EN, in `docs/review/phase3/`.
- Small commits, new decisions logged as D231 and up, and `docs/HANDOFF.md` updated.
- The report, one screen in English, in `docs/review/phase3-report.md`: what was built, the decisions (one line each), the differences from the prototype and why, open questions, and the next phase.

Stop after About. Don't start Contact.
