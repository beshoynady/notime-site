/** The "Example" pill on a drawn screen or figure that is not real work (CLAUDE.md: keep "Example" on demo items). */
import { useTranslations } from "next-intl";

export function ExampleTag({ className }: { className?: string }) {
  const t = useTranslations("common");
  return <em className={className}>{t("example")}</em>;
}
