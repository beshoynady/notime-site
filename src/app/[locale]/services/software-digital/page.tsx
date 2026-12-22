/** Websites & Apps: the specialty template with the kinds only this page draws (its route's own module). */
import { kinds } from "@/components/sections/specialty/pages/software-digital";
import { SpecialtyPageView, specialtyMetadata } from "@/components/sections/specialty/specialty-page";

export async function generateMetadata({ params }: PageProps<"/[locale]/services/software-digital">) {
  return specialtyMetadata("software-digital", (await params).locale);
}

export default async function SoftwarePage({ params }: PageProps<"/[locale]/services/software-digital">) {
  return <SpecialtyPageView slug="software-digital" locale={(await params).locale} kinds={kinds} />;
}
