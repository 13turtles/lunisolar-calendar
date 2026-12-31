/** Guide topics, in the order the filter buttons show them. */
export const ARTICLE_CATEGORIES = [
  "New Year",
  "Basics",
  "Date Selection",
  "Room Guides",
  "Solar Terms",
] as const;

export type ArticleCategory = (typeof ARTICLE_CATEGORIES)[number];

export type ArticleSection = {
  heading: string;
  paragraphs: string[];
  list?: string[];
};

export type Article = {
  slug: string;
  title: string;
  category: ArticleCategory;
  cn: string;
  excerpt: string;
  points: string[];
  /** One-line promise used in social previews. */
  promise: string;
  intro: string;
  sections: ArticleSection[];
  takeaway: string;
};
