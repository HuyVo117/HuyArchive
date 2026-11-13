import { test } from "node:test";
import assert from "node:assert/strict";
import { identityUI, identityBio, ownerRole, skillRecords, resolveSkillEvidence, getIdentityTimeline, formatMilestoneDate, personalPages } from "../src/content/identity.ts";
import { profile, socialLinks } from "../src/content/profile.ts";
import { localizedPath, switchLocalePath } from "../src/lib/i18n.ts";
import { copyEmail } from "../src/lib/clipboard.ts";
import { getVisibleProjects } from "../src/content/projects.ts";

test("identity and social accounts use only owner-supplied contact values", () => {
  assert.equal(profile.name, "Võ Nhật Huy");
  assert.deepEqual(profile.roles, ["Project Lead", "Software Developer", "AI Engineer"]);
  assert.equal(profile.email, "nhathuy1172005@gmail.com");
  assert.deepEqual(socialLinks, [
    { label: "GitHub", href: "https://github.com/HuyVo117" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/huy-vo-b72945326/" },
    { label: "Facebook", href: "https://www.facebook.com/VoNhatHuy117" },
  ]);
  assert.equal(ownerRole.vi, "Phó Chủ tịch công ty Thạch Bồ");
  assert.equal(ownerRole.en, "Vice President at Thạch Bồ");
});

test("identity dictionary has equivalent nonempty VI/EN keys", () => {
  function paths(value: object, prefix = ""): string[] {
    return Object.entries(value).flatMap(([key, child]) => {
      if (typeof child === "object") return paths(child, `${prefix}${key}.`);
      assert.equal(typeof child, "string"); assert.ok(child.trim().length > 0);
      return [`${prefix}${key}`];
    });
  }
  assert.deepEqual(paths(identityUI.vi), paths(identityUI.en));
  assert.equal(identityBio.vi.length, identityBio.en.length);
});

test("technology evidence resolves to public pinned sources, with team attribution kept separate", () => {
  assert.equal(new Set(skillRecords.map((skill) => skill.id)).size, skillRecords.length);
  assert.deepEqual([...new Set(skillRecords.map((skill) => skill.category))].sort(), ["ai", "backend", "frontend", "mobile", "tools"]);
  for (const skill of skillRecords) {
    assert.ok(skill.context.vi && skill.context.en && skill.evidence.length);
    for (const item of skill.evidence) {
      const { project, source } = resolveSkillEvidence(item);
      assert.equal(project.snapshot.visibility, "public");
      assert.ok(source.url.includes(project.snapshot.commit));
      if (project.ownership.kind === "team") assert.equal(skill.scope, "team");
      if (skill.scope === "repository") assert.equal(project.ownership.repositoryOwner, "HuyVo117");
    }
    assert.equal("proficiency" in skill || "years" in skill || "percentage" in skill, false);
  }
  assert.throws(() => resolveSkillEvidence({ projectSlug: "unknown", sourceId: "api" }), /Unknown skill evidence/);
  assert.throws(() => resolveSkillEvidence({ projectSlug: "wake-up", sourceId: "not-real" }), /Unknown skill evidence/);
});

test("timeline uses real commit timestamps, chronological order and explicit UTC+7 formatting", () => {
  const entries = getIdentityTimeline();
  assert.equal(entries.length, 4);
  for (const [index, entry] of entries.entries()) {
    assert.equal(entry.date, entry.project.snapshot.lastCommitAt);
    assert.equal(entry.source.kind, "revision");
    assert.ok(entry.source.url.endsWith(entry.project.snapshot.commit));
    if (index) assert.ok(Date.parse(entries[index - 1].date) <= Date.parse(entry.date));
  }
  // The AI commit falls on the following calendar day in Vietnam; avoid an off-by-one date.
  assert.match(formatMilestoneDate("2026-10-30T18:59:25Z", "en"), /31 October 2026/);
});

test("all identity routes switch VI/EN while retaining query and section", () => {
  for (const page of personalPages) {
    assert.equal(localizedPath("vi", page), `/vi/${page}`);
    assert.equal(switchLocalePath(`/vi/${page}?from=profile#details`, "en"), `/en/${page}?from=profile#details`);
    assert.ok(identityUI.vi.pages[page].description && identityUI.en.pages[page].description);
  }
});

test("timeline excludes drafts and future records without dated revision evidence", () => {
  const published = structuredClone(getVisibleProjects()[0]);
  const draft = { ...structuredClone(published), status: "draft" as const };
  const withoutRevision = { ...structuredClone(published), sources: published.sources.filter((source) => source.kind !== "revision") };
  assert.deepEqual(getIdentityTimeline([draft, withoutRevision]), []);
  assert.equal(getIdentityTimeline([published]).length, 1);
});

test("clipboard copies the exact email and handles blocked or absent browser API", async () => {
  const written: string[] = [];
  assert.equal(await copyEmail(profile.email, { async writeText(value) { written.push(value); } }), "copied");
  assert.deepEqual(written, [profile.email]);
  assert.equal(await copyEmail(profile.email), "manual");
  assert.equal(await copyEmail(profile.email, { async writeText() { throw new Error("Denied"); } }), "manual");
});
