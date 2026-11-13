import { notFound } from "next/navigation";
import { getProject, getVisibleProjects } from "@/content/projects";
import { getDictionary } from "@/content/dictionaries";
import { ProjectCard } from "@/components/ProjectCard";
import { MetaLabel } from "@/components/ui";
import { isLocale, localizedPath } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string; slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return getVisibleProjects().map((project) => ({ slug: project.slug })); }
export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const project = getProject(slug);
  if (!project) notFound();
  return pageMetadata(locale, `projects/${slug}`, project.title, project.translations[locale].summary);
}
export default async function ProjectPage({ params }: Props) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const project = getProject(slug);
  if (!project) notFound();
  const t = getDictionary(locale);
  return <div className="route-page wrap"><nav className="breadcrumb" aria-label={locale === "vi" ? "Đường dẫn" : "Breadcrumb"}><a href={localizedPath(locale)}>{t.nav.home}</a><span aria-hidden="true">/</span><a href={localizedPath(locale, "projects")}>{t.nav.projects}</a><span aria-hidden="true">/</span><span aria-current="page">{project.title}</span></nav><div className="page-intro"><MetaLabel marker>{t.common.starter}</MetaLabel><h1>{project.title}</h1><p>{t.projects.detailsPending}</p></div><ProjectCard headingLevel={2} project={project} locale={locale} labels={t.projects} /><a className="text-link" href={project.evidenceUrl}>{t.common.sourceEvidence}<span aria-hidden="true">↗</span></a></div>;
}
