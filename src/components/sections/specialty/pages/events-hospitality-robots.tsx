/**
 * Robots, in a section of its own: one wide picture that melts into the words, and four buttons, one
 * for each role the robot can take at an event. What the robot and the guest say is real text over
 * the picture. NO TIME brings the robots; it doesn't make them.
 */
import Image from "next/image";
import { SceneSteps } from "@/components/ui/scene-steps";
import { ROBOT_PHOTOS } from "@/content/specialty-pages/events-hospitality";
import "./events-hospitality-robots.css";
import { RequestButton, ServiceGets, ServiceIntro, ServiceSection, ServiceWho, type ServiceSectionProps } from "../service-section";

export function RobotsSection({ detail, labels, requestHref }: ServiceSectionProps) {
  const { words } = detail;
  const robot = (text: string) => (
    <p className="rb-robot">
      <small>{words.robot}</small>
      {text}
    </p>
  );
  const talks = [
    robot(words.say1),
    <>
      <p>
        <small>{words.guest}</small>
        {words.ask2}
      </p>
      {robot(words.say2)}
    </>,
    robot(words.say3),
  ];
  return (
    <ServiceSection anchor="robots" className="rb">
      <div className="svc-board svc-beside">
        <ServiceIntro anchor="robots" detail={detail} />
        <SceneSteps steps={detail.steps} notes={[words.note1, words.note2, words.note3, words.note4]} alt={detail.alt} numbered>
          {ROBOT_PHOTOS.map((photo, i) => (
            <div key={photo} className="rb-role">
              <Image src={photo} alt="" fill sizes="(min-width: 768px) 90vw, 190vw" className="object-cover" />
              <div className="rb-talk">{talks[i]}</div>
            </div>
          ))}
        </SceneSteps>
        <ServiceGets detail={detail} heading={labels.gets} className="svc-half" />
        <ServiceWho detail={detail} heading={labels.who} className="svc-half rb-who">
          <p>{words.depends}</p>
        </ServiceWho>
        <RequestButton label={detail.request ?? labels.request} href={requestHref} />
      </div>
    </ServiceSection>
  );
}
