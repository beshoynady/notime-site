/** Privacy: the text and the layout are shared with the other legal pages (legal-page.tsx). */
import { LegalPage, legalMetadata } from "@/components/sections/legal/legal-page";

export async function generateMetadata({ params }: PageProps<"/[locale]/privacy">) {
  return legalMetadata("privacy", (await params).locale);
}

export default async function PrivacyPage({ params }: PageProps<"/[locale]/privacy">) {
  return <LegalPage slug="privacy" locale={(await params).locale} />;
}
