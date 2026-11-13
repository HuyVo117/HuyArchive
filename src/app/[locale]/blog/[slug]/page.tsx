import { createArticlePage, createArticleMetadata, articleStaticParams } from "@/lib/article-page";

export const dynamicParams = false;
export function generateStaticParams() { return articleStaticParams("blog"); }
export const generateMetadata = createArticleMetadata("blog");
export default createArticlePage("blog");
