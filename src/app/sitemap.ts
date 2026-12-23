import type { MetadataRoute } from "next";
import { getSiteOrigin } from "@/lib/seo";
import { locales, localizedPath } from "@/lib/i18n";
import { getVisibleProjects } from "@/content/projects";
import { personalPages } from "@/content/identity";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = getSiteOrigin();
  const paths = ["", "projects", ...personalPages, ...getVisibleProjects().filter((project) => project.caseStudy.status === "ready").map((project) => `projects/${project.slug}`)];
  // Trailing slash matches `trailingSlash: true` and the canonical URLs.
  // No invented domain, draft project, unfinished case or article shell.
  return origin ? paths.flatMap((path) => locales.map((locale) => ({ url: `${origin}${localizedPath(locale, path)}/`, alternates: { languages: Object.fromEntries(locales.map((target) => [target, `${origin}${localizedPath(target, path)}/`])) } }))) : [];
}
