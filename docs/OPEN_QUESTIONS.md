# Open Questions

Items that need an answer from Rand or the user before the related work can be built. When one is answered, record the answer in `DECISIONS.md` and remove it from this list.

## Content & CMS
1. **Does Rand need to edit content herself?** The answer decides between TypeScript data files (current plan) and Sanity CMS.
<!-- #2 (the 30 services) was closed on 2026-11-07: docs/content/services-list.md is the approved list; see DECISIONS D56. -->
3. **Location of the brand assets:** the ~75 photos and the logo variants from the old landing project. Where are they? *Partly answered (2026-11-07):* the 2026 profile holds 98 images, 32 of them usable now (`docs/content/profile-inventory.md`). Originals at full resolution are still wanted (#21).

## Forms
4. **Where should form submissions go:** email, WhatsApp, or both?

## Products
5. **Product names** for the QR event check-in system and the restaurant management system.

## Added during setup
6. **shadcn/ui component base:** `shadcn init --defaults` chose the `base-nova` style, built on **Base UI** (`@base-ui/react`) rather than Radix. Keep Base UI, or switch to Radix before any components are added? (Easy to change now; harder later.)
<!-- #7, #8 and #9 were resolved in Phase 1: see DECISIONS D26–D28. -->
10. **npm audit:** `npm install` reports 12 vulnerabilities (4 low, 8 moderate) in transitive dependencies. Review them before launch. `npm audit fix --force` was **not** run, because it can introduce breaking changes.

## Added in Phase 1
<!-- #11 (services list still the prototype draft) was closed on 2026-11-07: services.ts holds the approved list, status "approved"; see DECISIONS D56. -->
12. **Dark-background logo.** Need a dark-background logo version from the designer (tagline in taupe or champagne) plus SVG/AI files for all variants. In the supplied dark-bg PNGs (`logo-4`, `logo-2`) the cocoa parts sit on espresso at about 1.9:1: the "CREATIVE HOUSE" tagline in both, plus the "NO" mark in `logo-4` and "TIME" in `logo-2`. The tagline is hard to read at header size. The site uses the files as supplied (never recoloured) until the designer sends a fixed version.
<!-- #13 (Gotham web licence) was closed on 2026-11-07: Gotham is dropped, Montserrat stays primary; see DECISIONS D55. -->
<!-- #14 (font loading) was resolved after Checkpoint 3: `swap`, see DECISIONS D45. -->
<!-- #15 (hero line) was closed on 2026-11-07: "IT'S TIME TO START." / «حان وقت البداية.»; see DECISIONS D54. -->
<!-- #16 (.gitignore ` /docs`) was resolved after Checkpoint 3: removed, `docs/` stays tracked; see DECISIONS D46. -->

## Added with the 2026 profile (Task 11b)
17. **Permission to name each client and show its logo.** Our Work and the curated images (`public/images/work/<slug>/`) stay unwired until each one is confirmed:
    - UAE Pro League
    - EgyptAir
    - Ultimate Power Solution
    - Smith Gulf
    - Sandoz (A Novartis Division)
    - Emirates Driving Institute (T-shirt mock-up, p23)

    Not clients: **brands visible in photos**, such as ADIB as the prize sponsor in the UAE PL photo (p5-4). Such a photo needs its own usage rights (and OQ #18 for any people in it), not a client permission.

    Private celebrations and heritage work are shown without client names in any case.
18. **Rights to photos of identifiable people.** 19 profile photos show identifiable faces: UAE PL winners and prize presentation, Ultimate Power Solution stand guests and performers, heritage hosts. Does NO TIME (or the client) hold consent for web use? Until then none is used (`profile-inventory.md`, "Pending rights").
19. **Press and media outlets.** Which outlets actually published NO TIME work? This covers the 41 outlet logos on page 20 ("Media network") and the four headline clippings on page 19 (Aviation Daily, Gulf Media, Travel Weekly, Exhibition News). For each confirmed item we need the link or a scan with its date. Until then the site shows none.
20. **NO TIME's role in the portals and accounts on pages 12–13.** These are the UAE Pro League site, the "Expo 2020 Game" portal, a government portal and the Dubai e-services portal, plus a Dubai government investment social account. Did NO TIME design, build, run or market them? They are not shown until that is stated.
21. **Original files.** Some profile images are too small for the site or are not NO TIME's own work.
    - **Too small:** Smith Gulf (all four images ≤ 497 px), EgyptAir (largest 751 px), food styling (482 px).
    - **Baked-in UI:** the UAE PL Awards gift box (p24) has a carousel badge in the image.
    - **Not NO TIME's work:** the two notebook sheets on p22 look like supplier catalogue pages. Are they?
    - **Possibly stock:** the sound-and-lighting photos on p33 look like stock or renders. Are any of them real NO TIME setups?

## Added with the category pages (D57, 2026-11-08)
<!-- Category pages replacing per-service pages was approved by the user under Rand's delegation (2026-11-07): DECISIONS D57, no open question. -->
22. **Rental equipment inventory.** Which cameras, lenses, lighting, sound and stage equipment does NO TIME actually rent out? Until this list arrives, the rental module shows four categories only (Camera, Lighting, Sound, Stage): no models, brands, quantities or prices (CONTENT_CHECKLIST #20). **Also (D71):** does NO TIME rent out event equipment (LED screens, audio, lighting, kiosks) as well as cameras? If yes, LED screens and kiosks join the module as two more categories; until the client confirms, they are not shown.
23. **Online print store.** Is an online print store live today, or planned? Until a real store exists, the page presents "Order your print online" through the quote form: no cart, no prices (CONTENT_CHECKLIST #21).

## Added with the Software & Digital brief (D65, 2026-11-08)
24. **Product features.** The QR event check-in and restaurant management cards need 4–6 features each. The drafts in `docs/design/storyboards/software-digital.md` §7 are proposals; an unreleased product's features are claims, so the client confirms each one (or replaces it) before they show. Until then the features render as `TODO` placeholders.

## Added with the visual portfolio (2026-11-21)
25. **Arabic fallback faces at 400/500 (technical, not a client question).** On every Arabic page, the lead text and the buttons swap from the site-wide Alexandria fallback faces about 4–9% narrow, so text moves a few pixels when the brand font arrives (CLS 0.0012 on the Arabic home at 1440; the intro used to hide it there, D156). Recalibrating those bands means re-measuring them on the site's Arabic text across pages, so it waits for the performance pass (Task 16). Until then `e2e/cls.spec.ts` allows 0.002 in Arabic.

## Added with the quote brief (D211, 2026-12-16)
26. **WhatsApp number for the quote brief and the WhatsApp sheet.** Every send uses it; until it arrives the prototype shows the message with a placeholder tag.
27. ~~**Email copy of each quote request.**~~ Closed 2026-12-16: the site is frontend only (D213), so requests go to WhatsApp only.
28. **Budget question.** The brief does not ask for a budget. Should it offer budget ranges? Your call; leaving it out keeps the form short.

## Added in the new build, Phase 1 (2026-12-17)
29. **"All 35 services" in the mega menu.** The prototype leaves this link empty and there is no all-services page. It points at the Home specialties for now (`/#specialties`). Where should it go?
30. **Arabic grammar in the WhatsApp sheet.** The prototype's message reads «أودّ الاستفسار عن العلاقات العامة والمؤثرون»; after «عن» the genitive is «والمؤثرين». The build uses «والمؤثرين» in the message only (the name stays «والمؤثرون» everywhere else). Confirm.
31. **Page-transition timing.** The canvas board loops slowly for the demo (1.6s in, 1.2s hold, 1.6s out). The build uses 0.8s in and 0.8s out with a short hold. Confirm the feel.
32. **Tablet widths (768–1023px).** There is no board for these. The build shows the phone header and menu there (the desktop nav needs about 800px). Confirm.
33. **Taupe text contrast.** The phone menu's «الخدمات» / "Services" label is taupe #BB9A79 on ivory (about 2.3:1, under the 4.5:1 minimum for 14px text). Kept as designed; a darker shade would pass.

## Added in the new build, Phase 2 (2026-12-20)
34. **"See the full project" on the Home case study.** There is no UAEAF case study page yet, so the link goes to `/work` (marked TODO). Should it wait for a case study page in the Work phase, or stay on `/work`?
35. **Phone map labels.** On the 390 map, the Kuwait and Bahrain labels touch, exactly as in the prototype. Keep them as designed, or nudge them apart?
36. **Home between 768 and 1238px is broken (High; ties to 32).** From 768px Home uses the 1440 board scaled by `--u` (0.53 at 768, 0.71 at 1024), but its type stops shrinking at 86% (`--t`), so text outgrows the scaled boxes. At 1024: specialty-card titles cut off, the showcase heading hits the viewfinder corner, journey steps spill past the section, the fourth reel covers the reels lead, "See all our work" wraps, and the Arabic case-study link drops below its section. At 800 it's far worse. From 1238px up `--t` equals `--u` and the page is an exact zoom (1280 checked: fine). Screenshots: `docs/review/phase2/home-{en,ar}-1024.png`. Options:
    - **A (recommended):** start the 1440 board at 1024, where the header already switches, and let type scale with the board from there (an exact zoom of the prototype, as it does). Below 1024 Home uses the phone (390) layout, matching the phone header and menu tablets already get. Cost: at 1024 the smallest text is about 10px (15px labels and tags on the board).
    - **B:** keep the 86% type floor and rework each Home section between 1024 and 1238 so its boxes grow with the text (section heights, heading widths, reels and journey spacing). Text stays larger, but these widths depart from the board and every section needs its own tuning.
    - **C:** the board from 1024 as in A, but keep the 86% floor and fix the 1024 spots as in B.
37. **Contrast of the hero index links (design change needed).** The desktop hero index row (espresso at 62%) measures 3.9:1, and the phone hero tabs (60%) 3.98:1, under 4.5:1 for small text. About 72% would pass. Change it?
38. **Film heading over the video (design change needed).** At 1440, "We film your occasions…" sits over bright footage (white kanduras); contrast drops to about 1.9–2.9:1 behind parts of the heading. A slightly stronger shade behind the text would fix it. Add one?
39. **A pause control for moving media (WCAG 2.2.2, design change needed).** The hero collage, showcase tunnel, map pulses, the first reel and the film loop for more than 5 seconds. They pause off screen and stop under the reduced-motion setting, but there is no pause button on the page. Add a small pause/play control (for example one in the hero and one on the film), or accept the reduced-motion setting as the control?
40. **Phone about, first paragraph.** The 390 prototype renders it cocoa at 16px (its `:first-of-type` rule hits the label instead); the build follows the CSS's intent: espresso at 17px. Which is right?
41. **Phone hero "Explore the services".** On the phone hero photo this line looks like a link but isn't one, and it is champagne over a bright chandelier (about 2.3:1). Make it a link to the specialty, or keep it as decoration?
