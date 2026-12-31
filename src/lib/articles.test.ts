import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { ARTICLES } from "./articles";
import { ARTICLE_FAQ } from "./article-faq";
import { ARTICLE_SEO, TITLE_SUFFIX } from "./article-seo";
import { kuaNumber } from "./fengshui";
import { readingMinutes, readingTime, relatedArticles, searchArticles } from "./article-utils";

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

  it("gives every guide a search title, description and valid dates", () => {
    expect(Object.keys(ARTICLE_SEO).sort()).toEqual(ARTICLES.map((a) => a.slug).sort());
    for (const [slug, s] of Object.entries(ARTICLE_SEO)) {
      expect((s.title + TITLE_SUFFIX).length, slug).toBeLessThanOrEqual(60);
      expect(s.description.length, slug).toBeGreaterThanOrEqual(110);
      expect(s.description.length, slug).toBeLessThanOrEqual(160);
      for (const d of [s.published, s.updated]) expect(d).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(s.updated >= s.published, slug).toBe(true);
    }
  });

  it("keeps the Kua worked examples in the guide correct", () => {
    expect(kuaNumber(1985, "male")).toBe(6);
    expect(kuaNumber(1990, "female")).toBe(8);
    expect(kuaNumber(2005, "male")).toBe(4);
  });
});

describe("article utilities", () => {
  it("computes a reading time for every guide, between 1 and 15 minutes", () => {
    for (const a of ARTICLES) {
      const m = readingMinutes(a);
      expect(m, a.slug).toBeGreaterThanOrEqual(1);
      expect(m, a.slug).toBeLessThanOrEqual(15);
    }
    expect(readingTime(ARTICLES[0]!)).toMatch(/^\d+ min read$/);
  });

  it("returns every guide for an empty query", () => {
    expect(searchArticles("  ", ARTICLES)).toHaveLength(ARTICLES.length);
  });

  it("finds guides by topic, with the best title match first", () => {
    expect(searchArticles("kitchen", ARTICLES)[0]?.slug).toBe("kitchen-stove-and-nourishment");
    expect(searchArticles("moving house", ARTICLES)[0]?.slug).toBe("auspicious-day-to-move-house");
    expect(searchArticles("winter solstice", ARTICLES).map((a) => a.slug)).toContain(
      "dong-zhi-winter-solstice",
    );
  });

  it("requires every word to match and returns nothing for gibberish", () => {
    expect(searchArticles("kitchen zzzqqq", ARTICLES)).toHaveLength(0);
  });

  it("suggests three related guides that exclude the guide itself", () => {
    for (const a of ARTICLES) {
      const rel = relatedArticles(a, ARTICLES);
      expect(rel, a.slug).toHaveLength(3);
      expect(rel.some((r) => r.slug === a.slug)).toBe(false);
    }
  });
});

describe("published guide count", () => {
  it("keeps the README's guide count in step with the library", () => {
    const readme = readFileSync("README.md", "utf8");
    expect(Number(/(\d+) practice guides/.exec(readme)?.[1])).toBe(ARTICLES.length);
  });
});
