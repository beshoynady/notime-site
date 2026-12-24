/**
 * Websites & Apps' services on the stage (`specialty-layouts.md`, "the browser"): what the window and
 * the phone show for each service, drawn in code. The websites service, which also plays the
 * opening scene, is in `software-digital-site`. Each is an example: no figures, no made-up results.
 */
import { getLocale } from "next-intl/server";
import type { ScreenWords } from "@/content/specialty-pages";
import { type Drawn, nth } from "../frame-parts";
import { AppFeed, AppTabs, Cam, copyIn, Phone, Screens, Shot, WINDOW_SIZES } from "./software-digital-parts";

/** II. The events app on three phones before one of its events: the list, the bookings, and a seat being booked. */
export function AppScreens({ visual, words }: Drawn<"app">) {
  return (
    <Screens
      alt={words.alt}
      className="sws-apps"
      window={
        <>
          <Shot src={visual.src} sizes={WINDOW_SIZES} className="sws-ground" />
          <Phone>
            <AppFeed words={words} feed={visual.feed} />
          </Phone>
          <Phone>
            <div className="sws-pad">
              <strong className="sws-big">{words.bookings}</strong>
              {([3, 5] as const).map((n) => (
                <figure key={n} className="sws-ticket">
                  <Shot src={visual.feed[n - 1]} sizes="280px" />
                  <strong>{words[`event${n}`]}</strong>
                  <small>{words[`time${n}`]}</small>
                </figure>
              ))}
            </div>
            <AppTabs words={words} on="bookings" />
          </Phone>
        </>
      }
      phone={
        <>
          <div className="sws-photo">
            <Shot src={visual.detail} sizes="360px" />
          </div>
          <div className="sws-pad">
            <strong className="sws-big">{words.event2}</strong>
            <small>{words.time2}</small>
            <small>{words.seats}</small>
            <em className="sws-cta">{words.book}</em>
          </div>
          <i className="sws-tap" />
        </>
      }
    />
  );
}

/** The week's orders as a rising line, with no figures. */
function WeekLine() {
  return (
    <svg viewBox="0 0 200 70" preserveAspectRatio="none" className="sws-line">
      <path d="M0,60 L33,50 L66,54 L100,36 L133,40 L166,22 L200,12" />
    </svg>
  );
}

/** III. An orders dashboard: the week's line and each branch's status, for three roles; the same orders on the phone. */
export function DashboardScreens({ visual, words }: Drawn<"dashboard">) {
  const branches = [words.branch1, words.branch2, words.branch3];
  const rows = visual.rows.map((row, i) => (
    <p key={i} className="sws-branch" style={nth(i)}>
      <span>{branches[i]}</span>
      <small data-done={row.done || undefined}>{row.done ? words.done : words.busy}</small>
    </p>
  ));
  return (
    <Screens
      alt={words.alt}
      className="sws-dash"
      window={
        <>
          <div className="sws-side">
            {[words.overview, words.orders, words.branches, words.reports].map((item, i) => (
              <span key={item} data-on={i === 1 || undefined}>
                {item}
              </span>
            ))}
          </div>
          <div className="sws-main">
            <div className="sws-main-head">
              <strong>{words.orders}</strong>
              {[words.admin, words.editor, words.viewer].map((role) => (
                <small key={role}>{role}</small>
              ))}
            </div>
            <div className="sws-week">
              <strong>{words.week}</strong>
              <WeekLine />
              <div className="sws-days">
                {words.days.split(" ").map((day, i) => (
                  <small key={i}>{day}</small>
                ))}
              </div>
            </div>
            <div className="sws-branches">
              <strong>{words.branches}</strong>
              {rows}
            </div>
          </div>
        </>
      }
      phone={
        <div className="sws-pad">
          <strong className="sws-big">{words.today}</strong>
          <WeekLine />
          {rows}
          <em className="sws-cta">{words.reports}</em>
        </div>
      }
    />
  );
}

/** IV. A store: its products in the window, and on the phone the one picked, added to the cart and ordered. */
export function ShopScreens({ visual, words }: Drawn<"shop">) {
  const names = [words.product1, words.product2, words.product3, words.product4];
  return (
    <Screens
      alt={words.alt}
      className="sws-shop"
      window={visual.products.map((src, i) => (
        // The first product is the one picked.
        <figure key={src} data-picked={i === 0 || undefined}>
          <Product src={src} />
          <figcaption>{names[i]}</figcaption>
        </figure>
      ))}
      phone={
        <>
          <div className="sws-photo">
            <Product src={visual.products[0]} />
          </div>
          <div className="sws-pad">
            <strong className="sws-big">{words.name}</strong>
            <small>{words.detail}</small>
            <em className="sws-cta">{words.add}</em>
          </div>
          <i className="sws-tap" />
          <div className="sws-placed">
            <svg viewBox="0 0 24 24">
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
            <strong>{words.placed}</strong>
          </div>
        </>
      }
    />
  );
}

/** A product's cut-out, whole in its box. */
function Product({ src }: { src: string }) {
  return <Shot src={src} sizes="300px" className="sws-product" />;
}

/** V. The app sketched on paper, its screens lighting up one by one, and the finished app on the phone. */
export async function UxScreens({ visual, words }: Drawn<"ux">) {
  const app = (await copyIn(await getLocale())).services.stories.apps.screen as ScreenWords<"app">;
  return (
    <Screens
      alt={words.alt}
      className="sws-ux"
      window={
        <Cam src={visual.src} sizes={WINDOW_SIZES}>
          <div className="sw-flow">
            {[0, 1, 2].map((n) => (
              <i key={n} style={nth(n)} />
            ))}
          </div>
        </Cam>
      }
      phone={
        <>
          <AppFeed words={app} feed={visual.feed} />
          <div className="sws-wire">
            {[0, 1, 2, 3, 4].map((n) => (
              <i key={n} />
            ))}
          </div>
        </>
      }
    />
  );
}

/** VI. Three sticky notes on the workshop's whiteboard: the review, the pilot and the team. */
export function WorkshopScreen({ visual, words }: Drawn<"workshop">) {
  const notes = [
    [words.review, words.reviewText],
    [words.pilot, words.pilotText],
    [words.team, words.teamText],
  ];
  return (
    <Screens
      alt={words.alt}
      className="sws-work"
      window={
        <>
          <Shot src={visual.src} sizes={WINDOW_SIZES} className="sws-ground" />
          <div className="sws-notes">
            {notes.map(([title, text], i) => (
              <p key={title} style={nth(i)}>
                <strong>{title}</strong>
                <span>{text}</span>
              </p>
            ))}
          </div>
        </>
      }
    />
  );
}
