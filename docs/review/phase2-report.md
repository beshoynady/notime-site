# Phase 2 report: the Home page

Branch `build/foundation`, commits `8d90367` to the commit that adds this report. Nothing pushed. Checks: `tsc`, `lint`, `npm test` (26 passed) and `build` are clean; `/en` and `/ar` stay static.

## Built

- **Fix first:** the phone menu closes when the window is widened past 1024px (`8d90367`).
- **Home, in prototype order** (`src/components/sections/home/`, one small server component per section): hero (six-specialty collage, phone tabs), about (8 markets, 360°), the six specialties, screen-to-lens showcase (dashboard figures tagged "Example"), journey, projects, UAEAF case study, reels, film, markets map, close. The trust strip stays hidden (fill-or-hide).
- **Markets map (D219):** `src/components/sections/markets-map/`, reusable for About. A tilted plane, Dubai as HQ, arcs from Dubai, pins that drop in, upright labels.
- **Shared UI:** `SectionDune` and four new dune shapes (`dune-edge.tsx`), `MoreLink`, `InViewVideo` (loads near view, pauses out of view, hover-play turns into in-view play on touch).
- **Data and copy:** `src/content/home.ts`, `src/content/markets.ts`, a `home` namespace in both messages files. Media: real work photos and clips in `public/images/work/` and `public/video/`; stock hero frames in `public/images/stock/` (listed in `docs/content/temporary-images.md`).
- **Screenshots:** `docs/review/phase2/home-{ar,en}-{1440,390}.png` (final state, reduced motion).

## Decisions (one line each)

- Desktop geometry is written in board pixels: `--u` = min(1px, 100cqw/1440) on `.home`, so 768–1440 scales the 1440 board.
- Time loops (hero collage, tunnel, dashboard, map flow) stay CSS keyframes ported from the prototype; GSAP owns only scroll.
- One client wrapper (`HomeMotion`) owns every ScrollTrigger: section reveals, the hero scrub-out, the contour drift, rises and the film opening.
- No scroll-snap: the prototype's inner-frame snap does not carry to window scroll with Lenis.
- The About stat reads 8 markets (D219).
- Phone dunes sit at the top of the next section, as on the 390 board.
- The phone film is a dark picture block with the still only (no video on phones); this is the board's look, read as an image, not a section ground (D201).
- "See the full project" goes to `/work` with a TODO until the case study page exists.
- Motion (the library) is not used on Home: every hover is a plain CSS transition.
- Hero images are lazy too: the desktop collage is hidden on phones and the phone photo on desktop, so eager would download the hidden copy. Both are in view at load, so they still load at once; the LCP is the hero text.
- Videos fetch their poster and source only when near; hover reels fetch metadata only until first hovered.
- The endless CSS loops (hero, showcase, map) pause while their section is off screen (`data-loop`).

## Differences from the prototype, and why

- Window scroll with Lenis instead of the prototype's snapping inner frame (see above).
- Reels: the first one autoplays in view and all pause out of view, as the brief asks; on touch the others play in view instead of on hover.
- The phone map's Kuwait and Bahrain labels touch, exactly as in the prototype (OQ 35).

## Not done yet (carry into the next session)

- The fresh-subagent design and accessibility review, and the keyboard and reduced-motion pass (plan §9).
- Check 1024 and 1280 widths (plan risk 1, OQ 32).

## Simplify pass

Applied: one `revealDelay` helper, `specialtyName` beside `getSpecialty`, shared message keys reused, the `--ease-out` token, one `--edge`, the derived arc order, the phone rails grouped, dead CSS removed, the lighter video loading and the off-screen pause above. Phones are pixel-identical before and after; desktop changes only where photos were still loading.

Deferred, each a wider refactor with visual risk: Home sections on `SectionShell` (its wrapper div breaks the Home grids), a `SectionHeading` component, `Tag` for the step and "Example" pills, one `--dir` variable in place of the `:lang(en)` direction overrides, one arrow-nudge utility, reveal zoom on `scale` so hover rules aren't repeated, `SectionDune` on `--u`, one global reduced-motion rule, and a server-rendered markets map (do this one when About reuses it).

## Open questions (added to docs/OPEN_QUESTIONS.md)

34, the case study link target. 35, the phone map labels. Still open: 26 (WhatsApp number), 32 (tablet widths).

## Proposed next phase

Phase 3, About: hero with the copper 3D NO (D220), story, the 3D ring, process with the self-drawing line, principles, the shared markets map, close.
