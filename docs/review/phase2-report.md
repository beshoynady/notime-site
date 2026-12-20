# Phase 2 report: the Home page

Branch `build/foundation`, commits `8d90367` to the commit that adds this report. Nothing pushed. Checks: `tsc`, `lint`, `npm test` (26 passed) and `build` are clean; `/en` and `/ar` stay static. Last updated 2026-12-20 with the lead's answers to OQ 34–41 (see "Fixes from the lead's answers").

## Built

- **Fix first:** the phone menu closes when the window is widened past 1024px (`8d90367`).
- **Home, in prototype order** (`src/components/sections/home/`, one small server component per section): hero (six-specialty collage, phone tabs), about (8 markets, 360°), the six specialties, screen-to-lens showcase (dashboard figures tagged "Example"), journey, projects, UAEAF case study, reels, film, markets map, close. The trust strip stays hidden (fill-or-hide).
- **Markets map (D219):** `src/components/sections/markets-map/`, reusable for About. A tilted plane, Dubai as HQ, arcs from Dubai, pins that drop in, upright labels.
- **Shared UI:** `SectionDune` and four new dune shapes (`dune-edge.tsx`), `MoreLink`, `InViewVideo` (loads near view, pauses out of view, hover-play turns into in-view play on touch, with a pause/play button), `ScrollRail` (a sideways rail that is a Tab stop only while it overflows).
- **Data and copy:** `src/content/home.ts`, `src/content/markets.ts`, a `home` namespace in both messages files. Media: real work photos and clips in `public/images/work/` and `public/video/`; stock hero frames in `public/images/stock/` (listed in `docs/content/temporary-images.md`).
- **Screenshots:** `docs/review/phase2/home-{ar,en}-{1440,1024,768,390}.png` (final state, reduced motion, full page; refreshed after the fixes from the lead's answers).

## Decisions (one line each)

- Desktop geometry is written in board pixels: `--u` = min(1px, 100cqw/1440) on `.home`, so 1024–1440 scales the 1440 board; below 1024 Home uses the phone layout in a centred 640px column (D225).
- Time loops (hero collage, tunnel, dashboard, map flow) stay CSS keyframes ported from the prototype; GSAP owns only scroll.
- One client wrapper (`HomeMotion`) owns every ScrollTrigger: section reveals, the hero scrub-out, the contour drift, rises and the film opening.
- No scroll-snap: the prototype's inner-frame snap does not carry to window scroll with Lenis.
- The About stat reads 8 markets (D219).
- Phone dunes sit at the top of the next section, as on the 390 board.
- The phone film is a dark picture block with the still only (no video on phones); this is the board's look, read as an image, not a section ground (D201).
- "See the full project" goes to `/work` with a TODO naming the future case-study page (D223).
- Motion (the library) is not used on Home: every hover is a plain CSS transition.
- Hero images are lazy too: the desktop collage is hidden on phones and the phone photo on desktop, so eager would download the hidden copy. Both are in view at load, so they still load at once; the LCP is the hero text.
- Videos fetch their poster and source only when near; hover reels fetch metadata only until first hovered.
- The endless CSS loops (hero, showcase, map) pause while their section is off screen (`data-loop`).

## Differences from the prototype, and why

- Window scroll with Lenis instead of the prototype's snapping inner frame (see above).
- Reels: the first one autoplays in view and all pause out of view, as the brief asks; on touch the others play in view instead of on hover.
- The phone map's Kuwait and Bahrain labels are nudged apart (they touched in the prototype; D224).
- Approved additions for AA and WCAG 2.2.2 (D226–D230): Cocoa hero index links, a soft glow behind the film text and behind the phone hero link, pause/play buttons on the videos, and the phone hero line as a real link.

## Done checks (plan §9), 2026-12-20

Fresh subagents ran a design review against the prototype and a WCAG 2.2 AA review; I ran the keyboard and reduced-motion passes and looked at 1024 and 1280. `tsc`, `lint`, `npm test` (26 passed) are clean after the fixes.

**Fixed (commits `68fabe6`, `0a2e092`, `62a1a17`):**
- Keyboard: Tab from Services now enters the open mega menu (it used to pass Work, About, Contact, the switch and the quote button first).
- Phone menu: closed specialty drawers are inert, so their ~30 hidden links no longer take focus or get read out.
- Focus rings: the specialty cards draw theirs inside the card (the reveal clip hid it); the language switch keeps its ring inside the box.
- Focus never lands on unrevealed content: a section reveals when focus reaches it.
- Focused items scroll clear of the sticky header and the phone bottom bar.
- Names: the language links start with their visible label ("EN (English)"); the hero index nav is "Our specialties", distinct from the footer's; the bottom bar is a labelled landmark.
- Design: the journey dune sits above the showcase again; the phone film is full bleed; the phone case-study caption sits under its rail; the close section matches the board's spacing (call at 180px, footer at 593px); line-heights the boards leave at "normal", the step tag as inline-flex, and the English boards' tracking, so text wraps line for line as on the board (measured against the prototype).

**Keyboard and reduced motion:** tab order, skip link and focus rings are right in EN and AR at 1440 and 390. The mega menu, phone menu and WhatsApp sheet trap focus, close on Esc and return focus (also menu → sheet → Esc, which lands on the menu button). Under reduced motion no text is hidden before scrolling, no video plays, no CSS animation runs, Lenis is off and GSAP leaves no inline styles.

**1280:** fine in EN and AR (exact zoom of the board).

**Left for the owner** at the time: OQ 36 (768–1238px broken) and OQ 37–41. All were answered and are done; see the next section.

## Fixes from the lead's answers (OQ 34–41), 2026-12-20

From `docs/prompts/phase2-fixes.md`, logged as D223–D230. Commits `b31d1ea` to `403557b`.

- **Widths (D225, option C):** the board starts at 1024 (CSS, GSAP `matchMedia`, `lg:`). Type keeps its 86.7% floor, so body text stays at 13px or more. `--g` (type minus board scale, 0 from 1248px) gives the sections that broke the room they need: flow sections take `min-height`, and the journey, reels and showcase grow. Below 1024 Home is the phone layout in a centred 640px column. **1440 and 390 are pixel-identical** to before (pixel diff, EN and AR). Checked at 1024, 1180, 1280 and 1440, plus 768 and 390, in AR and EN.
- **Hero index (D226):** Cocoa, 7.1:1 on ivory and 5.9:1 on champagne.
- **Film heading (D227):** a soft blurred espresso shape behind the text only. Measured under the glyphs, the heading is at least 3.4:1 at 1024 and 4.2:1 at 1440 (3:1 needed for large text), and the lead at least 6:1.
- **Pause/play (D228):** a quiet 36px round button on the film and every reel, labelled in AR and EN, keyboard reachable, with an ivory focus ring. A paused video stays paused when it comes back into view. On hover reels the button waits out of sight until the reel plays, is hovered or gets focus, so the resting card keeps the design's single badge. Tested: autoplay, pause, scroll away and back, play, at 1440 EN and 390 AR.
- **Phone about (D229):** 16px Cocoa, 5.9:1.
- **Phone hero link (D230):** "Explore the services" links to `#specialties`. That anchor was missing, which also broke the mega menu's "All services" link; both now work. It has a 44px tap height and a soft glow behind it (at least 4.9:1), and the duplicate name above it is hidden from screen readers.
- **Phone map (D224):** Kuwait's label rises and Bahrain's leans left. No label overlaps at 390 in EN or AR, and Bahrain also clears Qatar. Desktop is unchanged.
- **Case study link (D223):** stays on `/work`; the TODO names the future case-study page.
- **Side-scrollers:** the phone reels and case-study posts are labelled regions with `tabindex="0"` and an inset focus ring only while they overflow. Checked: Tab stops at 390 and 768, none at 1024 and 1440.
- **Found on the way:** the bottom bar's new label (`0a2e092`) never reached the client, so after hydration it read as a raw key. Fixed by adding `bottomBar` to the client message groups (`403557b`).

## Simplify pass

**Second pass (2026-12-20, over the fixes above, `c5bf437`):**
- `InViewVideo` renders `data-playing` from state, on the video and on the button.
- It keeps a boolean choice and drops the sync ref and the backdrop blur.
- One rule now hides the resting toggle on hover reels. The old hover override never won, so hover didn't show the button.
- The film toggle is hidden on phones with `max-lg:hidden`.
- `--pad` merged into `.home`; per-section `--room`; `900 × --t`.
- Map label nudges go through `--lx`/`--ly`.

Skipped:
- One shared glow class (only two uses, with different values).
- A radial gradient in place of the blur (it fails AA at the heading's corners; the blur paints once).
- Passing the toggle labels as props (two strings).
- A global ring-colour variable.
- Tying the section padding to the dune height (a re-tune at every width).
- Moving the label nudges into `markets.ts` (it is presentation, not content).

**First pass:**

Applied: one `revealDelay` helper, `specialtyName` beside `getSpecialty`, shared message keys reused, the `--ease-out` token, one `--edge`, the derived arc order, the phone rails grouped, dead CSS removed, the lighter video loading and the off-screen pause above. Phones are pixel-identical before and after; desktop changes only where photos were still loading.

Deferred, each a wider refactor with visual risk: Home sections on `SectionShell` (its wrapper div breaks the Home grids), a `SectionHeading` component, `Tag` for the step and "Example" pills, one `--dir` variable in place of the `:lang(en)` direction overrides, one arrow-nudge utility, reveal zoom on `scale` so hover rules aren't repeated, `SectionDune` on `--u`, one global reduced-motion rule, and a server-rendered markets map (do this one when About reuses it).

## Open questions (added to docs/OPEN_QUESTIONS.md)

34–41 were added in Phase 2 and are now closed (D223–D230), along with 32 (tablet widths, D225). Still open: 26 (WhatsApp number), 33 (taupe menu label contrast).

## Proposed next phase

Phase 3, About: hero with the copper 3D NO (D220), story, the 3D ring, process with the self-drawing line, principles, the shared markets map, close.
