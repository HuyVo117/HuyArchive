import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import { getDictionary } from "@/content/dictionaries";
import { pageMetadata } from "@/lib/seo";
import type { LocalePageProps } from "@/lib/section-page";
import { Hero, ProjectsPreview, AboutPreview, NotesPreview, PersonalWorldPreview, ContactSection } from "@/components/home/sections";

export async function generateMetadata({ params }: LocalePageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return pageMetadata(locale, "", "Software Developer / AI Engineer", getDictionary(locale).hero.intro, true);
}

export default async function HomePage({ params }: LocalePageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <><Hero locale={locale} /><ProjectsPreview locale={locale} /><AboutPreview locale={locale} /><NotesPreview locale={locale} /><PersonalWorldPreview locale={locale} /><ContactSection locale={locale} /></>;
}
