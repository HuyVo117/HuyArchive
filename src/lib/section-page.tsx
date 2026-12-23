import { notFound } from "next/navigation";
import { isLocale } from "./i18n";
import { pageMetadata } from "./seo";
import { sectionContent, type SectionKey } from "@/content/sections";
import { blog, lab, getPublishedArticles } from "@/content/articles";
import { SectionPage } from "@/components/SectionPage";

export type LocalePageProps = { params: Promise<{ locale: string }> };

export function createSectionPage(section: SectionKey) {
  return async function Page({ params }: LocalePageProps) {
    const { locale } = await params;
    if (!isLocale(locale)) notFound();
    return <SectionPage locale={locale} section={section} />;
  };
}

export function createSectionMetadata(section: SectionKey) {
  return async function generateMetadata({ params }: LocalePageProps) {
    const { locale } = await params;
    if (!isLocale(locale)) notFound();
    const content = sectionContent[section][locale];
    // Route shells stay noindex; Journal and Lab open up once they hold a published entry.
    const entries = section === "blog" ? blog : section === "lab" ? lab : [];
    return pageMetadata(locale, section, content.title, content.description, getPublishedArticles(entries, locale).length > 0);
  };
}
