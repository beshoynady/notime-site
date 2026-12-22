/**
 * A specialty page (the template D209 describes, built on Events first): the hero and its film,
 * "the way", the services as one pinned story, the questions and the close. Every section reads
 * the specialty's data (`specialties.ts` and `specialty-pages.ts`) and its copy (the messages'
 * `specialtyPages.<slug>`), so the other five pages are data and copy only. Only built pages are
 * listed; any other slug is a 404. The pages are static.
 */
import "@/components/sections/specialty/specialty.css";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getMessages } from "next-intl/server";
import { SpecialtyClose } from "@/components/sections/specialty/close";
import { SpecialtyFaq } from "@/components/sections/specialty/faq";
import { SpecialtyHero } from "@/components/sections/specialty/hero";
import { ServicesStory } from "@/components/sections/specialty/services-story";
import { SpecialtyMotion } from "@/components/sections/specialty/specialty-motion";
import { SpecialtyWay } from "@/components/sections/specialty/way";
import { getSpecialty } from "@/content/specialties";
import { getSpecialtyCopy, getSpecialtyPage, listSpecialtyPages } from "@/content/specialty-pages";
import type { Locale } from "@/lib/locale";

/** The built specialty pages, prerendered for each locale (the layout lists the locales). */
export function generateStaticParams() {
  return listSpecialtyPages().map((page) => ({ slug: page.slug }));
}

/**
 * A page's copy in one language, read whole and as written rather than through `t()`: it is
 * plain text with no ICU arguments.
 */
async function copyFor(slug: string, locale: string) {
  return getSpecialtyCopy(await getMessages({ locale }), slug);
}

/** The page's own title and description, per locale. */
export async function generateMetadata({ params }: PageProps<"/[locale]/services/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!getSpecialtyPage(slug)) return {};
  const { meta } = await copyFor(slug, locale);
  return { title: { absolute: meta.title }, description: meta.description };
}

export default async function SpecialtyPage({ params }: PageProps<"/[locale]/services/[slug]">) {
  const { locale, slug } = await params;
  const specialty = getSpecialty(slug);
  const page = getSpecialtyPage(slug);
  if (!specialty || !page) notFound();
  const lang = locale as Locale;
  const copy = await copyFor(slug, lang);

  return (
    <SpecialtyMotion>
      <SpecialtyHero specialty={specialty} film={page.film} copy={copy.hero} locale={lang} />
      <SpecialtyWay way={copy.way} />
      <ServicesStory specialty={specialty} stories={page.stories} copy={copy.services} locale={lang} />
      <SpecialtyFaq faq={copy.faq} />
      <SpecialtyClose slug={specialty.slug} close={copy.close} quote={copy.hero.quote} />
    </SpecialtyMotion>
  );
}
