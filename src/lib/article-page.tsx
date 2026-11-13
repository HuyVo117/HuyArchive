import { notFound } from "next/navigation";
import { blog, lab, getPublishedArticle } from "@/content/articles";
import { localizedPath, isLocale, locales } from "./i18n";
import { pageMetadata } from "./seo";
import { getDictionary } from "@/content/dictionaries";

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
    return <article className="route-page wrap reading-page"><nav className="breadcrumb" aria-label={locale === "vi" ? "Đường dẫn" : "Breadcrumb"}><a href={localizedPath(locale)}>{t.nav.home}</a><span aria-hidden="true">/</span><a href={localizedPath(locale, collection)}>{collection === "lab" ? "AI Lab" : "Journal"}</a></nav><h1>{content.title}</h1><time dateTime={content.publishedAt}>{new Intl.DateTimeFormat(locale === "vi" ? "vi-VN" : "en-GB", { dateStyle: "long", timeZone: "Asia/Bangkok" }).format(new Date(content.publishedAt))}</time><p className="article-summary">{content.summary}</p>{content.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</article>;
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
