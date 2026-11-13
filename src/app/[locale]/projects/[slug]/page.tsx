import { notFound } from "next/navigation";
import { getCaseStudyProject, getVisibleProjects } from "@/content/projects";
import { CaseStudy } from "@/components/projects/CaseStudy";
import { isLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string; slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return getVisibleProjects().filter((project) => project.caseStudy.status === "ready").map((project) => ({ slug: project.slug })); }
export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const project = getCaseStudyProject(slug);
  if (!project) notFound();
  const metadata = pageMetadata(locale, `projects/${slug}`, project.title, project.translations[locale].summary, true);
  if (metadata.openGraph) metadata.openGraph = { ...metadata.openGraph, images: project.coverImage ? [{ url: project.coverImage.src, alt: project.coverImage.alt[locale], width: project.coverImage.width, height: project.coverImage.height }] : [] };
  return metadata;
}
export default async function Page({ params }: Props) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const project = getCaseStudyProject(slug);
  if (!project) notFound();
  return <CaseStudy project={project} locale={locale} />;
}
