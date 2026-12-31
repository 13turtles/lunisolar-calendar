import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { getArticle } from "@/lib/articles";

/** A small "read the guide" link to one of the practice guides. Renders nothing for an unknown slug. */
export function LearnMore({ slug, label }: { slug: string; label?: string }) {
  const article = getArticle(slug);
  if (!article) return null;
  return (
    <Link
      to="/learn/$slug/"
      params={{ slug }}
      className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-gold-ink hover:underline"
    >
      {label ?? `Guide: ${article.title}`} <ArrowRight className="h-3 w-3" aria-hidden="true" />
    </Link>
  );
}
