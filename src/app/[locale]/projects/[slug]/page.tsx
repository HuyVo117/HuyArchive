import { notFound } from "next/navigation";
import { getCaseStudyProject, getVisibleProjects } from "@/content/projects";
import { imageSrc } from "@/components/projects/ProjectMedia";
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
  if (metadata.openGraph && project.coverImage) metadata.openGraph = { ...metadata.openGraph, images: [{ url: imageSrc(project.coverImage, locale), alt: project.coverImage.alt[locale], width: project.coverImage.width, height: project.coverImage.height }] };
  return metadata;
}
export default async function Page({ params }: Props) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const project = getCaseStudyProject(slug);
  if (!project) notFound();
  const projects = getVisibleProjects().filter((entry) => entry.caseStudy.status === "ready");
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  return <CaseStudy project={project} next={next} locale={locale} />;
}
