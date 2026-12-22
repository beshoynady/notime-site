/**
 * What only Websites & Apps shows: the hero's scene and its six frame pictures, each an interface
 * drawn in code on the blank screen of a Flow still (D202), handed to the template by its route,
 * so no other page downloads them. Every screen is an example and says so; the small photos inside
 * them are stock. Each frame is one picture to screen readers, described by its `alt`.
 */
import "./software-digital.css";
import { getLocale, getMessages } from "next-intl/server";
import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { ExampleTag } from "@/components/ui/example-tag";
import { NoGlyph } from "@/components/ui/no-mark";
import { getSpecialtyCopy, type FilmData, type FrameVisual, type SceneWords, type ScreenWords, type SCREEN_KEYS } from "@/content/specialty-pages";
import { cn } from "@/lib/cn";
import type { Locale } from "@/lib/locale";
import { FRAME_SIZES, type PageKinds } from "../frame-parts";

/** A kind's data from `FrameVisual`. */
type Visual<K extends FrameVisual["kind"]> = Extract<FrameVisual, { kind: K }>;

/** A drawn frame's props: its data and its words (`SCREEN_KEYS` lists them for its kind). */
type Drawn<K extends keyof typeof SCREEN_KEYS> = { visual: Visual<K>; words: ScreenWords<K> };

/** The example site's words, as the hero scene and the websites frame draw them. */
type SiteWords = SceneWords<"code-screen">;

/** The example app's words, shared by the apps and UX frames. */
type AppWords = ScreenWords<"app">;

/** An index for a staggered animation, as the `--n` its CSS reads. */
const nth = (n: number) => ({ "--n": n }) as CSSProperties;

/** The page's copy in one language, for the drawings that show words from another story or language. */
async function copyIn(locale: string) {
  return getSpecialtyCopy(await getMessages({ locale }), "software-digital");
}

/** The photo the interface is drawn on, pushing in slowly, with the screen moving as one with it. */
function Cam({ src, className, sizes = FRAME_SIZES, children }: { src: string; className?: string; sizes?: string; children: ReactNode }) {
  return (
    <div className="sw-view" aria-hidden="true">
      <div className={cn("sw-cam", className)}>
        <Image src={src} alt="" fill sizes={sizes} className="object-cover" />
        {children}
      </div>
    </div>
  );
}

/** A small photo inside a drawn screen, filling its box. */
function Shot({ src, className, sizes = "160px" }: { src: string; className?: string; sizes?: string }) {
  return (
    <span className={cn("sw-shot", className)}>
      <Image src={src} alt="" fill sizes={sizes} className="object-cover" />
    </span>
  );
}

/**
 * The example site's page: its bar, its hero with a photo, and three cards. It reads the page's own
 * language and direction, unless `lang` sets another (the websites frame shows both).
 */
