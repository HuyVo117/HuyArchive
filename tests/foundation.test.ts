import { test } from "node:test";
import assert from "node:assert/strict";
import { isLocale, localizedPath, switchLocalePath } from "../src/lib/i18n.ts";
import { blog, lab, getPublishedArticle, getPublishedArticles } from "../src/content/articles.ts";
import { getProject, getVisibleProjects } from "../src/content/projects.ts";
import { getDictionary } from "../src/content/dictionaries.ts";
import { getSiteOrigin, pageMetadata } from "../src/lib/seo.ts";
import type { Article } from "../src/content/types.ts";

test("only explicit VI/EN locales are supported", () => {
  assert.ok(isLocale("vi")); assert.ok(isLocale("en"));
  for (const value of ["fr", "EN", "vietnamese", "__proto__"]) assert.equal(isLocale(value), false);
  assert.equal(localizedPath("vi", "/projects/wake-up/"), "/vi/projects/wake-up");
});

test("language switching retains route, slug, query and anchor", () => {
  assert.equal(switchLocalePath("/vi/projects/wake-up?from=home#credits", "en"), "/en/projects/wake-up?from=home#credits");
  assert.equal(switchLocalePath("/en#about", "vi"), "/vi#about");
  assert.equal(switchLocalePath("/vietnamese/projects", "en"), "/en");
});

const translated = { title: "Test fixture", summary: "Not website content", publishedAt: "2026-11-13", paragraphs: ["Only used by the unit test."] };
const fixtures: Article[] = [
  { slug: "draft", status: "draft", translations: { vi: translated, en: translated } },
  { slug: "vi-only", status: "published", translations: { vi: translated } },
  { slug: "bilingual", status: "published", translations: { vi: translated, en: translated } },
];

test("drafts and untranslated articles never resolve as public content", () => {
  assert.equal(getPublishedArticle(fixtures, "vi", "draft"), undefined);
  assert.equal(getPublishedArticle(fixtures, "en", "vi-only"), undefined);
  assert.equal(getPublishedArticle(fixtures, "vi", "made-up-slug"), undefined);
  assert.deepEqual(getPublishedArticles(fixtures, "en").map((entry) => entry.slug), ["bilingual"]);
});

test("project lookup never substitutes an unknown slug with a real project", () => {
  assert.equal(getProject("not-a-project"), undefined);
  const visible = getVisibleProjects();
  assert.equal(new Set(visible.map((entry) => entry.slug)).size, visible.length);
  const team = visible.find((entry) => entry.ownership.kind === "team")!;
  assert.equal(team.ownership.repositoryOwner, "giabaoqh");
  for (const locale of ["vi", "en"] as const) assert.equal(team.ownership.credits[locale].length, 2);
});

test("both dictionaries expose the same complete translation structure", () => {
  function keys(value: object, prefix = ""): string[] {
    return Object.entries(value).flatMap(([key, item]) => typeof item === "object" && !Array.isArray(item) ? keys(item, `${prefix}${key}.`) : [`${prefix}${key}`]);
  }
  assert.deepEqual(keys(getDictionary("vi")), keys(getDictionary("en")));
});

test("canonical origin validation rejects unsafe or path-bearing values", () => {
  for (const value of ["not a URL", "javascript:alert(1)", "https://user:pass@example.com", "https://example.com/subpath", "https://example.com?x=1"]) assert.equal(getSiteOrigin(value), undefined);
  assert.equal(getSiteOrigin("https://example.com/"), "https://example.com");
});

test("local preview is noindex and translated metadata never invents an EN page", () => {
  const previous = process.env.SITE_URL;
  try {
    delete process.env.SITE_URL;
    const preview = pageMetadata("vi", "", "Title", "Description", true);
    assert.deepEqual(preview.robots, { index: false, follow: false }); assert.equal(preview.alternates, undefined);
    process.env.SITE_URL = "https://example.com";
    const article = pageMetadata("vi", "blog/real-slug", "Title", "Description", true, ["vi"]);
    assert.equal(article.alternates?.canonical, "https://example.com/vi/blog/real-slug");
    assert.equal(article.alternates?.languages?.en, undefined);
    const shell = pageMetadata("en", "timeline", "Timeline", "No entries");
    assert.deepEqual(shell.robots, { index: false, follow: false });
  } finally { if (previous === undefined) delete process.env.SITE_URL; else process.env.SITE_URL = previous; }
});

test("every article has matching VI/EN structure and pinned source links", () => {
  for (const entry of [...blog, ...lab]) {
    const { vi, en } = entry.translations;
    if (vi && en) assert.deepEqual(vi.paragraphs.map((block) => typeof block === "string" ? "text" : Object.keys(block)[0]), en.paragraphs.map((block) => typeof block === "string" ? "text" : Object.keys(block)[0]), entry.slug);
    for (const source of entry.sources ?? []) assert.match(source.url, /^https:\/\/github\.com\/[^/]+\/[^/]+\/blob\/[0-9a-f]{40}\//, entry.slug);
  }
});
