import type { Metadata } from "next";
import { locales, localizedPath, type Locale } from "./i18n.ts";
import { profile } from "../content/profile.ts";

export function getSiteOrigin(value = process.env.SITE_URL): string | undefined {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password || url.pathname !== "/" || url.search || url.hash) return undefined;
    return url.origin;
  } catch { return undefined; }
}

export function pageMetadata(locale: Locale, path: string, title: string, description: string, publishable = false, availableLocales: readonly Locale[] = locales): Metadata {
  const origin = getSiteOrigin();
  const url = origin ? origin + localizedPath(locale, path) : undefined;
  return {
    title: `${title} | ${profile.name} — HUY // ARCHIVE`, description,
    robots: { index: Boolean(origin && publishable), follow: Boolean(origin && publishable) },
    ...(origin && url ? {
      metadataBase: new URL(origin),
      alternates: { canonical: url, languages: { ...Object.fromEntries(availableLocales.map((target) => [target, origin + localizedPath(target, path)])), "x-default": origin + localizedPath(availableLocales.includes("vi") ? "vi" : availableLocales[0], path) } },
      openGraph: { title: `${profile.name} — ${title}`, description, type: "website", locale: locale === "vi" ? "vi_VN" : "en_US", url, images: [{ url: "/images/share-card.png", alt: "Võ Nhật Huy — HUY // ARCHIVE", width: 1200, height: 630 }] },
    } : {}),
  };
}
