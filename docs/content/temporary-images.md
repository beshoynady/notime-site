# Images on the site: each slot and its source (D106)

Updated 2026-11-16. This list stays in the repo. The site itself never says how an image was made.

**The rule (D106):** no AI or stock photo may appear on a Work card, a case study, or anything presented as a real NO TIME project. Those use only the project's own photos (once the client approves) or a drawing made in code. AI images are only used as mood images for the categories.

**Before launch, or as soon as the material arrives:** replace every temporary image below with a real NO TIME photo ([hostinger-deploy.md](../launch/hostinger-deploy.md) §0).

## New build (notime-site, from 2026-12-17)

The rows below are the files the new build uses. The older tables further down describe the November site and are kept for their sources.

| Where | File | Source | Temporary? |
|---|---|---|---|
| Home hero backdrop, the hourglass in the desert (D299) | `public/images/ai/home-hourglass.webp` (1920×1080) | AI mood image from the approved hero redesign, graded to the brand; the WebGL sand scene draws over it | **Yes** |
| Mega menu, phone menu, Home specialty cards and About's ring, one per specialty (D303) | `public/images/ai/menu-01-events.webp`, `menu-02-marketing`, `menu-03-software`, `menu-04-visual`, `menu-05-pr`, `menu-06-print` (1000×747) | AI mood illustrations from `assets-inbox/flow/menu/` (owner, 2026-12-23; `menu-04-visual` is the gimbal picture that replaced the crane one). They replace the stock `menu.webp` photos | **Yes** |
| Home hero collage (four frames per specialty) | `hero-{1–4}.webp` (prototype `img/px`) | Stock photos picked on the canvas; captioned as services, never as projects | **Yes** |
| Home screen-to-lens tunnel, Projects, UAEAF case study | `public/images/work/` (`uae-pro-league-2`, `egyptair-pavilion-1`, `private-celebrations-1`, `-8`, `heritage-5`, `post-sulaiman`, `post-mariam`, `post-fatima`) | Real NO TIME photos and posts from the prototype | No |
| Home reels and film (posters and clips) | `public/images/work/{reel-mariam, reel-sulaiman, reel-salma, up-stand, showreel}.webp` and `public/video/*.webm` | Real NO TIME reels and the Ultimate Power Solution film | No |

## Rendered on the site (November site)

