import type { ReactNode } from "react";
import Link from "next/link";
import { getDictionary } from "@/content/dictionaries";
import { profile, socialLinks } from "@/content/profile";
import { identityBio, identityUI, ownerRole, personalInterests, personalPages, skillRecords, resolveSkillEvidence, getIdentityTimeline, formatMilestoneDate, type PersonalPage } from "@/content/identity";
import { localizedPath, type Locale } from "@/lib/i18n";
import { PortraitFrame } from "../PortraitFrame";
import { CTAButton, EmptyState, MetaLabel, Tag } from "../ui";
import { CopyEmailButton } from "./CopyEmailButton";

function PersonalShell({ locale, section, children }: { locale: Locale; section: PersonalPage; children: ReactNode }) {
  const t = identityUI[locale];
  const content = t.pages[section];
  return <div className={`personal-page personal-${section} wrap`}>
    <nav className="breadcrumb" aria-label={locale === "vi" ? "Đường dẫn" : "Breadcrumb"}><Link href={localizedPath(locale)}>{t.home}</Link><span aria-hidden="true">/</span><span aria-current="page">{section === "about" ? getDictionary(locale).common.profile : content.title}</span></nav>
    <header className="personal-intro"><MetaLabel marker>{content.label}</MetaLabel><h1>{content.title}</h1><p>{content.description}</p></header>
    <nav className="dossier-nav" aria-label={t.nav}>{personalPages.map((page) => <Link key={page} href={localizedPath(locale, page)} aria-current={page === section ? "page" : undefined}>{t.pageNames[page]}</Link>)}</nav>
    {children}
  </div>;
}

export function AboutPage({ locale }: { locale: Locale }) {
  const t = identityUI[locale];
  const images = getDictionary(locale).images;
  return <PersonalShell locale={locale} section="about">
    <section className="dossier-overview" aria-labelledby="bio-heading">
      <div className="dossier-bio"><MetaLabel>VNH / IDENTITY RECORD</MetaLabel><h2 id="bio-heading">{profile.roles[0]}<br /><em>/ {profile.roles[1]}</em></h2>{identityBio[locale].map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        <dl className="identity-fields"><div><dt>{t.focus}</dt><dd>{t.focusValue}</dd></div><div><dt>{t.additional}</dt><dd>{ownerRole[locale]}<small>{t.ownerSource}</small></dd></div></dl>
        <div className="actions"><CTAButton href={localizedPath(locale, "projects")}>{t.explore}</CTAButton><a className="text-link" href={socialLinks[0].href}>GitHub <span aria-hidden="true">↗</span></a></div>
      </div><PortraitFrame images={images} additionalRole={ownerRole[locale]} />
    </section>
    <section data-reveal="section" className="dossier-personal" aria-labelledby="interests-heading"><PortraitFrame images={images} outdoor /><div><MetaLabel>PERSONAL FREQUENCIES</MetaLabel><h2 id="interests-heading">{t.interests}</h2><p>{t.interestsCopy}</p><ul className="personal-tags">{personalInterests[locale].map((interest) => <li key={interest}><Tag>{interest}</Tag></li>)}</ul><div className="personal-related"><Link className="text-link" href={localizedPath(locale, "skills")}>{t.allSkills}<span aria-hidden="true">↗</span></Link><Link className="text-link" href={localizedPath(locale, "timeline")}>{t.pages.timeline.title}<span aria-hidden="true">↗</span></Link></div></div></section>
  </PersonalShell>;
}

export function SkillsPage({ locale }: { locale: Locale }) {
  const t = identityUI[locale];
  const categories = ["frontend", "backend", "mobile", "ai", "tools"] as const;
  return <PersonalShell locale={locale} section="skills">
    <aside className="identity-notice"><h2>{t.scopeTitle}</h2><p>{t.scopeNote}</p></aside>
    <nav className="equipment-index" aria-label={t.pages.skills.title}>{categories.map((category) => <a href={`#equipment-${category}`} key={category}>{t.categories[category]}</a>)}</nav>
    <div className="equipment-matrix">{categories.map((category, index) => <section className="equipment-group" id={`equipment-${category}`} tabIndex={-1} aria-labelledby={`heading-${category}`} key={category}>
      <header data-reveal="section"><MetaLabel>{String(index + 1).padStart(2, "0")} / EQUIPMENT</MetaLabel><h2 id={`heading-${category}`}>{t.categories[category]}</h2></header>
      <ul>{skillRecords.filter((skill) => skill.category === category).map((skill) => <li key={skill.id} className="equipment-row"><div><h3>{skill.name}</h3><p>{skill.context[locale]}</p></div><div className="equipment-evidence"><p className="evidence-scope">{t.scopes[skill.scope]}</p>{skill.evidence.map((evidence) => { const { project, source } = resolveSkillEvidence(evidence); return <a className="evidence-link" href={source.url} key={`${project.slug}-${source.id}`}><span>{project.title}</span><span>{source.label} ↗</span></a>; })}</div></li>)}</ul>
    </section>)}</div>
  </PersonalShell>;
}

export function TimelinePage({ locale }: { locale: Locale }) {
  const t = identityUI[locale];
  return <PersonalShell locale={locale} section="timeline"><p className="timeline-explainer">{t.timelineNote}</p><ol className="identity-timeline">{getIdentityTimeline().map(({ project, date, source }, index) => <li key={project.id} data-reveal="section"><div className="milestone-date"><MetaLabel>{String(index + 1).padStart(2, "0")} / {t.milestone}</MetaLabel><time dateTime={date}>{formatMilestoneDate(date, locale)}</time><span className="sys">UTC+7</span></div><article><MetaLabel>{project.id}</MetaLabel><h2>{project.title}</h2><p>{project.translations[locale].summary}</p><p className="milestone-credit">{project.ownership.role[locale]}</p><div className="milestone-links"><a href={source.url} className="text-link">{t.source}<span aria-hidden="true">↗</span></a><Link href={localizedPath(locale, `projects/${project.slug}`)} className="text-link">{t.case}<span aria-hidden="true">↗</span></Link></div></article></li>)}</ol><EmptyState headingLevel={2} label="PENDING OWNER INPUT" title={t.timelinePending} description={t.timelinePendingCopy} /></PersonalShell>;
}

export function ContactPage({ locale }: { locale: Locale }) {
  const t = identityUI[locale];
  return <PersonalShell locale={locale} section="contact"><section className="communication-terminal" aria-labelledby="channel-heading"><div className="terminal-top"><MetaLabel marker>{t.contactLabel}</MetaLabel><span className="sys">HUY // ARCHIVE</span></div><div className="terminal-body"><h2 id="channel-heading">{t.emailLabel}</h2><p>{t.contactIntro}</p><a className="terminal-email" href={`mailto:${profile.email}`}>{profile.email}</a><div className="terminal-actions"><CTAButton href={`mailto:${profile.email}`}>{t.send}</CTAButton><CopyEmailButton email={profile.email} labels={{ copy: t.copy, copying: t.copying, copied: t.copied, copyError: t.copyError, nojs: t.nojs }} /></div></div><p className="terminal-note">{t.contactNote}</p></section>
    <nav className="contact-channels" aria-label={t.socials}>{socialLinks.map((social, index) => <a href={social.href} key={social.label}><span className="sys">0{index + 1} / {t.socialDescription[social.label]}</span><strong>{social.label}<span aria-hidden="true">↗</span></strong></a>)}</nav>
  </PersonalShell>;
}
