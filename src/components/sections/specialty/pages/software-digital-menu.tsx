/**
 * The QR menu, in a section of its own (D325): a restaurant's table seen from above. Our words are its
 * printed menu; on the table a guest scans the code, orders from the phone, and the order reaches the
 * restaurant's dashboard. The restaurant is the one of the websites' section.
 */
import type { CSSProperties } from "react";
import type { ScreenWords } from "@/content/specialty-pages";
import { RESTAURANT } from "@/content/specialty-pages/software-digital";
import { SceneSteps, STEP_MS } from "@/components/ui/scene-steps";
import "./software-digital-menu.css";
import { CHART_COLORS, ChartCard, SignedIn, StatCard, WeekLines } from "./software-digital-charts";
import { RequestButton, ServiceGets, ServiceIntro, ServiceSection, ServiceWho, type ServiceSectionProps } from "../service-section";
import { LineIcon, type LineIconName } from "./software-digital-icons";
import { Brand, Confirmed, copyIn, Phone, PhoneBar, Shot, Stages } from "./software-digital-parts";
import { getLocale } from "next-intl/server";

type Words = Record<string, string>;

const DISHES = [1, 2, 3] as const;
/** The dishes in the order: the grill and the juice. */
const ORDERED = [1, 3];

/** The kitchen's three columns, and which orders stand in each. */
const COLUMNS = [
  { name: "col1", tickets: [1, 2] },
  { name: "col2", tickets: [3, 4, 5] },
  { name: "col3", tickets: [6, 7] },
];

const CARDS: { icon: LineIconName; color: string }[] = [
  { icon: "bell", color: "#c2410c" },
  { icon: "file", color: CHART_COLORS[0] },
  { icon: "home", color: "#7547b5" },
  { icon: "team", color: CHART_COLORS[2] },
];

const MENU: LineIconName[] = ["menu", "file", "box", "bars", "team"];

/** The squares of a drawn QR code, 21 a side: its three corners, and a fixed scatter between them. It leads nowhere. */
function qrPath() {
  const corners = [
    [0, 0],
    [14, 0],
    [0, 14],
  ];
  let path = corners.map(([x, y]) => `M${x} ${y}h7v7h-7zM${x + 1} ${y + 1}v5h5v-5zM${x + 2} ${y + 2}h3v3h-3z`).join("");
  let seed = 7;
  for (let cell = 0; cell < 441; cell++) {
    const x = cell % 21;
    const y = Math.floor(cell / 21);
    seed = (seed * 16807) % 2147483647;
    const inCorner = (x < 8 || x > 12) && (y < 8 || y > 12) && !(x > 12 && y > 12);
    if (!inCorner && seed % 100 < 48) path += `M${x} ${y}h1v1h-1z`;
  }
  return path;
}
const QR_PATH = qrPath();

function QrCode() {
  return (
    <svg className="qr-code" viewBox="0 0 21 21" shapeRendering="crispEdges" fillRule="evenodd">
      <path d={QR_PATH} />
    </svg>
  );
}

/** The card standing on the table, with the table's code. */
function TableCard({ words, brand }: { words: Words; brand: string }) {
  return (
    <div className="qr-card">
      <Brand icon="leaf" name={brand} />
      <QrCode />
      <strong>{words.scan}</strong>
      <small>{words.table}</small>
    </div>
  );
}

/** The guest's camera on the code, offering the menu. */
function ScanPage({ words }: { words: Words }) {
  return (
    <div className="qr-scan">
      <Shot src={RESTAURANT.photo} sizes="240px" />
      <strong>{words.point}</strong>
      <span>
        <QrCode />
      </span>
      <em className="sws-cta">{words.open}</em>
    </div>
  );
}

/** The menu, with the dishes the guest has picked. */
function MenuPage({ words, brand }: { words: Words; brand: string }) {
  return (
    <>
      <PhoneBar>
        <Brand icon="leaf" name={brand} />
        <small className="qr-table">{words.table}</small>
      </PhoneBar>
      <div className="sws-pad">
        <div className="qr-tabs">
          <span>{words.tab1}</span>
          <span>{words.tab2}</span>
        </div>
        {DISHES.map((n) => {
          const picked = ORDERED.includes(n);
          return (
            <p key={n} className="qr-dish">
              <Shot src={RESTAURANT.dishes[n - 1]} />
              <span>
                <b>{words[`dish${n}`]}</b>
                <small>{words[`price${n}`]}</small>
              </span>
              <i data-on={picked || undefined}>{picked ? <LineIcon name="check" /> : "+"}</i>
            </p>
          );
        })}
        <em className="sws-cta">{words.view}</em>
      </div>
    </>
  );
}

/** The guest's order, its note and its total. */
function OrderPage({ words }: { words: Words }) {
  return (
    <div className="sws-pad qr-order">
      <strong className="sws-big">
        {words.order} <small>{words.table}</small>
      </strong>
      {ORDERED.map((n) => (
        <p key={n} className="qr-dish">
          <Shot src={RESTAURANT.dishes[n - 1]} />
          <span>
            <b>{words[`dish${n}`]}</b>
            <small>{words[`price${n}`]}</small>
          </span>
        </p>
      ))}
      <p className="qr-note">
        <b>{words.note}</b>
        {words.noteText}
      </p>
      <p className="sws-between qr-sum">
        <b>{words.sum}</b>
        <b>{words.sumValue}</b>
      </p>
      <em className="sws-cta">{words.confirm}</em>
    </div>
  );
}

