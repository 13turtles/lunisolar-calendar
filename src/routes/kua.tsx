import { createFileRoute } from "@tanstack/react-router";
import { KuaCalculator } from "@/components/kua-calculator";
import { InfoSection } from "@/components/page-info";
import { SITE_URL } from "@/lib/date-param";
import { SECTIONS } from "@/lib/sections";

const URL = `${SITE_URL}/kua/`;
const TITLE = "Kua Number Calculator: Your Lucky Directions";
const DESC =
  "Free Kua number calculator: enter your birth year and gender to find your Feng Shui Kua number, East or West group, and your best and worst compass directions.";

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
            { "@type": "ListItem", position: 2, name: SECTIONS.kua.name, item: URL },
          ],
        }),
      },
    ],
  }),

  component: KuaPage,
});

function KuaPage() {
  return (
    <div className="space-y-8">
      <header>
        <p className="label-caps text-gold-ink">Personal Chart · 本命卦</p>
        <h1 className="font-display text-4xl leading-tight">Kua number calculator</h1>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          Your Kua number places you in the East or West group and fixes eight personal directions —
          four that nourish you and four that drain you.
        </p>
      </header>
      <KuaCalculator />

      <InfoSection title="What a Kua number tells you" guides={["what-is-my-kua-number"]}>
        <p>
          The Kua (or Gua) number comes from Eight Mansions Feng Shui, known as Ba Zhai. It is a
          number from 1 to 9, worked out from your birth year and gender. There is no Kua 5: men use
          2 instead and women use 8.
        </p>
        <p>
          <strong>East group:</strong> 1, 3, 4 and 9. <strong>West group:</strong> 2, 6, 7 and 8.
          People in the same group share the same four good directions, in a different order.
        </p>
        <p>
          The Feng Shui year starts at Li Chun, around 4 February, and not on 1 January or at Lunar
          New Year. If you were born in January or early February, tick the box for births before Li
          Chun so that the right year is used.
        </p>
      </InfoSection>

      <InfoSection
        title="How to use your directions"
        guides={[
          "desk-position-focus-authority",
          "bedroom-layout-deep-rest",
          "eight-mansions-house-sitting",
        ]}
      >
        <ul className="space-y-1.5">
          <li>
            <strong>Sheng Chi:</strong> wealth and success. A good direction to face at work.
          </li>
          <li>
            <strong>Tian Yi:</strong> health and vitality.
          </li>
          <li>
            <strong>Yan Nian:</strong> love and relationships.
          </li>
          <li>
            <strong>Fu Wei:</strong> personal growth and a settled mind.
          </li>
        </ul>
        <p>
          Sleep with the top of your head pointing to one of your good directions and face one when
          you sit at your desk. If the room does not allow it, a solid wall behind you and a view of
          the door come first.
        </p>
      </InfoSection>
    </div>
  );
}
