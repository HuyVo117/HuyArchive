import type { Locale } from "@/lib/i18n";
import { localizedPath } from "@/lib/i18n";
import { sectionContent, type SectionKey } from "@/content/sections";
import { getDictionary } from "@/content/dictionaries";
import { blog, lab, getPublishedArticles } from "@/content/articles";
import { BlogPreview, InterestsList, LabPreview, ProjectList } from "./home/sections";
import { PortraitFrame } from "./PortraitFrame";
import { MetaLabel } from "./ui";

export function SectionPage({ locale, section }: { locale: Locale; section: SectionKey }) {
  const t = getDictionary(locale);
  const content = sectionContent[section][locale];
  const entries = section === "blog" || section === "lab" ? getPublishedArticles(section === "blog" ? blog : lab, locale) : [];
  return <div className={`route-page wrap ${section === "contact" ? "contact" : ""}`}>
    <nav className="breadcrumb" aria-label={locale === "vi" ? "Đường dẫn" : "Breadcrumb"}><a href={localizedPath(locale)}>{t.nav.home}</a><span aria-hidden="true">/</span><span aria-current="page">{content.title}</span></nav>
    <div className="page-intro"><MetaLabel marker>H//ARCHIVE</MetaLabel><h1>{content.title}</h1><p>{content.description}</p></div>
    {section === "projects" && <ProjectList locale={locale} headingLevel={2} />}
    {section === "gaming" && <InterestsList locale={locale} />}
    {section === "gallery" && <div className="gallery-grid"><PortraitFrame images={t.images} outdoor /></div>}
    {(section === "blog" || section === "lab") && (entries.length ? <ul className="article-index">{entries.map((entry) => <li key={entry.slug}><a href={localizedPath(locale, `${section}/${entry.slug}`)}>{entry.translations[locale]!.title}</a><p>{entry.translations[locale]!.summary}</p></li>)}</ul> : section === "blog" ? <BlogPreview locale={locale} headingLevel={2} /> : <LabPreview locale={locale} headingLevel={2} />)}
  </div>;
}
