import { describe, expect, it } from "vitest";
import { createSampleProjects } from "../mocks/projects";
import { readStudioSearch, studioMessages } from "../i18n";
import { filterPreviewProjects, STUDIO_PROJECT_LIMIT, validateProjectName } from "../types";
import { studioPageHead } from "../route-meta";

describe("AI Studio Foundation model", () => {
  it("supports only explicit English and Arabic locale values", () => {
    expect(readStudioSearch({})).toEqual({ lang: "en" });
    expect(readStudioSearch({ lang: "ar" })).toEqual({ lang: "ar" });
    for (const lang of ["AR", "fr", "__proto__", ["ar"], null, 12])
      expect(readStudioSearch({ lang })).toEqual({ lang: "en" });
  });

  it("provides complete, nonempty Arabic translations", () => {
    expect(Object.keys(studioMessages.ar).sort()).toEqual(Object.keys(studioMessages.en).sort());
    for (const value of Object.values(studioMessages.ar))
      expect(value.trim().length).toBeGreaterThan(0);
    expect(studioMessages.ar.projectName).toBe("اسم المشروع");
  });

  it("normalises spacing without changing Arabic text", () => {
    expect(validateProjectName("  A   new idea  ")).toEqual({ valid: true, value: "A new idea" });
    expect(validateProjectName("  فكرة جديدة  ")).toEqual({ valid: true, value: "فكرة جديدة" });
  });

  it("rejects empty names and names over the preview limit", () => {
    expect(validateProjectName("  ")).toEqual({ valid: false, reason: "nameRequired" });
    expect(validateProjectName("x".repeat(81))).toEqual({ valid: false, reason: "nameTooLong" });
    expect(validateProjectName("x".repeat(80)).valid).toBe(true);
    expect(STUDIO_PROJECT_LIMIT).toBe(20);
  });

  it("rejects control characters rather than accepting hidden multiline names", () => {
    expect(validateProjectName("name\nother")).toEqual({ valid: false, reason: "invalidName" });
    expect(validateProjectName("name\u0000")).toEqual({ valid: false, reason: "invalidName" });
  });

  it("returns new synthetic projects per workspace, never a mutable singleton", () => {
    const first = createSampleProjects();
    first[0]!.title.en = "Changed";
    first.pop();
    const second = createSampleProjects();
    expect(second).toHaveLength(3);
    expect(second[0]!.title.en).toBe("Product launch brief");
    expect(second.every((project) => project.source === "sample")).toBe(true);
  });

  it("searches English names and combines type filters without changing data", () => {
    const projects = createSampleProjects();
    expect(
      filterPreviewProjects(projects, " LAUNCH ", "all", "en").map((project) => project.id),
    ).toEqual(["sample-launch-brief"]);
    expect(filterPreviewProjects(projects, "launch", "video", "en")).toHaveLength(0);
    expect(filterPreviewProjects(projects, "", "design", "en")).toHaveLength(1);
    expect(projects).toHaveLength(3);
  });

  it("searches the Arabic sample names without invoking translation", () => {
    expect(filterPreviewProjects(createSampleProjects(), "إطلاق", "all", "ar")).toHaveLength(1);
  });

  it("assigns Studio-only canonical metadata and noindex to each preview", () => {
    const head = studioPageHead("projects", "ar", "/apps/ai-studio/projects");
    expect(head.links).toEqual([
      {
        rel: "canonical",
        href: "https://sultanix-nova-company-hub.lovable.app/apps/ai-studio/projects",
      },
    ]);
    expect(head.meta).toContainEqual({
      property: "og:url",
      content: "https://sultanix-nova-company-hub.lovable.app/apps/ai-studio/projects",
    });
    expect(head.meta).toContainEqual({ title: "المشاريع | SULTANIX AI Studio" });
    expect(head.meta).toContainEqual({ name: "robots", content: "noindex, nofollow" });
  });
});
