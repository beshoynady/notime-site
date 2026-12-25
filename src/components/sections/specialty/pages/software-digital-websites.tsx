/**
 * Websites, in a section of its own (D325): the client's site fills the whole width, and the words
 * stand under it in three columns. The site is shown in the page's language, then in the other one
 * with its layout mirrored, then the restaurant's team changes its headline and photo. On phones the
 * same site is on a phone.
 */
import { getLocale } from "next-intl/server";
import type { ReactNode } from "react";
import type { ScreenWords } from "@/content/specialty-pages";
import { RESTAURANT } from "@/content/specialty-pages/software-digital";
import { localeDir, otherLocale, type Locale } from "@/lib/locale";
import { SceneSteps } from "@/components/ui/scene-steps";
import "./software-digital-websites.css";
import { RequestButton, ServiceGets, ServiceIntro, ServiceSection, type ServiceSectionProps } from "./software-digital-details";
import { copyIn, Shot } from "./software-digital-parts";
import { Dishes, RestaurantBar } from "./software-digital-site";

type SiteWords = ScreenWords<"site">;

/** The site's photo at the section's full width, or the phone's. */
const SITE_SIZES = "(min-width: 768px) 100vw, 300px";

/** The headline and its line, inside the site's card. */
function Headline({ title, line, className }: { title: string; line: string; className?: string }) {
  return (
    <div className={className}>
      <strong>{title}</strong>
      <small>{line}</small>
    </div>
  );
}

/** One view of the site: its bar, its photo (`children`), the headline's card and the dishes a phone has room for. */
function SiteView({ lang, words, headline, children }: { lang: Locale; words: SiteWords; headline: ReactNode; children: ReactNode }) {
  return (
    <div className="ws-site" lang={lang} dir={localeDir(lang)}>
      <RestaurantBar words={words} lang={lang} />
      <div className="ws-photo">{children}</div>
      <div className="ws-card">
        {headline}
        <div className="ws-actions">
          <em className="sws-cta">{words.book}</em>
          <em className="sws-cta sws-soft">{words.menu}</em>
        </div>
      </div>
      <Dishes words={words} photos={RESTAURANT.dishes} />
    </div>
  );
}

/** The three views, one over the other; the scene's step wipes the next one in. */
async function SiteScene({ edit }: { edit: Record<string, string> }) {
  const locale = (await getLocale()) as Locale;
  const other = otherLocale(locale);
  const [here, there] = (await Promise.all([copyIn(locale), copyIn(other)])).map((copy) => copy.services.stories.websites.screen as SiteWords);
  const food = <Shot src={RESTAURANT.photo} sizes={SITE_SIZES} className="sws-food" />;
  return (
    <div className="ws-frame" data-client="restaurant">
      <SiteView lang={locale} words={here} headline={<Headline title={here.title} line={here.line} />}>
        {food}
      </SiteView>
      <SiteView lang={other} words={there} headline={<Headline title={there.title} line={there.line} />}>
        {food}
      </SiteView>
      <SiteView
        lang={locale}
        words={here}
        headline={
          <>
            <div className="ws-tools">
              {[edit.toolTitle, edit.toolPhoto, edit.toolLink, edit.publish].map((tool) => (
                <span key={tool}>{tool}</span>
              ))}
            </div>
            <div className="ws-change">
              <Headline title={here.title} line={here.line} className="ws-old" />
              <Headline title={edit.title} line={edit.line} className="ws-new" />
            </div>
          </>
        }
      >
        <Shot src={RESTAURANT.edited} sizes={SITE_SIZES} />
        <div className="ws-old">{food}</div>
      </SiteView>
    </div>
  );
}

/** The kinds of website, in place of "who it's for"; a web application is shown whole in the systems' section. */
function SiteKinds({ words }: { words: Record<string, string> }) {
  return (
    <div className="svc-text ws-kinds">
      <h3>{words.kindsTitle}</h3>
      <ul>
        <li>
          <strong>{words.kind1}</strong>
          <p>{words.kind1Text}</p>
        </li>
        <li>
          <strong>{words.kind2}</strong>
          <p>{words.kind2Text}</p>
        </li>
        <li>
          <a href="#systems">{words.kind3}</a>
          <p>{words.kind3Text}</p>
        </li>
      </ul>
    </div>
  );
}

export function WebsitesSection({ detail, labels, requestHref }: ServiceSectionProps) {
  return (
    <ServiceSection anchor="websites" className="ws">
      <ServiceIntro anchor="websites" detail={detail} className="ws-intro" />
      <SceneSteps steps={detail.steps} alt={detail.alt} className="ws-scene">
        <SiteScene edit={detail.words} />
      </SceneSteps>
      <SiteKinds words={detail.words} />
      <ServiceGets detail={detail} heading={detail.words.getsTitle} className="ws-gets" />
      <RequestButton label={labels.request} href={requestHref} />
    </ServiceSection>
  );
}
