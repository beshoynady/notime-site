/**
 * The UAE Athletics Federation case study: one client, all six specialties. What each specialty
 * did, and three of the real achievement posts, which deal out from one stack on desktop and
 * scroll sideways on phones. The Work page shows it without the link to that page (`link={false}`).
 */
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import type { CSSProperties } from "react";
import { SectionDune } from "@/components/ui/dune-edge";
import { MoreLink } from "@/components/ui/more-link";
import { ScrollRail } from "@/components/ui/scroll-rail";
import { caseStudyPosts, caseStudyScope } from "@/content/home";
import { specialtyName } from "@/content/specialties";
import { cn } from "@/lib/cn";
import type { Locale } from "@/lib/locale";
import { revealDelay } from "@/lib/reveal";

/** The deck's order: the start post, the large middle one, the end post. */
const side = [1, 0, -1];

export function CaseStudy({ link = true }: { link?: boolean }) {
  const t = useTranslations("home.caseStudy");
  const locale = useLocale() as Locale;

  return (
    <section className="hm-sec hm-fed bg-champagne" data-reveal aria-labelledby="case-title">
      <SectionDune shape="swell" ground="champagne" phone />
      <div className="hm-board">
        <div className="hm-fed-tx">
          <p className="hm-lab rv">{t("label")}</p>
          <h2 id="case-title" className="hm-h2 rv" style={revealDelay(0.08)}>
            {t("title")}
          </h2>
          <p className="hm-cs-sub rv" style={revealDelay(0.2)}>
            {t("sub")}
          </p>
          {/* On phones the deck comes before the scope; on desktop it stands beside the text.
              The caption sits outside the rail, so on phones it stays under the posts. */}
          <div className="hm-deck-wrap">
            <ScrollRail className="hm-deck" label={t("rail")}>
              {caseStudyPosts.map((post, i) => (
                <figure key={post.src} className={cn("hm-dk", side[i] === 0 ? "hm-dk-m" : "hm-dk-s")} style={{ "--side": side[i] } as CSSProperties}>
                  <div className="hm-dk-im">
                    <Image src={post.src} alt={post.alt[locale]} fill sizes={side[i] === 0 ? "264px" : "220px"} className="object-cover" />
                  </div>
                  <figcaption className="rv" style={revealDelay(1.15)}>
                    <b>{post.name[locale]}</b>
                    <span>{t("post")}</span>
                  </figcaption>
                </figure>
              ))}
            </ScrollRail>
            <p className="hm-deck-cap rv" style={revealDelay(1.3)}>
              {t("caption")}
            </p>
          </div>
          <div className="hm-cs">
            {caseStudyScope.map((row, i) => (
              <div key={row.specialty} className="rv" style={revealDelay(0.3 + 0.07 * i)}>
                <b>{specialtyName(row.specialty)[locale]}</b>
                <span>{row.line[locale]}</span>
              </div>
            ))}
          </div>
          {/* TODO: replace placeholder: point this at the case-study page once it exists; /work for now (D223). */}
          {link && (
            <MoreLink href="/work" className="hm-more-l rv" style={revealDelay(0.35)}>
              {t("more")}
            </MoreLink>
          )}
        </div>
      </div>
    </section>
  );
}
