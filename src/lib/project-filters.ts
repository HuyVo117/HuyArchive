import type { ProjectCategory } from "../content/project-types.ts";

export interface ProjectFilterable { category: ProjectCategory; technologies: readonly string[] }
export interface ProjectFilters { category: string; technology: string }
export const emptyProjectFilters: ProjectFilters = { category: "all", technology: "all" };

export function filterProjects<T extends ProjectFilterable>(entries: readonly T[], filters: ProjectFilters): T[] {
  return entries.filter((entry) => (filters.category === "all" || entry.category === filters.category) && (filters.technology === "all" || entry.technologies.includes(filters.technology)));
}
