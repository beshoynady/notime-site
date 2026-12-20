/**
 * Home hero. The headline (the page's LCP, plain text), the lead and two buttons; on desktop the
 * collage cycles through the six specialties (a 33s CSS loop, 5.5s per specialty) with the
 * index of the six below it, and on phones one photo, three thumbnails and the specialty tabs.
 * The collage is decorative (aria-hidden): the index and the tabs are the real links.
 */
import "./hero.css";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import type { CSSProperties } from "react";
import { ButtonLink } from "@/components/ui/button-link";
import { heroSets } from "@/content/home";
import { listSpecialties, specialtyHref, specialtyName } from "@/content/specialties";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/lib/locale";

/** When each specialty's turn starts in the 33s loop (the first is already under way). */
const turn = (i: number) => -2.5 + 5.5 * i;
const delay = (s: number) => ({ animationDelay: `${s.toFixed(2)}s` }) as CSSProperties;
/** The slow drift of each frame's photo, big frame first. */
const drift = ["-3%", "2.5%", "-2%", "2%"];
const smallTops = [36, 232, 428];

export function Hero() {
  const t = useTranslations("home.hero");
  const locale = useLocale() as Locale;
  const first = heroSets[0];

  return (
    <section className="hm-hero" data-loop aria-labelledby="hero-title">
      <div className="hm-field" aria-hidden="true" />

      <div className="hm-hero-text">
        <h1 id="hero-title">
          {t("title1")}
          <br />
          {t("title2")}
        </h1>
        <p className="hm-hero-lead">{t("lead")}</p>
        <div className="hm-hero-acts">
          <ButtonLink href="/contact" className="max-lg:min-h-[52px] max-lg:px-3">
            {t("start")}
          </ButtonLink>
          <ButtonLink href="/work" variant="outline" className="max-lg:min-h-[52px] max-lg:px-3">
            {t("work")}
          </ButtonLink>
        </div>
      </div>

      {/* Desktop: the collage. */}
      <div className="hm-collage" aria-hidden="true">
        <div className="hm-names">
          {heroSets.map((set, i) => {
            const name = specialtyName(set.slug)[locale];
            return (
              <div key={set.slug} className="hm-nm">
                <p className="hm-big">
                  {name.split(" ").map((word, j) => (
                    <span key={j}>
                      <span className="hm-wm">
                        <span className="hm-wd" style={delay(turn(i) + 0.3 + 0.13 * j)}>
                          {word}
                        </span>
                      </span>{" "}
                    </span>
                  ))}
                </p>
                <Link href={specialtyHref(set.slug)} className="hm-more pointer-events-auto" style={delay(turn(i) + 1.1)} tabIndex={-1}>
                  {t("explore")}
                </Link>
              </div>
            );
          })}
        </div>
        {heroSets.map((set, i) => (
          <div key={set.slug} className="hm-set" style={delay(turn(i))}>
            {set.frames.map((frame, j) => {
              const d = delay(turn(i) + 0.16 * j);
              return (
                <figure
                  key={frame.src}
                  className={j === 0 ? "hm-fr lg" : "hm-fr sm"}
                  style={{ ...d, ...(j > 0 && { top: `calc(${smallTops[j - 1]} * var(--u))` }) }}
                >
                  <div className="hm-ph" style={{ ...d, "--x": drift[j] } as CSSProperties}>
                    <Image src={frame.src} alt="" fill sizes={j === 0 ? "420px" : "212px"} className="object-cover" />
                  </div>
                  <figcaption style={d}>{frame.caption[locale]}</figcaption>
                </figure>
              );
            })}
          </div>
        ))}
      </div>

      <div className="hm-index container-site">
        <nav aria-label={t("index")}>
          {heroSets.map((set, i) => (
            <Link key={set.slug} href={specialtyHref(set.slug)} style={delay(turn(i))}>
              <span className="bar">
                <i style={delay(turn(i))} />
              </span>
              {specialtyName(set.slug)[locale]}
            </Link>
          ))}
        </nav>
      </div>

      {/* Phones: one photo, three thumbnails, the tabs. */}
      <figure className="hm-phone-photo">
        <div className="hm-phone-zoom">
          <Image src={first.frames[0].src} alt="" fill sizes="100vw" className="object-cover" />
        </div>
        <div className="hm-phone-name">
          {/* The name repeats the first tab below, so only the link is read out. */}
          <b aria-hidden="true">{specialtyName(first.slug)[locale]}</b>
          <a href="#specialties">{t("explore")}</a>
        </div>
        <figcaption>{first.frames[0].caption[locale]}</figcaption>
      </figure>
      <div className="hm-thumbs" aria-hidden="true">
        {first.frames.slice(1).map((frame) => (
          <div key={frame.src}>
            <Image src={frame.src} alt="" fill sizes="33vw" className="object-cover" />
          </div>
        ))}
      </div>
      <nav className="hm-tabs" aria-label={t("index")}>
        {listSpecialties().map((sp, i) => (
          <Link key={sp.slug} href={specialtyHref(sp.slug)} data-on={i === 0 || undefined}>
            {sp.name[locale]}
          </Link>
        ))}
      </nav>
    </section>
  );
}
