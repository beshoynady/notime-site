# Handoff

- **Project:** new Next.js build of the canvas design, started 2026-12-17 at `E:\NO Time\notime-site`.
- **Branch:** `build/foundation` (cut from `build/setup`). `main` holds only the create-next-app commit. Nothing is pushed.
- **Step:** Phase 4 (Contact) is **approved and closed**. The follow-up from `docs/prompts/phase4-fixes.md` is done (2026-12-21): OQ 44 (D254), the test-number note (D255, see "Before the first push"), the `--text-min` / `--error-color` tokens (D256), and the footer email that breaks only before the @ (D257), then `simplify`, all checks and the refreshed shots. The specialty pages are not started here: Events (Phase 5) is being built in parallel in `E:\NO Time\notime-site-events` on `build/events`. Don't touch that folder or branch, and don't merge it.
- **Last commit:** the commit that updates this file. The last code commit is `7e7878b` (simplify pass on the follow-up). `tsc`, lint, `format:check`, tests (55) and build all ran after it; every locale route is static.
- **Report:** [docs/review/phase4-report.md](review/phase4-report.md), with a "Follow-up" section. Shots: `docs/review/phase4/`.
- **Next action:** wait for the lead. Phase 5 runs in the other worktree.
- **WhatsApp number:** the owner's test number `201122455010` is in `src/config/contact.ts` (`TEST_WHATSAPP`, marked TODO), shown with the «رقم مؤقت» tag. Replace it with the company's official number (OQ 26), or set `NEXT_PUBLIC_WHATSAPP_NUMBER`.
- **Dev server note:** on this machine the first compile of a page after a restart can take several minutes. Scripts should wait for `domcontentloaded` with a long timeout.
- **Owner preferences (2026-12-20):** after each section or page, run Prettier and then `simplify`, and use clear names. README and repo docs go in both Arabic and English, with screenshots in both. Use `find-skills` at the start of a task and install skills globally (`-g`). The global rules are already written in `~/.claude/CLAUDE.md` (owner, 2026-12-20).

## Before the first push

- **The owner's personal test number is in the history (D255).** `201122455010` / +20 112 245 5010 is in `src/config/contact.ts`, `docs/DECISIONS.md` (D253, D255), the Phase 4 report and this file, from commit `61bbe03` on. Before the GitHub repo is created, ask the owner whether to clean it out of the history. Nothing has been rewritten yet.

## Phase 4 notes

- **Contact sections:** `src/components/sections/contact/` (CSS in `contact.css`, same board units as Home and About). `QuoteBrief` holds the brief's state; the steps get `StepProps` from `brief-step.tsx`. Focus moves in one effect by field `name` (the `Brief` keys), so a new field needs a `name`.
- **Message:** `buildQuoteMessage` in `src/lib/quote-brief.ts` builds the one text used by the preview, Copy and `wa.me`. The visit's channel comes from `readLeadChannel` / `useLeadChannelName` (`layout/lead-channel-capture.tsx`).
- **Review scripts (scratch):** `shot.mjs` (`--step=N`, `--sent`, `--ar`; stubs `window.open` so no shot loads wa.me) and `check.mjs` (keyboard and message check; it stubs `window.open` too).

## Phase 3 notes

- **Markets map (D242):** `src/components/sections/markets-map/`. Land dots are generated data in `src/content/markets-land.ts` (Natural Earth 1:50m, Mercator, by a scratch script; regenerate only with the same projection as the pins in `src/content/markets.ts`). Label placement per market is `label: { lift, dx, side }` in `markets.ts`; the values were searched against every view together, so re-check all ten views (About 1440/1024/390, Home 1440/390, AR and EN) after changing one. Chrome quirks found: CSS masks are ignored inside the 3D sheet (use `clip-path`), a label scaled to 0 / clipped away / fading inside a standing flag renders as a dark box (so flags swing up instead), and a calc() `stroke-dashoffset` doesn't interpolate (use plain lengths). Pages set only `--m`, the height and `--km-ground`; Home's phone bleed margin lives in `home.css`.
- **Hero logo (D243):** `src/components/sections/about/logo-mark.tsx` (`LogoDefs`, `NoMark` for the ring centre, `Logo3D`), styles under "the 3D NO TIME logo" in `about.css`; the scroll parallax is in `AboutMotion`.
- **Motion helpers:** `startBoardMotion` and `pauseLoopsOffscreen` in `src/components/motion/section-motion.ts`; loops pause off screen at every width, or when the section's `LoopToggle` sets `data-paused` (rule in `globals.css`; SMIL through `syncSvgLoops` in `motion/loops.ts`). A new endless loop needs `data-loop` on its section and a `LoopToggle` (D244).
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
