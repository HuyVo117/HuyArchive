import type { Locale } from "../lib/i18n.ts";

export type Localized<T> = Record<Locale, T>;
export type PublicationStatus = "draft" | "published";

export type { Project, ProjectImage, ProjectCategory, CaseStudySection } from "./project-types.ts";

/** A plain string is a paragraph. */
export type ArticleBlock = string | { heading: string } | { code: string } | { demo: DemoLabels };

export interface DemoLabels { title: string; help: string; score: string; next: string; over: string; restart: string; note: string; nojs: string }

export interface Article {
  slug: string;
  status: PublicationStatus;
  sources?: readonly { label: string; url: string }[];
  translations: Partial<Localized<{
    title: string;
    summary: string;
    publishedAt: string;
    paragraphs: readonly ArticleBlock[];
  }>>;
}

export interface TimelineEntry {
  id: string;
  date: string;
  status: PublicationStatus;
  translations: Localized<{ title: string; description: string }>;
}
