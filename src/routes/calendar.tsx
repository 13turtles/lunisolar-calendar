import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { FengShuiCalendar } from "@/components/feng-shui-calendar";
import { InfoSection, LiveContent } from "@/components/page-info";
import { OFFICERS } from "@/lib/fengshui";
import { SECTIONS } from "@/lib/sections";
import {
  SITE_URL,
  formatDateParam,
  longDate,
  parseDateParam,
  validateDateSearch,
} from "@/lib/date-param";

const URL = `${SITE_URL}/calendar/`;
const TITLE = "Chinese Lunar Calendar with Auspicious Days";
const DESC =
  "Free Chinese lunar calendar with auspicious days for weddings, moving, travel and business. See lunar dates, day officers and good or bad days for any month.";

export const Route = createFileRoute("/calendar")({
  validateSearch: validateDateSearch,
  // One HTML file answers every ?date=, so only the title and description depend on the date.
  head: ({ match }) => {
    const date = parseDateParam(match.search.date);
    const title = date ? `Calendar — ${longDate(date)} Auspiciousness` : TITLE;
    const description = date
      ? `Open the Feng Shui month around ${longDate(date)} and compare its auspiciousness with the days either side before you fix a date.`
      : DESC;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:url", content: URL },
        { property: "og:type", content: "website" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
      ],
      links: [{ rel: "canonical", href: URL }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "Feng Shui Auspicious Day Calendar",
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
              { "@type": "ListItem", position: 2, name: SECTIONS.calendar.name, item: URL },
            ],
          }),
        },
      ],
    };
  },

  component: CalendarPage,
});

const RATINGS = [
  ["auspicious", "Auspicious"],
  ["neutral", "Neutral"],
  ["caution", "Caution"],
] as const;

function CalendarPage() {
  return (
    <div className="space-y-8">
      <header>
        <p className="label-caps text-gold-ink">Tong Shu Calendar · 通書</p>
        <h1 className="font-display text-4xl leading-tight">
          Chinese lunar calendar & auspicious days
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          Each cell carries its lunar date, day pillar and day officer. Select a day for hourly
          auspicious timing, its flying star energy and the recommended remedies — the address bar
          updates so any date is shareable.
        </p>
      </header>

      <LiveContent placeholderClass="min-h-[40rem]">
        <CalendarTool />
      </LiveContent>

      <InfoSection
        title="How days are rated"
        guides={["twelve-day-officers-guide", "zodiac-clash-days-by-animal"]}
      >
        <p>
          The Chinese almanac (Tong Shu) gives every day one of twelve day officers, which follow
          each other in a fixed order. Each officer favours some activities and advises against
          others, and that sets the colour of the day in this calendar.
        </p>
        <ul className="space-y-1.5">
          {RATINGS.map(([rank, label]) => (
            <li key={rank}>
              <strong>{label}:</strong>{" "}
              {OFFICERS.filter((o) => o.rank === rank)
                .map((o) => `${o.name} (${o.cn})`)
                .join(", ")}
            </li>
          ))}
        </ul>
        <p>
          The colour is a general rating. A green day can still be wrong for your plan, or clash
          with your own zodiac animal, so open the day and read its lists before you decide.
        </p>
      </InfoSection>

      <InfoSection
        title="Choose a date for your plans"
        guides={[
          "auspicious-dates-2027",
          "wedding-date-day-officers",
          "auspicious-day-to-move-house",
          "auspicious-day-to-open-a-business",
          "auspicious-day-to-sign-a-contract",
          "auspicious-day-to-travel",
          "auspicious-day-for-renovation",
        ]}
      >
        <p>
          These guides explain which day officers suit each occasion, which ones to avoid, and how
          to check the date against the people involved.
        </p>
      </InfoSection>

      <InfoSection
        title="Lunar dates and solar terms"
        guides={["chinese-new-year-2027", "24-solar-terms-2027", "feng-shui-month-vs-lunar-month"]}
      >
        <p>
          The lunar date in each cell counts from the new moon and sets festivals such as Lunar New
          Year, which falls between 21 January and 20 February. The pillars and day officers follow
          the solar terms instead, so their year starts at Li Chun, around 4 February.
        </p>
      </InfoSection>
    </div>
  );
}

function CalendarTool() {
  const { date: raw } = Route.useSearch();
  const navigate = useNavigate({ from: "/calendar" });
  const selected = parseDateParam(raw);

  return (
    <div className="space-y-6">
      {selected && (
        <Link
          to="/today/"
          search={{ date: formatDateParam(selected) }}
          className="label-caps inline-flex items-center gap-1.5 text-cinnabar-ink hover:underline"
        >
          Open the full reading for {longDate(selected)} <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      )}

      <FengShuiCalendar
        selected={selected}
        onSelect={(d) =>
          navigate({
            search: d ? { date: formatDateParam(d) } : {},
            replace: true,
            resetScroll: false,
          })
        }
      />
    </div>
  );
}
