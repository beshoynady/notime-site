# Phase 6 prompt: every picture and section fits the screen

You are the same lead frontend engineer as in Phases 1–6. Work in `E:\NO Time\notime-site` on `main`, the only branch (owner, 2026-12-22), and don't push.

This session comes **before** the next specialty page, because it changes the shared layout every page uses. Build no new page here.

## The owner's rule (2026-12-22, an approved visible change)

The owner keeps meeting pictures whose lower part is below the screen, so they have to scroll to see the rest and lose the top. From now on, on any screen, whatever its height:

1. **Every picture is seen whole.** A photo, a video or a drawn frame, with the caption, pills and buttons on it, fits in the visible height at one scroll position. If the header is showing there, it fits in the height left under the header.
2. **A section is one screen high.** Its content fits in that screen. On a taller screen, the section still fills it, with its content balanced in the space.
3. **A section with more content than one screen is made of screens.** In a specialty page's services story, each service is one screen. The contact form, a FAQ or a long phone list may be taller, but rule 1 still holds for every picture in it.

The next section may peek in at the bottom where a section is shorter by design (the footer, a closing call). Pure background texture, such as the contour lines and dune edges, may run past the screen.

## Why it happens

The desktop boards scale by width only: `--u` and `--t` in `globals.css` come from `100cqw / 1440`. So a section drawn 900 high stays 900 high on a screen that shows 730. Measured on the production build (EN), section heights in px:

| Page | Screen 1536×730 | Screen 1366×641 |
|---|---|---|
| Home: hero (plus the 80px header) | 820 | 769 |
| Home: the nine sections after the hero | 900 each | 844 each |
| Home: showcase photos | 666 | 624 |
| Home: the film | 900 | 844 |
| About: hero, story, ring, map | 819, 860, 1101, 820 | 768, 807, 1032, 769 |
| Contact: hero with the brief | 1241 | 1196 |
| Events and Marketing: hero | 819 | 768 |

## How to approach it

Read `CLAUDE.md`, `docs/HANDOFF.md`, D225, D228, D254 and D260–D288, then plan before you edit.

- **Solve it once, in the shared units,** not picture by picture. The likely fix is to let the visible height limit the unit too, for example `--u: min(1px, 100cqw / 1440, 100svh / 900)`, so a 900 board becomes exactly one screen. Test that idea before you commit to it. Check what a smaller `--u` leaves at the sides on a wide, short screen: the site must still use its width and not look like a small page in the middle.
- **Text stays readable.** `--text-min` (13px) and the `--t` floor stay. Where text no longer fits, use the free width, tighten gaps or make the picture smaller. Never clip text, and never hide content the design shows.
- **Use `min-height`, not a fixed `height`, for sections,** so browser zoom and text spacing can still grow them (WCAG 1.4.4, 1.4.10, 1.4.12).
- **Use `svh`,** so phone browser bars don't cut a picture. Below 1024px, a picture is capped to the visible height minus the header and the bottom bar when they show.
- **Keep each picture's shape.** Make it smaller; don't crop more of it to fit.
- **The motion follows.** Check every pinned, sticky and scroll-driven part (the showcase, the services story, About's story and ring) after the change, and after a resize.
- At 1440×900 the pages should look as they do now. That is the board's own size.

If a section can't meet the rule without changing its design (About's ring at 1101 may be one), build the closest version, and log an open question with a screenshot.

## Start with the Home hero (owner, 2026-12-22)

The owner saw this one first on the deployed site: on opening Home, the pictures at the side run below the screen. They asked to **move the pictures up and make the gap above them smaller**.

At 1366×641 the collage runs from 150 to 702, so 61px of it is hidden, and the row of specialty names under it (780 to 824) isn't on the screen at all. The gap between the header and the collage is 69px.

- Move the collage up with a clearly smaller gap under the header. Then size it so the large picture, the three small ones and all their labels are seen whole.
- The row of specialty names belongs to this first screen too.
- Check all six specialties as the pictures change, not only the first, in EN and AR.
- Send the owner this screen before you go on to the other sections.

## Then the specialty pages' first screen (owner, 2026-12-22)

The owner reported the same fault on Events & Hospitality: a gap above the film, its lower part below the screen, and a section that doesn't match the screen's height even after scrolling.

At 1366×641 the section is 768px high under an 81px header. The film runs from 184 to 747, so 106px of it is hidden, with a 103px gap above it.

- The header and this section together fill exactly one screen, on any screen height.
- Use a smaller gap above the film, and size the film so all of it shows, with its caption and buttons. The title, the text and both buttons beside it show too.
- It is the shared template, so fix it once and check Events and Marketing, EN and AR.
- Send the owner this screen together with the Home hero.

## Marketing fixes

If the owner's starting message approves them, do "Marketing fixes" from `docs/prompts/phase6.md` here, in their own commit.

## Prove it

Write one check script and keep it in the repo, at `scripts/check-fit.mjs`, with a line in the README. It needs a browser driver: use the one already on the machine, and ask before you add a dependency. For every built page in EN and AR, it scrolls through the page and lists each picture that is never fully visible at any scroll position, and each section taller than the screen. Later pages run it too.

Screens to check, visible area in px: 1280×600, 1366×641, 1440×900, 1536×730, 1920×950, 2560×1300, 1024×768, 768×1024, 390×664, 360×560.

## Done means

- The script finds no picture that can't be seen whole. Any section still taller than the screen is listed in the report with its reason.
- `npx tsc --noEmit`, `npm run lint`, `npm run format:check`, `npm test` and `npm run build` all pass.
- Real wheel and touch scroll, a keyboard pass, reduced motion and 200% zoom are checked on every built page.
- `npm run format`, then `simplify`, on your changes.
- One fresh-subagent design review against the 1440×900 look, with High and Medium findings fixed.
- One-screen shots (not full-page) of each section at 1366×641, 1536×730 and 390×664, EN and AR, in `docs/review/phase6-fit/`.
- The rule is in `CLAUDE.md`, logged in `docs/DECISIONS.md`, and in "Adding the next specialty page" in `docs/HANDOFF.md`.
- A one-screen report in English, in `docs/review/phase6-fit-report.md`: what changed, before and after heights, exceptions and open questions.

First, start the dev server and give the owner the links. Stop the servers you started at the end, then stop and report.
