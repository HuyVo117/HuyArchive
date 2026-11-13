"use client";

import { useState, type ReactNode } from "react";
import type { ProjectCategory } from "@/content/project-types";
import type { ProjectUI } from "@/content/project-ui";
import { emptyProjectFilters, filterProjects, type ProjectFilterable } from "@/lib/project-filters";

interface ExplorerItem extends ProjectFilterable { id: string; featured: boolean; card: ReactNode }
export function ProjectsExplorer({ items, ui, categories, technologies }: {
  items: readonly ExplorerItem[]; ui: ProjectUI; categories: Record<ProjectCategory, string>; technologies: readonly string[];
}) {
  const [filters, setFilters] = useState(emptyProjectFilters);
  const results = filterProjects(items, filters);
  const featured = results.filter((item) => item.featured), archive = results.filter((item) => !item.featured);
  return <>
    <form className="project-filters" aria-label={ui.filters} onSubmit={(event) => event.preventDefault()}>
      <div><label htmlFor="project-category">{ui.category}</label><select id="project-category" value={filters.category} onChange={(event) => setFilters({ ...filters, category: event.target.value })}><option value="all">{ui.all}</option>{Object.entries(categories).map(([key, label]) => <option key={key} value={key}>{label}</option>)}</select></div>
      <div><label htmlFor="project-technology">{ui.technology}</label><select id="project-technology" value={filters.technology} onChange={(event) => setFilters({ ...filters, technology: event.target.value })}><option value="all">{ui.all}</option>{technologies.map((technology) => <option key={technology}>{technology}</option>)}</select></div>
      <button type="button" className="filter-reset" onClick={() => setFilters({ ...emptyProjectFilters })}>{ui.reset} <span aria-hidden="true">↺</span></button>
    </form>
    <noscript><style>{`.project-filters{display:none}`}</style><p className="filter-nojs">{ui.noJs}</p></noscript>
    <p className="project-result-count sys" role="status" aria-live="polite" aria-atomic="true">{results.length} / {items.length} {ui.result}</p>
    {featured.length > 0 && <section aria-labelledby="featured-projects"><h2 className="project-group-title" id="featured-projects">{ui.featured}</h2><div className="catalog-grid">{featured.map((item) => <div key={item.id}>{item.card}</div>)}</div></section>}
    {archive.length > 0 && <section aria-labelledby="archive-projects"><h2 className="project-group-title" id="archive-projects">{ui.archive}</h2><div className="catalog-grid">{archive.map((item) => <div key={item.id}>{item.card}</div>)}</div></section>}
    {results.length === 0 && <section className="project-empty" aria-labelledby="project-empty-title"><span className="sys">∅ / {ui.result.toUpperCase()}</span><h2 id="project-empty-title">{ui.emptyTitle}</h2><p>{ui.emptyDescription}</p><button type="button" className="button secondary" onClick={() => { setFilters({ ...emptyProjectFilters }); document.getElementById("project-category")?.focus(); }}>{ui.reset}</button></section>}
  </>;
}
