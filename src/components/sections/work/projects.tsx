/**
 * The Work page's nine projects (D346, D351), each with its own layout, because each is a different
 * kind of work. The occasion gifts have three screens: Founders' Day, the band and Emirati Women's Day. The UAE Pro League has three screens: the pitch, the Sponsors'
 * Tournament and the gifts. The UAE Athletics Federation has two: its posts and reels, and its campaign.
 */
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import type { CSSProperties } from "react";
import { LoopToggle } from "@/components/ui/loop-toggle";
import { foundersGifts, giftBand, womensDayGifts } from "@/content/gifts";
import { athletics, catering, egyptair, federationPosts, heritage, proLeague, seaCelebration, ultimatePower, weddings } from "@/content/work";
import type { Locale } from "@/lib/locale";
import { HeritageRail } from "./heritage-rail";
import { PictureBand } from "./picture-band";
import { Clip, Picture, ProjectFacts, ProjectSection, ProjectTitle, titleId } from "./project-parts";

/** The words, then a tall clip between tall photos at different heights. */
export function SeaCelebration() {
  return (
    <ProjectSection id="sea-celebration" ground="champagne" labelledBy={titleId("sea-celebration")} className="wk-sea">
      <div className="wk-box wk-split">
        <ProjectTitle slug="sea-celebration">
          <ProjectFacts slug="sea-celebration" />
        </ProjectTitle>
        <div className="wk-trio">
          <Picture picture={seaCelebration.longTable} enter="up" sizes="(min-width: 1024px) 312px, 40vw" />
          <Clip clip={seaCelebration.walk} enter="down" order={1} />
          <div className="wk-stack">
            <Picture picture={seaCelebration.placeCard} enter="up" order={2} sizes="(min-width: 1024px) 202px, 26vw" />
            <Picture picture={seaCelebration.starTable} enter="up" order={3} sizes="(min-width: 1024px) 202px, 26vw" />
          </div>
        </div>
      </div>
    </ProjectSection>
  );
}

/** The gifts' first screen: four Founders' Day gifts, laid like bricks beside the words. */
export function OccasionGifts() {
  return (
    <ProjectSection id="occasion-gifts" ground="ivory" labelledBy={titleId("occasion-gifts")} className="wk-founders">
      <div className="wk-box wk-split wk-split-end">
        <div className="wk-stack">
          {foundersGifts.map((row, i) => (
            <div key={row[0].src} className="wk-row wk-row-level">
              {row.map((picture, j) => (
                <Picture key={picture.src} picture={picture} enter="grow" order={i * 2 + j} sizes="(min-width: 1024px) 520px, 65vw" />
              ))}
            </div>
          ))}
        </div>
        <ProjectTitle slug="occasion-gifts">
          <ProjectFacts slug="occasion-gifts" />
        </ProjectTitle>
      </div>
    </ProjectSection>
  );
}

/** The gifts' second screen: Ramadan, coffee and Founders' Day gifts slide past in one band. */
export function GiftsBand() {
  const t = useTranslations("workPage.giftsBand");
  return (
    <ProjectSection ground="ivory" labelledBy="gifts-band-title" className="wk-campaign wk-gifts-band" loops>
      <div className="wk-box wk-band-head">
        <div className="wk-text">
          <h3 id="gifts-band-title" className="wk-h3">
            {t("title")}
          </h3>
          <p className="wk-message">{t("message")}</p>
        </div>
        <LoopToggle className="wk-toggle" />
      </div>
      <PictureBand pictures={giftBand} label={t("title")} />
    </ProjectSection>
  );
}

/** The gifts' third screen: Emirati Women's Day, six gifts of one family under the words. */
export function WomensDayGifts() {
  const t = useTranslations("workPage.womensDay");
  return (
    <ProjectSection ground="champagne" labelledBy="womens-day-title" className="wk-tight">
      <div className="wk-box">
        <div className="wk-text">
          <h3 id="womens-day-title" className="wk-h3">
            {t("title")}
          </h3>
          <p className="wk-message">{t("message")}</p>
        </div>
        <div className="wk-six">
          {womensDayGifts.map((picture, i) => (
            <Picture key={picture.src} picture={picture} enter="up" order={i} sizes="(min-width: 1024px) 400px, 45vw" />
          ))}
        </div>
      </div>
    </ProjectSection>
  );
}

