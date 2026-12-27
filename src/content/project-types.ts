import type { Localized, PublicationStatus } from "./types.ts";

export type ProjectCategory = "mobile" | "ai" | "game";
export interface ProjectSource {
  id: string;
  label: string;
  kind: "code" | "readme" | "manifest" | "revision";
  url: string;
}
export interface ProjectImage {
  id: string;
  src: string;
  /** English version of a drawing that contains text. */
  srcEn?: string;
  width: number;
  height: number;
  alt: Localized<string>;
  caption: Localized<string>;
  sourceUrl: string;
}
export interface CaseStudySection {
  id: "objective" | "approach" | "architecture" | "highlights" | "challenges";
  title: Localized<string>;
  paragraphs: Localized<readonly string[]>;
  sourceIds: readonly string[];
}
export interface Project {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  category: ProjectCategory;
  technologies: readonly string[];
  status: PublicationStatus;
  featured: boolean;
  displayOrder: number;
  ownership: {
    kind: "personal-attributed" | "team" | "fork" | "unconfirmed";
    repositoryOwner: string;
    attribution: "readme" | "pending";
    role: Localized<string>;
    credits: Localized<readonly string[]>;
    note: Localized<string>;
    upstreamUrl?: string;
  };
  githubUrl: string;
  /** Site path without locale, e.g. "blog/slug#demo". */
  demoPath?: string;
  snapshot: { commit: string; reviewedAt: string; lastCommitAt: string; runtimeTested: boolean; visibility: "public"; fork: boolean };
  development: { state: "implementation-present" | "in-progress" | "archived"; version?: string; note: Localized<string> };
  coverImage?: ProjectImage;
  screenshots: readonly ProjectImage[];
  missingAssets: Localized<readonly string[]>;
  timeline: readonly { date: string; label: Localized<string>; sourceId: string }[];
  sources: readonly ProjectSource[];
  caseStudy: { status: "ready" | "pending"; sections: readonly CaseStudySection[]; pending: Localized<readonly string[]> };
  translations: Localized<{ category: string; summary: string; description: readonly string[] }>;
}
