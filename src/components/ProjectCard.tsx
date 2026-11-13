import type { Project } from "@/content/types";
import type { Dictionary } from "@/content/dictionaries";
import type { Locale } from "@/lib/i18n";
import { MetaLabel, Tag } from "./ui";
import Link from "next/link";
import { localizedPath } from "@/lib/i18n";
import { getProjectUI } from "@/content/project-ui";
import { ProjectMedia } from "./projects/ProjectMedia";

export function ProjectCard({ project, locale, labels, index = 0, headingLevel = 3, variant = "compact" }: { project: Project; locale: Locale; labels: Dictionary["projects"]; index?: number; headingLevel?: 2 | 3; variant?: "compact" | "catalog" }) {
  const content = project.translations[locale];
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const ui = getProjectUI(locale);
  const href = localizedPath(locale, `projects/${project.slug}`);
  const title = <>{project.title}{project.subtitle && <span>{project.subtitle}</span>}</>;
  if (variant === "catalog") return <article data-reveal="card" data-reveal-index={index} className={`catalog-card ${project.featured ? "is-featured" : ""}`} aria-labelledby={`case-${project.slug}`}>
    <div className="catalog-card-header"><span className="sys">{project.id} / {content.category}</span><span className="catalog-arrow" aria-hidden="true">↗</span></div>
    <ProjectMedia image={project.coverImage} locale={locale} compact />
    <div className="catalog-card-content"><Heading className="catalog-title" id={`case-${project.slug}`}>{project.caseStudy.status === "ready" ? <Link href={href}>{title}</Link> : title}</Heading><p>{content.summary}</p><div className="tags">{project.technologies.map((tag) => <Tag key={tag}>{tag}</Tag>)}</div><div className="catalog-contribution"><MetaLabel>{ui.contribution}</MetaLabel><p>{project.ownership.role[locale]}</p>{project.ownership.kind === "team" && <small>{labels.teamStack}</small>}</div></div>
    <div className="catalog-card-footer">{project.caseStudy.status === "ready" && <Link className="text-link" href={href}>{ui.read}<span aria-hidden="true">↗</span></Link>}<a className="catalog-source" href={project.githubUrl} aria-label={`${ui.source}: ${project.title}`}>GitHub <span aria-hidden="true">↗</span></a></div>
  </article>;
  return <article data-reveal="card" data-reveal-index={index} className={`case ${index === 0 ? "featured" : ""}`} aria-labelledby={`case-${project.slug}`}>
    <div className="case-no" aria-hidden="true">{String(index + 1).padStart(2, "0")}<span>CASE FILE</span></div>
    <div className="case-main"><MetaLabel>{content.category}</MetaLabel><Heading className="case-title" id={`case-${project.slug}`}>{project.caseStudy.status === "ready" ? <Link href={href}>{title}</Link> : title}</Heading><p>{content.summary}</p><div className="tags">{project.technologies.map((tag) => <Tag key={tag}>{tag}</Tag>)}</div>{project.ownership.kind === "team" && <small>{labels.teamStack}</small>}</div>
    <div className="case-evidence"><MetaLabel>{project.ownership.kind === "unconfirmed" ? labels.evidence : labels.credit}</MetaLabel><p>{project.ownership.role[locale]}</p>{project.ownership.credits[locale].length > 0 && <ul className="credits">{project.ownership.credits[locale].map((credit) => <li key={credit}>{credit}</li>)}</ul>}<small>{project.ownership.note[locale]}</small><a className="text-link" href={project.githubUrl} aria-label={`${labels.source}: ${project.title}`}>{labels.source}<span aria-hidden="true">↗</span></a></div>
  </article>;
}
