/** Terms: the text and the layout are shared with the other legal pages (legal-page.tsx). */
import { LegalPage, legalMetadata } from "@/components/sections/legal/legal-page";

export async function generateMetadata({ params }: PageProps<"/[locale]/terms">) {
  return legalMetadata("terms", (await params).locale);
}

export default async function TermsPage({ params }: PageProps<"/[locale]/terms">) {
  return <LegalPage slug="terms" locale={(await params).locale} />;
}
