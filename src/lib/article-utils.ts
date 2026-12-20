import type { Article } from "./article-types";
import { ARTICLE_FAQ } from "./article-faq";

const WORDS_PER_MINUTE = 200;

/** Everything a reader sees on the guide page, as one block of text. */
function fullText(a: Article): string {
  const faq = (ARTICLE_FAQ[a.slug] ?? []).flatMap((f) => [f.q, f.a]);
  return [
    a.title,
    a.intro,
    ...a.sections.flatMap((s) => [s.heading, ...s.paragraphs, ...(s.list ?? [])]),
    a.takeaway,
    ...faq,
  ].join(" ");
}

const wordCount = (text: string) => text.split(/\s+/).filter(Boolean).length;

/** Words in the guide as a reader sees it (used for reading time and structured data). */
export const wordTotal = (a: Article) => wordCount(fullText(a));

/** Whole minutes to read the guide at an average pace, never less than one. */
export function readingMinutes(a: Article): number {
  return Math.max(1, Math.round(wordTotal(a) / WORDS_PER_MINUTE));
}

export const readingTime = (a: Article) => `${readingMinutes(a)} min read`;

const STOP = new Set(
  "a an and are as at be by day days do does for from guide how in is it its of on or the to what when where which with your you my this that into out not can".split(
    " ",
  ),
);

function tokens(text: string): string[] {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .split(/[^a-z0-9\u4e00-\u9fff]+/)
    .filter((t) => t.length > 1 && !STOP.has(t));
}

/** Light stemming so "kitchens" matches "kitchen" and "moving" matches "move". */
function stem(t: string): string {
  return t.replace(/(ing|es|s)$/, "").replace(/e$/, "");
}

const stems = (text: string) => tokens(text).map(stem);

/**
 * Search the guides. Every query word must appear somewhere in the guide (word-prefix match);
 * title hits count most, then the summary and key points, then headings, then the body.
 * Results are sorted by score, so the best match comes first.
 */
export function searchArticles(query: string, list: Article[]): Article[] {
  const words = stems(query);
  if (words.length === 0) return list;
  const scored: { a: Article; score: number }[] = [];
  for (const a of list) {
    const fields: [Set<string>, number][] = [
      [new Set(stems(`${a.title} ${a.cn}`)), 8],
      [new Set(stems(`${a.excerpt} ${a.points.join(" ")} ${a.category}`)), 4],
      [new Set(stems(a.sections.map((s) => s.heading).join(" "))), 3],
      [new Set(stems(fullText(a))), 1],
    ];
    let score = 0;
    let all = true;
    for (const w of words) {
      let best = 0;
      for (const [set, weight] of fields) {
        for (const t of set) {
          if (t === w || (w.length >= 3 && t.startsWith(w))) {
            best = Math.max(best, weight);
            break;
          }
        }
      }
      if (best === 0) {
        all = false;
        break;
      }
      score += best;
    }
    if (all) scored.push({ a, score });
  }
  return scored.sort((x, y) => y.score - x.score).map((s) => s.a);
}

/**
 * Guides most worth reading next: shared vocabulary in title, summary, key points and headings,
 * plus a bonus for the same category. Falls back to same-category guides when nothing overlaps.
 */
export function relatedArticles(article: Article, list: Article[], limit = 3): Article[] {
  const topic = (a: Article) =>
    new Set(
      stems(
        `${a.title} ${a.excerpt} ${a.points.join(" ")} ${a.sections.map((s) => s.heading).join(" ")}`,
      ),
    );
  const mine = topic(article);
  return list
    .filter((a) => a.slug !== article.slug)
    .map((a) => {
      let overlap = 0;
      for (const t of topic(a)) if (mine.has(t)) overlap++;
      return { a, score: overlap + (a.category === article.category ? 3 : 0) };
    })
    .sort((x, y) => y.score - x.score)
    .slice(0, limit)
    .map((s) => s.a);
}
