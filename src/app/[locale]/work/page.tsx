/**
 * Work: a simple index until the page gets its own design, made of what Home already shows: the
 * real projects, the UAE Athletics Federation case study and the close with the quote button.
 */
import "@/components/sections/home/home.css";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { CaseStudy } from "@/components/sections/home/case-study";
import { Close } from "@/components/sections/home/close";
import { Projects } from "@/components/sections/home/projects";
import { WorkMotion } from "@/components/sections/work/work-motion";
import { pageAlternates } from "@/lib/page-urls";

/** The Work title and description, per locale. */
export async function generateMetadata({ params }: PageProps<"/[locale]/work">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "workPage" });
  return { title: { absolute: t("metaTitle") }, description: t("metaDescription"), alternates: pageAlternates(locale, "/work") };
}

export default async function WorkPage() {
  const t = await getTranslations("workPage");
  return (
    <WorkMotion>
      <Projects lead={t("lead")} />
      <CaseStudy link={false} />
      <Close />
    </WorkMotion>
  );
}
