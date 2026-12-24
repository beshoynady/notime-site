/**
 * Home: one story from the hero to the close. Sections rise over each other on their dune edges
 * while the contour lines drift behind them; HomeMotion owns everything scroll-driven.
 */
import "@/components/sections/home/home.css";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { About } from "@/components/sections/home/about";
import { CaseStudy } from "@/components/sections/home/case-study";
import { Close } from "@/components/sections/home/close";
import { Film } from "@/components/sections/home/film";
import { Hero } from "@/components/sections/home/hero";
import { HomeMotion } from "@/components/sections/home/home-motion";
import { Journey } from "@/components/sections/home/journey";
import { Markets } from "@/components/sections/home/markets";
import { Projects } from "@/components/sections/home/projects";
import { Reels } from "@/components/sections/home/reels";
import { Showcase } from "@/components/sections/home/showcase";
import { Specialties } from "@/components/sections/home/specialties";
import { pageAlternates } from "@/lib/page-urls";

/** The Home title, per locale. */
export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  return { title: { absolute: t("homeTitle") }, alternates: pageAlternates(locale, "/") };
}

export default function HomePage() {
  return (
    <HomeMotion>
      <Hero />
      <div className="hm-lines" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element -- a 1440×1800 decorative SVG, drifted by GSAP */}
        <img src="/images/brand/contours.svg" alt="" loading="lazy" />
      </div>
      <About />
      <Specialties />
      <Showcase />
      <Journey />
      <Projects />
      <CaseStudy />
      <Reels />
      <Film />
      <Markets />
      <Close />
    </HomeMotion>
  );
}
