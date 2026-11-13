import { projectRecords } from "./project-records.ts";
import { parseProjects } from "./project-schema.ts";

// Validate at module load, so build and tests fail before invalid data reaches UI.
export const projects = parseProjects(projectRecords);

export function getVisibleProjects(entries = projects) {
  return entries.filter((project) => project.status === "published").sort((a, b) => a.displayOrder - b.displayOrder);
}
export function getProject(slug: string, entries = projects) {
  return getVisibleProjects(entries).find((project) => project.slug === slug);
}
export function getCaseStudyProject(slug: string, entries = projects) {
  const project = getProject(slug, entries);
  return project?.caseStudy.status === "ready" ? project : undefined;
}
