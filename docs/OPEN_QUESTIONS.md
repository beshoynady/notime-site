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
17. **Permission to name each client and show its logo.** _Answered by the owner 2026-12-27 for the clients on Work: they may be named (D348); copies of the permissions are OQ 89._ Our Work and the curated images (`public/images/work/<slug>/`) stay unwired until each one is confirmed:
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
22. **Rental equipment inventory.** Which cameras, lenses, lighting, sound and stage equipment does NO TIME actually rent out? Until this list arrives, the rental module shows four categories only (Camera, Lighting, Sound, Stage): no models, brands, quantities or prices (CONTENT_CHECKLIST #20). **Partly answered 2026-12-25 (D336):** the owner confirmed cameras, lighting, large speakers and sound, large screens, staging and camping equipment. **Still open:** the full equipment list, kiosks, and whether a crew comes with the equipment. Until then the page mentions no crew, installation, models or quantities.
23. **Online print store.** Is an online print store live today, or planned? Until a real store exists, the page presents "Order your print online" through the quote form: no cart, no prices (CONTENT_CHECKLIST #21).

## Added with the Software & Digital brief (D65, 2026-11-08)
24. **Product features.** The QR event check-in and restaurant management cards need 4–6 features each. The drafts in `docs/design/storyboards/software-digital.md` §7 are proposals; an unreleased product's features are claims, so the client confirms each one (or replaces it) before they show. Until then the features render as `TODO` placeholders.

## Added with the visual portfolio (2026-11-21)
25. **Arabic fallback faces at 400/500 (technical, not a client question).** On every Arabic page, the lead text and the buttons swap from the site-wide Alexandria fallback faces about 4–9% narrow, so text moves a few pixels when the brand font arrives (CLS 0.0012 on the Arabic home at 1440; the intro used to hide it there, D156). Recalibrating those bands means re-measuring them on the site's Arabic text across pages, so it waits for the performance pass (Task 16). Until then `e2e/cls.spec.ts` allows 0.002 in Arabic.

## Added with the quote brief (D211, 2026-12-16)
26. ~~**WhatsApp number for the quote brief and the WhatsApp sheet.**~~ Closed 2026-12-29: the official number is +971 54 453 4333 (D351).
27. ~~**Email copy of each quote request.**~~ Closed 2026-12-16: the site is frontend only (D213), so requests go to WhatsApp only.
28. ~~**Budget question.**~~ Closed 2026-12-21: the brief asks no budget (D211, D245).

## Added in the new build, Phase 1 (2026-12-17)
29. **"All 35 services" in the mega menu.** The prototype leaves this link empty and there is no all-services page. It points at the Home specialties for now (`/#specialties`). Where should it go?
30. **Arabic grammar in the WhatsApp sheet.** The prototype's message reads «أودّ الاستفسار عن العلاقات العامة والمؤثرون»; after «عن» the genitive is «والمؤثرين». The build uses «والمؤثرين» in the message only (the name stays «والمؤثرون» everywhere else). Confirm.
31. **Page-transition timing.** The canvas board loops slowly for the demo (1.6s in, 1.2s hold, 1.6s out). The build uses 0.8s in and 0.8s out with a short hold. Confirm the feel.
32. ~~**Tablet widths (768–1023px).**~~ Closed 2026-12-20: Home uses the phone layout below 1024px, in a centred 640px column, to match the phone header and menu (D225).
33. ~~**Taupe text contrast.**~~ Closed 2026-12-21: the phone menu's Services label is 65% Cocoa with 35% Taupe, 4.52:1 (D247).

## Added in the new build, Phase 2 (2026-12-20)
34. ~~**"See the full project" on the Home case study.**~~ Closed 2026-12-20: stays on `/work`, with a TODO naming the future case-study page (D223).
35. ~~**Phone map labels.**~~ Closed 2026-12-20: nudged apart on phones only: Kuwait's label rises, Bahrain's leans left (D224).
36. ~~**Home between 768 and 1238px is broken (High; ties to 32).**~~ Closed 2026-12-20: option C. The board starts at 1024 with the type floor, and the broken sections grow with `--g`; 1440 is unchanged (D225).
37. ~~**Contrast of the hero index links (design change needed).**~~ Closed 2026-12-20: Cocoa, same size (D226).
38. ~~**Film heading over the video (design change needed).**~~ Closed 2026-12-20: a soft blurred espresso glow behind the text only (D227).
39. ~~**A pause control for moving media (WCAG 2.2.2, design change needed).**~~ Closed 2026-12-20: a pause/play button on each looping video. The CSS loops keep the reduced-motion setting (D228).
40. ~~**Phone about, first paragraph.**~~ Closed 2026-12-20: 16px Cocoa on phones, as the prototype (D229).
41. ~~**Phone hero "Explore the services".**~~ Closed 2026-12-20: a link to `#specialties`, with a soft glow for AA (D230).

## Added in the new build, Phase 3 (2026-12-20)

42. ~~**About ring in Arabic: centred or as the AR board?**~~ Closed 2026-12-20: centred in both languages (D239).
43. ~~**A pause control for the About ring and story fan (WCAG 2.2.2).**~~ Closed 2026-12-21: the owner chose one small pause button per section with a loop, also on the map and the hero logo (D244).

## Added in the new build, Phase 4 (2026-12-21)

44. ~~**Tile lines cut on the desktop board.**~~ Closed 2026-12-21: the lead kept the board's two-line clamp at 1440; below 1440 a tile may grow by one line, so none is cut there that 1440 keeps whole (D254).

## Added in the new build, Phase 5 (Events, parallel branch, 2026-12-21)

50. ~~**Loop buttons on the services' frames (D266).**~~ Closed 2026-12-22: the lead kept them on the picture's corner, like the video buttons (D228, D273).
51. ~~**"Creative Production" in the Events FAQ.**~~ Closed 2026-12-22: the fifth answer uses the current name, "Visual Production" / «الإنتاج المرئي» (D274).
52. ~~**The phone header over a held frame.**~~ Closed 2026-12-22: kept; it shows only while scrolling up and hides again on the way down (D275).
53. ~~**The photo stack at tablet widths (768).**~~ Closed 2026-12-22: the cards are sized to the frame, about 85% (D276).

## Added in the new build, Phase 6 (2026-12-22)

54. **The raw profile photos in `public/images/work/raw/`.** 98 images (90 JPG, 8 PNG, 13 MB) extracted from the client's company profile are tracked in git since the first commit (`0696d3e`), and nothing in `src` uses them. Anything in `public/` is served to visitors at its file path once the site is deployed. The old project's rule was the opposite: that folder was gitignored and never deployed, because it holds stock, AI and unapproved photos of people (D48, `docs/content/profile-inventory.md`). Nothing is moved or deleted. **Owner to decide before launch:** keep them in `public/`, move them out of `public/` (for example to the gitignored `assets-inbox/`), or delete them; and whether to also take them out of the git history. They are already on GitHub: `build/foundation` was pushed on 2026-12-18 up to `38b1a7c`, which includes them.

55. **The "Example" pill over the budget card's title (Marketing, EN).** In the paid-media frame the pill sits over the end of "Budget by channel", as in the prototype; the Arabic title is short enough to clear it. Built as the board shows. **Answered (owner, 2026-12-22):** fixed. The title now starts under the pill, in both languages, with the same words (shots in `docs/review/phase6-marketing-fixes/`).

56. **The descriptions of Marketing's drawn frames are new copy.** Each drawing is one picture to screen readers, described in a sentence the prototype doesn't have (`screen.alt` in `specialties/marketing-brand.json`, EN and AR). **Answered (lead, 2026-12-22):** the wording is approved.

57. **The rising search result covers the list for part of its loop (Marketing).** Your result rises from the bottom of the example search and passes over the other results on its way up, as in the prototype. Built as the board shows. At rest it also hides the first result's title, and the three speed scores are ovals, both as on the board. **Answered (owner, 2026-12-22):** fixed. Your result rises past the others to its own place at the top of the list, the list is a little tighter so the card still fits its frame, and the scores are true circles (shots in `docs/review/phase6-marketing-fixes/`).

58. ~~**About's ring is taller than the screen (D290).**~~ Closed 2026-12-22: the owner kept it as the board draws it; every card in it is seen whole (D291).
59. ~~**The phone layout's sections are longer than one screen (D290).**~~ Closed 2026-12-22: the owner kept the phone board's stacked sections; every picture in them is seen whole (D291).

60. ~~**Stock photos in the Websites & Apps hero scene, with no "Example" pill.**~~ Closed 2026-12-22: the owner asked for the pill; the scene carries "Example" / «مثال» in its free top start corner (D296).

61. ~~**The pause buttons are under the 44px touch-target rule (site-wide).**~~ Closed 2026-12-22: the lead keeps the drawn size and gives each button an unseen 44px touch area (D294).

62. ~~**The gift set photo on Print & Gifts (profile p.23, `uae-pro-league-5`) carries another company's name, "mediamakers GROUP".**~~ Closed 2026-12-23: the owner confirmed the set is NO TIME's work. Only its cutouts (flask, pen, USB) are shown, never the photo with that name.

63. **The National Archive caps, bags and gift sets from the client's Drive.** Answered 2026-12-23: the owner confirms they were produced, so they carry "Our work" / «من عملنا». Still needed before launch: which of the many designs were the produced ones, real photos to replace the design pictures (made with AI tools), and the client's permission. No picture with the UAE state emblem or the Archive's logo.

64. **The UAE Athletics Federation's printed work.** The owner says it is NO TIME's and should be on the site. The Drive's print folders and the project hold none, only social posts and reels. Waiting for the owner to send the files. D121 withdrew the Federation's case; its social posts came back in D181.

65. **The quote brief's progress names break inside a word on phones.** At 390px and below the three steps (number, name and connecting line, in thirds of the row) leave each name about 60px, so «المشروع», "Services" and "Project" break inside the word (measured in AR and EN at 320, 360 and 390; whole from 768). Sizing the columns by their names doesn't free enough room. Options: name only the current step on phones (the others keep their numbers, all named for screen readers), or a smaller type there. It changes what the phone board shows, so it waits for the owner (found while checking `owner-fixes-2.md` part 5, 2026-12-24).

66. **Contact's preview with a full brief on short screens.** With the four buttons above it (D310), the preview is whole with the brief empty or partly filled at every desktop size, and with every row filled from 900px high; at 1366×641 and 1280×600 a full brief's last rows end 56–116px below the window (at 1366×551 they already did before the buttons, by 107px). Options: keep it (the buttons matter most at the first step), move the buttons under the preview once the brief reaches step 3, or let the chat bubble scroll inside the phone. Waiting for the owner (found in `owner-fixes-2.md` part 6, 2026-12-24).

67. **The three legal pages need a legal professional's review before launch** (D321): the retention period (12 months), the rights under the UAE's data protection law, governing law and the Dubai courts (they change if the licence is from a free zone with its own courts), and the Arabic text prevailing. Also needed: the company's legal name and address, and the final hosting and email providers, if the pages should name them.

68. ~~**Work's final design** (D323).~~ Closed 2026-12-27: the owner approved the drawing and the page is built from it (D346). The clients' permission is still open (17, 86–88).

69. **The test site can be found by search engines.** `notime-site-amber.vercel.app` sends no "noindex". Its canonical links point to `notimehub.com`, which today shows another site. Should the test site be hidden from search until launch? *Suggestion:* yes, with one setting that launch day removes.

70. **"What you receive" on Websites & Apps (D325).** The lists come from the agreed drawing and promise deliverables, so the owner confirms each. **Confirmed (owner, 2026-12-25):** Websites, as written; support after launch is named with no length of time. **To confirm:** the lists of Mobile apps, Desktop applications, Systems, Online stores, QR menu, UX and AI (`services.details.sections.<anchor>.gets` in the messages). **Button, settled (owner, 2026-12-25):** every button on the page says «احجزوا مكالمة تعارف مجانية» / "Book a free intro call"; the 30 minutes stay in the FAQ answer.

71. **How long does website maintenance last?** The Websites section names "maintenance and support after handover" with no length of time (owner, 2026-12-25). The team needs one agreed answer for when a client asks.

72. **Which robot roles does the supplier really offer?** Events' new script names four: welcoming guests, answering questions, presenting and shows. Confirm each with the supplier. The section stays visible meanwhile (owner, 2026-12-25); Rand reviews the whole site and says whether to hide it.

73. **"What's included" on Events & Hospitality (D326).** The lists promise deliverables, so the owner confirms each before publishing. **To confirm:** Conferences (the conference programme, hall set-up and seating, the conference's branding on site, guest reception and session management), Exhibitions, Launches, Robots, Celebrations, Hospitality and Stage (`services.details.sections.<anchor>.gets` in the messages). For the robots, also that their team runs them on the day, and in which languages they answer (see 72).

74. **The Conferences break photo.** NO TIME's own catering photo (`work/catering/catering-7`) has green bottles out of focus in the background, which could be read as alcohol. Keep it, or choose another? It stays until the owner answers.

75. **Events & Hospitality on a tablet on its side (1024×768).** Its sections are up to a quarter taller than the screen there (Exhibitions 1.28 screens, Stage 1.23, Launches 1.21). Every picture is still seen whole. Tighten them as on Websites & Apps (D329), or leave them?

76. **PR & Influencers: does the team really do all of this (D331)?** The words are approved, but this was asked and not answered. **To confirm before launch:** that the team collects the published coverage in one file, sends the product to the influencers, and arranges interviews with the speakers. Anything they don't do comes out of the page.

77. **Do they check each influencer's advertiser permit («تصريح معلن», UAE Media Council, 2025)?** It is not on the page. If the owner says yes, and the Council's current rules are read first, it is added to Choosing influencers.

78. **Marketing: does the team answer comments and messages for the client (D333)?** The Social media section says it does, along the lines agreed with the client. If not, that line and the scene's third step change.

79. **Marketing: who pays the ad budget?** Does the client pay Google and Meta directly, or is it part of the quote? Until the owner answers, the page says only «الميزانية التي تحدّدونها» / "the budget you set".

80. **Visual Production: does the team really do these three things (D334)?** The words are approved; **to confirm before launch:** that rented equipment is checked with the client at pick-up, that the team adds the sound to motion videos, and that sets are built in the studio as well as at the venue.

81. ~~**Visual Production's opening scene still shows a clapperboard and a camera crane.**~~ Closed 2026-12-26: the clapperboard is out, and the crane is a remote-controlled jib (D342).

82. **Real photos inside an example.** NO TIME's own photos of a celebration and of catering stand among the pictures of Visual Production's wedding and restaurant examples, without «من عملنا», as in the approved drawing. Is that all right with those clients?

83. ~~**Print ordering: a page, or WhatsApp (D335)?**~~ Closed 2026-12-26: orders come by WhatsApp; no online ordering will be built (D338).

84. ~~**Print & Gifts: is there always a printed sample before the full run,**~~ Closed 2026-12-26: a printed or digital proof, as agreed with the client (D338).

85. ~~**Gifts: where are they delivered?**~~ Closed 2026-12-26: agreed with each client; the site promises no address (D338).

86. ~~**UAE Pro League: the tournament photos on Work (D346).**~~ Answered 2026-12-27: NO TIME's own work, with permission to show it (D348). **Still needed:** the larger originals of the two ceremony photos.

87. ~~**The celebration by the sea on Work: what exactly did NO TIME do there?**~~ Closed 2026-12-27: every detail of the table. The hosts' names are removed from the photos (D348).

88. **Geobear and Casa Maya:** they may be named (D348). Their files are still needed; they are not on Work until then.

89. **Copies of the written permissions, before the live site.** The owner says NO TIME has permission for everything on Work (D348), but the papers have not been seen. Please keep copies on file, above all the UAE Athletics Federation's OK for the athletes' faces and names (D181): some were under 20 at the Oregon championships.

90. **The Federation's website, app and identity guide.** The owner says they are NO TIME's work (D348). They need their own drawing and the owner's OK before they go on Work. The app was never put to use (D121), so nothing may call it live, and the profile's figures stay out.

91. **The gift pictures that are not on the site yet (D351).** May the site name the National Library and Archives as the client and show its logo, the Sheikh Zayed Festival's logo, and the pictures with portraits of the leaders? Still useful: photos of the finished pieces, to replace the design pictures.
