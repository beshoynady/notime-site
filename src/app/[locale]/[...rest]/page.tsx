/**
 * The 404 of each language, built ahead of time at /en/404 and /ar/404; what it shows is
 * not-found.tsx. The proxy sends every address with no page here (src/proxy.ts), so the answer has
 * the 404 status: rendered on request, it would start streaming and answer 200.
 */
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { NOT_FOUND_PATH } from "@/lib/known-paths";

/** The one address built. */
export function generateStaticParams() {
  return [{ rest: [NOT_FOUND_PATH.slice(1)] }];
}

/** The rest of the route may wait for a request (the proxy never lets one through). */
export const instant = false;

export async function generateMetadata({ params }: PageProps<"/[locale]/[...rest]">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "notFound" });
  return { title: { absolute: t("metaTitle") } };
}

export default function UnknownPage() {
  notFound();
}
