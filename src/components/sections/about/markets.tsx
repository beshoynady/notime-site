/**
 * About's markets section (D219, D306): the shared markets section, in Home's layout, on an Ivory
 * ground, with About's words.
 */
import { useTranslations } from "next-intl";
import { MarketsSection } from "@/components/sections/markets-map/markets-section";

export function AboutMarkets() {
  const t = useTranslations("aboutPage.markets");
  return <MarketsSection title={t("title")} lead={t("lead")} ground="ivory" />;
}
