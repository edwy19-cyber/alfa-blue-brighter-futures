import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { canonicalUrl, pageHead } from "@/content/site";

describe("canonical URLs", () => {
  it("are https, no www, with a trailing slash", () => {
    expect(canonicalUrl("/")).toBe("https://alfablueme.com/");
    expect(canonicalUrl("/about")).toBe("https://alfablueme.com/about/");
    expect(canonicalUrl("/about/")).toBe("https://alfablueme.com/about/");
  });
  it("each page head has one self-referencing canonical matching og:url", () => {
    const h = pageHead("T", "D", "/approach");
    expect(h.links).toEqual([{ rel: "canonical", href: "https://alfablueme.com/approach/" }]);
    expect(h.meta.find((m) => "property" in m && m.property === "og:url")).toMatchObject({ content: "https://alfablueme.com/approach/" });
  });
  it("sitemap lists only canonical URLs and no redirecting pages", () => {
    const xml = readFileSync("public/sitemap.xml", "utf8");
    const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    expect(locs).toHaveLength(10);
    for (const l of locs) expect(l).toMatch(/^https:\/\/alfablueme\.com\/([a-z-]+\/)?$/);
    expect(locs.join()).not.toMatch(/impact|sponsor\/|\?/);
  });
});
