import type { MetadataRoute } from "next";
import { getSiteOrigin } from "@/lib/seo";
import { locales, localizedPath, type Locale } from "@/lib/i18n";
import { blog, lab, getPublishedArticle, getPublishedArticles } from "@/content/articles";
import { getVisibleProjects } from "@/content/projects";
import { personalPages } from "@/content/identity";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = getSiteOrigin();
  const paths = ["", "projects", ...personalPages, ...getVisibleProjects().filter((project) => project.caseStudy.status === "ready").map((project) => `projects/${project.slug}`)];
  // Trailing slash matches `trailingSlash: true` and the canonical URLs.
  // No invented domain, draft project, unfinished case or article shell.
  if (!origin) return [];
  const entry = (path: string, available: readonly Locale[]) => available.map((locale) => ({ url: `${origin}${localizedPath(locale, path)}/`, alternates: { languages: Object.fromEntries(available.map((target) => [target, `${origin}${localizedPath(target, path)}/`])) } }));
  const articles = Object.entries({ blog, lab }).flatMap(([collection, entries]) => {
    const withEntries = locales.filter((locale) => getPublishedArticles(entries, locale).length);
    return [...entry(collection, withEntries), ...entries.flatMap((article) => entry(`${collection}/${article.slug}`, locales.filter((locale) => getPublishedArticle(entries, locale, article.slug))))];
  });
  return [...paths.flatMap((path) => entry(path, locales)), ...articles];
}
