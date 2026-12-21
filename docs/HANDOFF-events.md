# Handoff: Phase 5 (Events), parallel branch

Kept apart from `docs/HANDOFF.md`, which the Contact session owns. It's merged into `HANDOFF.md` at integration.

- **Worktree:** `E:\NO Time\notime-site-events`, branch `build/events`, cut from `build/foundation` at `e96ca96`. Nothing is pushed. Don't merge without the owner's go-ahead (see `docs/prompts/phase5-events.md`, "Integration").
- **Prompt:** [docs/prompts/phase5-events.md](prompts/phase5-events.md).
- **Step:** the Events page is built and checked. Next: the `simplify` pass, the fresh-subagent design and WCAG reviews, the build, the review shots and the report.
- **Ports:** dev server on `localhost:3220`, prototype on `127.0.0.1:8820` (served from the main checkout's `assets-inbox/canvas-2026-12-16/prototype`, which the worktree doesn't have).
- **Decisions:** D260–D270. **Open questions:** 50–52.

## Where things are

- Route: `src/app/[locale]/services/[slug]/page.tsx` (only built pages prerender; others are a 404).
- Data: `src/content/specialty-pages.ts` (+ test). Names and service anchors stay in `specialties.ts`.
- Sections: `src/components/sections/specialty/` (hero, hero-film, way, services-story, frame-visuals, faq, close, specialty-motion, `specialty.css`).
- Numerals: `src/lib/numerals.ts` (+ test).
- Messages: the `specialtyPage` key (breadcrumb label, "Services", the replay button).
- Media: `public/video/ai/ev-0{1,2}-*.webm`, `public/images/ai/ev-0{1,2,3}-*.webp`.

## Touches shared files

- `src/components/layout/page-transition.tsx`: lands on the link's #section after a page change (D268), with the lookup in the new `src/lib/hash-target.ts`.
- `src/components/layout/bottom-bar.tsx`: the quote button links `?need=<slug>` on a specialty page (D269).

## Adding the next specialty page

1. Add its entry to `pages` in `specialty-pages.ts`, from its prototype file (`marketing.html` and so on), one story per service in the menu's order.
2. Each board has its own frame pictures and hero film: reuse a `FrameVisual` kind where one fits; otherwise add a kind to `frame-visuals.tsx` (and a film kind to `hero-film.tsx`) with its CSS in `specialty.css`.
3. Add its slug's media under `public/images/ai/` (Flow) or use `public/images/work/` (real photos only), and list it in `docs/content/temporary-images.md`.
4. The tests check the anchors, the points, the files and the image folders.

## At the merge (from the simplify review)

Kept out of this branch because they change files the other sessions own; each is small.

- Move `quoteHref` next to `parseNeed` in `src/lib/quote-brief.ts` (the Contact session's file), with a round-trip test.
- Let `specialtyFromPath` (`src/lib/locale.ts`) return a checked slug, so the bottom bar and the WhatsApp sheet drop `?? ""`.
- One shared `l()` in `src/content/types.ts` for `home.ts` and `specialty-pages.ts`.
- One `.board[data-motion] [data-reveal] .rv` rule in `globals.css` for the four page copies (home, about, contact, specialty).
- A `useNear` hook for the 300px lazy-load observer that `in-view-video.tsx` and `hero-film.tsx` both have; a `ReplayIcon` in `icons.tsx` for the film's inline icon.
- A shared close section: Home, About and the specialty page now each have one.
- Fold `FaqList` and the specialty FAQ only if they ever differ (they don't: D260).
