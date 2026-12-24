/**
 * The websites service on the stage: the example site in the window and the same site on the phone.
 * It also holds the opening scene, which plays on these very screens (`service-pages.md`):
 * the page as a design whose photo is changed and approved, then the live site, its phone and its
 * dashboard, with one order showing on all three at once. The scene's own parts (`data-scene-only`)
 * show while it plays (`software-digital-scene.css`).
 */
import { getLocale } from "next-intl/server";
import type { SceneWords, ScreenWords } from "@/content/specialty-pages";
import { PHOTO_CHOICES } from "@/content/specialty-pages/software-digital";
import { localeDir, type Locale } from "@/lib/locale";
import type { Drawn } from "../frame-parts";
import { copyIn, Screens, Shot, WINDOW_SIZES } from "./software-digital-parts";

/** The example site's words, which the hero's scene draws too. */
export type SiteWords = SceneWords<"code-screen">;

/** The site's photo; while the page is a design, the first choice covers it, with the selection's outline. */
function SitePhoto({ src, sizes, design }: { src: string; sizes: string; design?: boolean }) {
  return (
    <div className="sws-photo">
      <Shot src={src} sizes={sizes} />
      {design && (
        <div data-scene-only="">
          <Shot src={PHOTO_CHOICES[0]} sizes={sizes} className="sws-before" />
          <i className="sws-outline" />
        </div>
      )}
    </div>
  );
}

/** The example site's home page in one language, as the window shows it. */
function SitePage({ words, photo, lang, main }: { words: SiteWords; photo: string; lang: Locale; main: boolean }) {
  return (
    <div className="sws-page" lang={lang} dir={localeDir(lang)} data-main={main || undefined}>
      <div className="sws-nav">
        <strong>{words.brand}</strong>
        <span>{words.home}</span>
        <span>{words.services}</span>
        <span>{words.work}</span>
        <em>{words.contact}</em>
      </div>
      <SitePhoto src={photo} sizes={WINDOW_SIZES} design={main} />
      <div className="sws-title">
        <strong>{words.title}</strong>
        <em>{words.cta}</em>
      </div>
    </div>
  );
}

/** The new order's mark: a tick in a filled circle. */
function OrderMark() {
  return (
    <svg viewBox="0 0 24 24" className="sws-tick" aria-hidden="true">
      <circle cx="12" cy="12" r="12" />
      <path d="M7 12.5l3.4 3.4L17 9" />
    </svg>
  );
}

/** The one order as a notice, on the site and on the phone. */
function OrderNotice({ label }: { label: string }) {
  return (
    <span className="sws-notice" data-scene-only="">
      <OrderMark />
      {label}
    </span>
  );
}

/** What the design tool adds around the page: the photos to choose from, the cursor and the approval stamp. */
function DesignTool({ approved }: { approved: string }) {
  return (
    <div className="sws-tool" data-scene-only="">
      <div className="sws-choices">
        {PHOTO_CHOICES.map((src) => (
          <Shot key={src} src={src} sizes="160px" />
        ))}
        <i className="sws-chosen" />
        <svg viewBox="0 0 24 24" className="sws-cursor">
          <path d="M4 2l15 11.5-6.6.9 3.9 6.7-2.8 1.6-3.8-6.8L5.4 20z" />
        </svg>
      </div>
      <b className="sws-stamp">{approved}</b>
    </div>
  );
}

/** The product's dashboard: its orders, the new one arriving on top of the branches' own. */
function OrdersBoard({ brand, photo, title, order, words }: { brand: string; photo: string; title: string; order: string; words: ScreenWords<"dashboard"> }) {
  const rows = [
    [words.branch1, words.done],
    [words.branch2, words.busy],
    [words.branch3, words.done],
  ];
  return (
    <div className="sws-board" data-scene-only="">
      <div className="sws-board-head">
        <Shot src={photo} sizes="120px" />
        <strong>{title}</strong>
        <small>{brand}</small>
      </div>
      <div className="sws-board-rows">
        <p className="sws-board-new">
          <OrderMark />
          <strong>{order}</strong>
        </p>
        <div className="sws-board-old">
          {rows.map(([branch, status]) => (
            <p key={branch}>
              <span>{branch}</span>
              <small>{status}</small>
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}

/** I. The site on the window, turning between its Arabic and English pages, and on the phone. */
export async function SiteScreens({ visual, words }: Drawn<"site">) {
  const locale = (await getLocale()) as Locale;
  const other: Locale = locale === "ar" ? "en" : "ar";
  const [here, there] = await Promise.all([copyIn(locale), copyIn(other)]);
  const site = here.hero.scene as SiteWords;
  const scene = here.services.scene ?? {};
  return (
    <Screens
      alt={words.alt}
      className="sws-site"
      window={
        <>
          <SitePage words={there.hero.scene as SiteWords} photo={visual.photo} lang={other} main={false} />
          <SitePage words={site} photo={visual.photo} lang={locale} main />
          <span className="sws-langs">
            <b>ع</b>
            <b className="lat">EN</b>
          </span>
          <OrderNotice label={scene.order} />
        </>
      }
      phone={
        <>
          <SitePhoto src={visual.photo} sizes="360px" design />
          <div className="sws-pad">
            <strong className="sws-big">{site.title}</strong>
            <span className="sws-row">{site.events}</span>
            <span className="sws-row">{site.gifts}</span>
            <em className="sws-cta">{site.cta}</em>
          </div>
          <i className="sws-tap" />
          <OrderNotice label={scene.order} />
        </>
      }
    >
      <DesignTool approved={scene.approved} />
      <OrdersBoard brand={site.brand} photo={visual.photo} title={scene.orders} order={scene.order} words={here.services.stories.systems.screen as ScreenWords<"dashboard">} />
      <i className="sws-pulse sws-pulse-site" data-scene-only="" />
      <i className="sws-pulse sws-pulse-board" data-scene-only="" />
      {/* Unseen: its animation is as long as the scene, so its end ends the scene. */}
      <i className="sws-clock" data-scene-only="" data-scene-end="" />
    </Screens>
  );
}
