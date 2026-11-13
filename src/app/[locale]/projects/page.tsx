import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { getProjectUI } from "@/content/project-ui";
import { ProjectsPage } from "@/components/projects/ProjectsPage";
import type { LocalePageProps } from "@/lib/section-page";

export async function generateMetadata({ params }: LocalePageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const ui = getProjectUI(locale);
  const metadata = pageMetadata(locale, "projects", ui.projects, ui.intro, true);
  if (metadata.openGraph) metadata.openGraph = { ...metadata.openGraph, images: [] };
  return metadata;
}
export default async function Page({ params }: LocalePageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <ProjectsPage locale={locale} />;
}
