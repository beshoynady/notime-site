# Phase 4 report: the Contact page

Branch `build/foundation`, commits `535c6bd` to the commit that adds this report. Nothing pushed. Last updated 2026-12-21.

## Built

- **Logic, tests first** (`src/lib/quote-brief.ts`, `src/lib/lead-channel.ts`, 26 new tests, 55 in all): `parseNeed`, `validateBrief`, `buildQuoteMessage`, `leadChannel`. The visit's channel is stored once per visit by `LeadChannelCapture` in the layout.
- **Contact, in prototype order** (`src/components/sections/contact/`, CSS in `contact.css`):
  - The hero.
  - The three-step brief with a live WhatsApp preview.
  - The sent state, with the NO stamp drawing itself.
  - "Or reach us directly".
  - "What happens after you send it".
  - The FAQ.
- **The send flow:** Send opens `wa.me` in a new tab with the same text as the preview and the Copy button. There's no site bottom bar on Contact, no server and no fetch (D213).
- **Shared pieces:** `ui/form-field`, `ui/faq-list` (ready for the specialty pages) and `ui/no-mark`.
- **Screenshots:** `docs/review/phase4/{en,ar}-{1440,1024,768,390}-step{1,2,3}.png` and `{en,ar}-{1440,390}-sent.png`. All are full page with reduced motion.

## Decisions D245–D253 (one line each)

- **D245:** no budget in the brief (OQ 28 closed, D211).
- **D246:** AA fixes only as far as AA needs: placeholders, field edges, tile box and small texts.
- **D247:** the phone menu's Services label is #82644A, 4.52:1 (OQ 33 closed).
- **D248:** brief build calls: inline errors with focus on the first one, and native checkboxes and radios.
- **D249:** the visit's channel goes in sessionStorage, and every message ends with "I found you through …".
- **D250:** Contact as the board renders it: straight hero edge, phone card padding.
- **D251:** the shared pieces above.
- **D252:** OQ 26 stays open, with the preview state and the «رقم مؤقت» tag.
- **D253 (owner):** WhatsApp goes to the owner's test number +20 112 245 5010 until the official one arrives.

## Differences from the prototype, and why

- **Errors:** they show under each field and the focus moves to the first one. The prototype has one line above the buttons. This change is for WCAG 3.3.1 and 2.4.3 (D248).
- **AA darkening (D246, D247):** placeholders, field edges and the tile box are darker, and small text is at least 13px.
- **One focus ring:** a 2px Cocoa outline replaces the board's taupe glow.
- **The sent title is an `h2`** and takes the focus. Its "(done)" step text is read out but not shown.
- **"Temporary number" tag:** it shows next to the test number, in "Or reach us directly" and in the sent state's note (D252, D253). Because a test number exists, "Open WhatsApp again" shows, as the prototype shows it with a number.
- **Hero edge and tiles:** the hero has a straight bottom edge and no dune, because the board never renders that dune. Phone tiles show every line; the desktop clamp is kept (OQ 44).
- **Measured against the prototype:**
  - 1440, AR and EN: pixel-exact from the header to the FAQ.
  - 390: within 1–3px.
  - 1024 and 768: checked by eye.

## Reviews and checks

- **Fresh-subagent reviews:**
  - WCAG 2.2 AA: axe found 0 violations. 2 Medium and 5 Low findings, all fixed.
  - Design: 2 Medium and 2 Low findings, all fixed.
  - Skipped by choice:
    - Phone reveals stay desktop-only, as on Home and About.
    - The empty space in the 768 sent state is the same on the board.
    - The footer email wrap is shared chrome.
- **Simplify (`f1ccccb`), applied:**
  - The channel is worked out on its first read. This fixed a real gap: the preview missed the channel line on a first visit straight to /contact.
  - One `useLeadChannelName` hook.
  - The sent message is derived, not stored.
  - Focus goes through the native form API, with no `flushSync`.
  - The steps share their props and error text.
  - `contact.ts` works out the display and the tag from the test number. Before, an env override still showed the test number's display.
  - Dead CSS removed, and no `!important`.
- **Simplify proposals not applied** (each is a new convention, so they need the owner's OK):
  - One shared board-page CSS file for Home, About and Contact.
  - A shared 13px type-floor token.
  - A shared error colour token.
- **After the last code commit:**
  - `tsc`, lint, `format:check`, tests (55) and `build` are clean. `/en/contact` and `/ar/contact` are static.
  - Keyboard and message check, EN 1440 and AR 390 (with `?need=` and a UTM): every step passes.
  - The preview text, the copied text and the `wa.me` text are identical.
  - The test number is the one used.
  - The console is clean.

## Open questions

- **26:** the company's official WhatsApp number. Change `TEST_WHATSAPP` in `src/config/contact.ts`, or set `NEXT_PUBLIC_WHATSAPP_NUMBER`.
- **44:** keep the desktop tile clamp, or show every line?
- The three simplify proposals above.

## Proposed next phase

Phase 5, the specialty template on Events (`docs/prompts/phase5-events.md`, already written), after the lead reviews this report.
