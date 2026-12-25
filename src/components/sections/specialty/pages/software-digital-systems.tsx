/**
 * Systems, in a section of its own (D325): the dashboard is the picture, and the explanation stands
 * beside the parts it is about. A ring moves from part to part, and its note lights. On phones the
 * dashboard is the one the manager has on their phone.
 */
import { SceneSteps } from "@/components/ui/scene-steps";
import "./software-digital-systems.css";
import { RequestButton, ServiceGets, ServiceIntro, ServiceSection, ServiceWho, type ServiceSectionProps } from "./software-digital-details";
import { LineIcon } from "./software-digital-icons";
import { Phone, PhoneBar, screenWords } from "./software-digital-parts";
import { BranchCards, Dashboard, OrdersList, StockAlert } from "./software-digital-screens";

/** The dashboard's parts in the order of the notes; the phone draws the same parts. */
const SPOTS = [".sws-orders, .sws-list", ".sws-alert", ".sws-card:nth-last-child(2)", ".sws-card:last-child"];

export async function SystemsSection({ detail, labels, requestHref }: ServiceSectionProps) {
  const screen = await screenWords("systems");
  const { note1, note2, note3, note4 } = detail.words;
  return (
    <ServiceSection anchor="systems" className="sy">
      <ServiceIntro anchor="systems" detail={detail} className="sy-intro" />
      <SceneSteps steps={detail.steps} notes={[note1, note2, note3, note4]} spots={SPOTS} alt={detail.alt} className="sy-scene">
        <div className="sws sws-dash" data-client="catering">
          <div className="sws-win">
            <Dashboard words={screen} />
          </div>
          <Phone className="sy-phone">
            <PhoneBar>
              <strong>{screen.phoneTitle}</strong>
              <LineIcon name="bell" />
            </PhoneBar>
            <OrdersList words={screen} count={3} />
            <StockAlert words={screen} />
            <BranchCards words={screen} />
          </Phone>
        </div>
      </SceneSteps>
      <ServiceGets detail={detail} labels={labels} className="svc-bare sy-gets" />
      <ServiceWho detail={detail} labels={labels} className="svc-bare sy-who" />
      <RequestButton label={labels.request} href={requestHref} />
    </ServiceSection>
  );
}
