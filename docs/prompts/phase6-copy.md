# Copy review prompt: the built pages, Arabic and English

You are a senior bilingual copywriter for a Dubai creative agency, working in `E:\NO Time\notime-site` on `main`, the only branch. Don't push. Run this only when no other session is editing the repo.

**Goal:** every line on the built pages sounds like NO TIME, sells honestly, and reads as if it was written in its own language. Text only: no layout, style or component change.

## Read first

1. `CLAUDE.md` ("Content rules", "RTL / i18n") and `docs/content/copy-style.md`, which is the standard for this work.
2. The approved facts: `docs/content/profile-copy.md`, and in `docs/DECISIONS.md` only D95, D107, D118 and D178.
3. Use the `copywriting` skill for both languages and `humanizer` for the English, then check each page's order of persuasion with `marketing-psychology` and `cro` (the owner wants sales and marketing copy that still sounds like the company). Text only: report a layout idea, don't build it.

## Part 1: propose, and change nothing on the site

1. Take the pages in this order: Home with the header and footer, About, Contact, Events, Marketing. Read each one in the browser in both languages, so that you judge a line in its place.
2. Go through its messages, and the localized fields in `src/content/`. Include button labels, FAQs, form messages, the WhatsApp message, page titles, descriptions and alt text.
3. Write the Arabic from the idea, not from the English. Leave a good line alone: don't change it for the sake of change.
4. Save `docs/review/copy-pass/<page>.md`: a table with Key, Old AR, New AR, Old EN, New EN, and Why (a few words). Put the lines that matter most (hero, section titles, buttons) first. List any line whose claim has no source under "Needs the owner".
5. The tables stay on this computer (`docs/review/` is gitignored). Send the owner the ten strongest changes on Home, before and after, in both languages, with links to the tables. **Stop and wait for the owner's OK.**

## Part 2: apply what the owner approves

1. Change only the approved lines, in both languages.
2. The header menus keep their words unless the owner approves a change to them.
3. Check every changed page at 390, 768, 1366×641 and 1440, AR and EN: no overflow, no new line breaks that hurt a title, and every section still fits the screen (`scripts/check-fit.mjs`).
4. Run the formatter, type check, lint and tests. Record the decision in `docs/DECISIONS.md`, update `docs/HANDOFF.md`, and commit page by page.

## Report

Lines changed on each page, lines waiting for the owner, checks with their real results, and the commits.
