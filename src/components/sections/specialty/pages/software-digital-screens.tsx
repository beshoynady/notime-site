/**
 * Websites & Apps' services on the stage (`specialty-layouts.md`, "the browser"): what the window and
 * the phone show for each service, each a whole product of an invented client, drawn in code. The
 * websites service, which also plays the opening scene, is in `software-digital-site`. No made-up
 * results: the charts of sales and orders carry no figures.
 */
import type { ReactNode } from "react";
import type { ScreenWords } from "@/content/specialty-pages";
import { type Drawn, nth } from "../frame-parts";
import { CHART_COLORS, ChartCard, ShareRing, SignedIn, StatCard, WeekLines } from "./software-digital-charts";
import { LineIcon, type LineIconName } from "./software-digital-icons";
import { Brand, Phone, PhoneBar, Screens, Shot, WINDOW_SIZES } from "./software-digital-parts";

/* ---------- II. apps: a trips company ---------- */

/** The app's tab bar, on one of its pages. */
export function AppTabs({ words, page = 0 }: { words: ScreenWords<"app">; page?: number }) {
  const tabs: [LineIconName, string][] = [
    ["home", words.home],
    ["calendar", words.bookings],
    ["user", words.account],
  ];
  return (
    <div className="sws-tabs">
      {tabs.map(([icon, name], i) => (
        <small key={name} data-on={i === page || undefined}>
          <LineIcon name={icon} />
          {name}
        </small>
      ))}
    </div>
  );
}

/** A phone's home screen, the app's own icon among the others. */
export function HomeScreen({ words, photo }: { words: ScreenWords<"app">; photo: string }) {
  const icons: [LineIconName, string][] = [
    ["camera", words.camera],
    ["chat", words.messages],
    ["calendar", words.calendar],
    ["file", words.files],
    ["sun", words.brand],
    ["pin", words.maps],
  ];
  return (
    <div className="sws-home">
      <Shot src={photo} sizes="280px" />
      <b className="lat">9:41</b>
      <div>
        {icons.map(([icon, name]) => (
          <small key={name} data-own={icon === "sun" || undefined} data-app={icon}>
            <LineIcon name={icon} />
            {name}
          </small>
        ))}
      </div>
    </div>
  );
}

/** The app's home page: its logo, the search, the kinds of trip and the first one. */
export function TripsPage({ words, photo }: { words: ScreenWords<"app">; photo: string }) {
  return (
    <>
      <PhoneBar>
        <Brand icon="sun" name={words.brand} />
        <LineIcon name="bell" />
      </PhoneBar>
      <div className="sws-pad">
        <span className="sws-search">
          <LineIcon name="search" />
          {words.search}
        </span>
        <div className="sws-chips">
          {[words.desert, words.sea, words.cities].map((kind, i) => (
            <small key={kind} data-on={i === 0 || undefined}>
              {kind}
            </small>
          ))}
        </div>
        <Shot src={photo} sizes="280px" className="sws-trip" />
        <strong>{words.trip}</strong>
        <span className="sws-between">
          <small>{words.tripLine}</small>
          <b>{words.book}</b>
        </span>
      </div>
      <AppTabs words={words} />
    </>
  );
}

/** The bar of a page inside the app: the way back, and the page's name. */
export function PageBar({ title }: { title: string }) {
  return (
    <PhoneBar>
      <strong className="sws-brand">
        <LineIcon name="back" />
        {title}
      </strong>
    </PhoneBar>
  );
}

/** A trip's page: its photo, its facts and the button to choose a date. */
export function TripPage({ words, photo }: { words: ScreenWords<"app">; photo: string }) {
  const facts: [LineIconName, string][] = [
    ["pin", words.from],
    ["calendar", words.days],
    ["team", words.who],
    ["truck", words.transfer],
  ];
  return (
    <>
      <PageBar title={words.details} />
      <div className="sws-photo">
        <Shot src={photo} sizes="360px" />
      </div>
      <div className="sws-pad">
        <strong className="sws-big">{words.trip}</strong>
        <div className="sws-facts">
          {facts.map(([icon, fact]) => (
            <small key={fact}>
              <LineIcon name={icon} />
              {fact}
            </small>
          ))}
        </div>
        <em className="sws-cta">{words.choose}</em>
      </div>
    </>
  );
}

