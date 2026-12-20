# Phase 2 follow-up: answers to open questions 34–41, then finish Home

The lead's answers to open questions 34–41 are below. Log each one in `docs/DECISIONS.md` (D223 onward) and close it in `docs/OPEN_QUESTIONS.md`. Stay on `build/foundation`. Don't start About yet.

- **34 – the case-study link:** keep `/work` for now. Add a `// TODO` that points to the future case-study page.
- **35 – Kuwait and Bahrain on the phone map:** separate them. Nudge the two labels (or their pins) apart until both read cleanly at 390, in AR and EN. Leave the rest of the map as it is.
- **36 – Home between 768 and 1238px: option C.**
  - The desktop layout starts at 1024px. Keep the larger text: never let body text drop below 13px or headings below their phone sizes.
  - Fix each section that breaks at 1024–1238, using small per-section adjustments (column gaps, image widths, wrapping, line clamps). Don't change the 1440 look.
  - Below 1024, Home uses the phone layout. Centre the content in a sensible max width so tablets don't look stretched.
  - Check 1024, 1180, 1280 and 1440, plus 768 and 390, in AR and EN.
- **37 – hero index links:** darken them to pass AA. Use a brand colour (Cocoa) and keep the same size.
- **38 – film heading:** add a soft, low-opacity espresso gradient behind the heading area only, so the text passes AA over the video. It is not a full overlay, and the rest of the frame stays as it is.
- **39 – looping media:** add a small, quiet pause/play button for each autoplaying or looping video. It is keyboard reachable and labelled in AR and EN, and it uses the brand style (WCAG 2.2.2).
- **40 – the first paragraph of the phone about section:** match the prototype's size. Adjust its colour only as much as AA requires.
- **41 – "Explore the services" on the phone hero:** make it a real link to `#specialties`.
- **The scrollers:** once 36 is done, make the phone reels and case-study post scrollers keyboard reachable only when they actually overflow (`tabindex="0"`, a label and a visible focus ring). No extra Tab stop on desktop.

Then run `simplify` once over these changes. Run tsc, lint, the tests and the build. Refresh the screenshots in `docs/review/phase2/` (add 1024 and 768) and update the report and `docs/HANDOFF.md`. Stop and report.

Keep the markets-map server-component refactor for Phase 3 (About).
