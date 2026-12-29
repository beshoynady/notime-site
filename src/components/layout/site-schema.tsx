/**
 * The site's structured data (JSON-LD) on every page: the company (name, logo, contact, socials,
 * base and the nine markets) and the website itself, so search engines can show the brand's name,
 * logo and links. Only facts the site already states; no ratings or invented details.
 */
import { contact } from "@/config/contact";
import { site } from "@/config/site";
import { listMarkets } from "@/content/markets";

/** The company and the website, in the locale's language. */
export function SiteSchema({ locale, description }: { locale: string; description: string }) {
  const organization = {
    "@type": "Organization",
    "@id": `${site.url}/#organization`,
    name: site.name,
    alternateName: "NO TIME",
    url: site.url,
    logo: `${site.url}/images/brand/logo/logo-square-1024.png`,
    image: `${site.url}/images/brand/logo/logo-square-1024.png`,
    description,
    email: contact.email,
    telephone: contact.phone,
    address: { "@type": "PostalAddress", addressLocality: "Dubai", addressCountry: "AE" },
    areaServed: listMarkets().map((m) => ({ "@type": "Country", name: m.hq ? "United Arab Emirates" : m.name.en })),
    sameAs: [contact.instagram, contact.facebook],
  };
  const website = {
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    name: site.name,
    alternateName: "NO TIME",
    url: site.url,
    inLanguage: locale,
    publisher: { "@id": `${site.url}/#organization` },
  };
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": [organization, website] });

  // "<" is escaped so no text in the data can close the script tag.
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json.replace(/</g, "\\u003c") }} />;
}
