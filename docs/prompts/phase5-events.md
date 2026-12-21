# Phase 5 prompt: the specialty template, on Events (runs in parallel with Contact)

You are a lead frontend engineer on the NO TIME site, working **next to** another build session. That session is building Contact (Phase 4) on `build/foundation` in `E:\NO Time\notime-site`. You build the specialty page template on Events, in your own worktree and on your own branch. The two branches are merged at the end (see "Integration"). Never commit to `main`, never push, and never create a GitHub repo.

## Your workspace (do this first)

1. In `E:\NO Time\notime-site` run `git worktree add "../notime-site-events" -b build/events build/foundation`. Then work only in `E:\NO Time\notime-site-events`. Never edit, commit or switch branches in `E:\NO Time\notime-site`: the Contact session works there.
2. Run `npm install` in the worktree. Add no new packages: the lockfile must stay as it is.
3. `assets-inbox/` is gitignored, so it isn't in the worktree. Read the prototype from the main checkout: `E:\NO Time\notime-site\assets-inbox\canvas-2026-12-16\prototype\`.
4. Use your own ports so you don't collide with the Contact session: the dev server on **3220**, the prototype server on **127.0.0.1:8820**.
5. **Do this before anything else (owner request):** start both servers and give the owner the two links.
   - The site: `http://localhost:3220/en`, and `/ar`.
   - The prototype Events page: `http://127.0.0.1:8820/events-en.html` and `events.html`.
   - Leave both running while you work. Stop them only at the end, and tell the owner when you do.

## Rules that keep the merge clean

- **Decisions:** number yours **D260 and up**, in a new section at the end of `docs/DECISIONS.md` headed "Phase 5 (Events), parallel branch". Contact uses D245–D259.
- **Open questions:** number yours **50 and up**, in a new section at the end of `docs/OPEN_QUESTIONS.md`.
- **Handoff:** don't touch `docs/HANDOFF.md`. Keep yours in `docs/HANDOFF-events.md`.
- **Messages:** add your copy under one new top-level key, `specialtyPage`, at the end of `src/messages/{en,ar}.json`. Don't edit existing keys.
- **Shared files:**
  - Don't change existing files in `src/components/ui/`, `src/components/layout/` or `src/app/globals.css`.
  - New shared pieces go in new files.
  - If an existing shared file truly must change, keep the change small and list it in your report under "Touches shared files".
- **FAQ:** Contact builds the shared FAQ disclosure. Build yours as `src/components/sections/specialty/specialty-faq.tsx`, with the same pattern (a button, `aria-expanded`, keyboard). The integration step folds the two into one `ui/` component.
- **Data:** add the Events page fields to `src/content/specialties.ts` (the file says pages add their own fields there), or to a new `src/content/specialty-pages.ts` if that's cleaner.

## Read first, and only what you need

- `CLAUDE.md`, `docs/HANDOFF.md` (read only), and the Phase 2 and Phase 3 reports in `docs/review/`. Home and About are approved. Reuse their patterns: `.board` units, `section-motion.ts`, `LoopToggle` and `PauseButton` (D244), `InViewVideo` (D228) and `SectionDune`.
- The Specialty item (step 5) of `docs/superpowers/plans/2026-12-17-notime-site-build.md`.
- D209 (the pinned story), D210 (the footer and the bottom bar), D212 (the WhatsApp sheet), D225 (breakpoints), D242–D244 in `docs/DECISIONS.md`.
- **The design, the motion and the page idea:** the prototype is the source of truth, and it runs live.
  - Prototype files: `events.html` (AR desktop), `events-en.html`, `m-events.html` and `m-events-en.html`. Open them in the browser and scroll through them, so you see the real animation: the pin, the frame handover, the dimming and the reveals. Read the timings and easings from their CSS and `site.js`.
  - The canvas boards, for the full-height static view: `boards/Events.dc.html`, `Events-en.dc.html`, `Events-mobile.dc.html` and `Events-mobile-en.dc.html`, next to `prototype/`.
  - The page idea is in D209: one story instead of stacked, alternating rows.
  - Take screenshots of the prototype at 1440 and 390 and keep them next to yours while you build.
- `docs/content/category-copy-events.md` and `docs/content/temporary-images.md` (image slots).

