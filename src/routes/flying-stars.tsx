import { createFileRoute } from "@tanstack/react-router";
import { FlyingStarGrid } from "@/components/flying-star-grid";
import { InfoSection, LiveContent } from "@/components/page-info";
import { STARS } from "@/lib/fengshui";
import { SITE_URL } from "@/lib/date-param";
import { SECTIONS } from "@/lib/sections";

const URL = `${SITE_URL}/flying-stars/`;
const TITLE = "Flying Star Chart: Annual & Monthly Feng Shui";
const DESC =
  "See this year's and this month's Feng Shui flying star chart. Find where the wealth star and the misfortune star fall in your home, with a cure for each sector.";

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
            { "@type": "ListItem", position: 2, name: SECTIONS.stars.name, item: URL },
          ],
        }),
      },
    ],
  }),

  component: FlyingStarsPage,
});

const NATURE = {
  auspicious: "auspicious",
  neutral: "neutral",
  inauspicious: "afflicted",
} as const;

function FlyingStarsPage() {
  return (
    <div className="space-y-8">
      <header>
        <p className="label-caps text-gold-ink">Xuan Kong Fei Xing · 玄空飛星</p>
        <h1 className="font-display text-4xl leading-tight">Flying star chart by sector</h1>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          Nine stars rotate through the nine palaces of your home each year and month. Find where
          the wealth star lands and where the misfortune star needs containing.
        </p>
      </header>
      <LiveContent placeholderClass="min-h-[40rem]">
        <FlyingStarGrid />
      </LiveContent>

      <InfoSection
        title="How to use the chart"
        guides={[
          "feng-shui-2027-flying-stars",
          "tai-sui-three-killings-2027",
          "how-to-read-a-flying-star-chart",
          "li-chun-annual-star-reset",
          "solar-terms-monthly-star-shifts",
        ]}
      >
        <p>
          The chart divides your home into nine sectors: eight compass directions and the centre.
          Stand in the middle of your home with a compass to see which room lies in which sector,
          then look up the star that falls there.
        </p>
        <p>
          The annual chart changes at Li Chun, around 4 February, and the monthly chart at the solar
          term that opens each Feng Shui month. A sector is called afflicted when a difficult star
          sits there. Deal with these first, above all star 5, by keeping them quiet and free of
          renovation work.
        </p>
      </InfoSection>

      <InfoSection title="The nine flying stars">
        <ul className="space-y-2">
          {Object.values(STARS).map((s) => (
            <li key={s.number}>
              <strong>
                {s.number} {s.name}
              </strong>{" "}
              ({s.element}, {NATURE[s.nature]}): {s.meaning}
            </li>
          ))}
        </ul>
      </InfoSection>
    </div>
  );
}
