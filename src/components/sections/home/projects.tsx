/**
 * "Real projects": five of NO TIME's own projects (real photos only, D106) as a bento on desktop,
 * the first one large, and as one large tile over a two-column grid on phones. The Work page opens
 * with it too: there the title is the page's own, with a `lead` in place of the link to that page.
 */
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { SectionDune } from "@/components/ui/dune-edge";
import { MoreLink } from "@/components/ui/more-link";
import { projects } from "@/content/home";
import { cn } from "@/lib/cn";
import type { Locale } from "@/lib/locale";
import { revealDelay } from "@/lib/reveal";

export function Projects({ lead }: { lead?: string }) {
  const t = useTranslations("home.projects");
  const locale = useLocale() as Locale;
  const Heading = lead ? "h1" : "h2";
  const allWork = (className: string) => (
    <MoreLink href="/work" className={className} style={revealDelay(0.35)}>
      {t("all")}
    </MoreLink>
  );

  return (
    <section className="hm-sec hm-pj bg-ivory" data-reveal aria-labelledby="projects-title">
      <SectionDune shape="crest" ground="ivory" phone />
      <div>
        <div className="hm-pj-head">
          <Heading id="projects-title" className="hm-h2 rv" style={revealDelay(0.08)}>
            {t("title")}
          </Heading>
          {lead ? (
            <p className="hm-lead rv" style={revealDelay(0.2)}>
              {lead}
            </p>
          ) : (
            allWork("hm-more-l rv")
          )}
        </div>
        <div className="hm-bento">
          {projects.map((project, i) => (
            <figure key={project.src} className={cn("hm-bt", i === 0 && "hm-bt-big")} style={revealDelay(0.2 + 0.1 * i)}>
              <div className="hm-bt-img">
                <Image
                  src={project.src}
                  alt={project.alt[locale]}
                  fill
                  sizes={i === 0 ? "(min-width: 1024px) 620px, 100vw" : "(min-width: 1024px) 310px, 50vw"}
                  className="object-cover"
                />
              </div>
              <figcaption>
                <b>{project.title[locale]}</b>
                <span>{project.line[locale]}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        {!lead && <div className="hm-pj-foot">{allWork("mt-[18px]")}</div>}
      </div>
    </section>
  );
}