function DemoPage({ words, photo, cards, lang }: { words: SiteWords; photo: string; cards: string[]; lang?: Locale }) {
  const captions = [words.events, words.marketing, words.gifts];
  return (
    <div className="sw-pg" lang={lang} dir={lang && (lang === "ar" ? "rtl" : "ltr")}>
      <div className="sw-nv">
        <strong>{words.brand}</strong>
        <small>{words.home}</small>
        <small>{words.services}</small>
        <small>{words.work}</small>
        <em>{words.contact}</em>
      </div>
      <div className="sw-hr">
        <div>
          <strong>{words.title}</strong>
          <p>{words.line}</p>
          <em>{words.cta}</em>
        </div>
        <Shot src={photo} className="sw-im" />
      </div>
      <div className="sw-cd">
        {cards.map((src, i) => (
          <figure key={src}>
            <Shot src={src} />
            <figcaption>{captions[i]}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

/**
 * The hero's scene: a cursor blinks on the laptop's blank screen, the site's code types in, a
 * wireframe draws, then the page itself appears and a "Live" pill pops up, which ends the scene.
 * The drawn site is an example, so the scene says so (owner, OQ 60).
 */
function CodeScreen({ film, words }: { film: Extract<FilmData, { kind: "code-screen" }>; words: SiteWords }) {
  const code = ['<section class="hero">', `  <h1>${words.title}</h1>`, `  <a class="cta">${words.cta}</a>`, "</section>", '<nav class="services">', '  <a href="/events">…</a>'];
  return (
    <>
      <Cam src={film.still} className="sw-film-cam" sizes="(min-width: 1024px) 1070px, 790px">
        <div className="sw-scr sw-fs">
          <i className="sw-cur" />
          <div className="sw-code" dir="ltr">
            {code.map((line, i) => (
              <code key={i} className="lat" style={nth(i)}>
                {line}
              </code>
            ))}
          </div>
          <div className="sw-wf">
            {["a", "b", "c", "d", "e"].map((part) => (
              <i key={part} className={`sw-wf-${part}`} />
            ))}
          </div>
          <DemoPage words={words} photo={film.photo} cards={film.cards} />
          <b className="sw-live" data-scene-end>
            {words.live}
          </b>
        </div>
      </Cam>
      <ExampleTag className="sw-ex sw-film-ex" />
    </>
  );
}

/** I. The same example site on a monitor, turning between its Arabic and English pages. */
async function Site({ visual, words }: Drawn<"site">) {
  const [ar, en] = await Promise.all([copyIn("ar"), copyIn("en")]);
  return (
    <div className="sp-v sw-v" role="img" aria-label={words.alt}>
      <Cam src={visual.src}>
        <div className="sw-scr sw-ss">
          <div className="sw-side sw-side-ar">
            <DemoPage words={ar.hero.scene as SiteWords} photo={visual.photo} cards={visual.cards} lang="ar" />
          </div>
          <div className="sw-side sw-side-en">
            <DemoPage words={en.hero.scene as SiteWords} photo={visual.photo} cards={visual.cards} lang="en" />
          </div>
          <span className="sw-tg">
            <b className="sw-tg-ar">ع</b>
            <b className="sw-tg-en lat">EN</b>
          </span>
        </div>
      </Cam>
      <ExampleTag className="sw-ex" />
    </div>
  );
}

/** The app's tab bar: Home is the open tab. */
function TabBar({ words }: { words: AppWords }) {
  return (
    <div className="sw-tb">
      {[words.home, words.bookings, words.tickets, words.account].map((tab, i) => (
        <small key={i} className={i === 0 ? "sw-on" : undefined}>
          <b />
          {tab}
        </small>
      ))}
    </div>
  );
}

/** The example app's events list, scrolling, with a tap landing; on the apps and UX frames. */
function AppFeed({ words, feed }: { words: AppWords; feed: string[] }) {
  const events = [1, 2, 3, 4, 5] as const;
  return (
    <div className="sw-ap">
      <strong className="sw-tp">{words.title}</strong>
      <div className="sw-fd">
        {events.map((n, i) => (
          <figure key={n}>
            <Shot src={feed[i]} sizes="60px" />
            <figcaption>
              <strong>{words[`event${n}`]}</strong>
              <small>{words[`time${n}`]}</small>
            </figcaption>
          </figure>
        ))}
      </div>
      <TabBar words={words} />
      <i className="sw-tap" />
    </div>
  );
}

/** II. The example events app on two phones: the feed scrolls on one, a seat is booked on the other. */
function App({ visual, words }: Drawn<"app">) {
  return (
    <div className="sp-v sw-v" role="img" aria-label={words.alt}>
      <Cam src={visual.src}>
        <div className="sw-scr sw-pa">
          <AppFeed words={words} feed={visual.feed} />
        </div>
        <div className="sw-scr sw-pb">
          <div className="sw-ap sw-dt">
            <Shot src={visual.detail} className="sw-hero" sizes="140px" />
            <div className="sw-bd">
              <strong>{words.event2}</strong>
              <small>{words.time2}</small>
              <small className="sw-seats">{words.seats}</small>
              <em>{words.book}</em>
            </div>
            <i className="sw-tap" />
            <TabBar words={words} />
          </div>
        </div>
      </Cam>
      <ExampleTag className="sw-ex" />
    </div>
  );
}

/** III. An example orders dashboard on a wall screen: the figures, the week's line and the branches fill in; three roles below. */
function Dashboard({ visual, words }: Drawn<"dashboard">) {
  const figures = [
    [words.today, visual.today],
    [words.progress, visual.progress],
    [words.prep, words.prepTime],
  ];
  const branches = [words.branch1, words.branch2, words.branch3];
  return (
    <div className="sp-v sw-v sw-dash" role="img" aria-label={words.alt}>
      <Cam src={visual.src}>
        <div className="sw-scr sw-ds">
          <div className="sw-sb">
            <NoGlyph />
            {[words.overview, words.orders, words.branches, words.reports].map((item, i) => (
              <small key={i} className={i === 0 ? "sw-on" : undefined}>
                {item}
              </small>
            ))}
          </div>
          <div className="sw-mn">
            <div className="sw-kp">
              {figures.map(([label, value]) => (
                <div key={label}>
                  <small>{label}</small>
                  <strong>{value}</strong>
                </div>
              ))}
            </div>
            <div className="sw-cw">
              <small>{words.week}</small>
              <svg viewBox="0 0 200 70" preserveAspectRatio="none">
                <path pathLength={1} d="M0,60 L33,50 L66,54 L100,36 L133,40 L166,22 L200,12" />
              </svg>
              <div className="sw-dy">
                {words.days.split(" ").map((day, i) => (
                  <small key={i}>{day}</small>
                ))}
              </div>
            </div>
            <div className="sw-tbl">
              <div className="sw-th">
                <small>{words.branch}</small>
                <small>{words.orders}</small>
                <small>{words.status}</small>
              </div>
              {visual.rows.map((row, i) => (
                <div key={i} className="sw-tr" style={nth(i)}>
                  <small>{branches[i]}</small>
                  <small>{row.orders}</small>
                  <small className={row.done ? "sw-done" : "sw-busy"}>{row.done ? words.done : words.busy}</small>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Cam>
      <div className="sw-roles" aria-hidden="true">
        {[words.admin, words.editor, words.viewer].map((role, i) => (
          <span key={role} style={nth(i)}>
            {role}
          </span>
        ))}
      </div>
      <ExampleTag className="sw-ex" />
    </div>
  );
}

/** IV. An example store on a tablet: a product is picked, added to the cart (the badge counts it) and ordered. */
function Shop({ visual, words }: Drawn<"shop">) {
  const names = [words.product1, words.product2, words.product3, words.product4];
  return (
    <div className="sp-v sw-v" role="img" aria-label={words.alt}>
      <Cam src={visual.src}>
        <div className="sw-scr sw-sh">
          <div className="sw-gd">
            {visual.products.map((src, i) => (
              // The second product is the one picked.
              <figure key={src} className={i === 1 ? "sw-pick" : undefined}>
                <Shot src={src} sizes="80px" />
                <figcaption>{names[i]}</figcaption>
              </figure>
            ))}
          </div>
          <div className="sw-pn">
            <strong>{words.name}</strong>
            <small>{words.detail}</small>
            <div className="sw-qty">
              <small>{words.qty}</small>
              <b>−</b>
              <b>1</b>
              <b>+</b>
            </div>
            <span className="sw-cta">{words.add}</span>
          </div>
          <span className="sw-bdg lat">1</span>
          <div className="sw-ok">
            <svg viewBox="0 0 24 24">
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
            <b>{words.placed}</b>
          </div>
        </div>
      </Cam>
      <ExampleTag className="sw-ex" />
    </div>
  );
}

/** V. The app screens sketched on paper light up one by one, then the finished screen arrives beside them. */
async function Ux({ visual, words }: Drawn<"ux">) {
  const app = (await copyIn(await getLocale())).services.stories.apps.screen as AppWords;
  return (
    <div className="sp-v sw-v sw-ux" role="img" aria-label={words.alt}>
      <Cam src={visual.src}>
        <div className="sw-flow">
          {[0, 1, 2].map((n) => (
            <i key={n} style={nth(n)} />
          ))}
        </div>
        <div className="sw-scr sw-hifi">
          <AppFeed words={app} feed={visual.feed} />
        </div>
      </Cam>
      <ExampleTag className="sw-ex" />
    </div>
  );
}

/** VI. Three sticky notes on the whiteboard, joined by marker arrows (they point the reading way). */
function Workshop({ visual, words }: Drawn<"workshop">) {
  const notes = [
    [words.review, words.reviewText],
    [words.pilot, words.pilotText],
    [words.team, words.teamText],
  ];
  return (
    <div className="sp-v sw-v" role="img" aria-label={words.alt}>
      <Cam src={visual.src}>
        <div className="sw-scr sw-wb">
          <div className="sw-sk">
            {notes.map(([title, text], i) => (
              <div key={title} className="sw-st" style={nth(i)}>
                <strong>{title}</strong>
                <small>{text}</small>
              </div>
            ))}
          </div>
          <svg className="sw-mk" viewBox="0 0 300 140" preserveAspectRatio="none">
            <path pathLength={1} d="M94,58 C104,50 112,52 120,60 M113,53 L121,60 L112,64" />
            <path pathLength={1} d="M190,62 C200,54 208,56 216,64 M209,57 L217,64 L208,68" />
          </svg>
        </div>
      </Cam>
      <ExampleTag className="sw-ex" />
    </div>
  );
}

/** Websites & Apps' own kinds, for its route: the six drawn frames and the scene. */
// The copy is checked against SCREEN_KEYS and SCENE_KEYS by the tests, so its words can be typed by them.
export const kinds: PageKinds = {
  Visual({ visual, screen }) {
    switch (visual.kind) {
      case "site":
        return <Site visual={visual} words={screen as ScreenWords<"site">} />;
      case "app":
        return <App visual={visual} words={screen as ScreenWords<"app">} />;
      case "dashboard":
        return <Dashboard visual={visual} words={screen as ScreenWords<"dashboard">} />;
      case "shop":
        return <Shop visual={visual} words={screen as ScreenWords<"shop">} />;
      case "ux":
        return <Ux visual={visual} words={screen as ScreenWords<"ux">} />;
      case "workshop":
        return <Workshop visual={visual} words={screen as ScreenWords<"workshop">} />;
      default:
        return null;
    }
  },
  Scene: ({ film, words }) => (film.kind === "code-screen" ? <CodeScreen film={film} words={words as SiteWords} /> : null),
};