/** The trips app on three phones: its icon, its home page, and a trip's details in front. */
export function AppScreens({ visual, words }: Drawn<"app">) {
  return (
    <Screens
      alt={words.alt}
      client="trips"
      className="sws-apps"
      window={
        <>
          <Shot src={visual.photo} sizes={WINDOW_SIZES} className="sws-ground" />
          <Phone className="sws-apps-icons">
            <HomeScreen words={words} photo={visual.photo} />
          </Phone>
          <Phone>
            <TripsPage words={words} photo={visual.photo} />
          </Phone>
        </>
      }
      phone={
        <>
          <TripPage words={words} photo={visual.photo} />
          <i className="sws-tap" />
        </>
      }
    />
  );
}

/* ---------- III. systems: a catering company with branches ---------- */

/** Where an order stands, in its own colour. */
export type Status = "new" | "prep" | "way" | "done";

/** Today's orders: each order's number, branch, time and status (its name and its owner are words). */
const ORDERS: { number: string; branch: 1 | 2 | 3; time: string; status: Status }[] = [
  { number: "1048", branch: 1, time: "8:30", status: "prep" },
  { number: "1047", branch: 2, time: "9:00", status: "way" },
  { number: "1046", branch: 3, time: "9:15", status: "new" },
  { number: "1045", branch: 1, time: "12:30", status: "new" },
  { number: "1044", branch: 3, time: "7:45", status: "done" },
];

/** A status in a pill. */
export function StatusPill({ status, children }: { status: Status; children: ReactNode }) {
  return (
    <small className="sws-status" data-status={status}>
      {children}
    </small>
  );
}

/** A boxed part of the dashboard, with its heading. */
function Card({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="sws-card">
      <strong>{title}</strong>
      {children}
    </div>
  );
}

/** The warning that something is running low. */
export function StockAlert({ words }: { words: ScreenWords<"dashboard"> }) {
  return (
    <p className="sws-alert">
      <LineIcon name="box" />
      <span>
        <strong>{words.stockAlert}</strong> {words.stockText}
      </span>
    </p>
  );
}

/** How each branch is doing now, and their orders over the week, side by side. */
export function BranchCards({ words }: { words: ScreenWords<"dashboard"> }) {
  return (
    <>
      <Card title={words.branchStatus}>
        {([1, 2, 3] as const).map((n) => (
          <p key={n} className="sws-between">
            <span>{words[`bar${n}`]}</span>
            <StatusPill status={n === 3 ? "new" : "done"}>{n === 3 ? words.busy : words.open}</StatusPill>
          </p>
        ))}
      </Card>
      <ChartCard title={words.byBranch} className="sws-compare">
        <WeekLines
          series={[
            { name: words.bar1, color: CHART_COLORS[0], values: [42, 50, 46, 62, 70, 88, 80] },
            { name: words.bar2, color: CHART_COLORS[1], values: [30, 34, 44, 40, 52, 60, 66] },
            { name: words.bar3, color: CHART_COLORS[2], values: [18, 26, 22, 30, 28, 44, 38] },
          ]}
        />
      </ChartCard>
    </>
  );
}

/** The state of the day, in the cards at the top. */
export function DayCards({ words, count = 4 }: { words: ScreenWords<"dashboard">; count?: number }) {
  const cards: [LineIconName, string, string, string][] = [
    ["truck", words.card1, words.card1Now, CHART_COLORS[0]],
    ["pin", words.card2, words.card2Now, CHART_COLORS[2]],
    ["box", words.card3, words.card3Now, "#a85a00"],
    ["team", words.card4, words.card4Now, "#7547b5"],
  ];
  return (
    <div className="sws-cards">
      {cards.slice(0, count).map(([icon, label, now, color]) => (
        <StatCard key={label} icon={icon} label={label} value={now} color={color} />
      ))}
    </div>
  );
}

/** How many of the orders are at each stage, as a ring. */
function StatusRing({ words }: { words: ScreenWords<"dashboard"> }) {
  return (
    <ChartCard title={words.byStatus}>
      <ShareRing
        series={[
          { name: words.new, color: CHART_COLORS[1], values: [40] },
          { name: words.prep, color: CHART_COLORS[0], values: [20] },
          { name: words.way, color: "#b4549c", values: [20] },
          { name: words.done, color: CHART_COLORS[2], values: [20] },
        ]}
      />
    </ChartCard>
  );
}

/** The dashboard's header on a phone: the company, and who is signed in. */
export function PhoneDashHead({ words }: { words: ScreenWords<"dashboard"> }) {
  return (
    <PhoneBar>
      <span>
        <strong>{words.brand}</strong>
        <small>{words.system}</small>
      </span>
      <SignedIn name={words.user} role={words.role} />
    </PhoneBar>
  );
}

