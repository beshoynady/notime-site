# NO TIME Creative House — Website (new build)

Permanent rules for every session on this project. Read this file in full before doing anything.

@AGENTS.md

This is a **fresh Next.js 16 project** (started 2026-12-17). It builds the approved canvas design from scratch. The old project at `E:\NO Time\notime-website` is a reference only: don't copy its components. Its copy (texts) and content data are kept in `docs/reference/old-copy/` for reuse.

Before using any Next.js API, read the matching guide in `node_modules/next/dist/docs/` (see AGENTS.md).

## Where the design lives

- **Source of truth:** the interactive prototype and the canvas boards, copied locally in `assets-inbox/canvas-2026-12-16/{prototype,boards}`. Live versions:
  - Prototype: https://claude.ai/artifact/5uWANdYt5RsqkRvY9Rp6DL
  - Canvas: https://claude.ai/artifact/QdCdYfAkSvRdf6UepLXLYM
- **Build brief:** [docs/design/build/README.md](docs/design/build/README.md).
- **Decisions:** [docs/DECISIONS.md](docs/DECISIONS.md) (D1–D314). Latest ones that shape the build:
  - D201: light grounds only.
  - D213: frontend only.
  - D217: Products hidden.
  - D218: Instagram and Facebook links.
  - D219: eight markets and the Home map.
  - D243: the About hero's 3D NO TIME logo in the brand file's colours (no copper; replaces D220).
  - D225: Home uses the desktop board from 1024px and the phone layout below it.
  - D248: the quote brief: inline errors with focus on the first one, and one row list (`quoteRows`) for the preview and the sent message.
  - D263: one specialty page template; each page is data in `src/content/specialty-pages/<slug>.ts` and copy in `src/messages/<locale>/specialties/<slug>.json`, plus any frame or film kind its board needs, in its own `pages/<slug>` module, which only the page's own route imports (D277, D279).
- **Other docs:**
  - Spec: [docs/PROJECT_BRIEF.md](docs/PROJECT_BRIEF.md)
  - Open items: [docs/OPEN_QUESTIONS.md](docs/OPEN_QUESTIONS.md)
  - Client material still needed: [docs/CONTENT_CHECKLIST.md](docs/CONTENT_CHECKLIST.md)
  - Approved copy: `docs/content/`
- Build what the prototype shows. Where the prototype and an old doc disagree, the prototype and the newest decision win.

## Workflow

- Plan first (`superpowers:brainstorming`, then `superpowers:writing-plans`), then build page by page. Finish one page before starting the next.
- Before building a component, use `frontend-design` and `impeccable`. Review each finished page against the prototype at 1440 and 390, AR and EN.
- Use TDD only for pure logic: scroll math, the WhatsApp message builder, validation, data transforms.
- Run one build session at a time. Commit after each step and keep `docs/HANDOFF.md` current (branch, last commit, step, next action).
- `main` is the only branch (owner, 2026-12-22). Commit to it in small steps, don't start other branches unless the owner asks, and don't push without the owner's OK: a push rebuilds the test site on Vercel.
- If something is ambiguous or needs client material, add it to `docs/OPEN_QUESTIONS.md` instead of guessing.

## The design is frozen (owner, 2026-12-17)

The canvas and prototype are approved and final. Build them exactly as they are. Don't redesign, drop or "improve" anything visible without the owner's OK. If something can't be built as designed, stop and ask.

## Code style (owner, 2026-12-17)

- Keep the code simple and readable, as a careful human would write it. Run the `simplify` skill after each chunk of work.
- Anything used more than once becomes its own small component in `src/components/ui/`, and pages use those components.
- Give every function, component and hook a short plain-English comment saying what it does and why. Keep comments brief and explain the code itself, not git history.
- Keep `README.md` and `docs/` professional and current, with screenshots of the design. Screenshots the README shows go in `docs/screenshots/`. New files in `docs/review/`, `docs/prompts/` and `docs/superpowers/` stay on this computer (owner, 2026-12-22): they are gitignored, so don't force-add them.
- GitHub: the project gets its own new repo. Creating it and pushing to it waits for the owner's OK (public or private) at that time.

## Frontend only (D213)

There is no backend: no server actions, no route handlers that receive data, no mailer, no Turnstile and no database. Forms build a WhatsApp message and open `wa.me`. Email stays a plain mailto link.

## Content rules

