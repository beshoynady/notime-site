# Handoff

- **Project:** new Next.js build of the canvas design, started 2026-12-17 at `E:\NO Time\notime-site`.
- **Branch:** `build/foundation` (cut from `build/setup`). `main` holds only the create-next-app commit. Nothing is pushed.
- **Step:** Phase 2 (Home) built, checked against the prototype at 1440 and 390 (AR and EN), and through the plan §9 done checks (design and accessibility reviews, keyboard, reduced motion, 1024 and 1280). Report: `docs/review/phase2-report.md`; screenshots in `docs/review/phase2/`. Phase 1 report: `docs/review/phase1-report.md`.
- **Last code commit:** `62a1a17` (design review fixes). The docs commit with this file follows it.
- **Next action:** the owner reviews `docs/review/phase2-report.md` and decides OQ 36 (Home between 768 and 1238px; options A/B/C, A recommended) and OQs 37–41. Apply those decisions to Home, then Phase 3 (About) starts. Don't start About before that.

## Phase 2 notes

- Home sections: `src/components/sections/home/` (one component per section, CSS in `home.css`, `hero.css`, `showcase.css`). `HomeMotion` owns every ScrollTrigger on the page.
- Desktop sizes use board pixels: `calc(N * var(--u))` for geometry and `calc(N * var(--t))` for type, set on `.home`. Phones use the 390 board's px values.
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
