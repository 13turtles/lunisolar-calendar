export type ArticleCategory = "Basics" | "Room Guides" | "Solar Terms";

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
  read: string;
  points: string[];
  /** One-line promise used in social previews. */
  promise: string;
  intro: string;
  sections: ArticleSection[];
  takeaway: string;
};
