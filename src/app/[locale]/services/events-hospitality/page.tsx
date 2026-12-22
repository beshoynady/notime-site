/** Events & Hospitality: the specialty template with the kinds only this page draws (its route's own module). */
import { kinds } from "@/components/sections/specialty/pages/events-hospitality";
import { SpecialtyPageView, specialtyMetadata } from "@/components/sections/specialty/specialty-page";

export async function generateMetadata({ params }: PageProps<"/[locale]/services/events-hospitality">) {
  return specialtyMetadata("events-hospitality", (await params).locale);
}

export default async function EventsPage({ params }: PageProps<"/[locale]/services/events-hospitality">) {
  return <SpecialtyPageView slug="events-hospitality" locale={(await params).locale} kinds={kinds} />;
}