/** What the guest sees once the order is in. */
function ConfirmedPage({ words }: { words: Words }) {
  return (
    <div className="sws-pad">
      <Confirmed title={words.confirmed} line={words.table} />
      <Stages stages={[words.stage1, words.stage2, words.stage3]} passed={1} />
      <em className="sws-cta qr-more">{words.more}</em>
    </div>
  );
}

/** The state of the restaurant, in the first `count` cards. */
function StateCards({ words, count = 4 }: { words: Words; count?: number }) {
  return (
    <div className="sws-cards">
      {CARDS.slice(0, count).map(({ icon, color }, i) => (
        <StatCard key={icon} icon={icon} label={words[`card${i + 1}`]} value={words[`card${i + 1}Now`]} color={color} />
      ))}
    </div>
  );
}

/** An order as the kitchen sees it; the guest's own has just arrived. */
function Ticket({ words, n }: { words: Words; n: number }) {
  return (
    <p className="qr-ticket" data-on={n === 1 || undefined}>
      <b>{words[`ticket${n}`]}</b>
      {words[`ticket${n}Text`]}
    </p>
  );
}

function MoneyChart({ words }: { words: Words }) {
  return (
    <ChartCard title={words.money}>
      <WeekLines
        series={[
          { name: words.sales, color: CHART_COLORS[2], values: [46, 52, 48, 60, 74, 92, 84] },
          { name: words.profit, color: CHART_COLORS[1], values: [20, 24, 22, 30, 38, 50, 44] },
        ]}
      />
    </ChartCard>
  );
}

/** The restaurant's dashboard: who is signed in, the cards, the orders by stage, and the two charts. */
function Board({ words, brand }: { words: Words; brand: string }) {
  return (
    <div className="qr-board">
      <div className="qr-side">
        <Brand icon="leaf" name={brand} />
        {MENU.map((icon, i) => (
          <span key={icon} data-on={i === 0 || undefined}>
            <LineIcon name={icon} />
            {words[`menu${i + 1}`]}
          </span>
        ))}
      </div>
      <div className="qr-main">
        <div className="qr-head">
          <strong>{words.board}</strong>
          <LineIcon name="bell" />
          <SignedIn name={words.user} role={words.role} />
        </div>
        <StateCards words={words} />
        {COLUMNS.map(({ name, tickets }) => (
          <div key={name} className="qr-column">
            <strong>{words[name]}</strong>
            {tickets.map((n) => (
              <Ticket key={n} words={words} n={n} />
            ))}
          </div>
        ))}
        <div className="qr-charts">
          <MoneyChart words={words} />
          <ChartCard title={words.top}>
            {[88, 64, 46].map((share, i) => (
              <small key={share} className="qr-share" style={{ "--share": `${share}%` } as CSSProperties}>
                {words[`dish${i + 1}`]}
              </small>
            ))}
          </ChartCard>
        </div>
      </div>
    </div>
  );
}

/** The manager's phone, where the dashboard has no room. */
function BoardPhone({ words, brand }: { words: Words; brand: string }) {
  return (
    <Phone className="qr-manager">
      <PhoneBar>
        <span>
          <strong>{brand}</strong>
          <small>{words.board}</small>
        </span>
        <SignedIn name={words.user} role={words.role} />
      </PhoneBar>
      <div className="sws-pad">
        <StateCards words={words} count={2} />
        <Ticket words={words} n={1} />
        <Ticket words={words} n={3} />
        <MoneyChart words={words} />
      </div>
    </Phone>
  );
}

export async function QrMenuSection({ detail, labels, requestHref }: ServiceSectionProps) {
  const { words } = detail;
  const { brand } = (await copyIn(await getLocale())).services.stories.websites.screen as ScreenWords<"site">;
  return (
    <ServiceSection anchor="qr-menu" className="qr">
      <SceneSteps steps={detail.steps} alt={detail.alt} firstMs={STEP_MS} className="qr-scene">
        <Shot src={RESTAURANT.photo} sizes="(min-width: 768px) 1920px, 780px" className="qr-tabletop" />
        <div className="sws qr-view" data-client="restaurant">
          <div className="qr-step">
            <TableCard words={words} brand={brand} />
            <Phone className="qr-main-phone">
              <ScanPage words={words} />
            </Phone>
          </div>
          <div className="qr-step">
            <Phone>
              <MenuPage words={words} brand={brand} />
            </Phone>
            <Phone className="qr-main-phone">
              <OrderPage words={words} />
            </Phone>
            <Phone>
              <ConfirmedPage words={words} />
            </Phone>
          </div>
          <div className="qr-step">
            <Board words={words} brand={brand} />
            <BoardPhone words={words} brand={brand} />
          </div>
        </div>
      </SceneSteps>
      <div className="qr-paper">
        <ServiceIntro anchor="qr-menu" detail={detail} className="qr-intro" />
        <ServiceGets detail={detail} heading={labels.gets} className="qr-gets" />
        <ServiceWho detail={detail} heading={labels.who} className="qr-who" />
        <RequestButton label={labels.request} href={requestHref} />
      </div>
    </ServiceSection>
  );
}
