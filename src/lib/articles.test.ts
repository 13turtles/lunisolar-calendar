import { describe, expect, it } from "vitest";
import { ARTICLES } from "./articles";
import { ARTICLE_FAQ } from "./article-faq";
import { kuaNumber } from "./fengshui";

describe("articles", () => {
  it("has unique slugs", () => {
    const slugs = ARTICLES.map((a) => a.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("gives every guide at least three FAQ entries and no orphan FAQ", () => {
    for (const a of ARTICLES) expect(ARTICLE_FAQ[a.slug]?.length ?? 0).toBeGreaterThanOrEqual(3);
    for (const slug of Object.keys(ARTICLE_FAQ))
      expect(ARTICLES.some((a) => a.slug === slug)).toBe(true);
  });

  it("keeps the Kua worked examples in the guide correct", () => {
    expect(kuaNumber(1985, "male")).toBe(6);
    expect(kuaNumber(1990, "female")).toBe(8);
    expect(kuaNumber(2005, "male")).toBe(4);
  });
});
