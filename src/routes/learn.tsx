import { createFileRoute } from "@tanstack/react-router";
import { KnowledgeHub } from "@/components/knowledge-hub";
import { SITE_URL } from "@/lib/date-param";

const URL = `${SITE_URL}/learn/`;
const TITLE = "Feng Shui Practice Library — Elements, Rooms & Jie Qi";
const DESC =
  "Short, practical lessons on the five elements, the Bagua map and chi flow, plus bedroom and desk placement guides and what to change at each of the 24 solar terms.";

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
          about: [
            { "@type": "Thing", name: "Feng Shui basics" },
            { "@type": "Thing", name: "Room placement guides" },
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
