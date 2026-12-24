/**
 * The opening scene of Events & Hospitality's stage (12.8s, timed in events-hospitality-opening.css).
 * A day is chosen on a calendar beside an empty hall. As the days before it pass, the hall is made
 * ready: the stage, the flowers, the tables, then the lights. The day comes and the guests walk in,
 * and the hall turns into the photo of the same evening, which is the celebrations service's own
 * picture on the stage under it. To screen readers it is one picture, described by `alt`.
 */
import Image from "next/image";
import type { Locale } from "@/lib/locale";
import { nth } from "../frame-parts";

/** The service the scene ends as: its picture is the finished hall. */
export const CELEBRATED = "celebrations";

/** The empty hall's tiny blurred copy, shown until it loads. */
const HALL_BLUR =
  "data:image/webp;base64,UklGRnoAAABXRUJQVlA4IG4AAAAQBACdASoYAA0APtFWpEuoJKOhsAgBABoJQBOl65ArRDEBfIeIFJAXsAD+qMBHwtHDzzup20O83BD+9K1RFu1Mp+DWBPgv1TYvW7J9oeWrovmgwobqM0oE2Aej5T5w+AqR/1j24wQchaUScAAAAA==";

/** What is set up in the hall, back to front, each piece drawn where it stands in the photo. */
const SETTING = [
  { part: "stage", picture: "stage" },
  { part: "flowers-left", picture: "flowers" },
  { part: "flowers-right", picture: "flowers" },
  { part: "flowers-middle", picture: "flowers" },
  { part: "guests-right", picture: "guests-right" },
  { part: "guests-left", picture: "guests-left" },
  { part: "guests-middle", picture: "guests-middle" },
  { part: "table-centre", picture: "table-centre" },
  { part: "tables-left", picture: "tables-left" },
  { part: "tables-right", picture: "tables-right" },
];

/** The calendar's month, a real one so its weekdays are right (January; its year isn't shown). */
const MONTH = { year: 2027, index: 0, days: 31 };

/** Today, and the day the client chooses, a Saturday. The hall is made ready on the days between. */
const TODAY = 5;
const CHOSEN = 23;

/** Noon of a day of the month, so no time zone moves it to another day. */
const dateOf = (day: number) => new Date(MONTH.year, MONTH.index, day, 12);

/** The hand that chooses the day (the pointer's usual shape). */
function Hand() {
  return (
    <svg className="evo-hand" viewBox="0 0 24 24">
      <path d="M10 14V4a2 2 0 0 0-4 0v10l-1.8-1.8a2 2 0 0 0-2.8 2.8l3.6 3.6C6.5 20.1 8.2 22 11 22h3a8 8 0 0 0 8-8v-3a2 2 0 0 0-4 0v-1a2 2 0 0 0-4 0V9a2 2 0 0 0-4 0Z" />
    </svg>
  );
}

/** The month, Monday first as in the UAE: the chosen day is marked, then each day before it passes. */
function Calendar({ locale, title }: { locale: Locale; title: string }) {
  const month = new Intl.DateTimeFormat(locale === "ar" ? "ar-AE" : "en", { month: "long" }).format(dateOf(1));
  const weekday = new Intl.DateTimeFormat(locale, { weekday: "narrow" });
  const days = Array.from({ length: MONTH.days }, (_, i) => i + 1);
  /** The first day's column, from 0 for Monday. */
  const start = (dateOf(1).getDay() + 6) % 7;
  /** The month's first full week, Monday to Sunday, for the weekdays' names. */
  const week = days.slice(7 - start, 14 - start);

  return (
    <div className="evo-calendar">
      <div className="evo-month">
        <b>{month}</b>
        <span>{title}</span>
      </div>
      <div className="evo-days">
        {week.map((day) => (
          <span key={day} className="evo-weekday">
            {weekday.format(dateOf(day))}
          </span>
        ))}
        {days.map((day) => (
          <span key={day} className="evo-day" style={day === 1 ? { gridColumnStart: start + 1 } : undefined}>
            {day >= TODAY && day < CHOSEN && <i className="evo-passed" style={nth(day - TODAY)} />}
            {day === TODAY && <i className="evo-today" />}
            {day === CHOSEN && (
              <>
                <i className="evo-ripple" />
                <i className="evo-chosen">{day}</i>
                <Hand />
              </>
            )}
            {day}
          </span>
        ))}
      </div>
    </div>
  );
}

/** `photo` is the finished hall's picture, whose own ceiling lights come on; `sizes` is the stage's. */
export function Opening({ words, locale, photo, sizes }: { words: Record<string, string>; locale: Locale; photo?: string; sizes: string }) {
  return (
    <div className="evo" role="img" aria-label={words.alt}>
      <div className="evo-hall" style={{ backgroundImage: `url("${HALL_BLUR}")` }}>
        <div className="ev-shot">
          <div className="evo-frame">
            <Image src="/images/ai/ev-hall-room.webp" alt="" fill sizes={sizes} className="object-cover" />
            {SETTING.map(({ part, picture }) => (
              <div key={part} className={`evo-part evo-${part}`}>
                <Image src={`/images/ai/ev-hall-${picture}.webp`} alt="" fill sizes={sizes} className="object-cover" />
              </div>
            ))}
            <i className="evo-dim" />
            {photo && (
              <div className="evo-part evo-lights">
                <Image src={photo} alt="" fill sizes={sizes} className="object-cover" />
              </div>
            )}
          </div>
        </div>
      </div>
      <Calendar locale={locale} title={words.date} />
      {/* Times the scene: it ends when this mark's animation does. */}
      <i className="evo-end" data-scene-end />
    </div>
  );
}
