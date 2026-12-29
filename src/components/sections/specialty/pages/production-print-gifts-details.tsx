/**
 * Print & Gifts' services, each in a section of its own under the stage (`print-services.md`). Each
 * works for another example client, with its own mark and colours: a new branch, a skincare box, staff
 * recognition, an event crew, a stand at a property show and a company with several branches.
 */
import { apparelDesigns, officialGifts } from "@/content/gifts";
import type { DetailsProps } from "../frame-parts";
import type { ServiceSectionProps } from "../service-section";
import "../service-board.css";
import "../scene-board.css";
import "../scene-layouts.css";
import "./production-print-gifts-marks.css";
import { FabricationSection } from "./production-print-gifts-fabrication";
import { DesignGallery } from "./production-print-gifts-gallery";
import { GiftsSection } from "./production-print-gifts-gifts";
import { MerchandiseSection } from "./production-print-gifts-merchandise";
import { OrderingSection } from "./production-print-gifts-ordering";
import { PackagingSection } from "./production-print-gifts-packaging";
import { PrintingSection } from "./production-print-gifts-printing";

/** The sections in the menu's order; our own designs follow the gifts and the clothing. */
export function PrintServiceSections({ details, requestHref }: DetailsProps) {
  const { labels, sections } = details;
  const of = (anchor: string): ServiceSectionProps => ({ detail: sections[anchor], labels, requestHref });
  const gifts = sections.gifts.words;
  const clothing = sections.merchandise.words;
  return (
    <>
      <PrintingSection {...of("printing")} />
      <PackagingSection {...of("packaging")} />
      <GiftsSection {...of("gifts")} />
      <DesignGallery id="gift-designs" title={gifts.galleryTitle} text={gifts.galleryText} rows={officialGifts} phoneRow={120} />
      <MerchandiseSection {...of("merchandise")} />
      <DesignGallery id="clothing-designs" title={clothing.galleryTitle} text={clothing.galleryText} rows={apparelDesigns} phoneRow={140} />
      <FabricationSection {...of("fabrication")} />
      <OrderingSection {...of("print-ordering")} />
    </>
  );
}
