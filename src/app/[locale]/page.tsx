import { useTranslations } from "next-intl";

/** Home. A bare placeholder for Phase 1, so the chrome can be checked around it. */
export default function HomePage() {
  const t = useTranslations("brand");
  return (
    // TODO: replace placeholder: the Home page is built in Phase 2.
    <section aria-label={t("name")} className="container-site grid min-h-[140vh] place-items-center py-24">
      <p className="m-0 rounded-card border border-dashed border-espresso/30 px-6 py-4 text-small text-cocoa">TODO: Home is built in Phase 2</p>
    </section>
  );
}
