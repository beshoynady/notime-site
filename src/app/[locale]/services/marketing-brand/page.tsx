/** Marketing & Social Media: the specialty template with the kinds only this page draws (its route's own module). */
import { kinds } from "@/components/sections/specialty/pages/marketing-brand";
import { SpecialtyPageView, specialtyMetadata } from "@/components/sections/specialty/specialty-page";

export async function generateMetadata({ params }: PageProps<"/[locale]/services/marketing-brand">) {
  return specialtyMetadata("marketing-brand", (await params).locale);
}

export default async function MarketingPage({ params }: PageProps<"/[locale]/services/marketing-brand">) {
  return <SpecialtyPageView slug="marketing-brand" locale={(await params).locale} kinds={kinds} />;
}
