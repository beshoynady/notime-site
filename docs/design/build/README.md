# Build the site from the canvas (2026-12 rebuild)

This brief is for the Claude Code session that builds the approved canvas design in this Next.js app. Read it in full, then `CLAUDE.md`, then the plan: [docs/superpowers/plans/2026-12-16-canvas-rebuild.md](../../superpowers/plans/2026-12-16-canvas-rebuild.md).

The owner approved these designs on the canvas: Home, About, Contact (the quote brief), the six specialty pages, the menus, the footer and the WhatsApp sheet (D183–D213). The pages in `src/` date from November, before the canvas, so this is a rebuild of those pages on the existing app. Keep the parts that still fit: routing, i18n, the content and links layers, config, tests for logic, and the build setup.

**Not redesigned yet:** Work (index and case study), the legal pages and 404. Keep them; give them the new header, footer and light grounds only. Work gets its own design once Rand sends the project material and client consents.

**Products is hidden (D217).** No Products link in the header, the mega menu (drop the «منتجاتنا الرقمية» row), the mobile menu or the footer. Keep the product routes, but leave them out of the sitemap and set noindex until the products are ready.

## Sources of truth, in this order

1. **The prototype pages.**
   - Local copy: `E:\NO Time\notime-website\assets-inbox\canvas-2026-12-16\prototype\`. Open them in the browser pane with `file:///`.
   - Live copy: https://claude.ai/artifact/5uWANdYt5RsqkRvY9Rp6DL
   - They hold the exact copy (AR and EN), the CSS values (sizes, colours, spacing, radii, shadows) and the interaction script. Port the look and the behaviour. Never paste their markup: the class names are generated, and the boards use absolute positions.
   - `assets-inbox/` is gitignored. From a worktree, read it by its absolute path.
2. **The canvas boards**, the same designs as editable boards: `...\canvas-2026-12-16\boards\*.dc.html` (board heights are in `canvas.json`).
3. **The decisions:** `docs/DECISIONS.md` D183–D213. Where an older spec disagrees with this brief, this brief wins. That covers `docs/design/home-build-spec.md` (its espresso showcase, film and footer predate D201) and `docs/superpowers/specs/2026-12-14-about-contact-design.md` (its contact form predates D211 and D213).
4. **`CLAUDE.md`** for every code rule.

## Page map

Each route is one responsive page. It must match the 1440 board on desktop and the 390 board on mobile.

| Route | Desktop AR / EN | Mobile AR / EN | Boards |
|---|---|---|---|
| `/` | `index.html` / `en.html` | `m.html` / `m-en.html` | `Home-page*`, `Home*`, `Home-mobile*` |
| `/about` | `about.html` / `about-en.html` | `m-about.html` / `m-about-en.html` | `About*` |
| `/contact` | `contact.html` / `contact-en.html` | `m-contact.html` / `m-contact-en.html` | `Contact*` |
| `/services/events-hospitality` | `events.html` / `events-en.html` | `m-events*.html` | `Events*` |
| `/services/marketing-brand` | `marketing*.html` | `m-marketing*.html` | `Marketing*` |
| `/services/software-digital` | `software*.html` | `m-software*.html` | `Software*` |
| `/services/creative-production` | `visual*.html` | `m-visual*.html` | `Visual*` |
| `/services/production-print-gifts` | `print*.html` | `m-print*.html` | `Print*` |
| `/services/pr-influencers` (new, D214) | `influence*.html` | `m-influence*.html` | `Influence*` |

The mega menu (`.mm`) and the mobile menu (`.mo`) are in every prototype page. They also have their own boards, `Menu-desktop*` and `Menu-mobile*`.

## Rules for this rebuild

These add to `CLAUDE.md` and override older specs.

