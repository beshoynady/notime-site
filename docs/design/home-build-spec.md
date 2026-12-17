# Homepage build spec (from the canvas, 2026-12-14)

> **Superseded in part (2026-12-16):** where this spec disagrees with [docs/design/build/README.md](build/README.md), the brief wins (D201 light grounds, D210 footer, D211–D213 quote brief on WhatsApp, frontend only).

This is what to build from the approved canvas boards. Read the boards, then build from this spec. Don't port the canvas HTML: it uses absolute positions and is a visual reference only.

- **Canvas:** https://claude.ai/artifact/QdCdYfAkSvRdf6UepLXLYM
- **Boards:** `Home-page` (AR 1440) · `Home-page-en` (EN 1440) · `Home-mobile` (AR 390) · `Home-mobile-en` (EN 390)
- **Interactive boards** (scroll and motion): `Home` (AR) and `Home-en` (EN)
- **Decisions:** D183–D191 in `docs/DECISIONS.md`
- **Critique:** `docs/review/home-critique-2026-12-14.md`

## Global rules

- **Content.** Every string lives in `src/messages/{en,ar}.json` or `src/content/`. Take the copy exactly from the boards. The Arabic is the Gulf-reviewed version (D185), and the English is a separate rewrite, not a translation.
- **Type.** Alexandria for AR and Montserrat for EN.
  - Running text is at least 16px, labels at least 14px (D190).
  - The decorative mock UI in the showcase may go down to 12px.
- **Colour.** Use the brand tokens only. Sections alternate Ivory `#F5E9D3` and Champagne `#EAD4AB`. The showcase, film and footer are Espresso `#2E2017`.
- **Section rhythm.**
  - Desktop: each section is one 900px screen, scroll-snapped. Sections overlap through the dune edges (the curved bottom edge of each section), with no hard cuts.
  - Mobile: sections flow at natural height with the same dune edges.
- **Lines.** The contour-line layer stays sticky behind the page at 55% strength (D190), drifting with scroll. It is decorative and hidden from assistive tech.
- **Motion.** GSAP ScrollTrigger owns scroll reveals and Motion owns hover and tap (CLAUDE.md), never both on one element.
  - Every reveal runs once per section entry, at about 1.1s, with `cubic-bezier(.16,1,.3,1)`.
  - Under reduced motion, show the final state.
- **Quote button.** At most one per screen, and the header always has one.
  - Mobile adds a fixed bottom bar with the quote button and the WhatsApp icon.
  - The WhatsApp number comes from `src/config/contact.ts` and is still missing (Rand).
- **Links.** Use the `src/content/links.ts` helpers. Never hardcode paths.

## Sections, in order

| # | Section | Desktop 1440 | Mobile 390 | Motion | Links |
|---|---|---|---|---|---|
| 0 | **Header** | Real logo (`public/images/brand/logo/logo-light-bg.svg`, 150px). Nav: Services (mega menu), Work, Products, About, Contact. EN/ع switch, quote button. | Logo 116px, EN/ع switch, menu button (opens the existing `mobile-menu`). | Auto-hide on scroll down (existing `header-autohide`). | Switch keeps the same page in the other locale. |
| 1 | **Hero** | The fixed promise is the h1 (58px AR / 62px EN), with a one-line subline and two buttons. On the other side is a collage of 1 large and 3 small photos per specialty, cycling through the six every 5.5s. The specialty name sits on the large photo as its title, with "Explore the services" under it. Tabs along the bottom show progress. | h1 34/36px in 2 lines. Buttons side by side. The large photo is 420px tall with the name on it, then 3 thumbs and swipeable tabs. | Photos open with a clip-path and slow zoom. The name reveals word by word with a weight sweep (200→700). The collage scales and fades out on scroll exit. | Name link → that category page. Tabs jump to that specialty. |
| 2 | **About** | Label "عن NO TIME". One-sentence h2 (58px). Body in two paragraphs, stats (6 markets, 360°), "Get to know us". Fills the screen. | Same order, stacked. | Text rises in sequence. | → `/about` |
| 3 | **Specialties** | h2 with lead and one quote button. 3×2 grid of cards; each card is one link holding the name (27px), one line on what it covers, and "Explore the service". | A list of 6 rows: 92px thumb, name, line, arrow. One quote button. | Cards open with a clip-path in a stagger of 0.09s. Hover zooms the photo and slides the arrow. | Cards → `categoryHref(slug)`: `events-hospitality`, `marketing-brand`, `software-digital`, `creative-production`, PR & influencers (**slug to create; category page not built yet**), `production-print-gifts`. |
| 4 | **3D showcase** | Dark stage inside a camera frame (corners, REC). Real project photos fly toward the camera along a tunnel. In the centre is a dashboard with **example** figures, tagged «مثال»/"Example" (D191). | The same idea in a 380px stage: 4 floating photos and the dashboard. | Tunnel dolly loop (26s). The dashboard turns slowly. The bars and line draw on entry. | None. |
| 5 | **Project journey** | 6 steps along a drawn wave path, each with its specialty tag. Lead and "Quote for the full project". | A vertical timeline with the line on the start side. | The path draws with scroll, then the dots and steps appear in order. | Quote → contact form, full-project type. |
| 6 | **Projects** | Bento of 1 large and 4 small real projects with captions. "See all our work". | 1 large card, then a 2×2 grid with captions under the images. | Clip-path reveal in a stagger. | Cards → case study when it exists, else `/work`. |
| 7 | **Case study: UAEAF** | Label "Case study", h2, subline. A deck of 3 achievement posts, a list of the 6 specialties used, "See the full project". | Swipe row of posts, 2-column specialties grid. | The deck fans in from the centre. | → `/work/<uaeaf-slug>` |
| 8 | **Reels** | 4 reels in a cascade. **Only the first autoplays**; the others show a poster and play mark and play on hover (D191). | Swipe row; first reel autoplays, the others play on tap. | Pause every video once it leaves the viewport. | None. |
| 9 | **Film** | Full-bleed showreel with text over a dark gradient. | Video 460px, then text below. | Video loads only in view, with the poster first (CLAUDE.md). | None. |
| 10 | **Close and footer** | Markets marquee (reverses in EN), h2, line, quote and WhatsApp buttons. Footer with the dark wordmark logo, 3 link columns and the legal line. | Stacked full-width buttons; footer in 2 columns. | Marquee loop; heading rises. | Footer links via helpers. |

## Still needed before launch

- **WhatsApp number** (Rand). It appears in the footer and in the mobile bar.
- **Consent** from UAEAF, Pro League, EgyptAir and Ultimate Power for names, faces and logos. Until then the trust strip stays hidden (fill-or-hide).
- **A real screen of the UAEAF website** to replace the example dashboard (showcase).
- **The English spelling** of the athletes' names.
- **The PR & influencers category page** and its slug (D178).
