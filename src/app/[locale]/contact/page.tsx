/**
 * Contact: the three-step quote brief with its live WhatsApp preview, what happens after you send
 * it, and the questions asked first (D211, D222). No site bottom bar here (BottomBar skips
 * /contact). The page is static; `?need=` is read in the browser.
 */
import "@/components/sections/contact/contact.css";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { ContactAfterSend } from "@/components/sections/contact/after-send";
import { ContactMotion } from "@/components/sections/contact/contact-motion";
import { ContactFaq } from "@/components/sections/contact/faq";
import { ContactHero } from "@/components/sections/contact/hero";
import { pageAlternates } from "@/lib/page-urls";

/** The Contact title and description, per locale. */
export async function generateMetadata({ params }: PageProps<"/[locale]/contact">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "contactPage" });
  return { title: { absolute: t("metaTitle") }, description: t("metaDescription"), alternates: pageAlternates(locale, "/contact") };
}

export default function ContactPage() {
  return (
    <ContactMotion>
      <ContactHero />
      <ContactAfterSend />
      <ContactFaq />
    </ContactMotion>
  );
}
