# Phase 6 report: Marketing & Social Media (`/services/marketing-brand`)

Branch `build/foundation`, not pushed. Built from `marketing.html` / `marketing-en.html` (1440) and `m-marketing.html` / `m-marketing-en.html` (390). Shots, motion at rest: `docs/review/phase6/marketing-brand-{en,ar}-{1440,1024,768,390}.png`.

## Step 0

- Messages: a folder per language, a file per page (D277). `legacy.json` is unchanged; its 28 namespaces nothing reads: brand, ctaBar, whatsapp, hero, film, about, categories, services, category, work, marquee, digital, process, markets, cta, styleguide, notFound, scenes, legal, credits, reel, servicesIndex, workIndex, workCase, productPage, linksPage, copyLink, workCollection.
- The Events worktree and `build/events` were removed without force. Raw profile photos: OQ 54.
- **Correction:** D278's per-page split did not hold. `next/dynamic` in a server component does not split CSS, and with one page the check could not show it. D279 replaces it with one route per built page (`app/[locale]/services/<slug>/page.tsx`). Checked in the build: Events and Marketing each link only their own page CSS (Marketing 3.3 KB gzip), and an unbuilt slug is a 404.

## Checks (all pass)

- **Code:** tsc, lint, format:check, 71 tests and the build. Both pages are static in en/ar. `software-digital` and `pr-influencers` return 404.
- **Against the prototype:** matches at 1440 and 390, EN and AR; 1024 and 768 also checked. Page heights are within 3px of the boards at 1440.
- **Events:** unchanged against the Phase 5 shots. The only differences are the dev "N" button and the footer email wrap from D257.
- **Scroll:** real wheel at 1440 and touch at 390 AR. The story advances and only the current frame runs.
- **Keyboard:** 38 stops, each with a visible ring. Shift+Tab now brings every frame button into view.
- **Reduced motion:** final states, no replay on the scene, 0 running animations.
- **Pause controls:** the film pauses and resumes; the five frame buttons stop everything in their frame, the reel included.
- **Links:** quote links send `?need=marketing-brand`; the footer and the WhatsApp sheet mark Marketing.

## Where the build differs from the prototype (decisions D280–D288)

- **Hero scene (D280):** it plays what its captions say. The prototype's CSS shows the text bars at once, shows the grid from the start, never shows the last caption, and overlaps the line and the time at EN 1440.
- **Hero film (D282):** the caption band is the template's AA gradient (D272). Under reduced motion a drawn scene offers no replay, and its pause button says "Pause animation".
- **Search results:** they keep the dots and rules that leak from the prototype's general list style.
- **Pause buttons (D281):** each sits in the corner its card leaves free.
- **Arabic layout:** the budget bars wipe from the reading side.
- **Numbering (D286):** Arabic service numbers follow each board: I–V here, 01–06 only on Events.
- **Text fixes:**
  - D284: the Arabic paid-media title is «(Google و Meta)», which also changes the menus on every page.
  - D288: «مموّل» is spelt with the shadda on the و; the board has «ممّول».
- **New copy (OQ 56):** each drawing has a short description for screen readers.

## Reviews (fresh agents)

**Design review: fixed**
- High: the social frame sat on a dark ground. It is Champagne now (the page CSS lost to the template's on load order).
- Medium:
  - Arabic numbering.
  - "Shop now" was cut off at EN 1024.
  - Dark bars beside the paid photo at 768.

**Design review: left as is**
- Low: the social posts at 390 sit centred. The prototype pushes them down through an Events rule that also catches this frame.
- Low: the footer email wraps at EN 390 (shared, D257).

**WCAG 2.2 AA: fixed**
- High: Shift+Tab focused frame buttons hidden under other frames or the header (2.4.11).
- Medium: the pause ring faded on light photos (1.2–1.7:1). It is now ivory inside Espresso, on every pause button (D287).
- Low:
  - Frame buttons are described by their service.
  - The service numbers are hidden from screen readers.
  - The shadda.

**WCAG 2.2 AA: left as is**
- Low: at 320px with text spacing, the nowrap CTAs overflow by 31px.

## Open questions

- OQ 55: the "Example" pill over the budget card's title (EN), as on the board.
- OQ 56: the new frame descriptions.
- OQ 57: the rising search result passes over the list, as on the board.

## Not done (`simplify` findings skipped)

- **Changes the frozen look:** `clip-path` for the budget bars.
- **Risk of a silent empty frame:**
  - a keyed `PageKinds` map with a renderer test;
  - a data-driven stock flag;
  - a route helper.
- **Merged elsewhere:** moving `followLoop` into `loops.ts`.
- **Not acted on (kept as is):**
  - `listSpecialtyPages`;
  - the `mk-cta` shadow.

Links to pages not built yet (Work, other specialties, Privacy, Terms) 404 on prefetch until those pages exist.