- Use the real client copy from the brand PDF and `docs/content/`. Site Arabic is Gulf Arabic in the plural, written natively. English is its own professional text. Follow [docs/content/copy-style.md](docs/content/copy-style.md): NO TIME's own voice, never a literal translation (owner, 2026-12-22).
- **Never invent claims:** no made-up years, project counts, ratings, awards, client logos or testimonials. No pricing. No comparison with other agencies.
- **PR & influencer campaigns are a service, not a roster (D178).** No influencer names, photos, handles, follower counts or talent lists.
- Mark every placeholder with `// TODO: replace placeholder` (or `{/* TODO: replace placeholder */}` in JSX). It must be obvious and never look like a real claim.
- **No "Example" label (owner, 2026-12-23):** illustrative pictures and screens carry no «مثال» / "Example" pill. So nothing reads as a false claim, they show no made-up results (no follower, view, sales, visit or order figures, no growth percentages; show movement instead), and «من عملنا» / "Our work" goes only on real work. Neutral interface content (a date, a seat count, a product name) may stay. Keep "Preview" on product concept screens.

## Images

- AI images are allowed only as mood imagery, stored in `public/images/ai/`. Never put an AI label on any image (D106).
- **No AI or stock photo on Work cards, case studies, or anything shown as a real NO TIME project.** Those use only real photos (`public/images/work/`) or drawings made in code.
- Every temporary image slot is listed in `docs/content/temporary-images.md`.
- Raw downloads (stock, Drive, Flow clips) are in `assets-inbox/`, which is gitignored. Move a file into `public/` only when it is used.

## Animation

- **GSAP** (ScrollTrigger, SplitText via `@gsap/react` `useGSAP`) owns everything scroll-driven. **Motion** owns hover, tap and layout micro-interactions. Never animate one element with both. **Lenis** handles smooth scroll and stays in sync with ScrollTrigger.
- No traditional stacked sections: sections overlap and hand over as one story, and page changes are animated.
- Nothing static, but no neon and no glitch.
- Respect `prefers-reduced-motion`: show the final state with no movement. On touch devices, cursor effects become scroll-driven.

## RTL / i18n

- Locales: `en` (default, `/en`) and `ar` (`/ar`, `dir="rtl"`), with next-intl.
- Use only logical Tailwind properties (`ms-/me-/ps-/pe-/start-/end-/text-start/text-end/border-s/border-e/rounded-s/rounded-e`).
- Marquees and horizontal scroll reverse in Arabic. Directional icons flip.
- All user-facing strings live in the messages, or in the localized fields of `src/content/` for the short shared lists (specialty and service names, markets, the Home data).
- The messages are a folder per language, `src/messages/en/` and `src/messages/ar/`, with the same files in both (D277): one per page (`home.json`, `about.json`, `contact.json`, …), `layout.json` for the chrome, `common.json` for what several pages share, `specialties/<slug>.json` for each specialty page plus `specialties/shared.json`, and `legacy.json` for old keys nothing uses. A page's file that grows too long splits by section into a folder named after the page. Each folder's `index.ts` lists and joins its files; add a new file there in both languages. A key set by two files is an error.

## Centralized config

- Contact info, socials and the WhatsApp number live in one file: `src/config/contact.ts`.
- Services, work and products live in data files in `src/content/`, one template per content type. Keep the data layer CMS-ready.
- Secrets come from env vars (`.env.example`). Never commit other `.env*` files.

## Brand

| Token | Hex |
|---|---|
| Deep Espresso | `#2E2017` |
| Cocoa Brown | `#634731` |
| Warm Taupe | `#BB9A79` |
| Champagne Beige | `#EAD4AB` |
| Vanilla Ivory | `#F5E9D3` |

- Fonts: Montserrat (EN), Alexandria (AR).
- **Light grounds only (D201):** sections sit on Ivory or Champagne. Espresso and Cocoa are for text, lines and buttons, never a section background.
- The logo, flat or in 3D, uses only the brand file's own colours, as in the company profile (D243). No copper.

## Every picture and section fits the screen (owner, 2026-12-22, D290)

- **Every picture is seen whole** at one scroll position on any screen: a photo, video or drawn frame with its caption, pills and buttons, in the height left under the header when it shows. Below 1024px it is capped to the visible height minus the header and the bottom bar.
- **A section is one screen high** and fills a taller screen with its content balanced (the board's box in the middle). A section with more content than one screen is made of screens (a services story: one service per screen). The contact form, a FAQ or a long phone list may be taller; their pictures still fit.
- **How:** the board units in `globals.css` (`--u` limited by the height too, `--uw` for frames and gutters, `--t` and `--tx` for text), `min-height` rather than `height`, and `svh`. Keep each picture's shape (smaller, not cropped more). 1440×900 is the board's own size and looks as drawn.
- **Prove it:** run `node scripts/check-fit.mjs` on every new or changed page; it must list no picture.

## Performance

- Use `next/image` everywhere (AVIF/WebP, lazy except the hero).
- Load video only when it is in view.
- The LCP is always text, with no layout shift.
- Target Lighthouse 90+ on mobile.
- Server components are the default. Heavy animation code loads client-side only.

## Skills

Install skills and plugins globally (user scope, `npx skills add <pkg> -g -y`). Never install them into this repo.

## Commands

- `npm run dev`: development server
- `npm run build`: production build
- `npm run lint`: ESLint
