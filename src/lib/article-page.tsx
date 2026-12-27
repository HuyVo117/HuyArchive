import { notFound } from "next/navigation";
import { blog, lab, getPublishedArticle } from "@/content/articles";
import { localizedPath, isLocale, locales } from "./i18n";
import { pageMetadata } from "./seo";
import { MergeBall } from "@/components/MergeBall";
import { getDictionary } from "@/content/dictionaries";
import { sectionContent } from "@/content/sections";

type ArticleProps = { params: Promise<{ locale: string; slug: string }> };
const collections = { blog, lab };
export function createArticlePage(collection: keyof typeof collections) {
  return async function ArticlePage({ params }: ArticleProps) {
    const { locale, slug } = await params;
    if (!isLocale(locale)) notFound();
    const entry = getPublishedArticle(collections[collection], locale, slug);
    const content = entry?.translations[locale];
    if (!content) notFound();
    const t = getDictionary(locale);
    return <article className="route-page wrap reading-page"><nav className="breadcrumb" aria-label={locale === "vi" ? "Đường dẫn" : "Breadcrumb"}><a href={localizedPath(locale)}>{t.nav.home}</a><span aria-hidden="true">/</span><a href={localizedPath(locale, collection)}>{sectionContent[collection][locale].title}</a></nav><h1>{content.title}</h1><time dateTime={content.publishedAt}>{new Intl.DateTimeFormat(locale === "vi" ? "vi-VN" : "en-GB", { dateStyle: "long", timeZone: "Asia/Bangkok" }).format(new Date(content.publishedAt))}</time><p className="article-summary">{content.summary}</p>{content.paragraphs.map((block, index) => typeof block === "string" ? <p key={index}>{block}</p> : "heading" in block ? <h2 key={index}>{block.heading}</h2> : "demo" in block ? <MergeBall key={index} labels={block.demo} /> : <pre key={index}><code>{block.code}</code></pre>)}{entry.sources && <><h2>{t.common.articleSources}</h2><ul className="article-sources">{entry.sources.map((source) => <li key={source.url}><a href={source.url}>{source.label}<span aria-hidden="true"> ↗</span></a></li>)}</ul></>}</article>;
  };
}

export function createArticleMetadata(collection: keyof typeof collections) {
  return async function generateMetadata({ params }: ArticleProps) {
    const { locale, slug } = await params;
    if (!isLocale(locale)) notFound();
    const entry = getPublishedArticle(collections[collection], locale, slug);
    const content = entry?.translations[locale];
    if (!entry || !content) notFound();
    const translations = locales.filter((target) => entry.translations[target]);
    return pageMetadata(locale, `${collection}/${slug}`, content.title, content.summary, true, translations);
  };
}

export function articleStaticParams(collection: keyof typeof collections) {
  const published = collections[collection].filter((entry) => entry.status === "published").map((entry) => ({ slug: entry.slug }));
  return published.length > 0 ? published : [{ slug: "_" }];
}
