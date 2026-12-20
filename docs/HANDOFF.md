# Handoff

- **Project:** new Next.js build of the canvas design, started 2026-12-17 at `E:\NO Time\notime-site`.
- **Branch:** `build/foundation` (cut from `build/setup`). `main` holds only the create-next-app commit. Nothing is pushed.
- **Step:** Phase 2 (Home) built, checked against the prototype at 1440 and 390 (AR and EN), through the plan §9 done checks, and updated with the lead's answers to OQ 34–41 (D223–D230: desktop from 1024, phone layout below, the AA and pause fixes). Report: `docs/review/phase2-report.md`; screenshots in `docs/review/phase2/`. Phase 1 report: `docs/review/phase1-report.md`.
- **Last code commit:** `403557b` (bottom bar label reaches the client). The docs commit with this file follows it.
- **Next action:** the owner reviews the updated `docs/review/phase2-report.md` (section "Fixes from the lead's answers") and the screenshots at 1440, 1024, 768 and 390. After the OK, Phase 3 (About) starts, beginning with the markets-map server-component refactor. Don't start About before that.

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
