import type { Locale } from "../lib/i18n.ts";

export type Localized<T> = Record<Locale, T>;
export type PublicationStatus = "draft" | "published";

export interface Project {
  slug: string;
  title: string;
  subtitle?: string;
  kind: "personal" | "team" | "fork" | "unconfirmed";
  sourceUrl: string;
  evidenceUrl: string;
  owner: string;
  verifiedAt: string;
  status: "starter" | PublicationStatus;
  stack: readonly string[];
  stackScope: "project" | "team";
  translations: Localized<{
    category: string;
    summary: string;
    contribution: string;
    credits?: readonly string[];
    caveat?: string;
  }>;
}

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
