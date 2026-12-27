import type { Project } from "./project-types.ts";

export class ProjectSchemaError extends Error {
  constructor(path: string, message: string) { super(`${path}: ${message}`); this.name = "ProjectSchemaError"; }
}
function fail(path: string, message: string): never { throw new ProjectSchemaError(path, message); }
function object(value: unknown, path: string): Record<string, unknown> {
  if (!value || typeof value !== "object" || Array.isArray(value)) fail(path, "expected object");
  return value as Record<string, unknown>;
}
function text(value: unknown, path: string): string {
  if (typeof value !== "string" || !value.trim()) fail(path, "expected non-empty string");
  return value;
}
function list(value: unknown, path: string): unknown[] {
  if (!Array.isArray(value)) fail(path, "expected array");
  return value;
}
function strings(value: unknown, path: string, required = false) {
  const values = list(value, path); if (required && !values.length) fail(path, "must not be empty");
  values.forEach((item, index) => text(item, `${path}[${index}]`));
}
function localized(value: unknown, path: string, array = false, required = false) {
  const record = object(value, path);
  for (const locale of ["vi", "en"]) {
    if (array) strings(record[locale], `${path}.${locale}`, required);
    else text(record[locale], `${path}.${locale}`);
  }
}
function oneOf(value: unknown, values: readonly string[], path: string) {
  if (typeof value !== "string" || !values.includes(value)) fail(path, `expected one of ${values.join(", ")}`);
}
function integer(value: unknown, path: string, minimum: number) {
  if (typeof value !== "number" || !Number.isInteger(value) || value < minimum) fail(path, `expected integer >= ${minimum}`);
}
function bool(value: unknown, path: string) { if (typeof value !== "boolean") fail(path, "expected boolean"); }
function date(value: unknown, path: string, timestamp = false) {
  const raw = text(value, path);
  if (timestamp) { if (!/^\d{4}-\d{2}-\d{2}T.+Z$/.test(raw) || !Number.isFinite(Date.parse(raw)) || new Date(raw).toISOString().slice(0, 10) !== raw.slice(0, 10)) fail(path, "expected UTC ISO timestamp"); }
  else if (!/^\d{4}-\d{2}-\d{2}$/.test(raw) || !Number.isFinite(Date.parse(raw)) || new Date(raw).toISOString().slice(0, 10) !== raw) fail(path, "expected valid ISO date");
}
function url(value: unknown, path: string, github = false) {
  const raw = text(value, path);
  let parsed: URL; try { parsed = new URL(raw); } catch { return fail(path, "expected URL"); }
  if (parsed.protocol !== "https:" || parsed.username || parsed.password) fail(path, "expected HTTPS URL without credentials");
  if (github && parsed.hostname !== "github.com") fail(path, "expected public github.com URL");
}
function image(value: unknown, path: string) {
  const media = object(value, path); text(media.id, `${path}.id`);
  for (const key of media.srcEn === undefined ? ["src"] : ["src", "srcEn"]) if (!/^\/images\/projects\/[a-z0-9/_-]+\.(png|jpe?g|webp)$/.test(text(media[key], `${path}.${key}`))) fail(`${path}.${key}`, "expected local project image path");
  integer(media.width, `${path}.width`, 1); integer(media.height, `${path}.height`, 1);
  localized(media.alt, `${path}.alt`); localized(media.caption, `${path}.caption`); url(media.sourceUrl, `${path}.sourceUrl`, true);
}

