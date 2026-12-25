/**
 * What only Websites & Apps shows, handed to the template by its route, so no other page downloads
 * it: the hero's scene (its products on the screen of a laptop, a Flow still, D202, D329) and
 * the services' own stage, "the browser", with its six drawn screens (`software-digital-screens`).
 */
import "./software-digital.css";
import { getLocale } from "next-intl/server";
import type { ReactNode } from "react";
import type { FilmData, ScreenWords } from "@/content/specialty-pages";
import { PRODUCTS, RESTAURANT, TRIP_PHOTO } from "@/content/specialty-pages/software-digital";
import type { Locale } from "@/lib/locale";
import { nth, type PageKinds } from "../frame-parts";
import { Cam, copyIn, Phone, screenWords, Shot } from "./software-digital-parts";
import { AppScreens, AssistantScreens, DashboardScreens, ShopScreens, TripsPage, UxScreens } from "./software-digital-screens";
import { ServiceDetailSections } from "./software-digital-details";
import { BrowserServices } from "./software-digital-services";
import { SitePage, SiteScreens } from "./software-digital-site";

/** One product on the laptop's screen, the nth to show; it is drawn at a fixed size and scaled down (software-digital.css). */
function OnLaptop({ n, children }: { n: number; children: ReactNode }) {
  return (
    <div className="sw-product" style={nth(n)}>
      <div>{children}</div>
    </div>
  );
}

/**
 * The hero's scene: a laptop with a restaurant's finished site, which then shows the sports shop, the
 * caterer's dashboard and, on a phone in front of it, the trips app, and rests on the site again.
 * They are the products the services stage draws. Only the site loads before the scene plays.
 */
async function ProductScreens({ film }: { film: Extract<FilmData, { kind: "product-screens" }> }) {
  const lang = (await getLocale()) as Locale;
  const { stories } = (await copyIn(lang)).services;
  const [shop, dashboard, app] = await Promise.all([screenWords("e-commerce"), screenWords("systems"), screenWords("apps")]);
  return (
    <Cam src={film.still} blur={film.blur} sizes="(min-width: 1024px) 1070px, 790px">
      <div className="sw-scr">
        <OnLaptop n={0}>
          <div className="sws sws-site" data-client="restaurant">
            <div className="sws-win">
              <SitePage
                // The tests check these words against SCREEN_KEYS.
                words={stories.websites.screen as ScreenWords<"site">}
                visual={{ kind: "site", photo: RESTAURANT.photo, dishes: RESTAURANT.dishes }}
                lang={lang}
                main
              />
            </div>
          </div>
        </OnLaptop>
        <OnLaptop n={1}>
          <ShopScreens visual={{ kind: "shop", products: PRODUCTS }} words={shop} />
        </OnLaptop>
        <OnLaptop n={2}>
          <DashboardScreens visual={{ kind: "dashboard" }} words={dashboard} />
        </OnLaptop>
        <OnLaptop n={3}>
          <Shot src={TRIP_PHOTO} sizes="400px" className="sw-trip" />
        </OnLaptop>
      </div>
      <div className="sws sw-app" data-client="trips" data-scene-end>
        <Phone>
          <TripsPage words={app} photo={TRIP_PHOTO} />
        </Phone>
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
  Scene: ({ film }) => (film.kind === "product-screens" ? <ProductScreens film={film} /> : null),
  Services: BrowserServices,
  Details: ServiceDetailSections,
  oneScreen: true,
};
