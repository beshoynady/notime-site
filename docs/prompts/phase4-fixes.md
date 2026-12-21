# Phase 4 follow-up: the lead's answers, then close Contact

You are the same lead frontend engineer as in Phases 1–4. Continue on branch `build/foundation` in `E:\NO Time\notime-site`. Never commit to `main`, never push, and never create a GitHub repo.

**Another session works in parallel.** It is building Events (Phase 5) in `E:\NO Time\notime-site-events` on `build/events`. Don't touch that folder or that branch, and don't merge it.

The lead reviewed the Phase 4 report, the commits up to `72fa735` and the screenshots in `docs/review/phase4/`. **Contact is approved**, apart from the items below. Log each decision in the Contact range (D254–D259).

## The answers

- **OQ 44, the tile lines: keep the board's clamp at 1440.** Between 1024 and 1248px, let the tiles grow so that no line is cut there that isn't also cut at 1440. That's the D225 rule: let it grow, and don't change 1440. Phones stay as D248 has them. Close OQ 44.
- **The test number (owner): it stays in `src/config/contact.ts` for now (D253).** Add a "Before the first push" note to `docs/HANDOFF.md`: the owner's personal test number is in the code, in `DECISIONS.md`, in the Phase 4 report and in `HANDOFF.md`, from commit `61bbe03` on, so ask the owner whether to clean it out of the history before the repo is created. Don't rewrite any history now.
- **The simplify proposals (owner): only the two tokens.**
  - Add a shared minimum text size and a shared error colour as tokens in `src/app/globals.css`, then use them wherever the same value is repeated today. Nothing may change visually: check Home, About and Contact at 1440 and 390, AR and EN, before and after.
  - The shared page CSS file isn't approved. Leave the page CSS files as they are.
  - Log this as one decision.

## One more fix from the lead's review

- **The footer email breaks inside the domain on phones:** at 390 in Arabic it reads "info@notimehub.co" with "m" on the next line. Allow a break only before the `@` (with a `<wbr>`), never inside the address. Keep the fix that stops sideways scroll at 320.

## Then close

1. Run `npm run format`, then `simplify` on this round's changes.
2. Run `npx tsc --noEmit`, `npm run lint`, `npm run format:check`, `npm test` and `npm run build`. Every locale route must stay static.
3. Refresh the screenshots that changed: `docs/review/phase4/` at 1024 (step 1, AR and EN), and the footer at 390.
4. Update `docs/HANDOFF.md` and the Phase 4 report with a short "Follow-up" section.

Small commits. Then stop and report. Don't start any specialty page: Events is being built in the other worktree.