/** The league's first screen: the ceremony on the pitch, large. */
export function ProLeague() {
  return (
    <ProjectSection id="pro-league" ground="ivory" labelledBy={titleId("pro-league")} className="wk-league">
      <div className="wk-box wk-split wk-split-end">
        <Picture picture={proLeague.pitch} enter="grow" sizes="(min-width: 1024px) 780px, 100vw" />
        <ProjectTitle slug="pro-league">
          <ProjectFacts slug="pro-league" />
        </ProjectTitle>
      </div>
    </ProjectSection>
  );
}

/** The league's second screen: one tournament's identity on fabric, at the ceremony and in its posts. */
export function SponsorsTournament() {
  const t = useTranslations("workPage.tournament");
  return (
    <ProjectSection ground="ivory" labelledBy="tournament-title" className="wk-tight wk-tournament">
      <div className="wk-box wk-split">
        <div className="wk-text">
          <h3 id="tournament-title" className="wk-h3">
            {t("title")}
          </h3>
          <p className="wk-message">{t("message")}</p>
          <div className="wk-row wk-posts">
            <Picture picture={proLeague.fanZone} enter="up" order={4} sizes="(min-width: 1024px) 192px, 45vw" />
            <Picture picture={proLeague.results} enter="up" order={5} sizes="(min-width: 1024px) 192px, 45vw" />
          </div>
        </div>
        <div className="wk-stack">
          <Picture picture={proLeague.identity} enter="unroll" sizes="(min-width: 1024px) 800px, 100vw" />
          <div className="wk-row">
            <Picture picture={proLeague.cupLift} enter="down" order={2} sizes="(min-width: 1024px) 392px, 45vw" />
            <Picture picture={proLeague.cupAward} enter="down" order={3} sizes="(min-width: 1024px) 392px, 45vw" />
          </div>
        </div>
      </div>
    </ProjectSection>
  );
}

/** The league's third screen: the desk set, large, and the awards box, which comes down onto its plate. */
export function LeagueGifts() {
  const t = useTranslations("workPage.gifts");
  const locale = useLocale() as Locale;
  const { awardsBox } = proLeague;
  return (
    <ProjectSection ground="ivory" labelledBy="gifts-title" className="wk-tight wk-gifts">
      <div className="wk-box wk-split wk-split-end">
        <Picture picture={proLeague.giftSet} enter="side" sizes="(min-width: 1024px) 764px, 100vw" />
        <div className="wk-text">
          <div className="wk-plate">
            <div className="wk-enter wk-drop" style={{ "--order": 3 } as CSSProperties}>
              <Image src={awardsBox.src} alt={awardsBox.alt[locale]} width={awardsBox.width} height={awardsBox.height} sizes="310px" />
            </div>
          </div>
          <h3 id="gifts-title" className="wk-h3">
            {t("title")}
          </h3>
          <p className="wk-message">{t("message")}</p>
        </div>
      </div>
    </ProjectSection>
  );
}

/** From the technical setup to the finished hall: three photos that grow in size, from different occasions. */
export function Weddings() {
  const t = useTranslations("workPage.setup");
  return (
    <ProjectSection id="weddings" ground="champagne" labelledBy={titleId("weddings")}>
      <div className="wk-box">
        <div className="wk-top">
          <ProjectTitle slug="weddings" />
          <ProjectFacts slug="weddings" across />
        </div>
        <div className="wk-row wk-steps">
          <Picture picture={weddings.setup} enter="unroll" caption={t("technical")} sizes="(min-width: 1024px) 355px, 45vw" />
          <Picture picture={weddings.flowers} enter="unroll" order={3} caption={t("flowers")} sizes="(min-width: 1024px) 218px, 45vw" />
          <Picture picture={weddings.hall} enter="unroll" order={6} caption={t("ready")} sizes="(min-width: 1024px) 627px, 100vw" />
        </div>
      </div>
    </ProjectSection>
  );
}

