import type { MetadataRoute } from "next";
import { knownPaths } from "@/lib/known-paths";
import { locales } from "@/lib/locale";
import { pageLanguages, pageUrl } from "@/lib/page-urls";

/** Every page in both languages, each naming the other as its translation. */
export default function sitemap(): MetadataRoute.Sitemap {
  return knownPaths.flatMap((path) => locales.map((locale) => ({ url: pageUrl(locale, path), alternates: { languages: pageLanguages(path) } })));
}
