/**
 * Social media, in a section of its own: one very large phone with the words on both sides. The
 * brand's page fills with posts, one of them plays as a short video, then a customer asks a question
 * and is answered. The buttons on the phone are a picture of an app, not controls.
 */
import { SceneSteps, STEP_MS } from "@/components/ui/scene-steps";
import { RESTAURANT_PHOTOS } from "@/content/specialty-pages/marketing-brand";
import { nth } from "../frame-parts";
import { Photo, Platform, Sign, type PlatformName } from "../scene-parts";
import { RequestButton, ServiceGets, ServiceIntro, ServiceSection, ServiceWho, type ServiceSectionProps } from "../service-section";
import { DishMark } from "./marketing-brand-parts";
import "./marketing-brand-social.css";

/** Every platform the accounts are on, named under the words. */
const PLATFORMS: PlatformName[] = ["instagram", "tiktok", "snapchat", "youtube", "x", "facebook", "linkedin"];

/** The brand's picture, a round one with its mark. */
const Avatar = () => (
  <span className="sm-face sm-ours">
    <DishMark />
  </span>
);

/** The page's nine posts. */
function Posts({ slogan }: { slogan: string }) {
  const photos = RESTAURANT_PHOTOS.posts.map((post, i) => <Photo key={i} photo={post} sizes="240px" />);
  const posts = [...photos.slice(0, 2), <DishMark key="mark" />, ...photos.slice(2, 4), <b key="slogan">{slogan}</b>, ...photos.slice(4)];
  return (
    <div className="sm-posts">
      {posts.map((post, i) => (
        <span key={i} style={nth(i)}>
          {post}
        </span>
      ))}
    </div>
  );
}

export function SocialSection({ detail, labels, requestHref }: ServiceSectionProps) {
  const { words } = detail;
  const talk = [
    { who: words.customer, text: words.question },
    { who: words.brand, text: words.reply, ours: true },
    { who: words.customer, text: words.thanks },
  ];
  return (
    <ServiceSection anchor="social" className="sm">
      <div className="svc-board pk mk sm-board">
        <ServiceIntro anchor="social" detail={detail} />
        <ul className="sm-platforms">
          {PLATFORMS.map((name) => (
            <li key={name}>
              <Platform name={name} />
              {words[name]}
            </li>
          ))}
        </ul>
        <SceneSteps steps={detail.steps} lines={[words.line1, words.line2, words.line3]} alt={detail.alt} example={words.example} firstMs={STEP_MS} className="pk-scene sm-scene">
          <div className="pk-art pk-phone">
            <div className="pk-view sm-page">
              <div className="sm-profile">
                <Avatar />
                <p>
                  <b>{words.brand}</b>
                  {words.bio}
                </p>
              </div>
              <div className="sm-buttons">
                <span>{words.follow}</span>
                <span>{words.message}</span>
              </div>
              <Posts slogan={words.slogan} />
              <div className="sm-nav">
                {(["home", "search", "plus", "comment", "person"] as const).map((name) => (
                  <Sign key={name} name={name} />
                ))}
              </div>
            </div>
            <div className="pk-view sm-reel">
              <Photo photo={RESTAURANT_PHOTOS.video} sizes="(min-width: 1200px) 640px, 420px" />
              {[0, 1, 2, 3].map((i) => (
                <i key={i} className="sm-heart" style={nth(i)}>
                  <Sign name="heart" />
                </i>
              ))}
              <div className="sm-actions">
                {(["heart", "comment", "send"] as const).map((name, i) => (
                  <span key={name}>
                    <Sign name={name} />
                    {[words.like, words.comment, words.share][i]}
                  </span>
                ))}
              </div>
              <div className="sm-caption">
                <b>
                  <Avatar />
                  {words.brand}
                </b>
                {words.reel}
              </div>
              <u />
            </div>
            <div className="pk-view sm-talk">
              <Photo photo={RESTAURANT_PHOTOS.asked} sizes="420px" />
              <div className="sm-signs">
                <Sign name="heart" />
                <Sign name="comment" />
                <Sign name="send" />
              </div>
              {talk.map(({ who, text, ours }, i) => (
                <div key={text} className="sm-bubble" style={nth(i)}>
                  {ours ? (
                    <Avatar />
                  ) : (
                    <span className="sm-face">
                      <Sign name="person" />
                    </span>
                  )}
                  <p>
                    <b>{who}</b>
                    {text}
                  </p>
                </div>
              ))}
            </div>
            <i className="sm-camera" />
          </div>
        </SceneSteps>
        <ServiceGets detail={detail} heading={labels.gets} className="svc-half sm-card mk-card" />
        <ServiceWho detail={detail} heading={labels.who} className="svc-half sm-card mk-card" />
        <RequestButton label={detail.request ?? labels.request} href={requestHref} />
      </div>
    </ServiceSection>
  );
}
