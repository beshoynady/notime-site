/**
 * Home's markets section (D219, D306): the shared markets section on a Champagne ground, rising on
 * its dune, with Home's words.
 */
import { useTranslations } from "next-intl";
import { MarketsSection } from "@/components/sections/markets-map/markets-section";

export function Markets() {
  const t = useTranslations("home.markets");
  return <MarketsSection title={t("title")} lead={t("lead")} ground="champagne" dune />;
}