| Where | Slot | Source | Temporary? |
|---|---|---|---|
| Home category cards (D169) | `card-events`, `card-creative`, `card-print`, `card-software` (media.ts); Marketing keeps `uae-pro-league-3` | Stock, Unsplash, graded like their category | **Yes** |
| Mega menu, Events (D169) | `cat-events-hospitality-4x5` → `menu-events` (media.ts) | Stock, Unsplash `fotUgiCbngk` | **Yes** |
| Home hero (D173) | `hero-obj-events`, `hero-obj-creative`, `hero-obj-marketing`, `hero-obj-print`, `hero-obj-software` (media.ts) | Stock, Unsplash, cut out and finished to one look (`scripts/hero-objects.mjs`); generic screen designs drawn in code, no brand | No (props, not projects) |
| Home strip · About story (D169) | `st-gala`, `st-display`, `st-table`, `st-service`, `st-florals`, `st-tent` · `st-rig`, `st-hall`, `st-cart`, `st-buffet` | Real profile photos, each in one place only (the hall, `private-celebrations-1`, now only in the Events opening, D173) | No |
| Mega menu | `cat-creative-production-4x5` | AI mood image (Canva master, D50/D51; log in `image-prompts.md`) | **Yes** |
| Mega menu | `cat-marketing-brand-4x5` | AI mood image | **Yes** |
| Mega menu | `cat-production-print-gifts-4x5` | AI mood image | **Yes** |
| Mega menu | `cat-software-digital-4x5` | AI mood image | **Yes** |
| Software proof strip | `notime-website-home-{en,ar}`, `notime-website-category-{en,ar}` | Real screenshots of this site | No (retake after the final polish) |
| Events opening, shot "the room" | `ev-open-room` (+ 9:16) | Real profile photo, graded (`private-celebrations-1`) | No |
| Events scenes, the framed photos (D170) | `ev-entrance`, `ev-break`, `ev-stand`, `ev-pavilion`, `ev-moment`, `ev-runner`, `ev-roses`, `ev-tent`, `ev-majlis-phone`, `ev-coffee`, `ev-dates`, `ev-rig` (media.ts) | Stock, Unsplash, Evening grade | **Yes** (Rand's photos of each moment) |
| Creative opening, the frame (D171) | `cp-frame` (media.ts) | Stock, Pexels 6584788, studio grade | **Yes** |
| Creative opening, the studio dark and lit (D158) | `cp-open-dark`, `cp-open-lit` (media.ts) | Stock, Unsplash `LYcuJG5LyU8`, studio grade | **Yes** (a NO TIME set) |
| Creative · Equipment rental (D158) | `cp-rental-lights` (media.ts) | Stock, Unsplash `S6OSYUlvJxo`, studio grade | **Yes** (NO TIME's own kit) |
| Events · Stage, first beams (D172) | `ev-stage-beams` (media.ts) | Stock: Unsplash (Kevin Yudhistira Alloni), truss and beams, no people, evening grade | **Yes** (Rand's rig at first light) |
| Creative · Video, Motion, AI, Photography, Set and stage (D171) | `cp-video`, `cp-motion`, `cp-ai`, `cp-photography`, `cp-set-stage` (media.ts) | Stock: Unsplash (video, motion), Pexels (the rest), studio grade | **Yes** (Rand's footage and files) |
| Work cards, case pages, related work (anonymised cases) | none | Code drawing `CaseVisual`: airline pavilion = `stand`, league = `stage` | Until the client approves the name and photos |
| Named cases (private celebrations, catering, heritage, gifts) | the project's photos | Real profile photos under `public/images/work/` | No |
| Marketing opening, the desk (D159) | `mb-open-desk` (media.ts) | Stock, Unsplash `8dgFq8Vbelo`, editorial grade, cropped past a printed box | **Yes** (a NO TIME desk) |
| Marketing opening, the post · Social (D159) | `uae-pro-league-4`, `-6` (media.ts) ⚑ | Real profile posts | No |
| Marketing · Branding, Digital, Content, PR, Paid (D159) | `mb-branding`, `mb-digital`, `mb-content`, `mb-pr`, `mb-paid` (media.ts) | Stock, Unsplash, editorial grade | **Yes** (NO TIME's own work) |
| Print opening, the materials and the press (D160) | `pg-open-materials`, `pg-open-press` (media.ts) | Stock, Unsplash `0vvoSlCtWTg`, `KAO2-CRZXTE`, workshop grade | **Yes** (NO TIME's own floor) |
| Print opening, the gift (D171) | `pg-frame` (media.ts) | Stock, Pexels 15838158, workshop grade | **Yes** |
| Print · Printing, Fabrication (D160) | `pg-printing`, `pg-fabrication` (media.ts) | Stock, Unsplash, workshop grade | **Yes** (NO TIME's own prints and builds) |
| Print · Packaging, Gifts, Merchandise (D171) · Fabrication strip | `pg-packaging`, `pg-gifts`, `pg-merch` · `sandoz-1`, `smith-gulf-1` ⚑ | Stock, Pexels, workshop grade · real profile photos | **Yes** · No |
| Software · the six services and event technology (D161) | `sw-websites`, `sw-apps`, `sw-systems`, `sw-ecommerce`, `sw-ux`, `sw-ai`, `sw-event-tech` (media.ts) | Stock, Unsplash, evening grade (no brand marks, no faces) | **Yes** (screens of NO TIME's own builds) |
| Every other scene layer (Events hall and majlis, Software) | `src: null` | Nothing renders; the scene's code drawing is the visual | Real or graded files can be added later (`scenes/images.ts`) |
| Home hero, category openings, service sections | none | Code-driven scenes and drawings (`ServiceDrawing`, the decorative patterns) | No |

## Events page, new build (Phase 5, D263–D265)

| Where | File | Source | Temporary? |
|---|---|---|---|
| Hero film | `public/video/ai/ev-01-hall.webm`, poster `public/images/ai/ev-01-hall.webp` | Google Flow clip (D202), mood imagery, no tag | **Yes** (Rand's footage of a hall being set) |
| Conferences frame | `public/video/ai/ev-02-conference.webm`, poster `public/images/ai/ev-02-conference.webp`; inset `work/uae-pro-league/uae-pro-league-2` | Flow clip (mood) · real profile photo | **Yes** for the clip · No |
| Launches frame | `public/images/ai/ev-03-launch.webp` | Flow still (mood) | **Yes** (a real NO TIME launch) |
| Exhibitions, galas, hospitality, stage frames | `work/egyptair-pavilion`, `smith-gulf`, `sandoz`, `private-celebrations`, `catering`, `heritage` | Real profile photos, no client named | No |

## Marketing & Social Media page, new build (Phase 6)

| Where | File | Source | Temporary? |
|---|---|---|---|
| Hero scene: the phone with a brand's page beside a laptop (D295, the owner's choice); both screens are drawn in code over it | `public/images/ai/mk-09-social-page.webp` (from `assets-inbox/flow/marketing/mk-09-social-page-clean.png`, 1152×864) | Google Flow still (D202), mood imagery, no tag | **Yes** |
| Hero scene: the pictures on the drawn page (avatar, stories, the nine videos and the video that grows out) | `public/images/ai/` `pv-02-product`, `pv-03-food`, `ev-03-launch`, `mk-07-identity`, `pv-06-stage`, `ev-01-hall`, `mk-02-shoot`, `pv-09-hall`, `ev-02-conference` | The site's own mood pictures, never client work; the scene says "Example" | **Yes** |
| Living ground behind the hero and "the way" | `public/images/ai/pv-11-play.webp`, `pv-11-ring.webp` | Flow cut-outs (mood), faint | **Yes** |
| Branding frame, under the brand board | `public/images/ai/mk-07-identity.webp` | Flow still (mood) | **Yes** (a real identity the client approves) |
| Social frame | `work/post-sulaiman.webp`, `work/post-fatima.webp`, `video/reel-mariam.webm` (poster `work/reel-mariam.webp`) | Real NO TIME work for a sports federation, labelled "from our work" | No |
| Digital marketing frame, under the example search | `public/images/ai/mk-04-analytics.webp` | Flow still (mood) | **Yes** |
| Content strategy frame, under the example calendar | `public/images/ai/mk-03-planning.webp` | Flow still (mood) | **Yes** |
| Content strategy frame, the eight post thumbnails inside the calendar marked "Example" | `public/images/stock/marketing-brand/cal-{m1,v1,e2,m3,g1,v3,e4,m2}.webp` (prototype `img/px`, 240px) | Stock, only inside the drawn "Example" screen | **Yes** (real posts once approved) |
| Paid media frame: the phone, and the photo in the example ad | `public/images/ai/mk-06-phone.webp`, `public/images/ai/mk-02-shoot.webp` | Flow stills (mood); the ad is marked "Example" | **Yes** |

## In the data, not rendered yet

These slots exist for later use. Nothing on the site shows them today.

| Slot | Source |
|---|---|
| `hero-fallback-16x9` | none (`src: null`); only used if the code hero is ever replaced by media |
| `hero-fallback-9x16` | AI image |
| `cat-*-16x9` (events, creative, print) | Real profile photos |
| `process-plan-4x5` | AI image |
| `process-build-4x5`, `process-produce-4x5`, `process-launch-4x5` | Real profile photos |
| `product-qr-check-in-16x9` | AI image |
| `product-restaurant-system-16x9` | none (`src: null`) |

The product pages show concept screens drawn in code with the "Preview" label. Demo data in the service modules carries the "Example" label.

## Websites & Apps page, new build (Phase 7)

Every interface on this page is drawn in code on the blank screen of a Flow still, and every frame is marked "Example".

| Where | File | Source | Temporary? |
|---|---|---|---|
| Hero scene: the laptop | `public/images/ai/sw-01-laptop.webp` | Google Flow still (D202), mood imagery, no tag | **Yes** |
| Frames: the monitor, two phones, the wall screen, the store tablet, the sketches, the whiteboard | `public/images/ai/sw-0{2..7}-*.webp` | Flow stills (mood) | **Yes** |
| The small photos inside the drawn screens (the example site, the app's events, the store's products) | `public/images/stock/software-digital/{e1,e2,e3,e4,m1,v1,g1,g2,g3,g4}.webp` (prototype `img/px`, 480px) | Stock, only inside drawn screens marked "Example" (the hero scene shows the same example site, OQ 60) | **Yes** |

## Visual Production page, new build (Phase 7, D295)

The pictures are Flow stills (D202), mood imagery with no tag, cut into layers that move at different depths. Every frame but the video frame is marked "Example". The video frame shows only NO TIME's real films (`public/video/{showreel,up-stand,reel-salma}.webm` with their posters in `public/images/work/`), under "Our work".

| Where | File | Source | Temporary? |
|---|---|---|---|
| Hero: the hall (back layer, and its screen's drifting copy) | `public/images/ai/pv-09-hall.webp` | Flow still | **Yes** |
| Hero: the camera crane and its operator | `public/images/ai/pv-10-crane.webp` | Flow still on green, keyed and despilled in this build | **Yes** |
| Hero, the motion frame and the living ground: the ribbon, sphere, ring, film strip, play sign, and the clapperboard in two parts | `public/images/ai/pv-11-{ribbon,sphere,ring,film,play,clapper-arm,clapper-body}.webp` | Flow still on green, keyed, split into objects | **Yes** |
| Photography frame: the prints | `pv-09-hall`, `pv-02-product`, `pv-03-food` | Flow stills | **Yes** |
| Motion frame: the stage | `pv-05-screen.webp` (its screen drawn in code) | Flow still | **Yes** |
| AI content frame: the dunes and the bottle with the near sand | `pv-07-dunes.webp`, `pv-07-bottle.webp` | Made from the Flow still `pv-07-key`: the bottle painted out of the dunes, and cut with the near sand | **Yes** |
| Set & stage frame: the drawing, the white model, the lit stage | `pv-06-stage-drawing.webp`, `pv-06-stage-model.webp`, `pv-06-stage.webp` | The Flow still `pv-06-stage`, and two versions made from it in code (edges; grey) | **Yes** |
| Equipment frame: the kit | `pv-08-kit-tall.webp` | Flow still, its plain wood margins stretched taller in this build | **Yes** |

## PR & Influencers page, new build (Phase 7, D295, D300)

The pictures are Flow stills (D202, `assets-inbox/flow/influence/`), mood imagery with no tag, cut into layers that move at different depths. Every frame and the hero carry "Example". A service, not a roster (D178): creators are seen from behind or only their hands; no name, handle, count or face as an influencer.

| Where | File | Source | Temporary? |
|---|---|---|---|
| Hero, back: the launch on a terrace in Dubai | `public/images/ai/ir-08-unveiling.webp` | Flow still | **Yes** |
| Hero, front: two hands filming with a phone | `public/images/ai/ir-09-hands.webp` | Flow still on green, keyed again in this build a pixel tighter, despilled | **Yes** |
| Hero and the living ground: the heart, comment, star, megaphone, microphone and camera | `public/images/ai/ir-10-{heart,comment,star,megaphone,microphone,camera}.webp` | Flow still on green, cut into objects | **Yes** |
| Hero's post cards, the board's pictures, the styles, the brief, the calendar, the phone | `ir-12-food.webp`, `ir-13-desert.webp`, `ir-14-unboxing.webp` | Flow stills | **Yes** |
| Report's screen: the posts' squares | `ir-12-food-thumb.webp`, `ir-13-desert-thumb.webp`, `ir-14-unboxing-thumb.webp` | 240px squares of the three above | **Yes** |
| PR frame: the press conference | `ir-11-press.webp` | Flow still | **Yes** |
| Campaign planning frame: the planning wall, blurred | `ir-03-plan.webp` | Flow still | **Yes** |
| Coordination frame: the desk by the window, blurred | `ir-06-coord.webp` | Flow still | **Yes** |
| Report frame: the meeting room (its screen drawn in code) | `ir-07-report.webp` | Flow still | **Yes** |

## Where the generation log lives

- Prompts, the grade and the inspection notes: [image-prompts.md](image-prompts.md).
- AI files: `public/images/ai/` (kept apart from `public/images/work/`). Originals and sidecars: `raw/ai/` (not committed).
