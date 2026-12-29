/**
 * A wall of NO TIME's own designs under the service they belong to (D351): two rows of pictures on
 * wide screens, each as wide as its shape, so all are seen whole; on phones they wrap.
 */
import Image from "next/image";
import { useLocale } from "next-intl";
import type { CSSProperties } from "react";
import type { WorkPicture } from "@/content/work";
import type { Locale } from "@/lib/locale";
import "./production-print-gifts-gallery.css";

/** `id` names the section by its heading; `phoneRow` is a row's height on phones, in px, before it fills the width. */
export function DesignGallery({ id, title, text, rows, phoneRow }: { id: string; title: string; text: string; rows: WorkPicture[][]; phoneRow: number }) {
  const locale = useLocale() as Locale;
  const widest = Math.min(...rows.map((row) => row.reduce((sum, { width, height }) => sum + width / height, 0)));
  return (
    <section className="dg" aria-labelledby={id} style={{ "--shape": widest / rows.length, "--row": `${phoneRow}px` } as CSSProperties}>
      <h3 id={id}>{title}</h3>
      <p>{text}</p>
      <div className="dg-wall">
        {rows.map((row) => (
          <div key={row[0].src} className="dg-row">
            {row.map(({ src, width, height, alt }) => (
              <figure key={src} style={{ "--ratio": width / height } as CSSProperties}>
                <Image src={src} alt={alt[locale]} width={width} height={height} sizes="(min-width: 1024px) 540px, 90vw" />
              </figure>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
