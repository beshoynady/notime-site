/**
 * Campaign planning, in a section of its own: a planning board. The goal, the audience and the message
 * are pinned to it, two platforms are picked, then the campaign is split into phases. There is no date:
 * the same four phases take three different lengths (owner).
 */
import type { CSSProperties } from "react";
import { SceneSteps, STEP_MS } from "@/components/ui/scene-steps";
import { nth } from "../frame-parts";
import { RequestButton, ServiceGets, ServiceIntro, ServiceSection, ServiceWho, type ServiceSectionProps } from "../service-section";
import { Platform, type PlatformName } from "./pr-influencers-parts";
import "./pr-influencers-planning.css";

const PLATFORMS: { name: PlatformName; picked: boolean }[] = [
  { name: "instagram", picked: true },
  { name: "tiktok", picked: true },
  { name: "snapchat", picked: false },
  { name: "youtube", picked: false },
];

/** How much of each campaign its four phases take, in percent. */
const LENGTHS = [
  [30, 26, 18, 26],
  [24, 38, 16, 22],
  [40, 20, 17, 23],
];

export function PlanningSection({ detail, labels, requestHref }: ServiceSectionProps) {
  const { words } = detail;
  const notes = [
    [words.goal, words.goalText],
    [words.audience, words.audienceText],
    [words.message, words.messageText],
  ];
  const phases = [
    [words.phase1, words.phase1Text],
    [words.phase2, words.phase2Text],
    [words.phase3, words.phase3Text],
    [words.phase4, words.phase4Text],
  ];
  const campaigns = [words.campaign1, words.campaign2, words.campaign3];
  return (
    <ServiceSection anchor="campaign-planning" className="pb">
      <div className="svc-board pk pb-board">
        <ServiceIntro anchor="campaign-planning" detail={detail} />
        <SceneSteps steps={detail.steps} lines={[words.line1, words.line2, words.line3]} alt={detail.alt} firstMs={STEP_MS} className="pk-scene pb-scene">
          <div className="pk-view pb-notes">
            {notes.map(([name, text], i) => (
              <p key={name} className="pb-note" style={nth(i)}>
                <span>{name}</span>
                <strong>{text}</strong>
              </p>
            ))}
          </div>
          <div className="pk-view pb-platforms">
            {PLATFORMS.map(({ name, picked }, i) => (
              <p key={name} data-picked={picked || undefined} style={nth(i)}>
                <Platform name={name} />
                <strong>{words[name]}</strong>
                <span>{picked ? words.picked : words.left}</span>
              </p>
            ))}
          </div>
          <div className="pk-view pb-plan">
            <div className="pb-phases">
              {phases.map(([name, text], i) => (
                <p key={name} style={nth(i)}>
                  <strong>{name}</strong>
                  <span>{text}</span>
                </p>
              ))}
            </div>
            <b>{words.lengths}</b>
            {campaigns.map((campaign, row) => (
              <div key={campaign} className="pb-campaign" style={{ "--row": row } as CSSProperties}>
                <span>{campaign}</span>
                {phases.map(([name], i) => (
                  <i key={name} style={{ ...nth(i), flexGrow: LENGTHS[row][i] }}>
                    {name}
                  </i>
                ))}
              </div>
            ))}
          </div>
          <p className="pb-note pb-goal">
            <span>{words.goal}</span>
            <strong>{words.goalText}</strong>
          </p>
        </SceneSteps>
        <ServiceGets detail={detail} heading={labels.gets} className="svc-half svc-bare" />
        <ServiceWho detail={detail} heading={labels.who} className="svc-half svc-bare" />
        <RequestButton label={detail.request ?? labels.request} href={requestHref} />
      </div>
    </ServiceSection>
  );
}
