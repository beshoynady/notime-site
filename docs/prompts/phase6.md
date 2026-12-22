# Phase 6 prompt: the other five specialty pages, one page per session

You are the same lead frontend engineer as in Phases 1–5. Work in `E:\NO Time\notime-site` on `main`, the only branch (owner, 2026-12-22), and never push.

The lead reviewed Events (`e5b7b9f`) and Marketing with Step 0 (`4ffb290`): **both are approved**.

**This prompt is reused.** Each session builds **one** page, the one the owner names when starting you, then stops. If no page is named, build the first row in this table whose slug isn't yet in `listSpecialtyPages()`.

| Order | Page | Slug | Prototype files | Boards |
|---|---|---|---|---|
| 1 | Marketing & Social Media | `marketing-brand` | `marketing*.html`, `m-marketing*.html` | `Marketing*.dc.html` |
| 2 | Websites & Apps | `software-digital` | `software*.html`, `m-software*.html` | `Software*.dc.html` |
| 3 | Visual Production | `creative-production` | `visual*.html`, `m-visual*.html` | `Visual*.dc.html` |
| 4 | PR & Influencers | `pr-influencers` | `influence*.html`, `m-influence*.html` | `Influence*.dc.html` |
| 5 | Print & Gifts | `production-print-gifts` | `print*.html`, `m-print*.html` | `Print*.dc.html` |

## Read first, and only what you need

- `CLAUDE.md`, and `docs/HANDOFF.md` with its "Adding the next specialty page" list
- D209, D225, D244, D260–D288 in `docs/DECISIONS.md` (the template and its rules)
- `src/content/specialty-pages/`, `src/components/sections/specialty/` and `docs/review/phase6-marketing-brand-report.md`
- `docs/content/copy-style.md`, how NO TIME writes (owner, 2026-12-22). Build the page with the prototype's words, and list any line that breaks the guide in your report with a better one in both languages
- Your page's four prototype files and four boards, in `assets-inbox/canvas-2026-12-16/{prototype,boards}`. Open the prototype in the browser, scroll through it and play its hero scene, so you build the real motion.

First, start the dev server and the prototype server, and give the owner the links to your page in both.

## Owner-approved fixes (do them first, only if the owner's starting message says so)

They change the look, so without the owner's words in that message, leave everything as the board shows.

- **Marketing fixes** (skip if the fit session did them; one commit; `pages/marketing-brand.css`, both languages, all four widths, new shots):
  1. The three speed scores in the search card are drawn as wide ovals. Make them true circles.
  2. "Your result" rests on top of the first search result, so only that result's address shows. Give it its own free place at the top of the list. It still passes over the others on its way up (closes OQ 57).
  3. The "Example" pill covers the end of "Budget by channel" in English. Keep both readable without changing the words (closes OQ 55).
- **Arabic address, Websites & Apps:** the board mixes singular and plural («موقعك», «لفريقك», «بأدواتك وأنظمتك», «أضف إلى السلة»). Use the plural the rest of the site uses, change nothing else in those sentences, and list each before and after in the report.

**Every picture and section fits the screen (owner, 2026-12-22).** `docs/prompts/phase6-fit.md` sets the rule and runs before the next page. If `scripts/check-fit.mjs` isn't in the repo yet, stop and tell the owner. Build your page to the rule, and run the script on it.

On every new page, look for the same kinds of flaw in the board: stretched circles, a label over text, a resting state that hides text. Build them as the board shows and log them in one open question with a crop.

## Step 0: preparation (done in the Marketing session, D277–D279; skip it)

One commit each:

