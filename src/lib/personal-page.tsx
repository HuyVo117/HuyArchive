import { notFound } from "next/navigation";
import { identityUI, type PersonalPage } from "@/content/identity";
import { AboutPage, SkillsPage, TimelinePage, ContactPage } from "@/components/identity/PersonalPages";
import { isLocale } from "./i18n";
import { pageMetadata } from "./seo";
import type { LocalePageProps } from "./section-page";

const pages = { about: AboutPage, skills: SkillsPage, timeline: TimelinePage, contact: ContactPage };
export function createPersonalPage(section: PersonalPage) {
  return async function Page({ params }: LocalePageProps) {
    const { locale } = await params;
    if (!isLocale(locale)) notFound();
    const Component = pages[section];
    return <Component locale={locale} />;
  };
}
export function createPersonalMetadata(section: PersonalPage) {
  return async function generateMetadata({ params }: LocalePageProps) {
    const { locale } = await params;
    if (!isLocale(locale)) notFound();
    const content = identityUI[locale].pages[section];
    return pageMetadata(locale, section, content.title, content.description, true);
  };
}
