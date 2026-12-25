/**
 * A specialty page (the template D209 describes, built on Events first): the hero and its film,
 * "the way", the services (the page's own stage, then a section per service where it has them), the questions and the close. Every section reads the specialty's data (`specialties.ts` and `specialty-pages/`) and its copy (the messages'
 * `specialtyPages.<slug>`). Each built page has its own small route, which hands in the kinds only
 * it draws (`PageKinds`), so a page never downloads another page's frames; any other slug has no
 * route and is a 404. The pages are static.
 */
import "./specialty.css";
import type { Metadata } from "next";
import { getMessages, getTranslations } from "next-intl/server";
import { getSpecialty, specialtyHref, type SpecialtySlug } from "@/content/specialties";
import { LivingGround } from "@/components/ui/living-ground";
import { getSpecialtyCopy, getSpecialtyPage, stageItems } from "@/content/specialty-pages";
import type { Locale } from "@/lib/locale";
import { pageAlternates } from "@/lib/page-urls";
import { quoteHref } from "@/lib/quote-brief";
import { SpecialtyClose } from "./close";
import { SpecialtyFaq } from "./faq";
import type { PageKinds } from "./frame-parts";
import { SpecialtyHero } from "./hero";
import { ServicesList } from "./services-list";
import { ServicesSection } from "./services-section";
import { SpecialtyMotion } from "./specialty-motion";
import { SpecialtyWay } from "./way";

/**
 * A page's copy in one language, read whole and as written rather than through `t()`: it is
 * plain text with no ICU arguments.
 */
async function copyFor(slug: SpecialtySlug, locale: string) {
  return getSpecialtyCopy(await getMessages({ locale }), slug);
}

/** The page's own title and description, per locale. */
export async function specialtyMetadata(slug: SpecialtySlug, locale: string): Promise<Metadata> {
  const { meta } = await copyFor(slug, locale);
  return { title: { absolute: meta.title }, description: meta.description, alternates: pageAlternates(locale, specialtyHref(slug)) };
}

/** The page itself, from its data and copy, with the kinds its own module draws. */
export async function SpecialtyPageView({ slug, locale, kinds }: { slug: SpecialtySlug; locale: string; kinds: PageKinds }) {
  const specialty = getSpecialty(slug);
  const page = getSpecialtyPage(slug);
  if (!specialty || !page) throw new Error(`The specialty page "${slug}" has a route but no data.`);
  const lang = locale as Locale;
  const copy = await copyFor(slug, lang);
  const { Details, Scene, Services, Visual } = kinds;
  const { details } = copy.services;
  const ground = page.ground && <LivingGround objects={page.ground} />;
  const t = await getTranslations({ locale: lang, namespace: "specialtyPage" });

  return (
    <SpecialtyMotion>
      <SpecialtyHero
        specialty={specialty}
        film={page.film}
        scene={Scene && <Scene film={page.film} words={copy.hero.scene ?? {}} />}
        ground={ground}
        copy={copy.hero}
        locale={lang}
      />
      {copy.hero.list && <ServicesList list={copy.hero.list} />}
      <SpecialtyWay way={copy.way} ground={ground} />
      <ServicesSection title={copy.services.title} lead={copy.services.lead} oneScreen={kinds.oneScreen}>
        <Services
          items={stageItems(specialty, page.stories, copy.services, lang)}
          visuals={Object.fromEntries(
            page.stories.flatMap(({ anchor, visual }) =>
              visual && Visual ? [[anchor, <Visual key={anchor} visual={visual} screen={copy.services.stories[anchor].screen ?? {}} />]] : [],
            ),
          )}
          words={copy.services.scene ?? {}}
          sections={Object.keys(details?.sections ?? {})}
          request={{ href: quoteHref(slug), label: copy.hero.quote }}
          labels={{ services: t("services"), details: t("details"), ourWork: t("ourWork"), replay: t("replay") }}
        />
      </ServicesSection>
      {Details && details && <Details details={details} requestHref={quoteHref(slug)} />}
      <SpecialtyFaq faq={copy.faq} />
      <SpecialtyClose slug={specialty.slug} close={copy.close} quote={copy.hero.quote} />
    </SpecialtyMotion>
  );
}