- **Light grounds only (D201).** Sections sit on Ivory `#F5E9D3` or Champagne `#EAD4AB`. Espresso and Cocoa are for text, lines and buttons, never for a section ground.
- **Frontend only (D213).** No server actions, no route handlers that receive data, no mailer and no Turnstile.
  - Every form builds a WhatsApp message and opens `wa.me` with the number from `src/config/contact.ts`.
  - The number is a placeholder until Rand sends it. While it is missing, show the prototype's preview state (the message plus the «رقم مؤقت» / "Temporary number" tag) instead of opening WhatsApp.
  - "Frontend only" means no backend features. The Next.js app still renders and deploys as usual (i18n routing, metadata, images), and a static export is not required.
- **One footer (D210)**, the WhatsApp ready-message sheet (D212), and the mobile bottom bar (quote + WhatsApp) on every mobile page except `/contact`.
- **One story, not stacked sections** (memory: no traditional sections). Sections overlap through the dune edges, the contour-line layer drifts behind the page, and page changes are animated.
- **Specialty services as one story (D209).** A pinned picture frame: as you scroll, the next service's picture covers the last, the text changes beside it, and a six-stop rail tracks progress.
  - Pin on desktop and mobile when motion is allowed. Under reduced motion, show the services stacked with no pin.
  - The page height must grow with the pinned scroll, so nothing clips the footer. The canvas hit this bug.
- **Copy** comes exactly from the prototype. The Arabic is Gulf Arabic, in the plural. The English is its own text, not a translation.
  - Every string goes in the messages (`src/messages/{en,ar}/`, a file per page, D277) or in the localized fields of `src/content/`.
  - Update the category data in `src/content/categories.ts` to the canvas copy, rather than keeping the November copy.
- **Images.**
  - Copy only the files a page uses from the prototype's `img/` into `public/images/`:
    - `img/flow/*` are Google Flow mood scenes → `public/images/ai/<category>/`;
    - `img/px/*` are stock photos → `public/images/stock/<category>/`;
    - `img/real/*` and `img/work/*` are NO TIME's own photos → `public/images/work/`.
  - Give each file a clear name and list it in `docs/content/temporary-images.md`.
  - Compress large files with `sharp` (keep the long edge ≤ 2400px).
  - Videos go in `public/video/` with a poster, and load only in view.
  - No AI label, no stock or AI image on anything shown as a real project, and «مثال» / "Example" on demo screens and data.
- **Placeholders:** the WhatsApp number, the phone number, and any slot waiting for the client. Mark each in code with `// TODO: replace placeholder`.

## Shared pieces (build first, used by every page)

- **Header.**
  - Desktop: logo, nav, the mega menu (`.mm`: the six specialties with picture and line), the EN/ع switch and the quote button.
  - Mobile: the overlay menu (`.mo`).
  - The header auto-hides on scroll down.
- **Footer (`.nt-foot`, D210).**
  - Dune edge on top.
  - Brand column: light-ground logo, one line, the quote button and the WhatsApp button.
  - The six specialties, with the current page marked by `aria-current`.
  - Company links (Work, Products, About, Contact).
  - Contact: mailto, WhatsApp and Dubai.
  - Bottom row: ©, the legal links, the language switch and "back to top".
- **WhatsApp sheet (`.wa-sh`, D212).**
  - Every WhatsApp link opens it.
  - Topics: the current specialty first, then the six, then "General question".
  - Choosing a topic opens WhatsApp with a one-line message.
  - It is a dialog: focus trap, Esc closes, and focus returns to the link.
  - The message strings live in the messages files.
- **Mobile bottom bar (`.nf-bar`):** the quote button and a WhatsApp icon button. Not on `/contact`.
- **Ground layer:** the contour lines and the dune edges between sections.
- **The pure functions behind the WhatsApp flows**, with unit tests:
  - `buildQuoteMessage(brief, locale)`: brief → the message text;
  - `waHref(number, text)`: returns null when there is no number;
  - the topic message for each specialty.

## Page notes

Only what the prototype doesn't make obvious. Everything else (layout, copy, sizes, timings) is in the prototype.

