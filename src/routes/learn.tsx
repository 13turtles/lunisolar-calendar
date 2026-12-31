import { createFileRoute } from "@tanstack/react-router";
import { KnowledgeHub } from "@/components/knowledge-hub";
import { SITE_URL } from "@/lib/date-param";
import { SECTIONS } from "@/lib/sections";
import { ARTICLES } from "@/lib/articles";

const URL = `${SITE_URL}/learn/`;
const TITLE = "Feng Shui Guides: Rooms, Elements & Lucky Dates";
const DESC =
  "Free, practical Feng Shui guides: bedroom, kitchen and front door layout, the Bagua map, five elements, flying stars, auspicious dates and the 24 solar terms.";

export const Route = createFileRoute("/learn")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: "Feng Shui, explained one step at a time" },
      {
        property: "og:description",
        content:
          "Short guides to Lunar New Year 2027, the basics, lucky dates, every room of the home and the 24 solar terms.",
      },
      { property: "og:url", content: URL },
      { property: "og:type", content: "website" },
      { name: "twitter:title", content: "Feng Shui, explained one step at a time" },
      {
        name: "twitter:description",
        content:
          "Short guides to Lunar New Year 2027, the basics, lucky dates and every room of the home.",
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
            { "@type": "Thing", name: "Lunar New Year 2027" },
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
            { "@type": "ListItem", position: 2, name: SECTIONS.guides.name, item: URL },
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
        <p className="label-caps text-gold-ink">Guides · 學習</p>
        <h1 className="font-display text-4xl leading-tight">Feng Shui guides</h1>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          Short, practical articles on Lunar New Year 2027, the basics of Feng Shui, choosing a
          date, each room of the home and the 24 solar terms.
        </p>
      </header>
      <h2 className="sr-only">All guides</h2>
      <KnowledgeHub />
    </div>
  );
}
