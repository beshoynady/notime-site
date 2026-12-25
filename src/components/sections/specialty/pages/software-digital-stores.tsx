/**
 * Online stores, in a section of its own (D325): one path across the whole section, and the product
 * itself travels along it, from the shelf to the customer's phone to the store's dashboard. In the
 * last step the order goes from being packed to delivered, on the phone and the dashboard together.
 */
import type { ScreenWords } from "@/content/specialty-pages";
import { PRODUCTS } from "@/content/specialty-pages/software-digital";
import { SceneSteps } from "@/components/ui/scene-steps";
import "./software-digital-stores.css";
import { CHART_COLORS, ChartCard, SignedIn, StatCard, WeekLines } from "./software-digital-charts";
import { RequestButton, ServiceGets, ServiceIntro, ServiceSection, ServiceWho, type ServiceSectionProps } from "../service-section";
import type { LineIconName } from "./software-digital-icons";
import { Brand, Confirmed, Phone, PhoneBar, screenWords, Shot, Stages } from "./software-digital-parts";
import { ProductPage, StatusPill, type Status } from "./software-digital-screens";

const [SHOE] = PRODUCTS;

/** An order's stages on the dashboard's cards, each with its icon and colour. */
const STAGES: { at: Status; icon: LineIconName; color: string }[] = [
  { at: "new", icon: "bell", color: "#a85a00" },
  { at: "prep", icon: "box", color: "#1f6fb5" },
  { at: "way", icon: "truck", color: "#7547b5" },
  { at: "done", icon: "check", color: "#1f7a4d" },
];

/** The words of the section's scene: the shop's own, shared with the stage, and this section's. */
interface StoreWords {
  shop: ScreenWords<"shop">;
  status: ScreenWords<"dashboard">;
  words: Record<string, string>;
}

/** What the customer sees after paying: how far the order has come (`passed` of its three stages). */
function TrackPage({ shop, words, title, passed }: Omit<StoreWords, "status"> & { title: string; passed: number }) {
  return (
    <>
      <PhoneBar>
        <Brand icon="run" name={shop.brand} />
      </PhoneBar>
      <div className="sws-pad">
        <Confirmed
          title={title}
          line={
            <>
              {words.number} <span className="lat">2051</span>
            </>
          }
        />
        <Stages stages={[words.received, words.packing, words.onWay]} passed={passed} />
        <em className="sws-cta st-dark">{words.follow}</em>
      </div>
    </>
  );
}

/** The store's dashboard: the order's stage among the cards, the shoe's order, the week's sales, and the button for what comes next. */
function OrderPanel({ shop, status, words, at, action, className }: StoreWords & { at: Status; action?: string; className: string }) {
  return (
    <div className={`st-panel ${className}`}>
      <div className="st-panel-head">
        <Brand icon="run" name={shop.brand} />
        <strong>{words.board}</strong>
        <SignedIn name={words.user} role={words.role} />
      </div>
      <div className="st-stages">
        {STAGES.map((stage) => (
          <StatCard key={stage.at} icon={stage.icon} label={status[stage.at]} color={stage.color} on={stage.at === at} />
        ))}
      </div>
      <div className="st-row">
        <Shot src={SHOE} sizes="100px" />
        <span>
          <strong>{shop.product1}</strong>
          <small>{words.customer}</small>
        </span>
        <StatusPill status={at}>{status[at]}</StatusPill>
      </div>
      <ChartCard title={words.sales}>
        <WeekLines
          series={[
            { name: words.onPhone, color: CHART_COLORS[1], values: [30, 44, 38, 58, 52, 74, 86] },
            { name: words.onComputer, color: CHART_COLORS[0], values: [18, 24, 32, 28, 40, 36, 50] },
          ]}
        />
      </ChartCard>
      {action && <em className="sws-cta">{action}</em>}
    </div>
  );
}

/** The whole path: the shelf, the phone and the dashboard, with the shoe over them. */
function StoreScene(props: StoreWords) {
  const { shop, words } = props;
  return (
    <div className="sws st-view" data-client="sports">
      {/* One line for the wide path, one for the phone's, which turns down to the dashboard. */}
      <svg className="st-path st-path-wide" viewBox="0 0 1366 350" preserveAspectRatio="none">
        <path d="M1000 190C930 270 850 150 700 150S430 330 250 214" />
      </svg>
      <svg className="st-path st-path-tall" viewBox="0 0 350 514" preserveAspectRatio="none">
        <path d="M250 100C200 110 200 190 150 180M150 235C230 230 262 270 262 350" />
      </svg>
      <div className="st-tag">
        <strong>{shop.product1}</strong>
        <b>{shop.price1}</b>
      </div>
      <Phone className="st-phone">
        <div className="st-page st-buy">
          <ProductPage words={shop} photo={SHOE} />
        </div>
        <div className="st-page st-placed">
          <TrackPage shop={shop} words={words} title={words.placed} passed={1} />
        </div>
        <div className="st-page st-packing">
          <TrackPage shop={shop} words={words} title={words.preparing} passed={2} />
        </div>
        <div className="st-page st-arrived">
          <TrackPage shop={shop} words={words} title={words.arrived} passed={3} />
        </div>
      </Phone>
      <div className="st-board">
        <div className="st-waiting">{words.waiting}</div>
        <OrderPanel {...props} at="new" action={words.start} className="st-placed" />
        <OrderPanel {...props} at="prep" action={words.handOver} className="st-packing" />
        <OrderPanel {...props} at="done" className="st-arrived" />
      </div>
      <Shot src={SHOE} sizes="(min-width: 768px) 400px, 200px" className="st-shoe" />
    </div>
  );
}

export async function StoresSection({ detail, labels, requestHref }: ServiceSectionProps) {
  const [shop, status] = await Promise.all([screenWords("e-commerce"), screenWords("systems")]);
  return (
    <ServiceSection anchor="e-commerce" className="st">
      <ServiceIntro anchor="e-commerce" detail={detail} className="st-intro" />
      <SceneSteps steps={detail.steps} alt={detail.alt} className="st-scene" numbered>
        <StoreScene shop={shop} status={status} words={detail.words} />
      </SceneSteps>
      <div className="st-foot">
        <ServiceGets detail={detail} heading={labels.gets} className="svc-bare" />
        <ServiceWho detail={detail} heading={labels.who} className="svc-bare" />
        <RequestButton label={labels.request} href={requestHref} />
      </div>
    </ServiceSection>
  );
}
