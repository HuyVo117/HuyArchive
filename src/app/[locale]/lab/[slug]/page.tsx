import { createArticlePage, createArticleMetadata, articleStaticParams } from "@/lib/article-page";

export const dynamicParams = false;
export function generateStaticParams() { return articleStaticParams("lab"); }
export const generateMetadata = createArticleMetadata("lab");
export default createArticlePage("lab");
