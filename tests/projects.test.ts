import { test } from "node:test";
import assert from "node:assert/strict";
import { projects, getCaseStudyProject, getVisibleProjects } from "../src/content/projects.ts";
import { parseProjects, ProjectSchemaError } from "../src/content/project-schema.ts";
import { filterProjects } from "../src/lib/project-filters.ts";
import { blog, getPublishedArticle } from "../src/content/articles.ts";
import { localizedPath, switchLocalePath } from "../src/lib/i18n.ts";

const copy = () => structuredClone(projects);
test("all public project records pass runtime schema and source validation", () => {
  assert.equal(parseProjects(copy()).length, 4);
  for (const project of projects) {
    assert.equal(project.snapshot.visibility, "public");
    assert.ok(project.sources.some((source) => source.kind === "code"));
    assert.equal(project.caseStudy.sections.length, 5);
    const demo = project.demoPath?.match(/^blog\/([^#]+)#demo$/);
    if (project.demoPath) for (const locale of ["vi", "en"] as const) assert.ok(getPublishedArticle(blog, locale, demo![1]!)!.translations[locale]!.paragraphs.some((block) => typeof block === "object" && "demo" in block));
  }
});
test("schema rejects missing EN, duplicate IDs/slugs/orders, and invalid enums", () => {
  for (const change of [
    (data: ReturnType<typeof copy>) => { Reflect.deleteProperty(data[0].translations, "en"); },
    (data: ReturnType<typeof copy>) => { data[1].id = data[0].id; },
    (data: ReturnType<typeof copy>) => { data[1].slug = data[0].slug; },
    (data: ReturnType<typeof copy>) => { data[1].displayOrder = data[0].displayOrder; },
    (data: ReturnType<typeof copy>) => { Object.assign(data[0], { category: "unrecognised" }); },
  ]) { const data = copy(); change(data); assert.throws(() => parseProjects(data), ProjectSchemaError); }
});
test("schema rejects unsafe links, non-public snapshots and mismatched repository owners", () => {
  for (const patch of [{ demoPath: "javascript:alert(1)" }, { demoPath: "//evil.example" }, { githubUrl: "https://user:password@github.com/HuyVo117/Alarm-Clock-" }]) {
    const data = copy(); Object.assign(data[0], patch); assert.throws(() => parseProjects(data), ProjectSchemaError);
  }
  const privateData = copy(); Object.assign(privateData[0].snapshot, { visibility: "private" }); assert.throws(() => parseProjects(privateData), ProjectSchemaError);
  const owner = copy(); owner[0].ownership.repositoryOwner = "someone-else"; assert.throws(() => parseProjects(owner), ProjectSchemaError);
});
test("schema requires fork attribution, pinned source references and evidence for ready studies", () => {
  const fork = copy(); fork[0].snapshot.fork = true; assert.throws(() => parseProjects(fork), ProjectSchemaError);
  const ref = copy(); Object.assign(ref[0].caseStudy.sections[0], { sourceIds: ["missing-source"] }); assert.throws(() => parseProjects(ref), ProjectSchemaError);
  const unpinned = copy(); unpinned[0].sources[1].url = unpinned[0].githubUrl + "/blob/main/README.md"; assert.throws(() => parseProjects(unpinned), ProjectSchemaError);
  const missing = copy(); Object.assign(missing[0].caseStudy, { sections: [] }); assert.throws(() => parseProjects(missing), ProjectSchemaError);
});
test("screenshots require real source URLs and non-empty bilingual alt text", () => {
  const data = copy(); const image = { id: "test-fixture", src: "/images/projects/fixture.png", width: 390, height: 844, alt: { vi: "Ảnh kiểm thử", en: "Test image" }, caption: { vi: "Chỉ dùng cho test", en: "Test fixture only" }, sourceUrl: data[0].githubUrl + "/blob/" + data[0].snapshot.commit + "/screenshot.png" };
  Object.assign(data[0], { screenshots: [image] }); assert.doesNotThrow(() => parseProjects(data));
  image.alt.en = ""; assert.throws(() => parseProjects(data), ProjectSchemaError);
  image.alt.en = "Test image"; image.src = "/images/projects/../private.png"; assert.throws(() => parseProjects(data), ProjectSchemaError);
});
test("category and technology filters intersect, and support reset/empty results without mutating order", () => {
  const before = projects.map((entry) => entry.id);
  assert.equal(filterProjects(projects, { category: "ai", technology: "Flutter" }).length, 0);
  assert.equal(filterProjects(projects, { category: "all", technology: "Flutter" }).length, 3);
  assert.deepEqual(filterProjects(projects, { category: "game", technology: "Dart" }).map((entry) => entry.slug), ["merge-ball-game"]);
  assert.equal(filterProjects(projects, { category: "all", technology: "all" }).length, 4);
  assert.deepEqual(projects.map((entry) => entry.id), before);
});
test("published ready case-study slugs resolve in VI/EN, unknown slugs never substitute content", () => {
  for (const project of getVisibleProjects()) for (const locale of ["vi", "en"] as const) {
    assert.equal(getCaseStudyProject(project.slug)?.translations[locale].summary, project.translations[locale].summary);
    const path = localizedPath(locale, `projects/${project.slug}`);
    assert.equal(switchLocalePath(path, locale === "vi" ? "en" : "vi"), `/${locale === "vi" ? "en" : "vi"}/projects/${project.slug}`);
  }
  assert.equal(getCaseStudyProject("no-such-case"), undefined);
});
test("draft projects and pending case studies cannot resolve to public detail routes", () => {
  const data = copy();
  data[0].status = "draft";
  data[1].caseStudy.status = "pending";
  assert.equal(getVisibleProjects(data).length, 3);
  assert.equal(getCaseStudyProject(data[0].slug, data), undefined);
  assert.equal(getCaseStudyProject(data[1].slug, data), undefined);
  assert.deepEqual(getVisibleProjects([...data].reverse()).map((project) => project.displayOrder), [2, 3, 4]);
});

test("case study chapters never repeat a paragraph within a language", () => {
  for (const project of projects) for (const locale of ["vi", "en"] as const) {
    const paragraphs = project.caseStudy.sections.flatMap((section) => section.paragraphs[locale]);
    assert.equal(new Set(paragraphs).size, paragraphs.length, `${project.slug}/${locale}`);
  }
});
