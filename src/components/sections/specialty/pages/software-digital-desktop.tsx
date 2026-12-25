/**
 * Desktop applications, in a section of its own (D325): the section is a computer's desktop. The
 * program is one window, our words are another, and the steps' buttons stand in the taskbar. One
 * invoice is told from start to finish: the stock, the sale, then the printed invoice with the stock
 * brought up to date.
 */
import { SceneSteps, STEP_MS } from "@/components/ui/scene-steps";
import "./software-digital-desktop.css";
import { SignedIn } from "./software-digital-charts";
import { RequestButton, ServiceGets, ServiceIntro, ServiceSection, ServiceWho, type ServiceSectionProps } from "../service-section";
import { LineIcon, type LineIconName } from "./software-digital-icons";
import { StatusPill } from "./software-digital-screens";

type Words = Record<string, string>;

/** What the shop has in stock, before the sale and after it; the names are in the copy. */
const STOCK = [
  { before: 120, after: 115 },
  { before: 14, after: 12 },
  { before: 60, after: 50 },
  { before: 8, after: 8 },
  { before: 35, after: 35 },
];

/** The invoice's lines: the first three items, how many and at what price. */
const SALE = [
  { quantity: 5, price: 18 },
  { quantity: 2, price: 145 },
  { quantity: 10, price: 42 },
];
const VAT = 40;

const MENU: LineIconName[] = ["menu", "file", "team", "bars"];

/** A window's title bar, with its three round buttons. */
function TitleBar({ title }: { title?: string }) {
  return (
    <div className="dk-bar" aria-hidden="true">
      <i />
      <i />
      <i />
      <span>{title}</span>
    </div>
  );
}

/** A page's title, who is signed in, and its button. */
function PageHead({ title, words, action }: { title: string; words: Words; action?: string }) {
  return (
    <div className="dk-head">
      <strong>{title}</strong>
      <SignedIn name={words.user} role={words.role} />
      {action && <em className="sws-cta">{action}</em>}
    </div>
  );
}

/** The stock list; once the invoice is `sold`, the quantities it changed stand beside the old ones. */
function StockPage({ words, sold = false }: { words: Words; sold?: boolean }) {
  return (
    <div className={sold ? "dk-page dk-after" : "dk-page dk-stock"}>
      <PageHead title={sold ? words.after : words.menu1} words={words} action={sold ? undefined : words.add} />
      <p className="dk-row dk-labels">
        <span>{words.item}</span>
        <span>{words.quantity}</span>
        <span>{words.state}</span>
      </p>
      {STOCK.map(({ before, after }, i) => {
        const changed = sold && before !== after;
        const low = before < 10;
        return (
          <p key={i} className="dk-row" data-on={changed || undefined}>
            <b>{words[`item${i + 1}`]}</b>
            <span className="lat">
              {sold ? after : before} {changed && <s>{before}</s>}
            </span>
            <StatusPill status={low ? "new" : "done"}>{low ? words.low : words.inStock}</StatusPill>
          </p>
        );
      })}
    </div>
  );
}

/** The invoice as it is written: the customer, the date, the lines and the total. */
function InvoicePage({ words }: { words: Words }) {
  return (
    <div className="dk-page dk-invoice">
      <PageHead title={words.newInvoice} words={words} action={words.save} />
      <div className="dk-fields">
        <span>
          <small>{words.customer}</small>
          <b>{words.customerName}</b>
        </span>
        <span>
          <small>{words.date}</small>
          <b>{words.dateValue}</b>
        </span>
      </div>
      <p className="dk-row dk-labels">
        <span>{words.item}</span>
        <span>{words.quantity}</span>
        <span>{words.price}</span>
        <span>{words.sum}</span>
      </p>
      {SALE.map(({ quantity, price }, i) => (
        <p key={i} className="dk-row">
          <b>{words[`item${i + 1}`]}</b>
          <span className="lat">{quantity}</span>
          <span className="lat">{price}</span>
          <span className="lat">{quantity * price}</span>
        </p>
      ))}
      <p className="dk-total">
        <span>
          {words.vat}: <b className="lat">{VAT}</b>
        </span>
        <strong>
          {words.total}: {words.totalValue}
        </strong>
      </p>
    </div>
  );
}

/** The printed invoice, laid over the window. */
function Paper({ words }: { words: Words }) {
  return (
    <div className="dk-paper">
      <p>
        <strong>{words.invoice}</strong>
        <LineIcon name="box" />
      </p>
      <p>
        <span>
          {words.customer}: <b>{words.customerName}</b>
        </span>
      </p>
      {SALE.map(({ quantity, price }, i) => (
        <p key={i}>
          <span>
            {words[`item${i + 1}`]} × {quantity}
          </span>
          <b className="lat">{quantity * price}</b>
        </p>
      ))}
      <p>
        <span>{words.vat}</span>
        <b className="lat">{VAT}</b>
      </p>
      <p>
        <strong>{words.total}</strong>
        <strong>{words.totalValue}</strong>
      </p>
    </div>
  );
}

/** The program's window: its menu, the page of the current step, and a line saying what is happening. */
function Program({ words }: { words: Words }) {
  return (
    <div className="sws dk-window dk-program" data-client="building">
      <TitleBar title={words.app} />
      <div className="dk-side">
        <strong>
          <LineIcon name="box" />
          {words.app}
        </strong>
        {MENU.map((icon, i) => (
          <span key={icon}>
            <LineIcon name={icon} />
            <em>{words[`menu${i + 1}`]}</em>
          </span>
        ))}
      </div>
      <div className="dk-pages">
        <StockPage words={words} />
        <InvoicePage words={words} />
        <StockPage words={words} sold />
        <Paper words={words} />
      </div>
      <div className="dk-notes">
        {[words.note1, words.note2, words.note3].map((note) => (
          <span key={note}>{note}</span>
        ))}
      </div>
    </div>
  );
}

/** The desktop's wallpaper: dunes at sunrise. */
function Wallpaper() {
  return (
    <svg className="dk-dunes" viewBox="0 0 1366 607" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 360C260 260 470 420 760 330S1180 250 1366 330V607H0Z" fill="#e3c48d" />
      <path d="M0 470C300 380 560 520 860 440S1220 420 1366 460V607H0Z" fill="#cfa76c" />
    </svg>
  );
}

export function DesktopAppsSection({ detail, labels, requestHref }: ServiceSectionProps) {
  const steps: LineIconName[] = ["menu", "file", "check"];
  return (
    <ServiceSection anchor="desktop-apps" className="dk">
      <Wallpaper />
      <div className="dk-window dk-words">
        <TitleBar />
        <ServiceIntro anchor="desktop-apps" detail={detail} className="dk-intro" />
        <ServiceGets detail={detail} heading={labels.gets} className="dk-gets" />
        <ServiceWho detail={detail} heading={labels.who} className="dk-who" />
        <RequestButton label={labels.request} href={requestHref} />
      </div>
      <SceneSteps
        steps={detail.steps}
        alt={detail.alt}
        className="dk-scene"
        firstMs={STEP_MS}
        icons={steps.map((icon) => (
          <LineIcon key={icon} name={icon} />
        ))}
      >
        <Program words={detail.words} />
      </SceneSteps>
      <span className="dk-clock lat" aria-hidden="true">
        10:24
      </span>
    </ServiceSection>
  );
}