/** The federation's posts and playing reels in one line, over the words. */
export function Athletics() {
  const post = "(min-width: 1024px) 237px, 60vw";
  return (
    <ProjectSection id="athletics" ground="ivory" labelledBy={titleId("athletics")}>
      <div className="wk-box">
        <div className="wk-row wk-five">
          <Picture picture={athletics.postPair} enter="up" sizes={post} />
          <Clip clip={athletics.reelHurdles} enter="down" order={1} />
          <Picture picture={athletics.postRunner} enter="up" order={2} sizes={post} />
          <Clip clip={athletics.reelFlag} enter="down" order={3} />
          <Picture picture={athletics.postThrower} enter="up" order={4} sizes={post} />
        </div>
        <div className="wk-top wk-top-start">
          <ProjectTitle slug="athletics" />
          <ProjectFacts slug="athletics" across />
        </div>
      </div>
    </ProjectSection>
  );
}

/** The federation's second screen: its campaign posts slide past in one band across the whole screen. */
export function FederationCampaign() {
  const t = useTranslations("workPage.campaign");
  return (
    <ProjectSection ground="ivory" labelledBy="campaign-title" className="wk-campaign" loops>
      <div className="wk-box wk-band-head">
        <div className="wk-text">
          <h3 id="campaign-title" className="wk-h3">
            {t("title")}
          </h3>
          <p className="wk-message">{t("message")}</p>
        </div>
        <LoopToggle className="wk-toggle" />
      </div>
      <PictureBand pictures={federationPosts} label={t("title")} />
    </ProjectSection>
  );
}

/** The heritage photos in a row across the whole screen, which scrolls sideways. */
export function Heritage() {
  const t = useTranslations("workPage.rail");
  const { tent, cart, sunset, carts, coffee } = heritage;
  return (
    <ProjectSection id="heritage" ground="champagne" labelledBy={titleId("heritage")} className="wk-heritage">
      <HeritageRail title={<ProjectTitle slug="heritage" />} labels={{ row: t("label"), previous: t("previous"), next: t("next") }}>
        {[tent, cart, sunset, carts, coffee].map((picture, i) => (
          <Picture key={picture.src} picture={picture} enter="side" order={i} sizes="(min-width: 1024px) 520px, 315px" />
        ))}
      </HeritageRail>
      <div className="wk-box">
        <ProjectFacts slug="heritage" across />
      </div>
    </ProjectSection>
  );
}

/** A laid table seen as two rows of photos of unequal width. */
export function Catering() {
  return (
    <ProjectSection id="catering" ground="ivory" labelledBy={titleId("catering")} className="wk-catering">
      <div className="wk-box wk-split">
        <ProjectTitle slug="catering">
          <ProjectFacts slug="catering" />
        </ProjectTitle>
        <div className="wk-stack">
          <div className="wk-row wk-row-level">
            <Picture picture={catering.buffet} enter="grow" sizes="(min-width: 1024px) 547px, 65vw" />
            <Picture picture={catering.cups} enter="grow" order={1} sizes="(min-width: 1024px) 247px, 30vw" />
          </div>
          <div className="wk-row wk-row-level">
            <Picture picture={catering.drinks} enter="grow" order={2} sizes="(min-width: 1024px) 208px, 26vw" />
            <Picture picture={catering.host} enter="grow" order={3} sizes="(min-width: 1024px) 198px, 25vw" />
            <Picture picture={catering.table} enter="grow" order={4} sizes="(min-width: 1024px) 372px, 46vw" />
          </div>
        </div>
      </div>
    </ProjectSection>
  );
}

/** The pavilion: one photo and the words. */
export function EgyptAir() {
  return (
    <ProjectSection id="egyptair" ground="champagne" labelledBy={titleId("egyptair")} className="wk-egyptair">
      <div className="wk-box wk-split wk-split-end">
        <Picture picture={egyptair.pavilion} enter="unroll" sizes="(min-width: 1024px) 780px, 100vw" />
        <ProjectTitle slug="egyptair">
          <ProjectFacts slug="egyptair" />
        </ProjectTitle>
      </div>
    </ProjectSection>
  );
}

/** A tall reel between the name and the facts. */
export function UltimatePower() {
  return (
    <ProjectSection id="ultimate-power" ground="ivory" labelledBy={titleId("ultimate-power")}>
      <div className="wk-box wk-middle">
        <ProjectTitle slug="ultimate-power" />
        <Clip clip={ultimatePower.stand} enter="up" />
        <ProjectFacts slug="ultimate-power" />
      </div>
    </ProjectSection>
  );
}
