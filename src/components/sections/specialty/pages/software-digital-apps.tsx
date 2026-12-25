/**
 * Apps, in a section of its own (D325): one large phone in the middle with the app's other screens
 * behind it, and the words on both sides. The booking goes from screen to screen: the icon, the trip,
 * the date, the confirmation; then the same booking opens in the desktop version the team uses.
 */
import type { ReactNode } from "react";
import type { ScreenWords } from "@/content/specialty-pages";
import { TRIPS } from "@/content/specialty-pages/software-digital";
import { SceneSteps } from "@/components/ui/scene-steps";
import "./software-digital-apps.css";
import { CheckList, RequestButton, ServiceIntro, ServiceSection, type ServiceSectionProps } from "./software-digital-details";
import { LineIcon, type LineIconName } from "./software-digital-icons";
import { Brand, Confirmed, Phone, screenWords, Shot } from "./software-digital-parts";
import { AppTabs, HomeScreen, PageBar, StatusPill, TripPage, TripsPage } from "./software-digital-screens";

interface AppWords {
  /** The app's own words, shared with the stage's screens. */
  app: ScreenWords<"app">;
  /** The words only this section's screens write. */
  words: Record<string, string>;
}

/** The date's page: the month, the number of guests and the times. */
function DatePage({ words }: { words: Record<string, string> }) {
  return (
    <>
      <PageBar title={words.pickDate} />
      <div className="sws-pad">
        <strong>{words.month}</strong>
        <div className="ap-days lat">
          {Array.from({ length: 28 }, (_, i) => (
            <span key={i} data-on={i === 15 || undefined}>
              {i + 1}
            </span>
          ))}
        </div>
        <div className="sws-between">
          {words.guests}
          <span className="ap-count lat">
            <i>−</i>
            <b>2</b>
            <i>+</i>
          </span>
        </div>
        <div className="sws-chips">
          <small data-on="">{words.time1}</small>
          <small>{words.time2}</small>
        </div>
        <em className="sws-cta">{words.next}</em>
      </div>
    </>
  );
}

/** The confirmed booking, on the bookings page. */
function BookedPage({ app, words }: AppWords) {
  return (
    <>
      <div className="sws-pad">
        <Confirmed title={words.done} />
        <div className="ap-ticket">
          <Shot src={TRIPS.balloons} sizes="280px" />
          <strong>{app.trip}</strong>
          <small>{words.when}</small>
          <small>{words.party}</small>
        </div>
        <em className="sws-cta ap-outline">{words.addToCalendar}</em>
      </div>
      <AppTabs words={app} page={1} />
    </>
  );
}

/** The team's desktop version: the week's bookings, the new one on top. */
function DesktopApp({ app, words }: AppWords) {
  const menu: [LineIconName, string][] = [
    ["calendar", words.bookings],
    ["pin", words.trips],
    ["team", words.guides],
    ["chat", words.messages],
  ];
  const rows = [TRIPS.balloons, TRIPS.dinner, TRIPS.waterfront, TRIPS.balloons];
  return (
    <div className="ap-desktop">
      <div className="ap-window-bar" dir="ltr">
        <i />
        <i />
        <i />
        <span>{words.desktop}</span>
      </div>
      <div className="ap-menu">
        <Brand icon="sun" name={app.brand} />
        {menu.map(([icon, item], i) => (
          <span key={item} data-on={i === 0 || undefined}>
            <LineIcon name={icon} />
            {item}
          </span>
        ))}
      </div>
      <div className="ap-week">
        <div className="sws-between">
          <strong>{words.week}</strong>
          <em className="sws-cta">{words.add}</em>
        </div>
        {rows.map((photo, i) => (
          <div key={i} className="ap-booking">
            <Shot src={photo} sizes="80px" />
            <span>{words[`row${i + 1}`]}</span>
            <span>{words[`row${i + 1}Time`]}</span>
            <StatusPill status={i === 0 ? "new" : "done"}>{i === 0 ? words.new : words.confirmed}</StatusPill>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Every screen of the story, one over the other; the CSS places each one for the scene's step. */
function AppScene({ app, words }: AppWords) {
  const screens: [name: string, screen: ReactNode][] = [
    ["icons", <HomeScreen key="icons" words={app} photo={TRIPS.balloons} />],
    ["trips", <TripsPage key="trips" words={app} photo={TRIPS.balloons} />],
    ["trip", <TripPage key="trip" words={app} photo={TRIPS.balloons} />],
    ["date", <DatePage key="date" words={words} />],
    ["booked", <BookedPage key="booked" app={app} words={words} />],
  ];
  return (
    <div className="sws ap-view" data-client="trips">
      <DesktopApp app={app} words={words} />
      {screens.map(([name, screen]) => (
        <Phone key={name} className={`ap-phone ap-${name}`}>
          {screen}
        </Phone>
      ))}
    </div>
  );
}

export async function AppsSection({ detail, labels, requestHref }: ServiceSectionProps) {
  const app = await screenWords("apps");
  return (
    <ServiceSection anchor="apps" className="ap">
      <ServiceIntro anchor="apps" detail={detail} className="ap-intro" />
      <SceneSteps steps={detail.steps} alt={detail.alt} className="ap-scene" captions>
        <AppScene app={app} words={detail.words} />
      </SceneSteps>
      <div className="svc-text ap-end">
        <div>
          <h3>{labels.gets}</h3>
          <CheckList items={detail.gets} />
        </div>
        <div>
          <h3>{labels.who}</h3>
          <p>{detail.who}</p>
          <RequestButton label={labels.request} href={requestHref} />
        </div>
      </div>
    </ServiceSection>
  );
}
