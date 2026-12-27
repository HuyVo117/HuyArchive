import { getDictionary } from "@/content/dictionaries";
import { profile, interests } from "@/content/profile";
import { identityUI, ownerRole, skillRecords, resolveSkillEvidence } from "@/content/identity";
import { getVisibleProjects } from "@/content/projects";
import { blog, lab, getPublishedArticles } from "@/content/articles";
import type { Locale } from "@/lib/i18n";
import { localizedPath } from "@/lib/i18n";
import { CTAButton, EmptyState, MetaLabel, Section } from "../ui";
import { PortraitFrame } from "../PortraitFrame";
import { SocialLinks } from "../SocialLinks";
import { ProjectCard } from "../ProjectCard";

export function Hero({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return <section className="hero wrap" id="identity" aria-labelledby="identity-title" tabIndex={-1}>
    <div className="hero-copy"><MetaLabel marker>{t.hero.label}</MetaLabel><h1 id="identity-title">VÕ NHẬT<br />HUY<span className="period" aria-hidden="true">.</span></h1>
      <p className="roles">{profile.roles[0]} <span>/ {profile.roles[1]}</span></p><p className="intro">{t.hero.intro}</p>
      <div className="actions"><CTAButton href="#projects">{t.hero.explore}</CTAButton><CTAButton href="#contact" variant="secondary">{t.hero.contact}</CTAButton></div><SocialLinks label={t.common.socials} />
    </div><PortraitFrame images={t.images} additionalRole={ownerRole[locale]} />
    <div className="hero-bottom" aria-hidden="true"><span className="sys">HUY // ARCHIVE</span><span className="sys">{t.hero.fields}</span><span className="sys">{t.hero.scroll} ↓</span></div>
  </section>;
}

export function ProjectList({ locale, headingLevel = 3 }: { locale: Locale; headingLevel?: 2 | 3 }) {
  const t = getDictionary(locale);
  return <div className="project-list">{getVisibleProjects().map((project, index) => <ProjectCard key={project.slug} project={project} locale={locale} labels={t.projects} index={index} headingLevel={headingLevel} />)}</div>;
}

export function ProjectsPreview({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return <Section id="projects" label={t.projects.label} title={t.projects.title} emphasis={t.projects.emphasis} stackTitle description={t.projects.intro}><ProjectList locale={locale} /></Section>;
}

export function SkillsPreview({ locale, headingLevel = 3 }: { locale: Locale; headingLevel?: 2 | 3 }) {
  const t = getDictionary(locale);
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return <div className="skills" id="skills"><Heading className="eyebrow">{t.about.skills}</Heading>{skillRecords.filter((skill) => ["flutter", "drift", "flame"].includes(skill.id)).map((skill) => <div className="skill-row" key={skill.id}><strong>{skill.name}</strong><span>{[...new Set(skill.evidence.map((entry) => resolveSkillEvidence(entry).project.title))].join(" · ")}</span></div>)}<p className="footnote">{t.about.skillsNote}</p><div className="preview-links"><a className="text-link" href={localizedPath(locale, "skills")}>{identityUI[locale].allSkills}<span aria-hidden="true">↗</span></a></div></div>;
}

export function AboutContent({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return <div className="about-grid"><div className="about-copy"><p className="about-lead">{t.about.lead}<br />{profile.roles.join(" / ")}.</p><p>{t.about.bio}</p><div className="appointment"><MetaLabel>{t.about.additional}</MetaLabel><p>{ownerRole[locale]}</p></div><div className="preview-links"><a className="text-link" href={localizedPath(locale, "about")}>{identityUI[locale].learnMore}<span aria-hidden="true">↗</span></a></div></div><PortraitFrame images={t.images} outdoor /><SkillsPreview locale={locale} /></div>;
}

export function AboutPreview({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return <Section id="about" label={t.about.label} title={t.about.title} emphasis={t.about.emphasis} stackTitle><AboutContent locale={locale} /></Section>;
}

function ArticleList({ collection, label, locale, headingLevel }: { collection: "blog" | "lab"; label: string; locale: Locale; headingLevel: 2 | 3 }) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return <div><MetaLabel>{label}</MetaLabel><ul className="article-index">{getPublishedArticles(collection === "blog" ? blog : lab, locale).map((entry) => <li key={entry.slug}><Heading><a href={localizedPath(locale, `${collection}/${entry.slug}`)}>{entry.translations[locale]!.title}</a></Heading><p>{entry.translations[locale]!.summary}</p></li>)}</ul></div>;
}

export function LabPreview({ locale, headingLevel = 3 }: { locale: Locale; headingLevel?: 2 | 3 }) {
  const t = getDictionary(locale);
  if (getPublishedArticles(lab, locale).length) return <ArticleList collection="lab" label="AI LAB" locale={locale} headingLevel={headingLevel} />;
  return <EmptyState label="AI LAB" title={t.notes.labTitle} description={t.notes.labEmpty} headingLevel={headingLevel}><a href={`${localizedPath(locale)}#projects`} className="text-link">{t.notes.explore}<span aria-hidden="true">↗</span></a></EmptyState>;
}

export function BlogPreview({ locale, headingLevel = 3 }: { locale: Locale; headingLevel?: 2 | 3 }) {
  const t = getDictionary(locale);
  if (getPublishedArticles(blog, locale).length) return <ArticleList collection="blog" label="JOURNAL" locale={locale} headingLevel={headingLevel} />;
  return <EmptyState label="JOURNAL" title={t.notes.blogTitle} description={t.notes.blogEmpty} headingLevel={headingLevel} />;
}

export function NotesPreview({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return <Section id="lab" label={t.notes.label} title={t.notes.title} emphasis={t.notes.emphasis} className="lab"><div className="lab-grid"><LabPreview locale={locale} /><BlogPreview locale={locale} /></div></Section>;
}

export function InterestsList({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return <div className="interest-list">{interests[locale].map((interest, index) => <div key={interest}><span className="sys" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><strong>{interest}</strong><span className="sys">{t.personal.frequencies[index]}</span></div>)}</div>;
}

export function PersonalWorldPreview({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return <Section id="personal" label={t.personal.label} title={t.personal.title} emphasis={t.personal.emphasis} description={t.personal.intro}><InterestsList locale={locale} /></Section>;
}

export function ContactContent({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return <><p>{t.contact.intro}</p><a className="email" href={`mailto:${profile.email}`}>{profile.email}<span aria-hidden="true">↗</span></a><div className="contact-bottom"><CTAButton href={`mailto:${profile.email}`}>{t.contact.send}</CTAButton><SocialLinks label={t.common.socials} /></div></>;
}

export function ContactSection({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return <section id="contact" aria-labelledby="contact-title" tabIndex={-1} className="contact section wrap"><MetaLabel marker>{t.contact.label}</MetaLabel><h2 id="contact-title">{t.contact.title}<br /><em>{t.contact.emphasis}</em></h2><ContactContent locale={locale} /></section>;
}