/** Today's first orders, as a phone lists them. */
export function OrdersList({ words, count }: { words: ScreenWords<"dashboard">; count: number }) {
  return (
    <div className="sws-list">
      {ORDERS.slice(0, count).map(({ number, branch, time, status }, i) => (
        <div key={number}>
          <p className="sws-between">
            <strong>{words[`order${(i + 1) as 1 | 2 | 3 | 4}`]}</strong>
            <span className="lat">{time}</span>
          </p>
          <p className="sws-between">
            <small>{words[`branch${branch}`]}</small>
            <StatusPill status={status}>{words[status]}</StatusPill>
          </p>
        </div>
      ))}
    </div>
  );
}

/** The company's whole dashboard: its menu, the day's cards, today's orders, the stock alert and the charts. */
export function Dashboard({ words }: { words: ScreenWords<"dashboard"> }) {
  const menu: [LineIconName, string][] = [
    ["home", words.home],
    ["menu", words.orders],
    ["pin", words.branches],
    ["box", words.stock],
    ["team", words.team],
    ["bars", words.reports],
  ];
  return (
    <>
      <div className="sws-side">
        <strong>{words.brand}</strong>
        {menu.map(([icon, item], i) => (
          <span key={item} data-on={i === 0 || undefined}>
            <LineIcon name={icon} />
            {item}
          </span>
        ))}
      </div>
      <div className="sws-main">
        <div className="sws-main-head">
          <strong>{words.system}</strong>
          <span className="sws-search">
            <LineIcon name="search" />
            {words.search}
          </span>
          <LineIcon name="bell" />
          <SignedIn name={words.user} role={words.role} />
        </div>
        <DayCards words={words} />
        <div className="sws-orders">
          <p>
            {[words.number, words.order, words.branch, words.owner, words.time, words.status].map((head) => (
              <small key={head}>{head}</small>
            ))}
          </p>
          {ORDERS.map(({ number, branch, time, status }, i) => (
            <p key={number} style={nth(i)}>
              <span className="lat">{number}</span>
              <strong>{words[`order${(i + 1) as 1 | 2 | 3 | 4 | 5}`]}</strong>
              <span>{words[`bar${branch}`]}</span>
              <span>{words[`owner${(i + 1) as 1 | 2 | 3 | 4 | 5}`]}</span>
              <span className="lat">{time}</span>
              <StatusPill status={status}>{words[status]}</StatusPill>
            </p>
          ))}
        </div>
        <StockAlert words={words} />
        <div className="sws-stats">
          <StatusRing words={words} />
          <BranchCards words={words} />
        </div>
      </div>
    </>
  );
}

/** The catering company's dashboard in the window; on phones, today's orders on the phone. */
export function DashboardScreens({ words }: Drawn<"dashboard">) {
  return (
    <Screens
      alt={words.alt}
      client="catering"
      className="sws-dash"
      window={<Dashboard words={words} />}
      phone={
        <>
          <PhoneDashHead words={words} />
          <DayCards words={words} count={2} />
          <OrdersList words={words} count={3} />
          <StatusRing words={words} />
        </>
      }
    />
  );
}

/* ---------- IV. e-commerce: a sports shop ---------- */

/** The basket, with the one product in it. */
function Basket() {
  return (
    <span className="sws-basket">
      <LineIcon name="cart" />
      <b className="lat">1</b>
    </span>
  );
}

/** A product's cut-out, whole in its box. */
export function Product({ src }: { src: string }) {
  return (
    <span className="sws-product">
      <Shot src={src} sizes="300px" />
    </span>
  );
}

/** One product's page on a phone: its photo, price and sizes, and the button that adds it to the basket. */
export function ProductPage({ words, photo }: { words: ScreenWords<"shop">; photo: string }) {
  return (
    <>
      <PhoneBar>
        <Brand icon="run" name={words.brand} />
        <Basket />
      </PhoneBar>
      <Product src={photo} />
      <div className="sws-pad">
        <span className="sws-between">
          <strong>{words.product1}</strong>
          <b>{words.price1}</b>
        </span>
        <small>{words.size}</small>
        <div className="sws-sizes lat">
          {["40", "41", "42", "43"].map((size) => (
            <small key={size} data-on={size === "42" || undefined}>
              {size}
            </small>
          ))}
        </div>
        <em className="sws-cta">{words.add}</em>
      </div>
    </>
  );
}

