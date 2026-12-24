/** Any address with no page of its own, an unknown service included: a 404 in the address's language (not-found.tsx). */
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";

/** Rendered whole on request: the address is only known then, and a streamed page would answer 200. */
export const instant = false;

export async function generateMetadata({ params }: PageProps<"/[locale]/[...rest]">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "notFound" });
  return { title: { absolute: t("metaTitle") } };
}

export default function UnknownPage() {
  notFound();
}
