import type { Project } from "@/content/types";
import type { Dictionary } from "@/content/dictionaries";
import type { Locale } from "@/lib/i18n";
import { MetaLabel, Tag } from "./ui";

export function ProjectCard({ project, locale, labels, index = 0, headingLevel = 3 }: { project: Project; locale: Locale; labels: Dictionary["projects"]; index?: number; headingLevel?: 2 | 3 }) {
  const content = project.translations[locale];
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return <article className={`case ${index === 0 ? "featured" : ""}`} aria-labelledby={`case-${project.slug}`}>
    <div className="case-no" aria-hidden="true">{String(index + 1).padStart(2, "0")}<span>CASE FILE</span></div>
    <div className="case-main"><MetaLabel>{content.category}</MetaLabel><Heading className="case-title" id={`case-${project.slug}`}>{project.title}{project.subtitle && <span>{project.subtitle}</span>}</Heading><p>{content.summary}</p><div className="tags">{project.stack.map((tag) => <Tag key={tag}>{tag}</Tag>)}</div>{project.stackScope === "team" && <small>{labels.teamStack}</small>}</div>
    <div className="case-evidence"><MetaLabel>{project.kind === "unconfirmed" ? labels.evidence : labels.credit}</MetaLabel><p>{content.contribution}</p>{content.credits && <ul className="credits">{content.credits.map((credit) => <li key={credit}>{credit}</li>)}</ul>}{content.caveat && <small>{content.caveat}</small>}<a className="text-link" href={project.sourceUrl} aria-label={`${labels.source}: ${project.title}`}>{labels.source}<span aria-hidden="true">↗</span></a></div>
  </article>;
}
