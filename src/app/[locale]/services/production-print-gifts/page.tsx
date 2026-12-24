/** Print & Gifts: the specialty template with the kinds only this page draws (its route's own module). */
import { kinds } from "@/components/sections/specialty/pages/production-print-gifts";
import { SpecialtyPageView, specialtyMetadata } from "@/components/sections/specialty/specialty-page";

export async function generateMetadata({ params }: PageProps<"/[locale]/services/production-print-gifts">) {
  return specialtyMetadata("production-print-gifts", (await params).locale);
}

export default async function PrintGiftsPage({ params }: PageProps<"/[locale]/services/production-print-gifts">) {
  return <SpecialtyPageView slug="production-print-gifts" locale={(await params).locale} kinds={kinds} />;
}
