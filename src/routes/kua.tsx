import { createFileRoute } from "@tanstack/react-router";
import { KuaCalculator } from "@/components/kua-calculator";
import { SITE_URL } from "@/lib/date-param";

const URL = `${SITE_URL}/kua/`;
const TITLE = "Kua Number Calculator — Your Eight Personal Directions";
const DESC =
  "Enter a birth year and gender to get your Kua number, trigram, East or West group membership, and the four directions that support you plus the four that drain you.";

export const Route = createFileRoute("/kua")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: "What are your lucky compass directions?" },
      {
        property: "og:description",
        content:
          "A one-field calculator that turns your birth year into a personal Kua chart with wealth, health, love and growth directions.",
      },
      { property: "og:url", content: URL },
      { property: "og:type", content: "website" },
      { name: "twitter:title", content: "What are your lucky compass directions?" },
      {
        name: "twitter:description",
        content: "Turn a birth year into a personal Kua chart and eight compass directions.",
      },
    ],
    links: [{ rel: "canonical", href: URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: "How to find your Feng Shui Kua number",
          description: DESC,
          url: URL,
          step: [
            {
              "@type": "HowToStep",
              position: 1,
              name: "Enter your birth year",
              text: "Use your solar birth year, adjusted back one year if you were born before Li Chun in early February.",
            },
            {
              "@type": "HowToStep",
              position: 2,
              name: "Select your gender",
              text: "Kua numbers are derived differently for males and females from the same birth year.",
            },
            {
              "@type": "HowToStep",
              position: 3,
              name: "Read your eight directions",
              text: "Note your four auspicious directions for sitting, sleeping and working, and avoid facing the four inauspicious ones.",
            },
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
            { "@type": "ListItem", position: 2, name: "Kua calculator", item: URL },
          ],
        }),
      },
    ],
  }),

  component: KuaPage,
});

function KuaPage() {
  return (
    <div className="space-y-6">
      <header>
        <p className="label-caps text-gold-ink">Personal Chart · 本命卦</p>
        <h1 className="font-display text-4xl leading-tight">Kua number & zodiac calculator</h1>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          Your Kua number places you in the East or West group and fixes eight personal directions —
          four that nourish you and four that drain you.
        </p>
      </header>
      <KuaCalculator />
    </div>
  );
}
