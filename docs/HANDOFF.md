# Handoff

- **Project:** new Next.js build of the canvas design, started 2026-12-17 at `E:\NO Time\notime-site`.
- **Branch:** `build/foundation` (cut from `build/setup`). `main` holds only the create-next-app commit. Nothing is pushed.
- **Step:** Phase 3 (About, `docs/prompts/phase3.md`) is mostly done. Step 1 (markets map as a server component) is done, and About is built and checked against the prototype at 1440 and 390, AR and EN. Section tops match the boards to the pixel; the differences are logged as D233–D237 and OQ 42. Prettier was added (D238). Decisions D231–D238.
- **Last code commit:** `fe850d0` (Prettier). The docs commit with this file follows it.
- **Next action (Phase 3, still to do, in this order):**
  1. Run the `simplify` skill on the About work (`src/components/sections/about/`, `src/app/[locale]/about/page.tsx`, `src/components/motion/section-motion.ts`), then `npm run format`.
  2. Check About at 1024 and 768 (AR, EN): let any section that breaks between 1024 and 1238 grow, without changing 1440.
  3. Do a keyboard pass and a reduced-motion pass on About: ring cards focusable with the ring paused, focus rings visible, no hidden text before scroll, and the NO at rest under reduced motion.
  4. Run a fresh-subagent design review against the prototype and a WCAG 2.2 AA review; fix High and Medium findings.
  5. Run `npx tsc --noEmit`, `npm run lint`, `npm test` and `npm run build`; `/en/about` and `/ar/about` must stay static.
  6. Save full-page screenshots at 1440, 1024, 768 and 390, AR and EN, to `docs/review/phase3/about-{ar,en}-{w}.png`.
  7. Write `docs/review/phase3-report.md` (one screen, English).
  8. Update README.md in **both English and Arabic**, with AR and EN screenshots (owner request, 2026-12-20; the global `create-readme` skill is installed).
  Then stop. Don't start Contact.
- **Owner preferences (2026-12-20):** after each section or page, run Prettier and then `simplify`, and use clear names. README and repo docs go in both Arabic and English, with screenshots in both. Use `find-skills` at the start of a task and install skills globally (`-g`). The owner wants a proposal of which rules go in the global `~/.claude/CLAUDE.md` and which in the project's, and approves it before anything is written there.

## Phase 3 notes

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
