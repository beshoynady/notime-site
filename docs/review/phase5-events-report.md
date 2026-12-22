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
- At the merge: the small shared clean-ups (see "Integration" below for the ones done and the ones left out).

## Integration (2026-12-22)

Merged into `build/foundation` from `docs/prompts/phase5-merge.md`, locally only (nothing is pushed). Contact was approved at `cd098e8` and Events at `6139f5e`. The worktree `E:\NO Time\notime-site-events` and the branch `build/events` stay in place until the owner's OK.

### Merge

- `git merge --no-ff build/events`: merge commit `2e38ca3`. Both checkouts were clean before it.
- Conflicts only in `docs/DECISIONS.md` and `docs/OPEN_QUESTIONS.md`, additions on both sides. Both kept, in number order: D245–D258, then D260–D272; OQ 44, then 50–53.
- `HANDOFF-events.md` is folded into `HANDOFF.md` (now "Phase 5 notes") and deleted. `CLAUDE.md` lists the decisions range and has one line each for D248 and D263.
- Checks right after the merge, before any code change: lint, Prettier, the 66 tests and `next build` passed. `tsc` passed once the build had generated the types for the new `services/[slug]` route. Compared with the approved shots, the only differences were loop and video frames, the phone bar (a fixed element, placed by the viewport height of each shot), and the footer email on Events (D257 came after the branch was cut).

### The lead's answers (D273–D276)

- OQ 50: the frames' loop buttons stay on the picture's corner (D273).
- OQ 51: FAQ 5 says "Visual Production" / «الإنتاج المرئي». Only the name changed, in `specialty-pages.ts` and the copy deck. The site description is untouched (D274).
- OQ 52: the phone header over a held frame stays (D275).
- OQ 53: the stack's cards are `max(270px, 83.85%)` of the picture, 270px at 390 and about 516px at 768. The height, 390 and 1440 don't change (D276). Checked at rest and while moving, in both directions.

### Shared clean-ups

- Done, with no visible change:
  - `quoteHref` sits next to `parseNeed` in `lib/quote-brief.ts`, with a round-trip test over all seven tiles.
  - `specialtyFromPath` returns a checked `SpecialtySlug` and lives in `content/specialties.ts`, next to `specialtyHref`. That keeps `lib/locale.ts`, and the proxy through `i18n/routing`, free of content.
  - One `l()` in `content/types.ts`.
  - One `useNear(ref)` hook (`hooks/use-near.ts`) for the 300px lazy load. The hero film keeps its reduced-motion rule and `InViewVideo` its touch rule.
  - `ReplayIcon` is in `icons.tsx`.
  - `specialty.css` uses `--text-min` for its 13px text.
- Left out, as the prompt says: the single `.rv` rule and the shared close section.
- `simplify`, with four reviews (reuse, simplification, efficiency, altitude), led to the `specialtyFromPath` move, a plainer `useNear` and one `isTouch()`. Two suggestions were skipped:
  - moving `quoteHref` out of `quote-brief.ts`, because the lead placed it there;
  - using `l()` in `specialties.ts` and `markets.ts`, because they are outside this round.

### A fix found by the joined-path test

A link to a #section from a shorter page landed short. For example, Contact to Events `#stage` on a phone stopped at Contact's own maximum scroll. The page transition jumps through Lenis (D268), and Lenis still clamped to the old page's height. The site's `scrollTo` wrapper (`motion/smooth-scroll.tsx`) now calls `lenis.resize()` before every jump (`41a7410`). That commit also carries the README's "Pages built so far" row for Events.

### Checks after the round

- `tsc`, lint, Prettier, the 67 tests and `next build` pass. Every locale route is static, `/en/services/events-hospitality` and `/ar/services/events-hospitality` included.
- Screenshots of the final build, compared pixel by pixel with the build at the merge commit:
  - Home, About and Contact at 1440 and 390, AR and EN, are unchanged (0 px; 5 px of a loop frame on About EN 1440).
  - Events is unchanged at 1440, 1024 and 390. At 768 only the photo stack's band changed (D276).
  - The FAQ rename doesn't show in the shots, because closed answers aren't in them.
- The joined path passes 34 of 34 checks, AR and EN, at 1440 and 390:
  - the hero, close and phone-bar quote buttons open Contact with Events ticked;
  - mega menu links from About and from Events, and phone menu links from Contact and from Events, land on `#exhibitions` and `#stage`;
  - the footer email is the right `mailto:` and can be clicked;
  - all five frame loop buttons pause and restart their loops;
  - the frame video plays in view, pauses from its button and plays again.
- Refreshed shots: `phase5/events-{en,ar}-768.png`.
