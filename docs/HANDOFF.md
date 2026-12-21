# Handoff

- **Project:** new Next.js build of the canvas design, started 2026-12-17 at `E:\NO Time\notime-site`.
- **Branch:** `build/foundation` (cut from `build/setup`). `main` holds only the create-next-app commit. Nothing is pushed.
- **Step:** Phase 3 (About) is in its last checks. Done this session (2026-12-20/21): the lead's answers (D239–D241, OQ 42 closed); the `simplify` pass on About (`6aeb19d`); About at 1024 and 768 (its markets stack below 1240px, the story fan keeps its phone width on tablets); the keyboard and reduced-motion pass (clean, no changes needed); `tsc`, lint, `format:check`, tests (29) and build are clean, and `/en/about` and `/ar/about` are static. Two owner requests came in on a call and are built: the **markets map redesign** for Home and About (D242) and the **About hero's 3D NO TIME logo** in the brand file's colours, replacing the copper NO (D243; `CLAUDE.md` updated, no copper anywhere).
- **Last commit:** `cd1b47d` (review findings). The last code commit is `3f9b83e`: the first review fixes (the NO's depth colours, the active nav underline, no sideways scroll at 320px).
- **Reviews done (2026-12-21):** the design critique and the WCAG 2.2 AA audit are back. What's still open is in [docs/review/phase3-review-findings.md](review/phase3-review-findings.md), in order.
- **Next action (Phase 3, in this order):**
  1. Fix the open review items in `docs/review/phase3-review-findings.md`. First the map labels (Qatar's label covers Kuwait's pin, and Oman's runs off the sheet on phones), then turning the ring to the focused card, then the Low items. The ring and fan pause control waits for the owner (OQ 43). Ask the owner about it at the start.
  2. Re-run `npx tsc --noEmit`, `npm run lint`, `npm run format:check`, `npm test`, `npm run build`. `/en/about` and `/ar/about` must stay static.
  3. Save full-page shots (reduced motion) to `docs/review/phase3/`: `about-{ar,en}-{1440,1024,768,390}.png` and `home-{ar,en}-{1440,390}.png`.
  4. Write `docs/review/phase3-report.md`: one screen, in English, the Phase 2 report's shape. Include D242 and D243 as owner changes, the stacked markets below 1240, the tablet fan, the simplify pass and what it skipped, the review results and the checks.
  5. README: add only a short "Pages built so far" section (Home and About), in English and Arabic, with the 1440 and 390 shots (D241). The full bilingual README comes in the last phase.
  Then stop. Don't start Contact: its prompt, `docs/prompts/phase4.md`, comes after the lead reviews the report.
- **Dev server note:** on this machine the first compile of a page after a restart can take several minutes. Scripts should wait for `domcontentloaded` with a long timeout.
- **Owner preferences (2026-12-20):** after each section or page, run Prettier and then `simplify`, and use clear names. README and repo docs go in both Arabic and English, with screenshots in both. Use `find-skills` at the start of a task and install skills globally (`-g`). The global rules are already written in `~/.claude/CLAUDE.md` (owner, 2026-12-20).

## Phase 3 notes

- **Markets map (D242):** `src/components/sections/markets-map/`. Land dots are generated data in `src/content/markets-land.ts` (Natural Earth 1:50m, Mercator, by a scratch script; regenerate only with the same projection as the pins in `src/content/markets.ts`). Label placement per market is `label: { lift, dx, side }` in `markets.ts`. Chrome quirks found: CSS masks are ignored inside the 3D sheet (use `clip-path`), a label scaled to 0 / clipped away / fading inside a standing flag renders as a dark box (so flags swing up instead), and a calc() `stroke-dashoffset` doesn't interpolate (use plain lengths). Pages set only `--m`, the height and `--km-ground`; Home's phone bleed margin lives in `home.css`.
- **Hero logo (D243):** `src/components/sections/about/logo-mark.tsx` (`LogoDefs`, `NoMark` for the ring centre, `Logo3D`), styles under "the 3D NO TIME logo" in `about.css`; the scroll parallax is in `AboutMotion`.
- **Motion helpers:** `startBoardMotion` and `pauseLoopsOffscreen` in `src/components/motion/section-motion.ts`; loops pause off screen at every width (rule in `globals.css`).
- **Review tooling (scratch, not in the repo):** playwright-core + pngjs + pixelmatch in the session scratchpad; dev on `localhost:3210`, prototype on `127.0.0.1:8800`. Next 16 builds and the dev server can run at the same time (`.next/dev`).

- About sections: `src/components/sections/about/` (one component per section, CSS in `about.css`). `AboutMotion` owns the ScrollTriggers; the NO (`no-mark.tsx`), fan and ring are CSS loops. Copy: `aboutPage` in the messages files; story photos: `src/content/about.ts`.
- Screenshot tooling (scratch, not in the repo): render with headless Chrome via playwright-core; serve the prototype with `python -m http.server 8800 --bind 127.0.0.1` from `assets-inbox/canvas-2026-12-16/prototype`. The dev site must be opened on `localhost`, not `127.0.0.1` (Next dev blocks hydration from 127.0.0.1).

## Phase 2 notes

- Home sections: `src/components/sections/home/` (one component per section, CSS in `home.css`, `hero.css`, `showcase.css`). `HomeMotion` owns every ScrollTrigger on the page.
- Desktop (from 1024px, D225) sizes use board pixels: `calc(N * var(--u))` for geometry and `calc(N * var(--t))` for type, set on `.home`. `--g` (= `--t` − `--u`, 0 from 1248px) is the extra room the larger type needs at 1024–1248. Phones and tablets use the 390 board's px values, with `--pad` as the gutter (24px, widening to a centred 640px column on tablets).
- Looping videos use `InViewVideo` (it has its own pause/play button, D228); sideways phone rails use `ScrollRail`.
- The markets map (`src/components/sections/markets-map/`) is ready for About to reuse.
- Review screenshots: start the dev server, emulate reduced motion, scroll the page once so lazy images load, hide the Next dev indicator (`nextjs-portal`), then take the full-page shot.
- `SectionDune` takes `over` to lift its desktop dune above a raised section before it (the journey over the showcase).
- Phone/desktop line-heights: the boards leave many small texts at `line-height: normal` (body is 1.7 here); check this when porting a new section.

## Where things are

- Plan: `docs/superpowers/plans/2026-12-17-notime-site-build.md`.
- i18n: `src/i18n/` (routing, request, navigation) and `src/proxy.ts`. The locale comes from `next/root-params`, so pages stay static.
- Tokens and base styles: `src/app/globals.css`. Fonts: `src/app/fonts.ts` with the files in `src/app/fonts/`.
- Copy: `src/messages/{en,ar}.json` (the old copy, updated to eight markets, plus the canvas chrome strings).
- Data: `src/content/specialties.ts`, `src/content/home.ts`, `src/content/markets.ts`. Contact: `src/config/contact.ts` (WhatsApp number and phone are placeholders).
- Pure logic and tests: `src/lib/` (`npm test`).
- UI kit: `src/components/ui/`. Chrome: `src/components/layout/`. Motion base: `src/components/motion/`.
- Nav list (header, phone menu, footer): `src/config/nav.ts`.

## Commands

- `npm run dev`, `npm run build`, `npm run lint`, `npm run typecheck`, `npm test`.

## Reusable logic in the old repo (read, don't copy blindly)

Branch `claude/canvas-rebuild-aa639d` (commit 0ac5a0d) in `E:\NO Time\notime-website`, read with `git -C "E:/NO Time/notime-website" show claude/canvas-rebuild-aa639d:<path>`. Still useful for the Contact phase: `quote-brief.ts`, `lead-source.ts`, `links-boot.ts` and their tests, and the /contact quote brief.
