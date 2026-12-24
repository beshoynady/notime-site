/**
 * What only Websites & Apps shows, handed to the template by its route, so no other page downloads
 * it: the hero's scene (an interface drawn in code on the blank screen of a Flow still, D202) and
 * the services' own stage, "the browser", with its six drawn screens (`software-digital-screens`).
 */
import "./software-digital.css";
import type { FilmData, ScreenWords } from "@/content/specialty-pages";
import { nth, type PageKinds } from "../frame-parts";
import { Cam, Shot } from "./software-digital-parts";
import { AppScreens, AssistantScreens, DashboardScreens, ShopScreens, UxScreens } from "./software-digital-screens";
import { ServiceDetailSections } from "./software-digital-details";
import { BrowserServices } from "./software-digital-services";
import { SiteScreens, type SiteWords } from "./software-digital-site";

/**
 * The example site's page: its bar, its hero with a photo, and three cards. It reads the page's own
 * language and direction.
 */
function DemoPage({ words, photo, cards }: { words: SiteWords; photo: string; cards: string[] }) {
  const captions = [words.events, words.marketing, words.gifts];
  return (
    <div className="sw-pg">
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
    <Cam src={film.still} blur={film.blur} sizes="(min-width: 1024px) 1070px, 790px">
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
  );
}

/** Websites & Apps' own kinds, for its route: the hero's scene, and the services stage with its screens. */
// The copy is checked against SCREEN_KEYS and SCENE_KEYS by the tests, so its words can be typed by them.
export const kinds: PageKinds = {
  Visual({ visual, screen }) {
    switch (visual.kind) {
      case "site":
        return <SiteScreens visual={visual} words={screen as ScreenWords<"site">} />;
      case "app":
        return <AppScreens visual={visual} words={screen as ScreenWords<"app">} />;
      case "dashboard":
        return <DashboardScreens visual={visual} words={screen as ScreenWords<"dashboard">} />;
      case "shop":
        return <ShopScreens visual={visual} words={screen as ScreenWords<"shop">} />;
      case "ux":
        return <UxScreens visual={visual} words={screen as ScreenWords<"ux">} />;
      case "assistant":
        return <AssistantScreens visual={visual} words={screen as ScreenWords<"assistant">} />;
      default:
        return null;
    }
  },
  Scene: ({ film, words }) => (film.kind === "code-screen" ? <CodeScreen film={film} words={words as SiteWords} /> : null),
  Services: BrowserServices,
  Details: ServiceDetailSections,
  oneScreen: true,
};
