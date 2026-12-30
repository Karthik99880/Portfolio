import { describe, expect, it } from "vitest";
import sitemap from "@/app/sitemap";
import { projectPages, projects, siteConfig } from "..";

describe("project pages", () => {
  it("has one page per project and none for anything unbuilt", () => {
    expect(Object.keys(projectPages).sort()).toEqual(projects.map((p) => p.slug).sort());
  });

  it("gives every page its own title and description", () => {
    const pages = Object.values(projectPages);
    expect(new Set(pages.map((p) => p.title)).size).toBe(pages.length);
    expect(new Set(pages.map((p) => p.description)).size).toBe(pages.length);
    for (const p of pages) expect(p.qa.length).toBeGreaterThan(1);
    for (const d of [siteConfig.description, ...pages.map((p) => p.description)]) expect(d.length).toBeLessThanOrEqual(160);
  });

  it("credits the original behind Pit Wall in the text and the credit line", () => {
    const page = projectPages["pit-wall"];
    for (const text of [page.description, page.answer, page.credit]) expect(text).toContain("Anirudh Goel");
  });

  it("lists the home page and every project page in the sitemap", () => {
    expect(sitemap().map((e) => e.url)).toEqual([siteConfig.url, ...projects.map((p) => `${siteConfig.url}/work/${p.slug}`)]);
  });
});
