# Phase 5 integration: merge Events into build/foundation

You are the same lead frontend engineer as in Phases 1–5. Work in the main checkout, `E:\NO Time\notime-site`, on `build/foundation`. No other build session may be running. Never commit to `main`, never push, and never create a GitHub repo.

The lead reviewed both phases. **Contact is approved** at `cd098e8` and **Events is approved** at `6139f5e`, with the answers below. The owner gives the go-ahead for this local merge by starting you with this prompt.

## Read first, and only what you need

- `CLAUDE.md` and `docs/HANDOFF.md`
- On `build/events`: `docs/HANDOFF-events.md` and `docs/review/phase5-events-report.md` (read them with `git show build/events:<path>`)

## Step 1: merge

1. Check that both checkouts are clean (`git status` in each). If either isn't, stop and report.
2. Run `git merge --no-ff build/events`. A trial merge shows conflicts only in `docs/DECISIONS.md` and `docs/OPEN_QUESTIONS.md`. Both sides are additions, so keep both, in number order. If any other file conflicts, look at both sides before you resolve it.
3. Fold `docs/HANDOFF-events.md` into `docs/HANDOFF.md` and delete the separate file. Keep the "Before the first push" note.
4. Bring `CLAUDE.md` up to date: the decisions range, and one line each for the specialty template (D263) and the quote brief (D248).
5. Run every check (step 4) once here, before you change any code, so a merge problem isn't mixed up with a later one.

## Step 2: the lead's answers to open questions 50–53

Log them from D273 on and close the questions.

- **50, the pause buttons on the frames: keep them** on the picture's corner, like the video buttons (D228).
- **51, the fifth FAQ answer: use the current name.** "Visual Production" / «الإنتاج المرئي» in place of "Creative Production" / «الإنتاج الإبداعي». Change only the name. Leave the site description in the messages files alone: there, "creative production" isn't the specialty's name.
- **52, the phone header over a held frame: keep it.** It only happens while scrolling up, and the header hides again on the way down.
- **53, the photo stack at 768: size the cards to the frame** (about 85%), as D225 asks of tablets. 390 and 1440 must not change.

## Step 3: the small shared clean-ups

Do these from the "At the merge" list, with no visible change:

- `quoteHref` moves next to `parseNeed` in `src/lib/quote-brief.ts`, with a round-trip test.
- `specialtyFromPath` returns a checked slug.
- One `l()` helper in `src/content/types.ts`.
- One `useNear` hook, and a `ReplayIcon` in `icons.tsx`.
- `specialty.css` uses `--text-min` (D256) where it repeats the 13px floor.

Leave these out:

- The single `.rv` rule in `globals.css`. The owner approved only the two tokens as shared page CSS.
- The shared close section. The three closes differ, and the five remaining pages will use the specialty one anyway.

Then run `npm run format` and `simplify` on this round's changes.

## Step 4: checks

- `npx tsc --noEmit`, `npm run lint`, `npm run format:check`, `npm test` and `npm run build` all pass. Every locale route is static.
- Compare Home, About, Contact and Events with their approved screenshots, at 1440 and 390, AR and EN. The only expected differences are the FAQ name and what is already logged.
- Test the joined path, AR and EN, on desktop and phone:
  - From the Events hero, close and phone bar, "Get a quote" opens Contact with Events already ticked.
  - The mega menu and phone menu links land on the right service, both from another page and from Events itself.
  - The footer email and the pause buttons work on Events.
- Refresh only the screenshots that changed.

## Done means

- Small commits after the merge commit.
- `docs/HANDOFF.md` is current, and the README's "Pages built so far" table includes Events.
- A short "Integration" section in `docs/review/phase5-events-report.md`: conflicts, answers applied, clean-ups, and check results.
- The worktree `E:\NO Time\notime-site-events` and the branch `build/events` stay in place. Remove them only after the owner's OK.

Then stop and report. Don't start the other five specialty pages: their prompt comes after the lead's review.
