/** Visual Production: the specialty template with the kinds only this page draws (its route's own module). */
import { kinds } from "@/components/sections/specialty/pages/creative-production";
import { SpecialtyPageView, specialtyMetadata } from "@/components/sections/specialty/specialty-page";

export async function generateMetadata({ params }: PageProps<"/[locale]/services/creative-production">) {
  return specialtyMetadata("creative-production", (await params).locale);
}

export default async function VisualProductionPage({ params }: PageProps<"/[locale]/services/creative-production">) {
  return <SpecialtyPageView slug="creative-production" locale={(await params).locale} kinds={kinds} />;
}