/** The sports shop: its bar with the basket, and four products with their prices and order buttons; on phones, one product. */
export function ShopScreens({ visual, words }: Drawn<"shop">) {
  return (
    <Screens
      alt={words.alt}
      client="sports"
      className="sws-shop"
      window={
        <>
          <div className="sws-nav">
            <Brand icon="run" name={words.brand} />
            {[words.shoes, words.clothes, words.accessories, words.latest].map((section) => (
              <span key={section}>{section}</span>
            ))}
            <span className="sws-search">
              <LineIcon name="search" />
              {words.search}
            </span>
            <LineIcon name="user" />
            <Basket />
          </div>
          <div className="sws-between sws-season">
            <strong>{words.season}</strong>
            <u>{words.all}</u>
          </div>
          <div className="sws-products">
            {visual.products.map((src, i) => {
              const n = (i + 1) as 1 | 2 | 3 | 4;
              return (
                <figure key={src}>
                  <Product src={src} />
                  <figcaption>
                    <span className="sws-between">
                      <strong>{words[`product${n}`]}</strong>
                      <b>{words[`price${n}`]}</b>
                    </span>
                    {/* The first product is the one in the basket. */}
                    {i === 0 ? (
                      <em className="sws-cta sws-added">
                        <LineIcon name="check" />
                        {words.added}
                      </em>
                    ) : (
                      <em className="sws-cta">{words.add}</em>
                    )}
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </>
      }
      phone={
        <>
          <ProductPage words={words} photo={visual.products[0]} />
          <i className="sws-tap" />
        </>
      }
    />
  );
}

/* ---------- V. UI/UX: a clinic's booking page ---------- */

/** A finding's number, in the list and on the page it is about. */
export function Finding({ n }: { n: number }) {
  return <b className="sws-num lat">{n}</b>;
}

/** The clinic's old booking page; `pins` numbers its four problems. */
export function OldPage({ words, pins = false }: { words: ScreenWords<"ux">; pins?: boolean }) {
  return (
    <div className="sws-old">
      <strong>{words.oldNav}</strong>
      <p>{words.oldIntro}</p>
      <div className="sws-fields">
        {pins && <Finding n={1} />}
        {([1, 2, 3, 4, 5, 6, 7, 8] as const).map((n) => (
          <small key={n}>{words[`field${n}`]}</small>
        ))}
        {pins && <Finding n={2} />}
      </div>
      <p className="sws-old-send">
        <small>{words.send}</small>
        <small>{words.clear}</small>
        {pins && <Finding n={3} />}
      </p>
      <p className="sws-old-error">
        {words.error}
        {pins && <Finding n={4} />}
      </p>
    </div>
  );
}

/** The clinic's old booking page on the phone, its four problems numbered, and what each one is in the window. */
export function UxScreens({ words }: Drawn<"ux">) {
  return (
    <Screens
      alt={words.alt}
      client="clinic"
      className="sws-ux"
      window={
        <>
          <strong>{words.heading}</strong>
          {([1, 2, 3, 4] as const).map((n) => (
            <p key={n} style={nth(n)}>
              <Finding n={n} />
              <span>
                <strong>{words[`find${n}`]}</strong>
                <small>{words[`find${n}Text`]}</small>
              </span>
            </p>
          ))}
        </>
      }
      phone={<OldPage words={words} pins />}
    />
  );
}

/* ---------- VI. AI: a desert camp's assistant ---------- */

/** The assistant's conversation with a visitor: it says it is an assistant, and offers a time. */
function Chat({ words }: { words: ScreenWords<"assistant"> }) {
  return (
    <div className="sws-chat">
      <div className="sws-bot">
        <span>
          <LineIcon name="spark" />
        </span>
        <p>
          <strong>{words.bot}</strong>
          <small>{words.botLine}</small>
        </p>
      </div>
      <div className="sws-talk">
        {([1, 2, 3, 4] as const).map((n) => (
          <p key={n} data-visitor={n % 2 === 1 || undefined} style={nth(n)}>
            {words[`chat${n}`]}
          </p>
        ))}
      </div>
      <span className="sws-search">
        {words.write}
        <LineIcon name="chat" />
      </span>
    </div>
  );
}

/** The camp's website with its assistant answering a visitor; on phones, the conversation alone. */
export function AssistantScreens({ visual, words }: Drawn<"assistant">) {
  return (
    <Screens
      alt={words.alt}
      client="camp"
      className="sws-ai"
      window={
        <div className="sws-page">
          <div className="sws-nav">
            <strong className="sws-brand">{words.brand}</strong>
            {[words.nav1, words.nav2, words.nav3, words.nav4].map((page) => (
              <span key={page}>{page}</span>
            ))}
          </div>
          <div className="sws-photo">
            <Shot src={visual.photo} sizes={WINDOW_SIZES} />
            <div className="sws-title">
              <strong>{words.title}</strong>
              <em className="sws-cta">{words.see}</em>
            </div>
          </div>
          <Chat words={words} />
        </div>
      }
      phone={<Chat words={words} />}
    />
  );
}
