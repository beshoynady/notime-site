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
| Work: the league's ceremony photos | `public/images/work/uae-pro-league/{cup-lift, cup-award}` | Small copies from the league's website | Yes: the league's larger originals (OQ 86) |
| Work: the celebration by the sea | `public/images/work/beach-celebration/`, `public/video/beach-walk.webm` | Real photos and a clip of the event | No |
| Work: the Federation's campaign posts (D347) | `public/images/work/uae-athletics/` | Real NO TIME designs | No (a copy of the athletes' consent: OQ 89) |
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
| Services stage, the six scenes (D311) | `public/images/ai/ev-award`, `ev-exhibition`, `ev-launch`, `ev-wedding`, `ev-majlis`, `ev-stage` (.webp) | Google Flow stills (D202), mood imagery, no tag | **Yes** (Rand's photos of each occasion) |
| Conferences section, the day's bands (D326) | `public/images/ai/ev-desk`, `ev-02-conference`, `ev-award` (.webp); the break is NO TIME's own photo, `work/catering/catering-7` | Google Flow stills (D202), mood imagery, no tag | **Yes** (Rand's photos of a real conference), except the break |
| Exhibitions, Launches, Robots and Stage sections (D327) | `public/images/ai/ev-exhibition`, `ev-launch`, `ev-launch-mall`, `ev-robot-welcome`, `ev-robot-talk`, `ev-robot-stage`, `ev-robot-show`, `ev-stage` (.webp) | Google Flow stills (D202), mood imagery, no tag | **Yes** (photos of real stands, launches and the robots the supplier brings). Celebrations and Hospitality use only NO TIME's own photos |
| Its opening scene (D319): the same hall empty, then its stage, flowers, tables and guests | `public/images/ai/ev-hall-{room,stage,flowers,table-centre,tables-left,tables-right,guests-left,guests-middle,guests-right}.webp` | Made from `ev-wedding`, the tables from the Flow film `ev-01-hall` | **Yes**, with `ev-wedding` |
| Services stage, "Our work" in the corner | `work/uae-pro-league-2`, `egyptair-pavilion-1`, `private-celebrations-3` and `-8`, `heritage-3` | Real profile photos, no client named | No |

## Marketing & Social Media page, new build (Phase 6)

| Where | File | Source | Temporary? |
|---|---|---|---|
| Hero scene: the phone with a brand's page beside a laptop (D295, the owner's choice); both screens are drawn in code over it | `public/images/ai/mk-09-social-page.webp` (from `assets-inbox/flow/marketing/mk-09-social-page-clean.png`, 1152×864) | Google Flow still (D202), mood imagery, no tag | **Yes** |
| Hero scene: the pictures on the drawn page (avatar, stories, the nine videos and the video that grows out) | `public/images/ai/` `pv-02-product`, `pv-03-food`, `ev-03-launch`, `mk-07-identity`, `pv-06-stage`, `ev-01-hall`, `mk-02-shoot`, `pv-09-hall`, `ev-02-conference` | The site's own mood pictures, never client work; the scene says "Example" | **Yes** |
| Services stage, "the wall" (D315): branding, social media, digital marketing, content strategy, paid media | `public/images/ai/` `mk-brand-street`, `mk-reel`, `mk-search`, `mk-planning`, `mk-unboxing` | Google Flow stills in natural colours, mood imagery, no tag | **Yes** |
| Services stage: the shoe that travels to every screen, and the two other products in the picker | `public/images/ai/` `mk-shoe` (cut from `mk-unboxing`), `mk-pick-cap`, `mk-pick-bottle` (from the `pt-*` cut-outs), and the hand with a phone `mk-hand` (cut from `mk-reel`) | Flow cut-outs | **Yes** |
| Social media, opened: "Our work" | `work/post-sulaiman.webp` | Real NO TIME work for a sports federation | No |
| The five services' sections (D333), another example client in each; listed per service in `src/content/specialty-pages/marketing-brand.ts` | Branding: `mk-brand-street`. Content: `pv-frame-drink`, `mk-reel`. Social: `ir-food`, `ir-12-food`, `pv-03-food`, `ir-post-table`. Digital: `ir-desert`, `ev-majlis`. Paid: `ev-stage`, `pv-frame-event` | Flow stills, mood imagery | **Yes** |

Not used since D315: `ai/mk-03-planning`, `ai/mk-04-analytics`, `ai/mk-06-phone`, `stock/marketing-brand/cal-*`.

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

Every interface on this page is drawn in code. The hero's laptop is a Flow still, and shows the restaurant's site, the shop, the dashboard and the trips app with the same photos as below (D329); the services stage draws its own window and phone (D316).

| Where | File | Source | Temporary? |
|---|---|---|---|
| Hero scene: the laptop | `public/images/ai/sw-01-laptop.webp` | Google Flow still (D202), mood imagery, no tag | **Yes** |
| Services stage, the Websites section and the QR menu's section (the table and the dishes): the restaurant | `public/images/ai/` `pv-03-food`, `ir-12-food`, `ir-food`, `pv-frame-drink`, `ev-majlis` | Flow stills, mood imagery | **Yes** |
| Services stage and the Apps section: the trips app; the camp's site | `public/images/ai/` `ir-desert`, `ev-majlis` | Flow stills, mood imagery | **Yes** |
| Services stage and the Online stores section: the example shop's products | `public/images/ai/` `mk-shoe`, `pt-shirt`, `pt-cap`, `pt-bottle` | Flow cut-outs | **Yes** |

Not used since D316: `ai/sw-0{2,3,4,5}-*`, and the other files in `stock/software-digital/`.

Not used since D329: all of `stock/software-digital/`.

Not used since D325: `ai/sw-06-sketch`, `ai/sw-07-workshop` and `ai/sw-product-{notebook,bottle,giftbox,bag}`.

## Visual Production page, new build (Phase 7, D295)

The pictures are Flow stills (D202), mood imagery with no tag, cut into layers that move at different depths. Every frame but the video frame is marked "Example". The video frame shows only NO TIME's real films (`public/video/{showreel,up-stand,reel-salma}.webm` with their posters in `public/images/work/`), under "Our work".

| Where | File | Source | Temporary? |
|---|---|---|---|
| Hero: the hall (back layer, and its screen's drifting copy) | `public/images/ai/pv-09-hall.webp` | Flow still | **Yes** |
| Hero: the remote-controlled camera jib, nobody in it (the owner's choice, 2026-12-26) | `public/images/ai/pv-12-jib.webp` | Flow still on green, keyed and despilled in this build | **Yes** |
| Hero and the motion frame: the ribbon, sphere, ring | `public/images/ai/pv-11-{ribbon,sphere,ring}.webp` | Flow still on green, keyed, split into objects | **Yes** |
| Services stage, "the edit" (D317): one photo per service | `public/images/ai/` `pv-photo-shoot`, `pv-wedding-film`, `pv-motion`, `pv-ai`, `pv-decor`, `pv-kit` | Flow stills in natural colours, mood imagery, no tag | **Yes** |
| Its opening scene: the celebration and the café, the three frames shot, the blurred wedding | `pv-event-film`, `pv-reel`, `pv-frame-{wedding,event,drink}`, `pv-wedding-soft` | Two Flow stills; the rest made from the stills above | **Yes** |
| The six services' sections (D334), another example client in each; listed per service in `src/content/specialty-pages/creative-production.ts` | Video: `pv-wedding-film`, `ev-wedding`, `pv-frame-wedding`. Photography (D345): `pv-13-photographer-{food,event}`, `pv-13-photo-{event,bag}`, `pv-03-food`, `pv-dallah`. AI: `pv-07-{dunes,bottle}`, `pv-bottle`, `pv-flower-*`. Sets: `pv-06-stage`, `pv-06-stage-{drawing,model}`. Rental: `pv-kit`, `ev-stage` | Flow stills and cut-outs, mood imagery | **Yes** |
| The same sections: a celebration's table, two catering photos, and the two finished videos | `work/private-celebrations/private-celebrations-5`, `work/catering/catering-{4,6}`, and the posters of `up-stand` and `reel-mariam` | Real NO TIME work (the videos carry «من عملنا») | No |

## PR & Influencers page, new build (Phase 7, D295, D300)

The pictures are Flow stills (D202, `assets-inbox/flow/influence/`), mood imagery with no tag, cut into layers that move at different depths. Every frame and the hero carry "Example". A service, not a roster (D178): creators are seen from behind or only their hands; no name, handle, count or face as an influencer.

| Where | File | Source | Temporary? |
|---|---|---|---|
| Hero, back: the launch on a terrace in Dubai | `public/images/ai/ir-08-unveiling.webp` | Flow still | **Yes** |
| Hero, front, and the services' opening scene: two hands filming with a phone | `public/images/ai/ir-09-hands.webp` | Flow still on green, keyed again in this build a pixel tighter, despilled | **Yes** |
| Hero: the heart, comment, star, megaphone, microphone and camera | `public/images/ai/ir-10-{heart,comment,star,megaphone,microphone,camera}.webp` | Flow still on green, cut into objects | **Yes** |
| Hero's post cards | `ir-12-food.webp`, `ir-13-desert.webp`, `ir-14-unboxing.webp` | Flow stills | **Yes** |
| Services stage: reporting, the meeting room (its screen drawn in code) | `ir-07-report.webp` | Flow still | **Yes** |
| Services stage, "the stories" (D318): the unveiling, the plan, the creators, the desert, the table, and the press conference in the scene | `ir-press`, `ir-unveiling`, `ir-03-plan`, `ir-creators-event`, `ir-desert`, `ir-food` | Flow stills in natural colours, mood imagery | **Yes** |
| Its opening scene: the empty waterside, the artwork's picture on the press screen and the phones, the posts | `ir-quay`, `ir-news-wide`, `ir-news-tall`, `ir-post-creators`, `ir-post-table` | Made from the stills above | **Yes** |
| Its opening scene: the cover | `ir-cloth.webp` | Drawn in code | No, unless a photographed one is wanted |
| The six services' sections (D331, D332), another example client in each; listed per service in `src/content/specialty-pages/pr-influencers.ts` | PR: `ev-launch-mall`, `ir-press`. Choosing: `ir-food`, `ev-majlis`, `mk-reel`, `ir-desert`, `mk-unboxing`, `ev-launch-mall`, `ir-14-unboxing`. Briefs: `mk-shoe`, `mk-unboxing`. Coordination: `pt-box`, `ir-14-unboxing`. Reports: `ev-exhibition`, `ir-creators-event`, `ev-award`, `pv-event-film` | Flow stills and one cut-out already used elsewhere, mood imagery; the newspaper, the board, the notebook, the van, the report and its chart are drawn in code | **Yes** |

## Print & Gifts page, new build (Phase 7, D320)

| Slot | File | Source | To replace |
|---|---|---|---|
| Hero: the atelier, the shirt, the cap, the medal, the cards, the squeegee, the bag, the box, the mug | `public/images/ai/pt-{atelier,shirt,cap-brown,medal,cards,squeegee,bag,box,mug}.webp` | Google Flow stills and cut-outs, mood imagery | **Yes** |
| The logo on the pieces | `pt-logo-{dark,stitched,engraved,foil}.webp` | The brand's own logo files, treated for each technique | No |
| Services stage: the six workshops | `pt-{printing,stand,packaging,gifts,order,merch}.webp` | Flow stills, mood imagery | **Yes** |
| Its opening scene: the plain gifts and the bow | `pt-{cap,jersey,bottle,notebook,tote,bow}.webp` | Flow cut-outs | **Yes** |
| On the table: the roll-up, the flag, the cards, the proof, the stand model, the sign | `pt-{rollup,flag,cards-printed,proof,stand-model,sign}.webp` | Drawn in code | No |
| The six services’ sections (D335), another example client in each; listed per service in `src/content/specialty-pages/production-print-gifts.ts` | Gifts: `pt-{bottle,notebook,mug,medal,dates}`. Clothing: `pt-{shirt,shirt-navy,shirt-orange,shirt-teal,cap-teal,tote-plain,bottle,squeegee}`. Stands: `pt-workshop`, `pt-hall` | Flow stills and cut-outs, mood imagery (printing, packaging and print ordering are drawn in code) | **Yes** |
| NO TIME’s own pieces beside them, marked «من عملنا» | `public/images/work/print/{awards-box,set-box,gift-set,cap-plate,gift-bag}`, `work/smith-gulf/smith-gulf-1` | Real work | No |
| "Our work": the horse box, the heritage set and its bag, three caps, the bottle | `public/images/work/print/{set-box,gift-set,gift-bag,cap-horses,cap-patch,cap-plate,bottle-horses}.webp` | The client's Drive, design pictures of pieces the owner confirmed were produced (OQ 63) | **Yes**, with photos of the pieces |
| Work's Occasion gifts and Print & Gifts' two walls of designs (D351) | `public/images/work/occasion-gifts/*.webp`, listed in `src/content/gifts.ts` | The client's gifts folder: NO TIME's designs, many of them design pictures | **Yes**, with photos of the pieces (OQ 91) |
| "Our work": the awards box | `public/images/work/print/awards-box.webp` | Company profile, p. 24 | No, but the client's permission is needed (OQ 17) |

## Work page, the opening (D350)

| Slot | File | Source | To replace |
|---|---|---|---|
| The film and its first frame | `public/video/ai/work-hero-venue.webm`, `public/images/ai/work-hero-venue.webp` | Google Flow clip, mood imagery; it shows no real project | **Yes** (NO TIME's own footage of a venue) |
| The shadow of leaves on the wall | `public/images/ai/work-hero-shadow.webp` | Google Flow still, cut out | No |

Everything below the opening is real work, with no AI pictures. Originals: `assets-inbox/flow/work-hero/` (not committed).

## Where the generation log lives

- Prompts, the grade and the inspection notes: [image-prompts.md](image-prompts.md).
- AI files: `public/images/ai/` (kept apart from `public/images/work/`). Originals and sidecars: `raw/ai/` (not committed).
