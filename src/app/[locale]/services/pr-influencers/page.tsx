/** PR & Influencers: the specialty template with the kinds only this page draws (its route's own module). */
import { kinds } from "@/components/sections/specialty/pages/pr-influencers";
import { SpecialtyPageView, specialtyMetadata } from "@/components/sections/specialty/specialty-page";

export async function generateMetadata({ params }: PageProps<"/[locale]/services/pr-influencers">) {
  return specialtyMetadata("pr-influencers", (await params).locale);
}

export default async function PrInfluencersPage({ params }: PageProps<"/[locale]/services/pr-influencers">) {
  return <SpecialtyPageView slug="pr-influencers" locale={(await params).locale} kinds={kinds} />;
}
