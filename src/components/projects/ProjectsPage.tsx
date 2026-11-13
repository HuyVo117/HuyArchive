import { getVisibleProjects } from "@/content/projects";
import { getProjectUI, getCategoryLabels } from "@/content/project-ui";
import { localizedPath, type Locale } from "@/lib/i18n";
import { MetaLabel } from "../ui";
import { ProjectCard } from "../ProjectCard";
import { getDictionary } from "@/content/dictionaries";
import { ProjectsExplorer } from "./ProjectsExplorer";

export function ProjectsPage({ locale }: { locale: Locale }) {
  const ui = getProjectUI(locale), projects = getVisibleProjects();
  const technologies = [...new Set(projects.flatMap((project) => project.technologies))].sort();
  return <div className="projects-page wrap">
    <nav className="breadcrumb" aria-label={locale === "vi" ? "Đường dẫn" : "Breadcrumb"}><a href={localizedPath(locale)}>{ui.home}</a><span aria-hidden="true">/</span><span aria-current="page">{ui.projects}</span></nav>
    <header className="archive-hero"><div><MetaLabel marker>{ui.eyebrow}</MetaLabel><h1>{ui.title}<br /><em>{ui.emphasis}</em></h1><p>{ui.intro}</p></div><div className="archive-index" aria-hidden="true"><span>{String(projects.length).padStart(2, "0")}</span><span className="sys">PUBLIC CASE FILES<br />HUY // ARCHIVE</span></div></header>
    <div className="source-review-note"><span className="sys">{ui.sourceReviewed}</span><p>{ui.sourceScope}</p></div>
    <ProjectsExplorer items={projects.map((project, index) => ({ id: project.id, category: project.category, technologies: project.technologies, featured: project.featured, card: <ProjectCard project={project} locale={locale} labels={getDictionary(locale).projects} index={index} variant="catalog" headingLevel={3} /> }))} ui={ui} categories={getCategoryLabels(locale)} technologies={technologies} />
  </div>;
}
