import { createFileRoute } from "@tanstack/react-router";
import { KnowledgeHub } from "@/components/knowledge-hub";
import { SITE_URL } from "@/lib/date-param";
import { ARTICLES } from "@/lib/articles";

const URL = `${SITE_URL}/learn/`;
const TITLE = "Feng Shui Practice Library — Elements, Rooms & Jie Qi";
const DESC =
  "Searchable, practical Feng Shui guides: the five elements, Bagua, flying stars and Kua numbers, room-by-room placement, choosing an auspicious date and what to change at each solar term.";

export const Route = createFileRoute("/learn")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: "Feng Shui, explained one practice at a time" },
      {
        property: "og:description",
        content:
          "A filterable library of foundations, room-by-room placement and seasonal adjustments for the 24 solar terms.",
      },
      { property: "og:url", content: URL },
      { property: "og:type", content: "website" },
      { name: "twitter:title", content: "Feng Shui, explained one practice at a time" },
      {
        name: "twitter:description",
        content: "Foundations, room guides and seasonal practice in a filterable card library.",
      },
    ],
    links: [{ rel: "canonical", href: URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: TITLE,
          description: DESC,
          url: URL,
          inLanguage: "en",
          isPartOf: {
            "@type": "WebSite",
            name: "Xuan Kong Feng Shui Almanac",
            url: `${SITE_URL}/`,
          },
          mainEntity: {
            "@type": "ItemList",
            numberOfItems: ARTICLES.length,
            itemListElement: ARTICLES.map((a, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: a.title,
              url: `${URL}${a.slug}/`,
            })),
          },
          about: [
            { "@type": "Thing", name: "Feng Shui basics" },
            { "@type": "Thing", name: "Flying stars and Kua numbers" },
            { "@type": "Thing", name: "Room placement guides" },
            { "@type": "Thing", name: "Auspicious date selection" },
            { "@type": "Thing", name: "24 solar terms (Jie Qi)" },
          ],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Learn", item: URL },
          ],
        }),
      },
    ],
  }),

  component: LearnPage,
});

function LearnPage() {
  return (
    <div className="space-y-6">
      <header>
        <p className="label-caps text-gold-ink">Practices & Knowledge · 學習</p>
        <h1 className="font-display text-4xl leading-tight">Learn the practice</h1>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          Foundations, room-by-room placement and the seasonal rhythm of the 24 solar terms.
        </p>
      </header>
      <h2 className="sr-only">Practice library</h2>
      <KnowledgeHub />
    </div>
  );
}
