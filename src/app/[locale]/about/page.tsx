/**
 * About: the copper NO and who NO TIME is, the story, the six specialties round one team, the
 * process, the principles, the eight markets and the close. AboutMotion owns everything
 * scroll-driven.
 */
import "@/components/sections/about/about.css";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { AboutMotion } from "@/components/sections/about/about-motion";
import { AboutClose } from "@/components/sections/about/close";
import { AboutHero } from "@/components/sections/about/hero";
import { AboutMarkets } from "@/components/sections/about/markets";
import { LogoDefs } from "@/components/sections/about/logo-mark";
import { AboutPrinciples } from "@/components/sections/about/principles";
import { AboutProcess } from "@/components/sections/about/process";
import { AboutRing } from "@/components/sections/about/ring";
import { AboutStory } from "@/components/sections/about/story";
import { pageAlternates } from "@/lib/page-urls";

/** The About title and description, per locale. */
export async function generateMetadata({ params }: PageProps<"/[locale]/about">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "aboutPage" });
  return { title: { absolute: t("metaTitle") }, description: t("metaDescription"), alternates: pageAlternates(locale, "/about") };
}

export default function AboutPage() {
  return (
    <AboutMotion>
      <LogoDefs />
      <AboutHero />
      <AboutStory />
      <AboutRing />
      <AboutProcess />
      <AboutPrinciples />
      <AboutMarkets />
      <AboutClose />
    </AboutMotion>
  );
}
