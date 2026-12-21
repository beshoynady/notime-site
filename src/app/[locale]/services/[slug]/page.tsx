/**
 * A specialty page (the template D209 describes, built on Events first): the hero and its film,
 * "the way", the services as one pinned story, the questions and the close. Every section reads
 * the specialty's data (`specialties.ts` and `specialty-pages.ts`), so the other five pages are
 * data only. Only built pages are listed; any other slug is a 404. The pages are static.
 */
import "@/components/sections/specialty/specialty.css";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SpecialtyClose } from "@/components/sections/specialty/close";
import { SpecialtyFaq } from "@/components/sections/specialty/faq";
import { SpecialtyHero } from "@/components/sections/specialty/hero";
import { ServicesStory } from "@/components/sections/specialty/services-story";
import { SpecialtyMotion } from "@/components/sections/specialty/specialty-motion";
import { SpecialtyWay } from "@/components/sections/specialty/way";
import { getSpecialty } from "@/content/specialties";
import { getSpecialtyPage, listSpecialtyPages } from "@/content/specialty-pages";
import type { Locale } from "@/lib/locale";

/** The built specialty pages, prerendered for each locale (the layout lists the locales). */
export function generateStaticParams() {
  return listSpecialtyPages().map((page) => ({ slug: page.slug }));
}

/** The page's own title and description, per locale. */
export async function generateMetadata({ params }: PageProps<"/[locale]/services/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  const page = getSpecialtyPage(slug);
  if (!page) return {};
  const lang = locale as Locale;
  return { title: { absolute: page.meta.title[lang] }, description: page.meta.description[lang] };
}

export default async function SpecialtyPage({ params }: PageProps<"/[locale]/services/[slug]">) {
  const { locale, slug } = await params;
  const specialty = getSpecialty(slug);
  const page = getSpecialtyPage(slug);
  if (!specialty || !page) notFound();
  const lang = locale as Locale;

  return (
    <SpecialtyMotion>
      <SpecialtyHero specialty={specialty} page={page} locale={lang} />
      <SpecialtyWay way={page.way} locale={lang} />
      <ServicesStory specialty={specialty} services={page.services} locale={lang} />
      <SpecialtyFaq faq={page.faq} locale={lang} />
      <SpecialtyClose slug={specialty.slug} close={page.close} quote={page.hero.quote} locale={lang} />
    </SpecialtyMotion>
  );
}
