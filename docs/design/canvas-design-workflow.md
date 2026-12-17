# Page design workflow (canvas first, then code)

This is the agreed sequence for designing any page in this project, and the template for later projects. Each step ends with a visible output before the next one starts.

## 1. Brief and sources (before any design)

- Write the page's goal in one line, and the one action we want the visitor to take.
- Gather the real content only:
  - the client's profile (`docs/content/profile-copy.md` from `docs/brand/company-profile-2026.pdf`);
  - the copy already approved in `src/messages/{ar,en}.json` and `src/content/`;
  - the decisions in `docs/DECISIONS.md`.
- Anything missing (numbers, names, consent) becomes a clear placeholder marked «مؤقت» / "Placeholder", and goes into `docs/OPEN_QUESTIONS.md`. Never invent it.

## 2. Section plan

- Plan the page as one story, not separate blocks. Each section answers one question and fits one screen.
- Set the order, the purpose of each section, and the one motion moment (3D or animation) that is the page's signature. Everything else stays quiet.

## 3. Design on the canvas

- **Boards:**
  - Arabic desktop at 1440 first.
  - English as a professional rewrite, not a literal translation.
  - Then mobile at 390 in both languages.
- **Copy:** Arabic in Gulf/Emirati tone, with no Egyptian wording.
- **Fixed rules:**
  - the brand palette;
  - Alexandria for Arabic, Montserrat for English;
  - text at least 16px, labels at least 14px;
  - RTL mirroring;
  - no neon, glitch or pixel effects;
  - nothing static;
  - reduced motion shows the final state.
- **Generators:** keep the board generators as scripts, so a change in copy reaches all four boards (AR, EN, desktop, mobile) in one run.

## 4. Local check (one batched round)

- Render every board with Playwright at its real width, and run the board's script to test the interactions: open, hover, close, keyboard.
- Fix everything the round shows in one batch, then confirm once more.

## 5. Publish

- Before publishing, check the live version on the canvas. If it changed, compare the files (sha256) and merge, never overwrite someone's edit.
- Publish with a short label.

## 6. Record

- Log each judgment call in `docs/DECISIONS.md` (D-number, date, reason) and save previews in `docs/review/`.
- List what is pending from the client (Rand) in the report.

## 7. Report and approval

- Send a short report in Arabic, with images, what is pending, and one question.
- The owner approves on the canvas before any code.

## 8. Build spec, then code

- Write one spec per page in `docs/design/` covering:
  - the content source in en/ar;
  - the layout at 1440 and 390;
  - the motion in GSAP/Motion terms;
  - the link targets;
  - reduced motion.
- Then build in Next.js from the spec, following CLAUDE.md.
