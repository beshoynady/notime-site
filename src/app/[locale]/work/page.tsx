/**
 * Work (D346): a calm film with the headline in it (D350), then each project has its own section: what
 * we did, why it matters and what the client gains. The request buttons are in the header and the close only.
 */
import "@/components/sections/work/work.css";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { WorkClose } from "@/components/sections/work/close";
import { WorkHero } from "@/components/sections/work/hero";
import {
  Athletics,
  Catering,
  EgyptAir,
  FederationCampaign,
  GiftsBand,
  Heritage,
  LeagueGifts,
  OccasionGifts,
  ProLeague,
  SeaCelebration,
  SponsorsTournament,
  UltimatePower,
  Weddings,
  WomensDayGifts,
} from "@/components/sections/work/projects";
import { WorkMotion } from "@/components/sections/work/work-motion";
import { pageAlternates } from "@/lib/page-urls";

/** The Work title and description, per locale. */
export async function generateMetadata({ params }: PageProps<"/[locale]/work">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "workPage" });
  return { title: { absolute: t("metaTitle") }, description: t("metaDescription"), alternates: pageAlternates(locale, "/work") };
}

export default function WorkPage() {
  return (
    <WorkMotion>
      <WorkHero />
      <SeaCelebration />
      <OccasionGifts />
      <GiftsBand />
      <WomensDayGifts />
      <ProLeague />
      <SponsorsTournament />
      <LeagueGifts />
      <Weddings />
      <Athletics />
      <FederationCampaign />
      <Heritage />
      <Catering />
      <EgyptAir />
      <UltimatePower />
      <WorkClose />
    </WorkMotion>
  );
}