## Build the Events page, exactly as the prototype shows

- **Route:** `src/app/[locale]/services/[slug]/page.tsx`. `specialtyHref` already links there. `generateStaticParams` lists only `events-hospitality` for now. Any other slug gets `notFound()` until its page is built. The page must stay static.
- **One template, data-driven.** Each section is a small component under `src/components/sections/specialty/`, and it reads the specialty's data. Nothing in the components may be specific to Events, so the other five pages become data only.

Build these sections in order:

1. **Hero** (`ev-hero`).
2. **"The way"** (`ev-way`).
3. **The six services as one pinned story (D209, `ev-sv`):**
   - On desktop, the text runs down one side beside a rail with six stops. One picture frame holds in the middle of the screen. The current service's text comes into focus and the others dim. The next frame slides up over the last one, and the one beneath steps back.
   - On phones, the frame holds at the top and the text passes under it.
   - Under reduced motion, each frame sits beside its own text.
   - Use GSAP ScrollTrigger pinning, and make the page grow with the pin so the footer is never clipped.
   - Each service section carries its `anchor` id from `specialties.ts`, so the mega menu links land on it.
   - The rail reverses in Arabic.
4. **FAQ** (`ev-faq`).
5. **The close** (`ev-close`), with the WhatsApp sheet (D212). The Events topic comes first.

Rules for the build:

- **The bottom bar shows** on phones (D210), unlike Contact. The footer marks Events as the current specialty.
- **Quote links** use `/contact?need=events-hospitality` (D222.1).
- **Breakpoints (D225):** the desktop board from 1024px, the phone layout below it in a centred column. Text never goes under 13px.
- **Accessibility:**
  - AA contrast; darken only as AA needs, and log it.
  - Focus rings everywhere.
  - D244's pause button on any endless loop.
  - Video loads only in view, with D228's pause button.
- **Images:**
  - `next/image`; the hero is eager and the rest lazy.
  - Use the existing files in `public/images/stock/` (`ev-*`) and the slots in `temporary-images.md`.
  - Code-drawn screens carry «مثال» / "Example".
  - No AI or stock photo shown as a real NO TIME project.
- **Fill-or-hide:** no invented years, counts, clients or awards. Mark every placeholder `TODO: replace placeholder`.
- **The LCP is the hero heading.** No layout shift. A localized title and description for the page.
- **Code:**
  - Copy goes in the messages files and in the localized data.
  - A short English comment on every component, function and hook.
  - Prettier, then `simplify`, after the page.
- If anything in the prototype can't be built as designed, stop and add it to the open questions. Don't redesign.

## Done means

- In the worktree, `npx tsc --noEmit`, `npm run lint`, `npm run format:check`, `npm test` and `npm run build` all pass, and `/en/services/events-hospitality` and `/ar/services/events-hospitality` are static.
- Events matches the prototype at 1440 and 390, in AR and EN, compared side by side. Also check 1024 and 768.
- The pinned story is checked with real wheel and touch scroll. The footer is never clipped, and the mega-menu anchor links land on their service.
- A keyboard pass and a reduced-motion pass.
- A fresh-subagent design review and a WCAG 2.2 AA review, with High and Medium findings fixed.
- Full-page screenshots at 1440, 1024, 768 and 390, AR and EN, in `docs/review/phase5/events-{ar,en}-{w}.png`.
- Small commits on `build/events`. The report, one screen in English, goes in `docs/review/phase5-events-report.md`. It covers:
  - what was built
  - the decisions, one line each
  - the differences from the prototype, and why
  - "Touches shared files"
  - open questions
  - what the other five pages will need

Stop there. Don't build the other five pages, and don't merge.

## Integration (later, not by you unless asked)

Once both phases are done and the lead has reviewed both reports, the owner gives the go-ahead. Then `build/events` is merged into `build/foundation` in the main checkout:

1. Resolve the conflicts in the messages files, `DECISIONS.md` and `OPEN_QUESTIONS.md`. They should only be additions.
2. Fold the two FAQs into one `src/components/ui/` component.
3. Merge `HANDOFF-events.md` into `HANDOFF.md`.
4. Re-run every check, and refresh the screenshots of Contact and Events.
5. Remove the worktree only after the owner's OK.
