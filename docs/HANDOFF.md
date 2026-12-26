# Handoff

- **Project:** new Next.js build of the canvas design, started 2026-12-17 at `E:\NO Time\notime-site`.
- **Branch:** `main`, the only working branch (owner, 2026-12-22). It holds everything from `build/foundation`, which was merged into it with nothing left behind. `origin` is the private repo `github.com/beshoynady/notime-site`. The test site is `notime-site-amber.vercel.app`. Since 2026-12-23 Vercel's production branch is `main` (it was `build/foundation`, so earlier pushes to `main` only made previews): every push to `main` goes straight to that address, so push only a commit that builds and passes the checks. **Pushing (owner, 2026-12-23):** push `main` at each nearest complete, checked point, without waiting to ask.
- **Step:** Phase 7 (`docs/prompts/phase7-finish.md`, local). Steps 1, 2, 2b, 3, 3b, 3c and 4 are done: the two review fixes (D292), Websites & Apps (`software-digital`, D293, D296), Visual Production (`creative-production`, D297), Marketing's social page hero (D298), the review fixes (3c) and PR & Influencers (`pr-influencers`, D300). Reports: `docs/review/phase7-<step>.md` (local); shots in `docs/review/phase6/` and `docs/review/phase7-visual/`. Questions for the owner's review at the end: `docs/review/phase7-for-the-owner.md` (local).
- **Last commit:** see `git log`. `origin/main` was at `3cb10b4` (pushed before 3d), not "nothing pushed" as this line said before. `tsc`, lint, `format:check`, tests and build pass; the fit check lists no picture.
- **Reports:** [docs/review/phase4-report.md](review/phase4-report.md) (shots `docs/review/phase4/`), [docs/review/phase5-events-report.md](review/phase5-events-report.md) (shots `docs/review/phase5/`), [docs/review/phase6-marketing-brand-report.md](review/phase6-marketing-brand-report.md) (shots `docs/review/phase6/`, with the legacy keys list), [docs/review/phase6-header-report.md](review/phase6-header-report.md) and `docs/review/phase7-<step>.md`.
- **Phase 7 steps** (done in order, one commit or more each, ticked here):
  - [x] 1. Two fixes: the Marketing EN first screen and the short text sections
  - [x] 2. Websites & Apps, `software-digital` (plural Arabic address, owner's OK)
  - [x] 2b. The lead's review fixes: the «منشور» pill, the scene's "Example" pill (owner, D296), 44px touch areas (D294). Report `docs/review/phase7-2b.md`
  - [x] 3. Visual Production, `creative-production`, in layers with depth (D295, D297, `docs/prompts/phase7-visual.md`). Report `docs/review/phase7-3.md`
  - [x] 3b. Marketing's new hero scene, the social media page the owner chose (D295, D298, `docs/prompts/phase7-marketing-hero.md`). Report `docs/review/phase7-marketing-hero.md`. No stops between steps: the owner reviews everything once, at the end (2026-12-22)
  - [x] 3c. The lead's review fixes for steps 3 and 3b: films open on their picture (blur placeholders, the scene waits for its pictures), Marketing's cards show their lines on desktop, the equipment frame without the crane. Report `docs/review/phase7-3c.md`
  - [x] 4. PR & Influencers, `pr-influencers`, in layers with depth (D295, D300, `docs/prompts/phase7-influence.md`). Done before 3d because it was under way when 3d was added. Report `docs/review/phase7-4.md`
  - [x] 3d. The new Home hero, the hourglass (owner, D299, D301, `docs/prompts/hero-redesign.md`). Built (`ed9dc44`, `4088225`, `e39abf3`), WCAG review fixes (`a7245ea`: the name's shade, focus holds the turn, the phone photo fits short screens). Report `docs/review/hero-redesign.md` (local). Lighthouse mobile is still under 90 (EN 67, AR 57 locally)
  - [x] 3e. Each service page's own layout (`docs/prompts/specialty-layouts.md`, replaces part 1 of `owner-fixes-1.md`), then parts 2 and 3 of `owner-fixes-1.md`, with `docs/prompts/owner-fixes-2.md` first (owner, 2026-12-23). **Done so far:** no "Example" labels and no made-up results (D302, `19d39ec`); the mega menu with the six new pictures, and the Home cards (D303, `ca9910c`); all of `owner-fixes-2.md` (D304–D310); Events' stage, "the scene" (D311, D312); part 3 of `owner-fixes-1.md`, PR's three points (D313). The other layouts followed under `service-pages.md` (D315–D320)
  - [x] 5. Print & Gifts, `production-print-gifts`
  - [x] 6. Privacy, Terms and Cookies
  - [x] 7. 404
  - [x] 8. A simple Work index
  - [ ] 9. Whole-site check and the bilingual README
- **Now (2026-12-26, D337–D343): the calm-and-clear brief is built** (`docs/prompts/calm-and-clear.md`, local): less movement, a list of services on every service page, the small square on Home’s phones, the words about technology and hosting. Also the email button on Contact (D341), print orders on WhatsApp (D343) and Visual Production’s opening with the remote-controlled jib (D342); those last two wait for the lead session’s look before the push. Speed: Lighthouse mobile rose about 3 points on the service pages (66 to 69 on this PC, where the text-only Terms page scores 75), so the owner tests on a real phone before anything visible changes for it. **Next:** step 9, the whole-site check and the bilingual README.
- **Before that (2026-12-25, D335, D336): Print & Gifts is built**, the last service page: six sections with an example client in each (OQ 83–85). Visual Production's rental section shows the stage, lighting, sound, screens and camping gear as well (OQ 22), and its hero opens lit. **Next:** step 9, the whole-site check and the bilingual README, with mobile speed.
- **Before that (2026-12-25, D334): Visual Production is built**, six sections with an example client in each. Questions left: OQ 80–82.
- **Before that (2026-12-25, D333): Marketing & Social Media is built** with an example client in each of its five sections and all seven platforms. Questions left: OQ 78, 79.
- **Before that (2026-12-25, D332): PR & Influencers has the owner's changes** (`docs/prompts/owner-changes-examples.md`, local): the first service stays lit, every platform, another example in each section. The first service also stays lit on Events, Visual Production and Print & Gifts.
- **Before that (2026-12-25, D331): PR & Influencers is built** from `docs/prompts/influence-services.md` (local): the page's message in the hero and the six services' sections. **Next:** Marketing & Social Media, `docs/prompts/marketing-services.md` (local), approved by the owner. Questions left on PR: OQ 76, 77.
- **Before that (2026-12-25, D328–D330): the owner's review of Websites & Apps (`docs/prompts/page-review.md`, local) is done and pushed.** Every scene on both pages moves as it arrives: the first movement came after about 5s (AI 2.5s) and now comes within 0.3s, at most 0.6s; the opening stages went from about 3.3s to 0.1–0.8s (Events' once 1.4s, straight after a server start). The seven defects are fixed; A (title before the picture below 1024px, every service page), B (the eight links under the hero) and C (four products on the hero's laptop) are built. **Lighthouse mobile** (three runs each, this computer): Websites AR 61–63, EN 66–73; Events AR 63–72, EN 73–76; accessibility 100. **The same checklist on Events:** no small text, no small targets, no late pictures. Found, waiting for the owner: Robots is in no list at the top of the page; sections taller than a tablet on its side (OQ 75). Events' services stage was a tenth taller than a desktop screen and is now one screen. **Approved by the owner:** Events' six sections (D330). **Next:** the brief for PR & Influencers.
- **Before that (2026-12-25, D325):** `docs/prompts/websites-services.md` with the words of `page-scripts.md` (both local). **All eight services' sections are built and pushed.** Checked: tests, lint, format, build, `check-fit` (every picture seen whole; one screen each at 1366 and wider), service links, keyboard, reduced motion. The new drawings (Desktop applications, and the new wording) were not seen by the owner before the build. **Mobile speed** (Lighthouse, three runs each on this computer, before → after): Arabic 63–69 → 59–61, English 67–70 → 61–64; accessibility 100. The page has three times the elements it had. **Then `docs/prompts/events-services.md` (local, D326, D327):** all seven sections are built and checked, each in its own commit, and pushed (owner, 2026-12-25: push each complete point). **Waiting for the owner:** the "What's included" lists (OQ 70, 73), the robots' roles (OQ 72) and the break photo (OQ 74).
- **Before that (2026-12-24):** `docs/prompts/service-pages.md` (local) is the approved plan: one chat with agents, two pages at a time (it replaces the two-chat plan, `parallel-pages.md`). Each page's services section becomes its own scene that plays once, then the services stage. The hero, the way's design, the questions and the close stay. **No request form:** the owner cancelled it (2026-12-24). **Done and pushed:** the shared base, the way's steps arriving in turn (D314); Marketing (D315) and Websites & Apps (D316), `6a12f00`; Visual Production (D317); PR & Influencers (D318); Events' calendar scene (D319); Print & Gifts, the whole page (D320). The shared services story, which no page used any more, is removed. Then `phase7-finish.md`: Privacy, Terms and Cookies (D321), the 404 (D322), Work (D323), canonical links and the sitemap (D324). Step 9 is done except speed: every page is pushed and checked, and the README is complete in both languages. **Lighthouse mobile (Arabic, one run each, local build) is under the target of 90:** Home 48, About 66, Contact 70, Work 71, Events 70, Marketing 68, Websites 71, Visual 68, PR 70, Print 60, Privacy 75; accessibility 100 everywhere. The time goes to blocking, mostly the browser's first layout of the whole page and shaping its text twice, before and after the fonts load; the scripts are the smaller part. `content-visibility` on what is below the first screen was tried and not kept: this computer's runs vary too much (140 to 1,490ms for the same page) to show a gain. **Next:** measure from a quiet machine or PageSpeed Insights, then decide; and the owner's answers (OPEN_QUESTIONS 67–69). Push each finished page and send the owner a short report in Egyptian Arabic.
- **Before that (done):** `docs/prompts/owner-fixes-2.md` (local), in order, one commit per fix, push each finished, checked part at once (owner). **Done and pushed:** 1 (the menu stays open under the mouse, `be89fba`, Esc fix `825c87c`), 1b (no strip, a taller and roomier menu, D304, `dafcce3`), 2 (the hero's bar at the bottom of the first screen, D305, `3f1d705`), 3 (one markets section for Home and About, a bigger map, no overlaps, D306, `51579a5`), 1c (the open mega-menu picture larger, melting into a panel in its tone, D307, `d4fcddf`), 4 (Home: reels sized by the screen, project captions on their own ground, the showcase not cut, D308, `ecc320b`), 5 (the quote brief's fixed date and an optional start, D309, `f355522`), 6 (Contact's direct buttons above the preview and one `SocialLinks` for the footer and Contact, D310). Open for the owner: OQ 65 (the brief's progress names on phones) and OQ 66 (a full brief's preview on short screens). **Next:** `docs/prompts/specialty-layouts.md` from Events (then Marketing, Websites & Apps, Visual Production, PR & Influencers), without stops between pages, then part 3 of `owner-fixes-1.md`, then Phase 7 steps 6, 7, 8, 5 and 9. Report: `docs/review/owner-fixes-2.md`, shots in `docs/review/owner-fixes-2/` (local). Send the owner a short report in Egyptian Arabic after each push.
- **WhatsApp number:** the owner's test number `201122455010` is in `src/config/contact.ts` (`TEST_WHATSAPP`, marked TODO), shown with the «رقم مؤقت» tag. Replace it with the company's official number (OQ 26), or set `NEXT_PUBLIC_WHATSAPP_NUMBER`.
- **Dev server note:** on this machine the first compile of a page after a restart can take several minutes. Scripts should wait for `domcontentloaded` with a long timeout.
- **Owner preferences (2026-12-20):** after each section or page, run Prettier and then `simplify`, and use clear names. README and repo docs go in both Arabic and English, with screenshots in both. Use `find-skills` at the start of a task and install skills globally (`-g`). The global rules are already written in `~/.claude/CLAUDE.md` (owner, 2026-12-20).

## Opening scenes (D315 to D320, from 2026-12-24)

A page's `kinds` sets `Services` and `oneScreen: true`. The stage element takes `stageProps` from `useStageScene()` (`ui/stage-scene.tsx`): `data-scene` is `wait`, `play` or `done`, the page's CSS animates under `[data-scene="play"]`, and the part marked `data-scene-end` ends it. `SceneButton` pauses, then replays. The stage fills `.stg-fit` (a size container: use cqw/cqh). `StageProps` also carries `visuals` (the page's drawn pictures, rendered on the server), `words` (the copy's `services.scene`) and `request`. Review scripts, in `docs/review/specialty-layouts/scripts/` (local): `shoot.mjs` (shots over time), `behave.mjs` (pause, end, focus, replay, anchors, targets, text size), `way.mjs` (the steps' sequence).

## Specialty stages (D311, from 2026-12-24)

Each page's services layout (`specialty-layouts.md`) is `PageKinds.Services`, a client component in the page's `pages/<slug>` module that gets `StageProps` (`items` from `stageItems()`, and the shared words). The template draws the section (`.sp-stage`, ivory, `--sec-top` on desktop) and its heading (`ServicesSection` in `services-story.tsx`); the page draws only the stage. Data: each story's `stage: { scene, work? }` (`ai/` and `work/` paths); copy: each story's `scene` and `work` (the alt texts). Shared parts: `ui/service-stage.tsx` (`useServiceStage`: current, previous for the change animation, `seen` for lazy pictures, #anchor arrival on the next frame; `useSwipe`; `StageThumbs`, the tabs pattern) and `ui/details-toggle.tsx`. Each staged story's copy has a `short` name for its thumbnail (words from the full name) and its data a 24px `blur` (made with sharp: `resize(24).webp({quality:50})`), shown as the scene's ground until it loads. `seen` starts empty, so a menu link's service loads first. Put `data-loop` on the stage so its CSS loops pause off screen (`SpecialtyMotion` pauses `.sp-stage`'s loops when the page has no story). Landing: `html` has an 88px scroll padding, so a scene's `scroll-margin-top` is 8px on desktop (stage 96px down) and 0 on phones; the phone picture is `100svh - 88px - 84px - 8px` (landing, bottom bar, gap). Check with `evshots.mjs` and `evkbd.mjs` (`docs/review/specialty-layouts/scripts/`, local; run from the scratchpad with playwright-core). Lighthouse before/after: build `HEAD` in a worktree with its own `npm ci` (Turbopack refuses a linked `node_modules`). Not done from the simplify pass: the story's motion could move out of `SpecialtyMotion` (it goes once every page has a stage), and the 69/84/88px chrome sizes have no tokens in `globals.css` yet (Home uses 77px for the bar).

## 3d: done (2026-12-23)

The hourglass hero is built, reviewed and pushed (D299, D301; report `docs/review/hero-redesign.md`, local). Lighthouse mobile is still under 90 (EN 67, AR 57 locally). Optional simplify findings not applied: `buttonClass` could take a `fill` option instead of `.btn-fill`; the worker could cache attribute locations and coalesce draw messages; the hero's IntersectionObserver duplicates `pauseLoopsOffscreen`.

## Part 3: done (2026-12-24, D306)

The markets section is one component (`markets-map/markets-section.tsx`) for Home and About. Each market has a wide and a phone label placement in `content/markets.ts`; after changing the map's size, tilt or a name, re-check every view with `mapcheck.mjs` and re-search with `placefast.mjs` (both in `docs/review/owner-fixes-2/scripts/`, local). `placefast.mjs` measures each view's geometry once in Chrome and searches in Node (seconds, against minutes and page crashes for `place.mjs`); confirm its result with `place.mjs` at 0 iterations. Run them against a production build on `/about` (`PAGE=about`), which has no WebGL hero.

## Review scripts (owner-fixes-2, scratch)

- `menu.mjs` moves a real mouse (not focus) through the mega menu: Services, the strip, two panels, the backdrop, Esc, a service link. `strip.mjs` counts frames with a bright strip under the wave while moving across panels; `megashots.mjs` shoots all six panels. Run them against a production build (`npx next start -p 3261`): the dev server on this machine is too slow for timing tests. Long headless runs at 1440x900 can crash Chrome's page (the WebGL hero): run one size and language per process.
- In Git Bash, `check-fit --pages=/` needs `MSYS_NO_PATHCONV=1`, or `/` becomes a Windows path.

## Before the repo or the site goes public

Both items below are in the history of the private GitHub repo.

- **Raw profile photos (OQ 54).** 98 files in `public/images/work/raw/` are tracked and would be served once deployed. The owner decides where they go before launch.
- **The owner's personal test number is in the history (D255).** `201122455010` / +20 112 245 5010 is in `src/config/contact.ts`, `docs/DECISIONS.md` (D253, D255), the Phase 4 report and this file, from commit `61bbe03` on. Before the repo is ever made public, ask the owner whether to clean it out of the history. Nothing has been rewritten yet.

## Phase 5 notes (Events, the specialty template)

- **Routes:** one per built page, `src/app/[locale]/services/<slug>/page.tsx`, rendering `SpecialtyPageView` (`specialty-page.tsx`) with the page's own `kinds`. Any other slug has no route and is a 404 (D279).
- **Data:** `src/content/specialty-pages/` (D278): `index.ts` holds the shapes and the getters, and each page's structure is its own file (`events-hospitality.ts`), with the test beside them. The data is only the structure: the film's media and one story per service (its anchor and its `FrameVisual`, whose captioned photos name their caption by key). Names and service anchors stay in `specialties.ts`.
- **Copy:** `src/messages/{en,ar}/specialties/<slug>.json`, under `specialtyPages.<slug>`, in the `SpecialtyCopy` shape (D277). Each file is typed against `SpecialtyCopy` (`satisfies`) in both `index.ts` files. The route reads it with `getSpecialtyCopy` and hands each section its part as plain strings; `captionVisual` turns a frame's caption keys into text.
- **Sections:** `src/components/sections/specialty/` (hero, hero-film, way, services-section, frame-parts, faq, close, specialty-motion, `specialty.css`). What only one page shows is in `pages/<slug>*`; `pages/<slug>.tsx` exports `kinds` (`Services`, its stage; `Scene`, its hero; `Visual`, its drawn pictures), and only the page's route imports it, so no other page downloads it (D279).
- **Messages:** the `specialtyPage` key (breadcrumb label, "Services", the replay button).
- **Media:** `public/video/ai/ev-0{1,2}-*.webm`, `public/images/ai/ev-0{1,2,3}-*.webp`.
- **Shared since the merge:** `quoteHref` in `src/lib/quote-brief.ts`, `specialtyFromPath` in `src/content/specialties.ts`, `l()` in `src/content/types.ts`, `useNear` in `src/hooks/use-near.ts`, `ReplayIcon` in `ui/icons.tsx`. The smooth scroll measures the page before every programmatic jump (`motion/smooth-scroll.tsx`).
- **Shared files it changed:** `layout/page-transition.tsx` lands on the link's #section after a page change (D268), with the lookup in `src/lib/hash-target.ts`; `layout/bottom-bar.tsx` sends `?need=<slug>` on a specialty page (D269).
- **Ports used by that session:** dev on `localhost:3220`, prototype on `127.0.0.1:8820`.

### Adding the next specialty page

1. Add its structure as `src/content/specialty-pages/<slug>.ts` and list it in `pages` in that folder's `index.ts`, from its prototype file (`marketing.html` and so on), one story per service in the menu's order: structure only (anchors, frame kinds, media paths, caption keys).
2. Add its copy, taken from the prototype in both languages, to `src/messages/en/specialties/<slug>.json` and `src/messages/ar/specialties/<slug>.json` (under `specialtyPages.<slug>`, in the `SpecialtyCopy` shape, one story per anchor with a caption per key), and import the file in both `index.ts` files (with `satisfies SpecialtyFile`). A new frame kind with captioned photos adds its case to `captionVisual`.
3. Each board has its own frame pictures and hero film: reuse a `FrameVisual` kind where one fits; otherwise add the kind to the page's own `pages/<slug>.tsx` and `pages/<slug>.css`, draw it in that module's `kinds.Visual` (or `kinds.Scene` for a hero scene), and add the page's route folder, copied from Marketing's. Only a kind two pages share goes in `frame-visuals.tsx` and `specialty.css`. After the build, check that the page's CSS file is linked only from its own page.
4. Add its slug's media under `public/images/ai/` (Flow) or use `public/images/work/` (real photos only), and list it in `docs/content/temporary-images.md`.
5. The tests check the anchors, the copy (a story per anchor and a caption per key in both languages; the messages test checks the same keys and list lengths in both, and no empty text), the files and the image folders.
6. Build it to the screen-fit rule (D290, in `CLAUDE.md`): every picture seen whole on any screen, every section one screen high. Size a new frame kind's drawing in `--k` so it scales with its frame, and check it at 1280×600 as well as 1440×900. Run `node scripts/check-fit.mjs --pages=/services/<slug>` against the running server: it must list no picture, and any section taller than the screen goes in the page's report with its reason.

## Phase 7 notes (Websites & Apps, and what the next pages can reuse)

- **Page module:** `pages/software-digital.tsx` + `.css`. A drawn interface sits on a Flow still: `Cam` wraps the photo in `.sw-view`, a size container, so the photo covers any frame or film (`width: max(100cqw, 100cqh * 16 / 9)`) with no board unit; each screen (`.sw-scr`) is a size container too, and what is drawn on it is in `cqw`/`cqh`.
- **Container trap:** never put `container-type` on `.sp-v` or anything holding elements sized in `--k`/`--u`: those custom properties carry `cqw` tokens that resolve against the nearest container, so the drawing shrinks. Wrap only the part that needs the container (as `.sw-view` does).
- **Captions inside drawn screens:** the template's `.sp-v figcaption` pill applies to every figcaption in a frame; reset it (`.sp-v .sw-scr figcaption`), and give the page's own caption rules two classes so they win (the template CSS loads after the page's).
- **Words from another story or language:** a page kind can be an async server component and read the copy itself (`getMessages({ locale })` + `getSpecialtyCopy`), as the websites frame (both languages) and the UX frame (the apps story's words) do.
- **Stock in drawn screens:** only from `/images/stock/<slug>/`, only in a kind the test lists as a drawn example (`drawnExamples` in `specialty-pages.test.ts`).
- **The "Example" pill:** `ui/example-tag.tsx` with the page's own class. Frame pause buttons take the free corner (`.sp-frame:has(.sw-v) > .sp-v-btn`).
- **Dev server:** after adding a page's data file and route, restart `next dev` if the route says "has a route but no data" (it kept an old module graph). Run `npx next typegen` after adding a route so `tsc` knows its `PageProps`.
- **Ports used by this session:** dev on `localhost:3260`, prototype on `127.0.0.1:8860`. Review scripts (scratch): `frames.mjs` (film and each frame, `WAIT=3000` so lazy photos decode), `proto.mjs`, `play.mjs`, `full.mjs`.

## Phase 6 notes (header, D289)

- **The bar:** `layout/site-header.tsx` + `site-header.css`. The `<header>` keeps its place (81px, 69px on phones) and sticks at `top: -60px`; past `HEADER_FLOAT_AT` (60, `lib/header-hide.ts`, repeated in the CSS) it slides down by `--sy` and floats. The capsule is the `.hdr-ground` layer; the logo, items and end buttons move into it with `translate`. Never position or transform `.hdr-bar` or `.hdr-nav`: the mega menu inside them is placed against the header. The pill's item comes from `currentNavItem` (`config/nav.ts`).
- **Review scripts (scratch):** Playwright's `hover()` and `tap()` scroll the page before acting, which jumps Lenis to the top; move the mouse or use `touchscreen.tap` at the element's box instead.

## Phase 7 notes (Visual Production, D297)

- **Depth:** `ui/depth-field.tsx` sets `--dx`/`--dy` on its box (pointer on desktop, scroll on touch); any `.depth-layer` inside moves by its `--z` as `translate` (globals.css). No `will-change` on the layers: promoting them all cost frames (40 fps against 55 at 4x throttle). The pointer holds while a box around it has `data-paused`.
- **Grounds (D337):** nothing moves behind the text; the hero keeps still contour lines and "the way" is plain Champagne. `specialty-motion.tsx` only rests the loops that are off screen.
- **Hero scenes that float:** a scene with a `data-floats` part never ends, so it keeps its pause button; the hero's loops rest off screen (`pauseLoopsOffscreen` on `.sp-hero`). `check-fit` measures the film as one box (`data-fit-box`).
- **Shared frame parts:** `Visual`, `Drawn` and `nth` in `frame-parts.tsx`; the "Example" pill is `.sp-ex` (specialty.css), which also moves the frame's pause button to the start corner.
- **Page module:** `pages/creative-production.tsx`, `.css` and `-reels.tsx` (the showreel trio, one film playing at a time). Its layers are `ui/depth-layer.tsx` (`DepthLayer`, a size container at a depth), so their contents are placed in cqw/cqh of the picture.
- **Ports used by this session:** dev on `localhost:3260`, the production check on `3261`. In Git Bash, give node a `/path` argument with `MSYS_NO_PATHCONV=1`, or it becomes a Windows path.

## Phase 7 notes (Marketing's social page hero, D298)

- **The scene:** film kind `social-page` (page data in `content/specialty-pages/marketing-brand.ts`), drawn by `pages/marketing-brand-scene.tsx` and `.css`. Its classes start with `so-`, because the page's frames already use `mk-`.
- **Photo pixels:** one `.so-photo` box (the photo's 4:3 cover of the film) holds every `DepthLayer`; each layer is a size container of the photo's size, so `--px` is one pixel of the 1152px photo and every place is `var(--x) * var(--px)`. A screen's own gap and font use `--px`, because its own cqw would be the layer's.
- **Perspective:** `lib/perspective.ts` (`onQuad`) lays a flat drawing onto a measured four-corner screen in a photo, as SVG paths and `matrix()` transforms; tested in `perspective.test.ts`.
- **Shared now:** `compactCount` in `lib/numerals` (1.2M, «1.2 مليون»), `ai()` in `content/specialty-pages/media.ts`, `FILM_SIZES` in `frame-parts.tsx`, the scene timer `.sp-scene-end` and the film's "Example" pill `.sp-ex.sp-film-ex` in `specialty.css`.

## Phase 6 notes (Marketing)

- **Page module:** `pages/marketing-brand.tsx` and `.css`: the hero `Scene` (`brand-sheet`) and five `Visual` kinds (brand-board, social-fan, search, calendar, ad). The words drawn inside come from the copy's `hero.scene` and each story's `screen`, typed by `SCENE_KEYS` / `SCREEN_KEYS` in `specialty-pages/index.ts`.
- **Hero film:** a clip or a drawn scene (D282): the scene ends when its `data-scene-end` part finishes and holds (`data-ended`); the film is a `data-loop` section.
- **Page CSS order:** the route imports the page module before the template, so a page rule that overrides a template rule needs more specificity (`.sp-v.mk-v`), not a later position.
- **Frames and focus:** `InViewVideo followLoop` lets a frame's reel follow the frame's pause button (D283); a frame control that keyboard focus reaches under another frame or the header brings its frame into view (D287).
- **Stock:** only inside the calendar's drawn "Example" posts, `public/images/stock/marketing-brand/`; the content test allows nothing else (D285).
- **Ports used by this session:** dev on `localhost:3230`, prototype on `127.0.0.1:8830`, the production check on `3240`.

## Phase 4 notes

- **Contact sections:** `src/components/sections/contact/` (CSS in `contact.css`, same board units as Home and About). `QuoteBrief` holds the brief's state; the steps get `StepProps` from `brief-step.tsx`. Focus moves in one effect by field `name` (the `Brief` keys), so a new field needs a `name`.
- **Message:** `buildQuoteMessage` in `src/lib/quote-brief.ts` builds the one text used by the preview, Copy and `wa.me`. The visit's channel comes from `readLeadChannel` / `useLeadChannelName` (`layout/lead-channel-capture.tsx`).
- **Review scripts (scratch):** `shot.mjs` (`--step=N`, `--sent`, `--ar`; stubs `window.open` so no shot loads wa.me) and `check.mjs` (keyboard and message check; it stubs `window.open` too).

## Phase 3 notes

- **Markets map (D242):** `src/components/sections/markets-map/`. Land dots are generated data in `src/content/markets-land.ts` (Natural Earth 1:50m, Mercator, by a scratch script; regenerate only with the same projection as the pins in `src/content/markets.ts`). Label placement per market is `label: { lift, dx, side }` in `markets.ts`; the values were searched against every view together, so re-check all ten views (About 1440/1024/390, Home 1440/390, AR and EN) after changing one. Chrome quirks found: CSS masks are ignored inside the 3D sheet (use `clip-path`), a label scaled to 0 / clipped away / fading inside a standing flag renders as a dark box (so flags swing up instead), and a calc() `stroke-dashoffset` doesn't interpolate (use plain lengths). Pages set only `--m`, the height and `--km-ground`; Home's phone bleed margin lives in `home.css`.
- **Hero logo (D243):** `src/components/sections/about/logo-mark.tsx` (`LogoDefs`, `NoMark` for the ring centre, `Logo3D`), styles under "the 3D NO TIME logo" in `about.css`; the scroll parallax is in `AboutMotion`.
- **Motion helpers:** `startBoardMotion` and `pauseLoopsOffscreen` in `src/components/motion/section-motion.ts`; loops pause off screen at every width, or when the section's `LoopToggle` sets `data-paused` (rule in `globals.css`; SMIL through `syncSvgLoops` in `motion/loops.ts`). A new endless loop needs `data-loop` on its section and a `LoopToggle` (D244).
- **Review tooling (scratch, not in the repo):** playwright-core + pngjs + pixelmatch in the session scratchpad; dev on `localhost:3210`, prototype on `127.0.0.1:8800`. Next 16 builds and the dev server can run at the same time (`.next/dev`).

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
- Copy: `src/messages/en/` and `src/messages/ar/`, a file per page (D277): `common.json`, `layout.json`, `home.json`, `about.json`, `contact.json`, `specialties/shared.json`, `specialties/<slug>.json` and `legacy.json` (28 old namespaces nothing reads, kept until the owner decides). Each folder's `index.ts` joins its files (`joinMessages` in `src/messages/join.ts` refuses a key set twice); `src/i18n/request.ts` loads the locale's index.
- Data: `src/content/specialties.ts`, `src/content/home.ts`, `src/content/markets.ts`. Contact: `src/config/contact.ts` (WhatsApp number and phone are placeholders).
- Pure logic and tests: `src/lib/` (`npm test`).
- UI kit: `src/components/ui/`. Chrome: `src/components/layout/`. Motion base: `src/components/motion/`.
- Nav list (header, phone menu, footer): `src/config/nav.ts`.

## Commands

- `npm run dev`, `npm run build`, `npm run lint`, `npm run typecheck`, `npm test`.

## Reusable logic in the old repo (read, don't copy blindly)

Branch `claude/canvas-rebuild-aa639d` (commit 0ac5a0d) in `E:\NO Time\notime-website`, read with `git -C "E:/NO Time/notime-website" show claude/canvas-rebuild-aa639d:<path>`. Still useful for the Contact phase: `quote-brief.ts`, `lead-source.ts`, `links-boot.ts` and their tests, and the /contact quote brief.