- **Home** (`index.html`), in order:
  1. hero «ستة تخصصات، يجمعها فريق واحد.»;
  2. about;
  3. the six specialties;
  4. "from the screen to the lens" showcase;
  5. the project journey;
  6. projects;
  7. the UAEAF case study;
  8. reels;
  9. film;
  10. close (markets marquee, reversing in EN);
  11. footer.

  Other rules:
  - Only the first reel autoplays, and every video pauses once it leaves the viewport.
  - Example figures carry «مثال».
  - The trust strip stays hidden until the clients consent (fill-or-hide).
- **About:**
  1. hero with the NO mark (D198);
  2. story;
  3. the 3D ring of the six specialties;
  4. process, with a line that draws itself;
  5. principles;
  6. markets plane with pins;
  7. close.

  Use CSS 3D only, no three.js.
- **Contact, the quote brief (D211):**
  - A three-step card: (1) services as tiles, the six plus "the whole project", with `?need=<slug>` preselecting a tile; (2) the project: when (chips), where, details; (3) your details: name, company, WhatsApp number, email.
  - Beside it, a live preview of the WhatsApp message.
  - Validation: at least one service, a name, and a WhatsApp number of 8 digits or more. Each error clears as you type.
  - Sending opens WhatsApp. The success state offers "open WhatsApp again", "copy the message" and "send another request".
  - Then "what happens after you send" and the FAQ.
  - Every quote button on the site links here, with `need` set on specialty pages.
- **Specialty template** (one template, six data entries):
  1. hero;
  2. "the way";
  3. services as one story (D209);
  4. FAQ;
  5. close;
  6. footer.

  Each page's scenes, kit pictures and code-drawn screens are in its prototype page. Code-drawn interfaces stay in code (CaseVisual-style components), marked «مثال».

## How to work

- **One task at a time, in the plan's order.** Finish, check and commit a task before starting the next.
- **Skills, at each stage:**
  - Before building any component: `frontend-design` (required by `CLAUDE.md`) and `impeccable` (read its craft floor). Use `ui-ux-pro-max:ui-ux-pro-max` for the UI/UX checklist (spacing, states, touch targets).
  - Motion: `gsap-react`, `gsap-scrolltrigger` and `gsap-performance`. For Motion hover and tap: `framer-motion-animator`.
  - Next.js: read `node_modules/next/dist/docs/` first (AGENTS.md), then `next-best-practices` and `vercel:react-best-practices`.
  - Responsive: `impeccable adapt`. Accessibility: `wcag-audit-patterns`.
  - Logic: `superpowers:test-driven-development` for the WhatsApp message builders, validation, links and anchors.
  - Before saying a task is done: `superpowers:verification-before-completion`.
  - At the end: `web-perf`, `nextjs-seo` and `superpowers:requesting-code-review`.
- **Check each page against the prototype** in the browser pane at 1440×900 and 390×844, in AR and EN.
  - Put your page and the prototype page side by side, and list every visible difference.
  - Fix the differences, then save 4 screenshots in `docs/review/build/<page>-{en,ar}-{1440,390}.png`.
- **Fresh review after each page.** Before reporting a page as done, a fresh subagent that didn't build it compares it with the prototype using `design:design-critique` and `design:accessibility-review`. Fix every High and Medium finding.
- **Local checks:** lint, typecheck, and unit tests when logic changed (D82).
  - The old e2e specs that test removed pages or the server forms: update them if the behaviour still exists, otherwise delete them with the code they test.
  - A spec for something not rebuilt yet becomes `test.fixme` with the task number.
- **Commits and reports.**
  - Commit after each task on this session's branch, and update `docs/HANDOFF.md`.
  - Don't push and don't open a PR: the lead session does that with the owner's OK.
  - Then end your turn with a short report in plain Arabic: what's done, the screenshot paths, the check results, and any decision you made (also logged in `DECISIONS.md` and `docs/review/decisions-to-confirm.md`).
  - The lead session reviews and replies before you go on.
- **Owner feedback during the build.**
  - A small fix (spacing, wording, a colour, a timing) goes straight into the code.
  - A change to how a page looks or flows goes back to the canvas first, through the lead session.
- **Stop and ask the lead** for anything irreversible, anything that costs money, new accounts or keys, a security issue, or a change to an approved design.
