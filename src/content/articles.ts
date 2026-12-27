import type { Article } from "./types.ts";
import type { Locale } from "../lib/i18n.ts";
import { mergeQueue } from "./articles/merge-queue.ts";
import { nextAlarm } from "./articles/next-alarm.ts";

// Add real, reviewed writing/experiments here. Drafts never create public pages.
export const blog: readonly Article[] = [nextAlarm, mergeQueue];
export const lab: readonly Article[] = [];

export function getPublishedArticles(entries: readonly Article[], locale: Locale) {
  return entries.filter((entry) => entry.status === "published" && entry.translations[locale]);
}

export function getPublishedArticle(entries: readonly Article[], locale: Locale, slug: string) {
  return getPublishedArticles(entries, locale).find((entry) => entry.slug === slug);
}
