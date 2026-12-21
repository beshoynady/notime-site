# Phase 4 prompt: the Contact page

You are the same lead frontend engineer as in Phases 1–3. Continue on branch `build/foundation`. Never commit to `main`, never push, and never create a GitHub repo.

The lead reviewed the Phase 3 report and the screenshots in `docs/review/phase3/`. **About is approved**, together with the owner changes D242–D244.

## Read first, and only what you need

- `CLAUDE.md`, `docs/HANDOFF.md` and `docs/review/phase3-report.md`
- The Contact item (step 4) and §7 (pure logic) of `docs/superpowers/plans/2026-12-17-notime-site-build.md`
- D211, D213, D221 and D222 in `docs/DECISIONS.md`. D222 settles most of the questions on this page. Follow it.
- The prototype Contact files in `assets-inbox/canvas-2026-12-16/prototype/`: `contact.html` (AR desktop), `contact-en.html`, `m-contact.html` and `m-contact-en.html`. Serve them with `python -m http.server` on 127.0.0.1, compare side by side, and stop the server afterwards.
- The old repo's logic, as a reference only (see the end of `docs/HANDOFF.md`): `src/lib/quote-brief.ts`, `src/lib/lead-source.ts` and their tests on branch `claude/canvas-rebuild-aa639d`. Reuse the ideas and the test cases. Don't copy its components.

## The lead's answers to open questions

Log each answer as a decision (D245 onward).

- **OQ 28, budget: closed.** D211 already decided it: the brief doesn't ask for a budget. The FAQ's "a budget range if you have one" stays as the prototype has it.
- **OQ 33, the taupe "Services" label in the phone menu: darken it only as far as AA needs.** That's the same rule as D233. Log the new value.
- **OQ 26, the WhatsApp number: still open.** Build the preview state as D221 and D222 describe. The number comes only from `src/config/contact.ts`. Where the number would show, use the «رقم مؤقت» / "Temporary number" tag.

## Step 1: the pure logic, tests first

Put it in `src/lib/` and write the tests before the code (TDD, plan §7):

- `parseNeed(search)`:
  - It takes `?need=` with a specialty slug or `whole`.
  - The old `?category=` and `?service=` links still preselect their tile.
  - Anything else is ignored and never echoed (D222.1).
- `validateBrief(brief)`:
  - Step 1 needs at least one service.
  - Step 2 needs a start choice.
  - Step 3 needs a name and a valid WhatsApp number. Accept Arabic-Indic digits through `normalizeDigits`.
  - Email is optional. When it's given, it must look like an email.
  - It returns one localized error key per field.
- `buildQuoteMessage(brief, labels, channel?)`:
  - The message is exactly what the live preview shows: a greeting, one "label: value" line per filled field, and «وصلتكم من …» / "I found you through …" when there is a channel (D222.6).
  - It builds on `buildMessage` in `whatsapp.ts`.
- `leadChannel(search, referrer)`:
  - It checks the site's own keys only, and ignores inherited ones (D221.7).
  - Store the channel once per visit in a small client capture in the layout, then read it at send time. Only the channel name ever leaves the device, inside the message.

Commit this step on its own.

## Step 2: build the Contact page, exactly as the prototype shows

Each section is its own small component under `src/components/sections/contact/`.

1. **Hero:** the label, the heading, the lead, and the three-step progress.
2. **The three-step brief (D211, D222):**
   - **Services:** the six tiles plus "The whole project", as native checkboxes, preselected from `?need=`.
   - **The project:** the start choice as native radios, plus place and details (both optional).
   - **Your details:** name, company (optional), WhatsApp number, email (optional), and the privacy line with its link.
   - Back, Next, and "Send on WhatsApp". Show errors inline, linked with `aria-describedby`. When a step fails, move focus to its first error.
3. **The live preview** beside the form on desktop (where the prototype puts it on phones): "Your message, as we'll receive it". It isn't an aria-live region (D222.5).
4. **The sent state:** "Your message is ready on WhatsApp.", copy the message, and send another request.
   - While there's no number: no "Open WhatsApp again" button, the sheet's approved note, and the «رقم مؤقت» tag (D222.3, D222.4).
   - The sent state takes focus and is announced.
5. **"Or reach us directly":** email as a plain mailto, WhatsApp from `contact.ts` with the tag while it's empty, and "Based in Dubai".
6. **"What happens after you send it":** the three steps.
7. **FAQ:** the five questions as an accessible disclosure (button, `aria-expanded`, keyboard). Reuse a shared `ui/` piece if the specialty pages will need it too, and they will.

Rules for the build:

- **No site bottom bar on Contact** (plan §8). The phone brief's own bar (`q-bar`) stays as the prototype shows it.
- **Frontend only (D213):** no server action, no route handler, no fetch. Sending opens `wa.me` through `waHref`, in a new tab.
- **Breakpoints, as on Home and About (D225):** the desktop board from 1024px, the phone layout below it in a centred column. Text never goes under 13px.
- **Accessibility:**
  - Every field has a real label.
  - `autocomplete` on name, tel and email, and `inputmode="tel"` on the number.
  - AA contrast; darken only as AA needs, and log it.
  - Focus rings everywhere.
  - Any loop gets D244's `LoopToggle`.
- **Fill-or-hide:** no invented claims. "We reply within one working day" is approved prototype copy, so keep it.
- **The LCP is the hero heading.** No layout shift when steps change or errors show.
- **Code:**
  - Copy goes in the messages files, in AR and EN.
  - Shared pieces go to `src/components/ui/`.
  - A short English comment on every component, function and hook.
  - Run Prettier and then `simplify` after the page.
- **Metadata:** a localized title and description for `/en/contact` and `/ar/contact`, as About has.
- If anything in the prototype can't be built as designed, stop and add it to `docs/OPEN_QUESTIONS.md`. Don't redesign.

## Working style

- Do small things directly. Use subagents only for independent pieces that touch different files, each with a tight brief, then integrate their work yourself.
- Run `simplify` once after the page is complete.

## Done means

- `npx tsc --noEmit`, `npm run lint`, `npm run format:check`, `npm test` and `npm run build` all pass, and `/en/contact` and `/ar/contact` stay static. `?need=` is read on the client.
- Contact matches the prototype at 1440 and 390, in AR and EN, compared side by side in the browser. Also check 1024 and 768.
- A keyboard pass covers the whole brief: tiles, radios, Back and Next, errors and focus, send, the sent state, and the FAQ.
- A reduced-motion pass.
- The message check:
  - Fill the brief in AR and EN, with and without `?need=`, and with a `utm_source`.
  - The preview, the copied text and the `wa.me` text must match exactly.
  - Set a test number only in a local `.env.local`, which is never committed.
- A fresh-subagent design review and a WCAG 2.2 AA review, with High and Medium findings fixed.
- Full-page screenshots at 1440, 1024, 768 and 390, AR and EN, in `docs/review/phase4/`: each step, plus the sent state at 1440 and 390.
- Small commits, new decisions logged as D245 and up, and `docs/HANDOFF.md` updated.
- The report, one screen in English, in `docs/review/phase4-report.md`. It covers:
  - what was built
  - the decisions, one line each
  - the differences from the prototype, and why
  - open questions
  - the next phase

Stop after Contact. Don't start the specialty pages.
