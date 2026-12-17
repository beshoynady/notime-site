# Phase 1 prompt: the plan, the foundation and the site chrome

You are the lead frontend engineer and you own design fidelity for the NO TIME website rebuild. Work in this repo on a new branch `build/foundation`, cut from `build/setup`. Never commit to `main`, never push, and never create a GitHub repo.

## Read first, and only what you need

- `CLAUDE.md`: the project rules. They are binding, especially "The design is frozen" and "Code style".
- `docs/HANDOFF.md`
- `docs/design/build/README.md`: the build brief.
- The newest decisions, D201 to D222, at the end of `docs/DECISIONS.md`.
- The prototype pages in `assets-inbox/canvas-2026-12-16/prototype/`, opened in the browser. Serve them with `python -m http.server` bound to 127.0.0.1, and stop the server when you're done.

The old repo's form logic and chrome are listed in `docs/HANDOFF.md`. Read them for behaviour, but write fresh, simpler code.

## Roles and models (the owner asked for this split)

- **Planning:** dispatch one `Plan` agent with `model: "fable"` and a tight brief. It writes the build plan to `docs/superpowers/plans/2026-12-17-notime-site-build.md`. The plan covers:
  - the stack and the folder structure;
  - the token and i18n setup;
  - the reusable UI kit;
  - the page order: Home, About, Contact, the six specialty pages, Work (a placeholder until Rand's material), legal and 404. Products stays hidden (D217).

  Then you review the plan against the prototype and fix it.
- **Building:** you build, on Opus. Use subagents only for pieces that are truly independent and touch different files. Give each one a tight brief, then integrate the results yourself. Do small things directly, because tokens matter.

## Skills

- `frontend-design`, `impeccable`, `ui-ux-pro-max`
- `vercel-composition-patterns`
- `tailwind-v4-shadcn`, for Tailwind 4 theming only (there is no dark mode)
- `gsap-react`, `gsap-scrolltrigger`, `framer-motion-animator`
- `next-best-practices`
- `simplify`, after each chunk of work

You may install any other useful skill globally with `npx skills add <pkg> -g -y`, after checking it with `find-skills`. Never install a skill into the repo.

## Scope (stop after this)

1. **The plan**, as above. Commit it.
2. **Foundation:**
   - Dependencies: next-intl, gsap and @gsap/react, motion, lenis, clsx and tailwind-merge. Add nothing else unless needed.
   - next-intl routing for `/en` and `/ar`, with `dir="rtl"` for Arabic.
   - Brand tokens in Tailwind 4 `@theme`: the 5 colours, light grounds only, and the type scale.
   - Fonts with `next/font`: Montserrat for English, Alexandria for Arabic.
   - `src/config/contact.ts`: the email, WhatsApp, Instagram and Facebook, with values from the old copy. Mark the WhatsApp number and the phone `// TODO: replace placeholder`.
   - The messages files: reuse `docs/reference/old-copy/messages`, updated to eight markets (D219).
   - Motion: a Lenis provider synced with ScrollTrigger, plugins registered once, and reduced motion honoured.
3. **A small UI kit** in `src/components/ui/`: a button or link, a section shell and the decorative patterns. Each component is small, typed and has a short English comment.
4. **The site chrome from the prototype**, in `src/components/layout/`:
   - the header;
   - the mega menu (desktop) and the mobile menu;
   - the footer, with the Instagram and Facebook icons (D218) and no Products link (D217);
   - the WhatsApp floating button and its sheet, which builds the message and opens `wa.me` (D221);
   - animated page transitions.
5. **A bare Home route** that renders the chrome around a TODO placeholder, so the chrome can be checked.

## Done means

- `npx tsc --noEmit` and `npm run lint` are clean, and `npm run build` passes.
- The chrome matches the prototype at 1440 and 390, in Arabic and English. Save four screenshots to `docs/review/phase1/`.
- vitest covers only the pure logic: the WhatsApp message builder and any locale helpers.
- Commits are small, one per step, and `docs/HANDOFF.md` is updated.

## Final report

Write a report of one screen, in English, to `docs/review/phase1-report.md`. It covers:

- what was built, with file paths;
- the decisions you made, one line each with the reason;
- anything that differs from the prototype, and why;
- open questions;
- the next phase you'd propose.

Don't start Phase 2.
