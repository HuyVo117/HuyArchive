import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import { getDictionary } from "@/content/dictionaries";
import { getSiteOrigin, pageMetadata } from "@/lib/seo";
import { profile, socialLinks } from "@/content/profile";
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
  const origin = getSiteOrigin();
  const person = { "@context": "https://schema.org", "@type": "Person", name: profile.name, jobTitle: profile.roles, email: `mailto:${profile.email}`, sameAs: socialLinks.map((link) => link.href), ...(origin && { url: `${origin}/${locale}/`, image: origin + profile.portrait }) };
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} /><Hero locale={locale} /><ProjectsPreview locale={locale} /><AboutPreview locale={locale} /><NotesPreview locale={locale} /><PersonalWorldPreview locale={locale} /><ContactSection locale={locale} /></>;
}
