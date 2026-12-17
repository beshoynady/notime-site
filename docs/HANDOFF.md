# Handoff

- **Project:** new Next.js build of the canvas design. Started 2026-12-17 at `E:\NO Time\notime-site`.
- **Branch:** `build/setup`. `main` holds only the create-next-app commit.
- **Done:**
  - Next.js 16.4.5 app created (TypeScript, Tailwind 4, App Router, `src/`, ESLint).
  - Copied from the old project:
    - media: `public/images`, `public/fonts`
    - raw downloads and the design copy: `assets-inbox/`, gitignored
    - docs: brief, decisions, checklist, open questions, brand, content, design
    - old copy and content data for reuse: `docs/reference/old-copy/`
- **Old project:** `E:\NO Time\notime-website`, reference only. Its build session ("Build the canvas design in Next.js") was asked to stop and commit; its branch `claude/canvas-rebuild-aa639d` has the Task 1–2 work (header, mega menu, footer, WhatsApp sheet), which can be read for ideas.
- **Next:**
  1. Agree on the build plan: stack, folder structure, page order.
  2. Add the libraries: next-intl, gsap + @gsap/react, motion, lenis.
  3. Set up the tokens and fonts.
  4. Build the layout chrome, then Home, then the other pages from the prototype.

## Reusable logic in the old repo (read, don't copy blindly)

The old build stopped after Task 4 (branch `claude/canvas-rebuild-aa639d`, commit 0ac5a0d, in `E:\NO Time\notime-website`). Worth reading for the form behaviour in D221–D222:
- `whatsapp-message.ts`, `quote-brief.ts`, `lead-source.ts`, `links-boot.ts`, with their tests
- the /contact quote brief
- `specialties.ts`
- the Task 1–2 header, menus, footer and WhatsApp sheet

Read them with `git -C "E:/NO Time/notime-website" show claude/canvas-rebuild-aa639d:<path>`.
