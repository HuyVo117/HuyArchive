import type { Locale } from "../lib/i18n.ts";

export type Localized<T> = Record<Locale, T>;
export type PublicationStatus = "draft" | "published";

export type { Project, ProjectImage, ProjectCategory, CaseStudySection } from "./project-types.ts";

export interface Article {
  slug: string;
  status: PublicationStatus;
  translations: Partial<Localized<{
    title: string;
    summary: string;
    publishedAt: string;
    paragraphs: readonly string[];
  }>>;
}

export interface TimelineEntry {
  id: string;
  date: string;
  status: PublicationStatus;
  translations: Localized<{ title: string; description: string }>;
}
