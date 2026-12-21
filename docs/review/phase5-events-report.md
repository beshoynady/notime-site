# Phase 5 report: the Events page (specialty template)

Branch `build/events`, worktree `E:\NO Time\notime-site-events`. Not pushed or merged. Screenshots: `docs/review/phase5/events-{en,ar}-{1440,1024,768,390}.png`.

## What was built

- `/[locale]/services/[slug]`, prerendered for `events-hospitality` only (EN and AR are both static); other slugs return 404.
- One data-driven template: hero (breadcrumb, h1 as the LCP, quote and browse buttons, the hall film with its three captions), the way (four steps), the services story (D209: six services, frames held while texts pass), the FAQ and the close.
- Six frame kinds: video inset, photo stack, push-in with light sweep, crossfade, reel, stage lights with meter. Every loop has a pause button and rests when out of sight.
- **Checks:**
  - tsc, lint, Prettier, 66 tests and `next build` all pass.
  - Matched to the prototype at 1440 and 390 in AR and EN: every section is the same height at 390, and within 4px at 1440. Also checked at 1024 and 768.
  - Pin checked with wheel and touch scroll; the footer is never clipped. Anchors land on direct load and from the mega menu. Keyboard and reduced-motion passes done.
- **Fresh reviews:**
  - Design: 0 High, 2 Medium (fixed), 1 Low (OQ 53).
  - WCAG 2.2 AA: 1 High and 1 Medium (fixed). Of 3 Low, 2 were fixed and 1 is explained below.

## Decisions (D260–D272)

- D260: the FAQ reuses `ui/faq-list.tsx` unchanged; it already matches the board, so there is no `specialty-faq.tsx`.
- D261: the story holds with CSS sticky; ScrollTrigger only sets its state (a GSAP pin breaks inside `.board`'s container).
- D262: AA contrast: numerals and note `#82644A`; dimmed services by colour (`#746659`) instead of 42% opacity.
- D263: one template, with the page data in `src/content/specialty-pages.ts`, tested.
- D264: the hero film plays once and holds; a pause button while it runs, and replay.
- D265: Flow clips as WebM (1.3 MB and 0.67 MB, down from 7.2 and 4.3 MB), stills as WebP.
- D266: loop buttons on each frame's picture corner.
- D267: the breadcrumb "Services" links to `/#specialties`.
- D268: links to a `#section` land on it (page transition and held story).
- D269: quote links, including the phone bar's, send `?need=events-hospitality`.
- D270: the route, `generateStaticParams` plus `notFound()` (Cache Components has no `dynamicParams`).
- D271: the hero meets "the way" on a straight edge, as on About (D234).
- D272: film captions meet AA: the pause stops them, the gradient behind them holds, and frames are named by their service.

## Differences from the prototype, and why

- Text colours (D262) and the darker base of the film's caption gradient (D272): AA contrast, darkened only as far as needed.
- Frame loop buttons (D266): D244 asks for a pause on every loop; open question 50.
- The phone header can come back over a held frame while scrolling up (OQ 52); the prototype's header doesn't follow the scroll.
- Breadcrumb target (D267): the prototype leaves it as `#`.
- On phones the film shows above the text but is focused after it. Kept: the DOM follows the desktop order, and screen readers meet the h1 first.

## Touches shared files

- `layout/page-transition.tsx`: lands on the link's `#section` after a page change (D268); the lookup is in the new `src/lib/hash-target.ts`.
- `layout/bottom-bar.tsx`: the quote button sends `?need=<slug>` on a specialty page (D269).
- Messages: a new `specialtyPage` key (three strings). DECISIONS, OPEN_QUESTIONS and temporary-images: additions only.

## Open questions

- 50: the frame loop buttons cover a photo corner. Keep them, use one button for the story, or move them onto the mat on desktop?
- 51: FAQ 5 says "Creative Production"; the specialty is now "Visual Production".
- 52: the phone header over a held frame while scrolling up.
- 53: at 768 the photo stack keeps its phone size inside the wider frame.

## What the other five pages need

- Data only, where they can: one `pages` entry each (meta, hero, film, way, one story per service in the menu's order, FAQ, close), copied from their prototype files. The tests check anchors, counts and files.
- Their own frame pictures and hero films: reuse a `FrameVisual` kind, or add one in `frame-visuals.tsx` and `specialty.css`. A film keeps three captions (the CSS times three).
- Media in `public/images/ai/` (mood only) or real photos from `public/images/work/`, each listed in `temporary-images.md`.
- At the merge: the small shared clean-ups listed in `HANDOFF-events.md` (`quoteHref` next to `parseNeed`, a shared close section, one `.rv` rule).
