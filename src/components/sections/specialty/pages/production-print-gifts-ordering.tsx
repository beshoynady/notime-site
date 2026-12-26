/**
 * Print ordering, in a section of its own: a company's order on a large screen, and its parcel beside
 * it. Cards and a quantity are chosen; the proof is approved; the cards go into the parcel, which is
 * closed, taped and labelled. The screen is a picture of a request, not a page that exists (OQ 83).
 */
import type { ReactNode } from "react";
import { SceneSteps, STEP_MS } from "@/components/ui/scene-steps";
import { nth } from "../frame-parts";
import { Done, Sign } from "../scene-parts";
import { RequestButton, ServiceGets, ServiceIntro, ServiceSection, ServiceWho, type ServiceSectionProps } from "../service-section";
import { Carton, Logo, Mark } from "./production-print-gifts-marks";
import "./production-print-gifts-ordering.css";

export function OrderingSection({ detail, labels, requestHref }: ServiceSectionProps) {
  const { words } = detail;

  /** The company's business card. */
  const card = (
    <div className="or-card">
      <Logo client="company" name={words.logo} />
    </div>
  );
  const designs: [string, ReactNode][] = [
    [words.cards, card],
    [
      words.brochure,
      <i key="brochure" className="or-brochure">
        <Mark client="company" />
      </i>,
    ],
    [
      words.rollup,
      <i key="rollup" className="or-rollup">
        <Mark client="company" />
      </i>,
    ],
    [
      words.bags,
      <i key="bags" className="or-bag">
        <Mark client="company" />
      </i>,
    ],
  ];

  return (
    <ServiceSection anchor="print-ordering" className="or">
      <div className="svc-board svc-bare pk sl or-board">
        <ServiceIntro anchor="print-ordering" detail={detail} />
        <SceneSteps
          steps={detail.steps}
          lines={[words.line1, words.line2, words.line3]}
          alt={detail.alt}
          example={words.example}
          firstMs={STEP_MS}
          className="pk-scene sl-row or-scene"
        >
          <div className="or-art">
            <div className="or-screen">
              <div className="or-bar">
                <Logo client="company" name={words.logo} />
                <span>{words.page}</span>
                <span>{words.branch}</span>
              </div>
              <div className="or-pages">
                <div className="pk-view or-list">
                  <b>{words.designs}</b>
                  {designs.map(([design, picture], i) => (
                    <div key={design} style={nth(i)}>
                      <span>{picture}</span>
                      <b>{design}</b>
                      {i === 0 ? (
                        <em>
                          {words.quantity} <b>{words.amount}</b>
                        </em>
                      ) : (
                        <small>
                          <Sign name="check" />
                          {words.ready}
                        </small>
                      )}
                    </div>
                  ))}
                </div>
                <div className="pk-view or-proof">
                  <div>{card}</div>
                  <p>
                    <b>{words.proof}</b>
                    {words.item}
                    <span>
                      <u>{words.approve}</u>
                      <Done>{words.approved}</Done>
                    </span>
                  </p>
                </div>
                <div className="pk-view or-status">
                  <ul>
                    <li>{words.order}</li>
                    {[words.got, words.agreed, words.printing, words.sent].map((state, i) => (
                      <li key={state} style={nth(i)}>
                        <i className="sl-tick">
                          <Sign name="check" />
                        </i>
                        {state}
                      </li>
                    ))}
                  </ul>
                  <div>
                    {card}
                    <b>{words.item}</b>
                    <small>{words.same}</small>
                  </div>
                </div>
              </div>
            </div>
            <div className="or-parcel">
              <Carton
                size={[300, 190, 210]}
                front={
                  <span className="or-label">
                    <Logo client="company" name={words.logo} />
                  </span>
                }
                side={null}
                top={<i />}
              >
                {[0, 1, 2].map((i) => (
                  <div key={i} className="or-going" style={nth(i)}>
                    {card}
                  </div>
                ))}
              </Carton>
              <div className="or-shown">{card}</div>
            </div>
          </div>
        </SceneSteps>
        <ServiceGets detail={detail} heading={labels.gets} className="svc-half" />
        <ServiceWho detail={detail} heading={labels.who} className="svc-half" />
        <RequestButton label={detail.request ?? labels.request} href={requestHref} message={detail.message} />
      </div>
    </ServiceSection>
  );
}