1. **Remove the Events worktree and branch (owner's OK, 2026-12-22).** Check first that the worktree is clean and that `build/events` is an ancestor of `HEAD`. Then run `git worktree remove` and `git branch -d`, never with force. If either refuses, stop and report.
2. **Split the template so five more pages don't pile into one file,** with no visible change to Events:
   - The page data: one file per page in `src/content/specialty-pages/`, with the types and getters in its `index.ts`.
   - The frame pictures: the shared kinds stay together. Kinds that belong to one page get their own component and CSS file.
   - A page must not download another page's frame code. Check that in the build output.
3. **Split the translation files: one folder per language, one file per page (owner, 2026-12-22).** Today all the copy is in `src/messages/en.json` and `ar.json`, so two pages built at once edit the same files. No text on the site may change.
   - **The new layout:** `src/messages/en/` and `src/messages/ar/`, with the same file names in both:
     - one file per page: `home.json`, `about.json`, `contact.json`, and later `work.json`, `legal.json`, `not-found.json`
     - `layout.json` for the header, menus, footer, bottom bar, WhatsApp sheet and language switch
     - `common.json` for what several pages share (`meta`, `common`, `video`, `loops`, `leadChannels` and the like)
     - `specialties/<slug>.json` for each specialty page, plus `specialties/shared.json` for the template's own strings
     - If a page's file gets too long to read easily, split it by section inside a folder named after the page.
   - **Keep the existing key names** (`aboutPage.hero`, `contactPage.brief` and so on), so the components don't change. One small typed index per language joins the files, and `src/i18n/request.ts` loads that index. A key that appears in two files must fail the test, not silently overwrite.
   - **The specialty pages' copy moves too.** The Events text is now inside `specialty-pages.ts` as English and Arabic pairs. Move it to `specialties/events-hospitality.json` in each language. The page's data file keeps only the structure: service anchors, frame kinds, media paths and the keys. Short shared lists (specialty and service names, markets) stay in `src/content/`, because the menus, the footer and the forms all read them.
   - **The browser still gets only the strings it needs.** Keep the picked `clientMessages` and `briefMessages`, and check that the page weight doesn't grow.
   - **Old keys nothing uses** (such as `styleguide`, `digital`, `scenes`, `productPage`): check each one, put them in `legacy.json`, and list them in the report. Don't delete them; the owner decides.
   - **Tests:** both languages have the same files, the same keys and the same list lengths, no value is empty, and no key is in two files. Before you delete the two old files, prove that the joined messages equal them exactly, apart from the added Events copy.
   - Update `CLAUDE.md` (the i18n rule), `docs/HANDOFF.md` and "Adding the next specialty page", and log the decision.
4. **Log an open question (54):** 98 raw photos extracted from the client profile are tracked in `public/images/work/raw/`, and nothing in `src` uses them. Anything in `public/` is served to visitors. Don't move or delete them; the owner decides before launch.

## Build the page, exactly as the prototype shows

The template already gives you the hero, "the way", the services story, the FAQ and the close. Your work is the page's two copy files, its data, its hero scene and its frame pictures.

- **Hero scene:** Events plays a video, but these five heroes are scenes drawn in code over stills, with **four** captions. Give the film a kind in the data, as the frames have. The scene plays once and holds its last frame, with the same pause and replay buttons, the same screen-reader line and the same reduced-motion state as Events (D264, D272).
- **"The way":** the number of steps differs by page (Software and PR have five, Print has three). Follow the board's layout for that count.
- **Frame pictures:** reuse a kind where the board shows the same picture. Otherwise add a small component for it. Everything the prototype draws in code stays drawn in code: no screenshots of the prototype.
- **Drawn screens:** keep «مثال» / "Example" on every one the board marks. Text inside a drawn screen may be smaller than 13px, because it's part of a picture. Hide the drawing from screen readers and give it one short description.
- **Copy:** take it from the prototype, in both languages, into `src/messages/{en,ar}/specialties/<slug>.json`. Don't rewrite it. The page's data file holds only the structure.
- **Loops:** each has a pause button (D244, D266, D273) and rests when out of sight. A pause button must stop everything that moves in its frame.
- **Links:** quote links go through `quoteHref`. The WhatsApp sheet and the footer already pick up the page's specialty: check that they do.
- **Media:**
  - Copy only the files the page uses, as WebP or WebM. Flow stills go to `public/images/ai/`. Real work is already in `public/images/work/` and `public/video/`, so check there before you copy.
  - Files in the prototype's `img/px/` are stock. They may appear only inside a drawn screen marked "Example", and they go to `public/images/stock/`. Narrow the content test to allow exactly that, and nothing more.
  - No stock or AI picture may sit under "Our work" or a similar label. If the board does that, stop and log it.
  - List every temporary image in `docs/content/temporary-images.md`.

## Notes for each page

- **Marketing:** five services, not six. The social frame shows real work for a sports federation (the posts and `reel-mariam`): reuse the files Home already has. The search results, the calendar and the ad are drawn, and the SEO positions and budget shares stay marked "Example".
- **Websites & Apps:**
  - The main button is "Book a free 30-min intro call". It opens Contact with this specialty ticked, as the prototype does. "Free" and "30 minutes" are the owner's approved wording (D122).
  - The FAQ sentence about the QR check-in product stays (owner, 2026-12-22). It's plain text with no link, because Products stay hidden (D217). Log it as a decision.
  - The website frame switches between Arabic and English. Each side needs its own real direction.
- **Visual Production:** three real videos (`showreel`, `up-stand`, `reel-salma`), each loaded only in view with D228's button. "Our work" stays only on the real reels. The way it names AI content is approved copy.
- **PR & Influencers:** D178 applies in full: a service, not a roster. No names, faces shown as influencers, handles or follower counts. The report's figures and the press release stay marked "Example".
- **Print & Gifts:** the stand and gift photos marked "Our work" are real files in `public/images/work/`. The printing, packaging and ordering frames are drawn or mood pictures marked "Example".

## Done means

- `npx tsc --noEmit`, `npm run lint`, `npm run format:check`, `npm test` and `npm run build` all pass. Your page is static in both languages, and the slugs not built yet still return 404.
- The page matches the prototype at 1440 and 390, AR and EN, side by side. Also check 1024 and 768.
- Events is unchanged at 1440 and 390, AR and EN, if you touched any shared specialty file.
- Checked with real wheel and touch scroll: the held frames, the footer (never clipped), and the menu links to every service on the page.
- A keyboard pass and a reduced-motion pass.
- `npm run format`, then `simplify`, on your changes.
- One fresh-subagent design review and one WCAG 2.2 AA review, with High and Medium findings fixed.
- Full-page screenshots at 1440, 1024, 768 and 390, AR and EN, in `docs/review/phase6/<slug>-{ar,en}-{w}.png`.
- Small commits. Decisions carry on from the last number in `docs/DECISIONS.md`, and open questions from the last one in `docs/OPEN_QUESTIONS.md`.
- `docs/HANDOFF.md` is current, and the README's "Pages built so far" table has the page.
- The report, one screen in English, in `docs/review/phase6-<slug>-report.md`: what was built, decisions, differences from the prototype and why, open questions, and anything the next page should reuse.

Stop the servers you started, then stop and report. Don't start the next page: each one gets its own session after the lead's review.