/** Dependency-free, fail-fast boundary for future JSON/CMS data as well as typed records. */
export function parseProjects(input: unknown): readonly Project[] {
  const records = list(input, "projects"); const ids = new Set(), slugs = new Set(), orders = new Set();
  records.forEach((item, index) => {
    const path = `projects[${index}]`, p = object(item, path);
    for (const key of ["id", "slug", "title"]) text(p[key], `${path}.${key}`);
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(p.slug as string)) fail(`${path}.slug`, "expected stable ASCII slug");
    if (ids.has(p.id) || slugs.has(p.slug) || orders.has(p.displayOrder)) fail(path, "duplicate id, slug or displayOrder");
    ids.add(p.id); slugs.add(p.slug); orders.add(p.displayOrder);
    if (p.subtitle !== undefined) text(p.subtitle, `${path}.subtitle`);
    oneOf(p.category, ["mobile", "ai", "game"], `${path}.category`); oneOf(p.status, ["draft", "published"], `${path}.status`);
    strings(p.technologies, `${path}.technologies`, true); bool(p.featured, `${path}.featured`); integer(p.displayOrder, `${path}.displayOrder`, 0);
    url(p.githubUrl, `${path}.githubUrl`, true); if (p.demoPath !== undefined && !/^[a-z0-9-]+(?:\/[a-z0-9-]+)*(?:#[a-z0-9-]+)?$/.test(text(p.demoPath, `${path}.demoPath`))) fail(`${path}.demoPath`, "expected site path without locale");
    const ownership = object(p.ownership, `${path}.ownership`);
    oneOf(ownership.kind, ["personal-attributed", "team", "fork", "unconfirmed"], `${path}.ownership.kind`);
    text(ownership.repositoryOwner, `${path}.ownership.repositoryOwner`); oneOf(ownership.attribution, ["readme", "pending"], `${path}.ownership.attribution`);
    localized(ownership.role, `${path}.ownership.role`); localized(ownership.note, `${path}.ownership.note`); localized(ownership.credits, `${path}.ownership.credits`, true);
    const github = new URL(p.githubUrl as string);
    if (github.pathname.split("/")[1] !== ownership.repositoryOwner) fail(`${path}.ownership.repositoryOwner`, "must match GitHub repository owner");
    const snapshot = object(p.snapshot, `${path}.snapshot`);
    if (!/^[a-f0-9]{40}$/.test(text(snapshot.commit, `${path}.snapshot.commit`))) fail(`${path}.snapshot.commit`, "expected full commit SHA");
    date(snapshot.reviewedAt, `${path}.snapshot.reviewedAt`); date(snapshot.lastCommitAt, `${path}.snapshot.lastCommitAt`, true);
    oneOf(snapshot.visibility, ["public"], `${path}.snapshot.visibility`); bool(snapshot.fork, `${path}.snapshot.fork`); bool(snapshot.runtimeTested, `${path}.snapshot.runtimeTested`);
    if ((ownership.kind === "fork") !== snapshot.fork) fail(path, "fork attribution must agree with repository metadata");
    if (snapshot.fork) url(ownership.upstreamUrl, `${path}.ownership.upstreamUrl`, true);
    const development = object(p.development, `${path}.development`);
    oneOf(development.state, ["implementation-present", "in-progress", "archived"], `${path}.development.state`); localized(development.note, `${path}.development.note`);
    if (development.version !== undefined) text(development.version, `${path}.development.version`);
    list(p.screenshots, `${path}.screenshots`).forEach((entry, i) => image(entry, `${path}.screenshots[${i}]`));
    if (p.coverImage !== undefined) image(p.coverImage, `${path}.coverImage`);
    localized(p.missingAssets, `${path}.missingAssets`, true);
    const sourceIds = new Set<string>();
    list(p.sources, `${path}.sources`).forEach((entry, i) => {
      const s = object(entry, `${path}.sources[${i}]`), id = text(s.id, `${path}.sources[${i}].id`);
      if (sourceIds.has(id)) fail(path, "duplicate source id"); sourceIds.add(id);
      text(s.label, `${path}.sources[${i}].label`); oneOf(s.kind, ["code", "readme", "manifest", "revision"], `${path}.sources[${i}].kind`); url(s.url, `${path}.sources[${i}].url`, true);
      if (!(s.url as string).startsWith(`${p.githubUrl}/`) || !(s.url as string).includes(snapshot.commit as string)) fail(path, "source must belong to the repository and pinned revision");
    });
    const study = object(p.caseStudy, `${path}.caseStudy`); oneOf(study.status, ["ready", "pending"], `${path}.caseStudy.status`);
    localized(study.pending, `${path}.caseStudy.pending`, true);
    const sectionIds = new Set();
    list(study.sections, `${path}.caseStudy.sections`).forEach((entry, i) => {
      const s = object(entry, `${path}.caseStudy.sections[${i}]`);
      oneOf(s.id, ["objective", "approach", "architecture", "highlights", "challenges"], `${path}.caseStudy.sections[${i}].id`);
      if (sectionIds.has(s.id)) fail(path, "duplicate case study section"); sectionIds.add(s.id);
      localized(s.title, `${path}.caseStudy.sections[${i}].title`); localized(s.paragraphs, `${path}.caseStudy.sections[${i}].paragraphs`, true, true);
      strings(s.sourceIds, `${path}.caseStudy.sections[${i}].sourceIds`, true);
      for (const id of s.sourceIds as string[]) if (!sourceIds.has(id)) fail(path, "unknown section source id");
    });
    if (study.status === "ready" && (["objective", "approach", "architecture", "highlights", "challenges"].some(key => !sectionIds.has(key)) || !list(p.sources, path).some(entry => object(entry, path).kind === "code"))) fail(path, "ready case studies require all five sourced sections and implementation evidence");
    list(p.timeline, `${path}.timeline`).forEach((entry, i) => { const t = object(entry, `${path}.timeline[${i}]`); date(t.date, `${path}.timeline[${i}].date`, true); localized(t.label, `${path}.timeline[${i}].label`); if (!sourceIds.has(text(t.sourceId, `${path}.timeline[${i}].sourceId`))) fail(path, "unknown timeline source id"); });
    const translations = object(p.translations, `${path}.translations`);
    for (const locale of ["vi", "en"]) { const t = object(translations[locale], `${path}.translations.${locale}`); text(t.category, `${path}.translations.${locale}.category`); text(t.summary, `${path}.translations.${locale}.summary`); strings(t.description, `${path}.translations.${locale}.description`, true); }
  });
  return input as readonly Project[];
}
