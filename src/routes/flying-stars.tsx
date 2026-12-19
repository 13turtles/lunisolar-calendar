import { createFileRoute } from "@tanstack/react-router";
import { FlyingStarGrid } from "@/components/flying-star-grid";
import { SITE_URL } from "@/lib/date-param";

const URL = `${SITE_URL}/flying-stars/`;
const TITLE = "Flying Star Chart Explorer — Nine Palaces of Your Home";
const DESC =
  "Toggle annual and monthly Xuan Kong charts on a 3x3 Lo Shu grid to see which sector holds the wealth star, where the misfortune star lands, and the cure for each palace.";

export const Route = createFileRoute("/flying-stars")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: "Where do this year's stars land in your home?" },
      {
        property: "og:description",
        content:
          "An interactive Lo Shu square mapping the nine flying stars to real rooms, with life areas and remedies per sector.",
      },
      { property: "og:url", content: URL },
      { property: "og:type", content: "website" },
      { name: "twitter:title", content: "Where do this year's stars land in your home?" },
      {
        name: "twitter:description",
        content: "Annual and monthly Lo Shu grid with per-sector life areas and cures.",
      },
    ],
    links: [{ rel: "canonical", href: URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "Xuan Kong Flying Star Explorer",
          applicationCategory: "LifestyleApplication",
          operatingSystem: "Web",
          url: URL,
          description: DESC,
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Flying stars", item: URL },
          ],
        }),
      },
    ],
  }),

  component: FlyingStarsPage,
});

function FlyingStarsPage() {
  return (
    <div className="space-y-6">
      <header>
        <p className="label-caps text-gold-ink">Xuan Kong Fei Xing · 玄空飛星</p>
        <h1 className="font-display text-4xl leading-tight">Flying stars & sector explorer</h1>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          Nine stars rotate through the nine palaces of your home each year and month. Find where
          the wealth star lands and where the misfortune star needs containing.
        </p>
      </header>
      <FlyingStarGrid />
    </div>
  );
}
