import Image from "next/image";
import type { ProjectImage } from "@/content/project-types";
import type { Locale } from "@/lib/i18n";
import { getProjectUI } from "@/content/project-ui";

export const imageSrc = (image: ProjectImage, locale: Locale) => (locale === "en" && image.srcEn) || image.src;

export function ProjectMedia({ image, locale, compact = false }: { image?: ProjectImage; locale: Locale; compact?: boolean }) {
  const ui = getProjectUI(locale);
  if (image) return <figure className={`project-media ${compact ? "compact" : ""}`}><Image src={imageSrc(image, locale)} alt={image.alt[locale]} width={image.width} height={image.height} sizes="(max-width: 767px) calc(100vw - 48px), 640px" quality={90} /><figcaption>{image.caption[locale]} <a href={image.sourceUrl}>{ui.source} <span aria-hidden="true">↗</span></a></figcaption></figure>;
  return <div className={`project-media media-placeholder ${compact ? "compact" : ""}`}><div className="file-outline" aria-hidden="true"><span /><span /><span /></div><span className="sys">{ui.mediaPending}</span>{!compact && <p>{ui.mediaNote}</p>}</div>;
}
