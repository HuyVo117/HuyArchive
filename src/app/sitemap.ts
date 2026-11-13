import type { MetadataRoute } from "next";
import { getSiteOrigin } from "@/lib/seo";
import { locales, localizedPath } from "@/lib/i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = getSiteOrigin();
  // Only homepages are complete enough for indexing. Shells and draft articles stay out.
  return origin ? locales.map((locale) => ({ url: origin + localizedPath(locale), alternates: { languages: Object.fromEntries(locales.map((target) => [target, origin + localizedPath(target)])) } })) : [];
}
