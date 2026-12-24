/** The 404 page: one screen, with the way back to Home and to Contact. */
import { getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/ui/button-link";
import { ContourLayer } from "@/components/ui/contour-layer";

export default async function NotFound() {
  const t = await getTranslations("notFound");
  const nav = await getTranslations("nav");
  return (
    <section className="relative flex min-h-[calc(100svh-69px)] items-center lg:min-h-[calc(100svh-81px)]" aria-labelledby="not-found-title">
      <ContourLayer />
      <div className="container-site relative w-full py-16 text-center">
        <h1 id="not-found-title" className="m-0 text-[32px] leading-[1.3] font-bold lg:text-h1">
          {t("title")}
        </h1>
        <p className="mx-auto mt-4 mb-0 max-w-[46ch] text-base text-cocoa lg:text-lead">{t("lead")}</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/" size="lg" className="px-7">
            {t("home")}
          </ButtonLink>
          <ButtonLink href="/contact" variant="outline" size="lg" className="px-7">
            {nav("contact")}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
