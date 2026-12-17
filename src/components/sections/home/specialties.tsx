/**
 * "Choose what your project needs": the six specialties, as photo cards on desktop (a curtain
 * reveal, the photo settles) and as rows with a thumbnail on phones. Each leads to its page.
 */
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import type { CSSProperties } from "react";
import { ButtonLink } from "@/components/ui/button-link";
import { SectionDune } from "@/components/ui/dune-edge";
import { ArrowIcon } from "@/components/ui/icons";
import { listSpecialties, specialtyHref } from "@/content/specialties";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/lib/locale";

export function Specialties() {
  const t = useTranslations("home.specialties");
  const locale = useLocale() as Locale;
  return (
    <section className="hm-sec hm-one bg-ivory" data-reveal aria-labelledby="specialties-title">
      <SectionDune shape="ripple" ground="ivory" phone />
      <div className="hm-one-head">
        <h2 id="specialties-title" className="hm-h2 rv" style={{ "--d": "0.08s" } as CSSProperties}>
          {t("title")}
        </h2>
        <div className="hm-one-side">
          <p className="hm-lead rv" style={{ "--d": "0.2s" } as CSSProperties}>
            {t("lead")}
          </p>
          {/* Desktop puts the quote button here; phones get it under the list. */}
          <ButtonLink href="/contact" size="lg" className="rv hidden px-7 font-medium md:inline-flex" style={{ "--d": "0.35s" } as CSSProperties}>
            {t("quote")}
          </ButtonLink>
        </div>
      </div>
      <div className="hm-cards">
        {listSpecialties().map((sp, i) => (
          <Link key={sp.slug} href={specialtyHref(sp.slug)} className="hm-oc" style={{ "--d": `${(0.25 + 0.09 * i).toFixed(2)}s` } as CSSProperties}>
            <span className="hm-oc-img">
              <Image src={sp.menuImage} alt="" fill sizes="(min-width: 768px) 420px, 92px" className="object-cover" />
            </span>
            <div className="hm-oc-tx">
              <h3>{sp.name[locale]}</h3>
              <p>{sp.line[locale]}</p>
              <span className="hm-oc-go">
                <span>{t("explore")}</span>
                <ArrowIcon size={16} />
              </span>
            </div>
          </Link>
        ))}
      </div>
      <ButtonLink href="/contact" size="lg" className="hm-one-quote w-full font-medium md:hidden">
        {t("quote")}
      </ButtonLink>
    </section>
  );
}
