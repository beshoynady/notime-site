/**
 * Privacy, Terms and Cookies: one readable column with the title, the date of the last update, the
 * sections, and links to the other two. The text is in the messages (`legal.json`); its two marks
 * are `**bold**` and `{email}`, which becomes the inbox's link.
 */
import { site } from "@/config/site";
import type { Metadata } from "next";
import { getMessages } from "next-intl/server";
import { Fragment } from "react";
import { contact } from "@/config/contact";
import { Link } from "@/i18n/navigation";
import { pageMetadata } from "@/lib/page-urls";

const SLUGS = ["privacy", "terms", "cookies"] as const;
type LegalSlug = (typeof SLUGS)[number];

/** One section: its paragraphs, then a list and what follows it. */
interface LegalSection {
  title: string;
  text: string[];
  list?: string[];
  after?: string[];
}

interface LegalCopy {
  updated: string;
  also: string;
  pages: Record<LegalSlug, { title: string; description: string; sections: LegalSection[] }>;
}

/** The three pages' copy in one language, read whole: it is plain text with its own two marks. */
async function legalCopy(locale: string) {
  return ((await getMessages({ locale })) as unknown as { legal: LegalCopy }).legal;
}

/** A page's title and description, per locale. */
export async function legalMetadata(slug: LegalSlug, locale: string): Promise<Metadata> {
  const { title, description } = (await legalCopy(locale)).pages[slug];
  return pageMetadata(locale, `/${slug}`, `${title} · ${site.name}`, description);
}

/** A line of the text with its marks drawn. */
function Marked({ text }: { text: string }) {
  return text.split(/(\*\*.+?\*\*|\{email\})/).map((part, i) => {
    if (part.startsWith("**"))
      return (
        <strong key={i} className="font-semibold text-espresso">
          {part.slice(2, -2)}
        </strong>
      );
    if (part === "{email}")
      return (
        <a key={i} href={`mailto:${contact.email}`} className="lat whitespace-nowrap text-espresso underline underline-offset-4" dir="ltr">
          {contact.email}
        </a>
      );
    return <Fragment key={i}>{part}</Fragment>;
  });
}

/** Paragraphs of a section. */
function Paragraphs({ lines = [] }: { lines?: string[] }) {
  return lines.map((line) => (
    <p key={line} className="mt-3 mb-0">
      <Marked text={line} />
    </p>
  ));
}

export async function LegalPage({ slug, locale }: { slug: LegalSlug; locale: string }) {
  const { updated, also, pages } = await legalCopy(locale);
  const { title, sections } = pages[slug];
  return (
    <article className="mx-auto min-h-svh max-w-[768px] px-6 pt-12 pb-24 text-base leading-[1.8] text-cocoa lg:pt-20 lg:pb-32 lg:text-lead">
      <h1 className="m-0 text-[32px] leading-[1.3] font-bold text-espresso lg:text-h2">{title}</h1>
      <p className="mt-3 mb-0 text-small">{updated}</p>
      {sections.map((section) => (
        <section key={section.title} className="mt-10">
          <h2 className="m-0 text-xl leading-[1.4] font-semibold text-espresso lg:text-2xl">{section.title}</h2>
          <Paragraphs lines={section.text} />
          {section.list && (
            <ul className="mt-3 mb-0 grid list-disc gap-2 ps-5 marker:text-taupe">
              {section.list.map((item) => (
                <li key={item}>
                  <Marked text={item} />
                </li>
              ))}
            </ul>
          )}
          <Paragraphs lines={section.after} />
        </section>
      ))}
      <nav aria-labelledby="legal-also" className="mt-14 border-t border-espresso/16 pt-5">
        <h2 id="legal-also" className="m-0 text-small font-semibold">
          {also}
        </h2>
        <ul className="m-0 flex list-none flex-wrap gap-x-7 p-0">
          {SLUGS.filter((other) => other !== slug).map((other) => (
            <li key={other}>
              <Link href={`/${other}`} className="inline-flex min-h-11 items-center font-medium text-espresso underline underline-offset-4">
                {pages[other].title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </article>
  );
}
