/** Cookies: the text and the layout are shared with the other legal pages (legal-page.tsx). */
import { LegalPage, legalMetadata } from "@/components/sections/legal/legal-page";

export async function generateMetadata({ params }: PageProps<"/[locale]/cookies">) {
  return legalMetadata("cookies", (await params).locale);
}

export default async function CookiesPage({ params }: PageProps<"/[locale]/cookies">) {
  return <LegalPage slug="cookies" locale={(await params).locale} />;
}
