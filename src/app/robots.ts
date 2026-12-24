import type { MetadataRoute } from "next";
import { site } from "@/config/site";

/** Search engines may read every page, and find them in the sitemap. */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${site.url}/sitemap.xml` };
}
