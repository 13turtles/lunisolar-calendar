import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { FengShuiCalendar } from "@/components/feng-shui-calendar";
import {
  SITE_URL,
  formatDateParam,
  longDate,
  parseDateParam,
  validateDateSearch,
} from "@/lib/date-param";

export const Route = createFileRoute("/calendar")({
  validateSearch: validateDateSearch,
  loaderDeps: ({ search }) => ({ date: search.date }),
  loader: ({ deps }) => {
    const date = parseDateParam(deps.date);
    return date ? { key: formatDateParam(date), pretty: longDate(date) } : null;
  },
  head: ({ loaderData }) => {
    const focused = loaderData ?? null;
    const url = focused ? `${SITE_URL}/calendar/?date=${focused.key}` : `${SITE_URL}/calendar/`;
    const title = focused
      ? `Calendar — ${focused.pretty} Auspiciousness`
      : "Monthly Auspicious Day Calendar · Tong Shu Grid";
    const description = focused
      ? `Open the Feng Shui month around ${focused.pretty} and compare its auspiciousness with the days either side before you fix a date.`
      : "Scan a whole month of Feng Shui days at a glance — auspicious, neutral and caution markers with lunar dates and day officers in every cell.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        {
          property: "og:title",
          content: focused
            ? `Feng Shui month around ${focused.pretty}`
            : "A month of Feng Shui days",
        },
        {
          property: "og:description",
          content: focused
            ? `Compare ${focused.pretty} with neighbouring dates before choosing when to act.`
            : "Colour-coded month grid for choosing wedding, moving, signing and opening dates.",
        },
        { property: "og:url", content: url },
        { property: "og:type", content: "website" },
        {
          name: "twitter:title",
          content: focused
            ? `Feng Shui month around ${focused.pretty}`
            : "A month of Feng Shui days",
        },
        {
          name: "twitter:description",
          content: "Pick your date from a colour-coded Tong Shu month grid.",
        },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "Feng Shui Auspicious Day Calendar",
            applicationCategory: "LifestyleApplication",
            operatingSystem: "Web",
            url: `${SITE_URL}/calendar/`,
            description,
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
              { "@type": "ListItem", position: 2, name: "Calendar", item: `${SITE_URL}/calendar/` },
            ],
          }),
        },
      ],
    };
  },

  component: CalendarPage,
});

function CalendarPage() {
  const { date: raw } = Route.useSearch();
  const navigate = useNavigate({ from: "/calendar" });
  const selected = parseDateParam(raw);

  return (
    <div className="space-y-6">
      <header>
        <p className="label-caps text-gold-ink">Tong Shu Calendar · 通書</p>
        <h1 className="font-display text-4xl leading-tight">Interactive Feng Shui calendar</h1>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          Each cell carries its lunar date, day pillar and Day Officer. Select a day for hourly
          auspicious timing, its flying star energy and the recommended remedies — the address bar
          updates so any date is shareable.
        </p>
      </header>

      {selected && (
        <Link
          to="/today"
          search={{ date: formatDateParam(selected) }}
          className="label-caps inline-flex items-center gap-1.5 text-[0.6rem] text-cinnabar-ink hover:underline"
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
