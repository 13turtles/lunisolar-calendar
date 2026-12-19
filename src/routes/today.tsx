import { useToday } from "@/hooks/use-today";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, CalendarDays } from "lucide-react";
import { AlmanacWidget } from "@/components/almanac-widget";
import { DayDetail } from "@/components/day-detail";
import { readDay } from "@/lib/fengshui";
import {
  SITE_URL,
  formatDateParam,
  isSameDay,
  longDate,
  parseDateParam,
  shiftDay,
  validateDateSearch,
} from "@/lib/date-param";

const RANK_COPY = {
  auspicious: "an auspicious day for action",
  neutral: "a neutral day for steady progress",
  caution: "a caution day best kept light",
} as const;

export const Route = createFileRoute("/today")({
  validateSearch: validateDateSearch,
  loaderDeps: ({ search }) => ({ date: search.date }),
  loader: ({ deps }) => {
    const date = parseDateParam(deps.date) ?? new Date();
    const key = formatDateParam(date);
    const r = readDay(date);
    return {
      key,
      pretty: longDate(date),
      isRequested: Boolean(deps.date),
      officer: `${r.officer.cn} ${r.officer.name}`,
      pillar: `${r.pillarLabel} (${r.pillarCn})`,
      zodiac: r.zodiac,
      clash: r.clash,
      star: `#${r.dayStar.number} ${r.dayStar.name}`,
      rank: RANK_COPY[r.rank],
    };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Daily Almanac Reading — Xuan Kong" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    // The prerendered HTML is built once per deploy, so it must not contain the build date.
    // Visitors get the dated title once the page runs in their browser.
    if (import.meta.env.SSR && !loaderData.isRequested) {
      const description =
        "Today's Tong Shu reading: day pillar, day officer, zodiac clash, flying star, best hours and a remedy checklist. Pick any date from 1901 to 2100.";
      return {
        meta: [
          { title: "Today's Almanac — Tong Shu Daily Reading" },
          { name: "description", content: description },
          { property: "og:title", content: "Today's Almanac — Tong Shu Daily Reading" },
          { property: "og:description", content: description },
          { property: "og:url", content: `${SITE_URL}/today/` },
          { name: "twitter:title", content: "Today's Almanac — Tong Shu Daily Reading" },
          { name: "twitter:description", content: description },
        ],
        links: [{ rel: "canonical", href: `${SITE_URL}/today/` }],
      };
    }
    const url = loaderData.isRequested
      ? `${SITE_URL}/today/?date=${loaderData.key}`
      : `${SITE_URL}/today/`;
    const title = `${loaderData.pretty} — Tong Shu Daily Reading`;
    const description = `${loaderData.pretty} is ${loaderData.rank}: ${loaderData.pillar} day pillar, ${loaderData.officer} officer, ${loaderData.zodiac} zodiac clashing with ${loaderData.clash}, flying star ${loaderData.star}.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: `Almanac for ${loaderData.pretty}` },
        {
          property: "og:description",
          content: `Hour-by-hour timing, day officer ${loaderData.officer} and remedy checklist for ${loaderData.pretty}.`,
        },
        { property: "og:url", content: url },
        { property: "og:type", content: "article" },
        { name: "twitter:title", content: `Almanac for ${loaderData.pretty}` },
        {
          name: "twitter:description",
          content: `${loaderData.pretty}: ${loaderData.rank}. Flying star ${loaderData.star}.`,
        },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: title,
            description,
            datePublished: loaderData.key,
            inLanguage: "en",
            url,
            about: { "@type": "Thing", name: "Chinese almanac (Tong Shu) day reading" },
            publisher: { "@type": "Organization", name: "Xuan Kong Feng Shui Almanac" },
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
              {
                "@type": "ListItem",
                position: 2,
                name: "Daily almanac",
                item: `${SITE_URL}/today/`,
              },
              { "@type": "ListItem", position: 3, name: loaderData.pretty, item: url },
            ],
          }),
        },
      ],
    };
  },
  component: TodayPage,
});

function TodayPage() {
  const { date: raw } = Route.useSearch();
  const today = useToday();
  const date = parseDateParam(raw) ?? today;
  const viewingToday = isSameDay(date, today);

  return (
    <div className="space-y-8">
      <nav className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Link
            to="/today"
            search={{ date: formatDateParam(shiftDay(date, -1)) }}
            aria-label="Previous day"
            className="grid h-9 w-9 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-gold hover:text-gold-ink"
          >
            <ChevronLeft className="h-4 w-4" />
          </Link>
          <Link
            to="/today"
            search={{ date: formatDateParam(shiftDay(date, 1)) }}
            aria-label="Next day"
            className="grid h-9 w-9 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-gold hover:text-gold-ink"
          >
            <ChevronRight className="h-4 w-4" />
          </Link>
          {!viewingToday && (
            <Link
              to="/today"
              search={{}}
              className="label-caps rounded-full border border-border px-3 py-1.5 text-[0.6rem] transition-colors hover:border-gold hover:text-gold-ink"
            >
              Back to today
            </Link>
          )}
        </div>
        <Link
          to="/calendar"
          search={{ date: formatDateParam(date) }}
          className="label-caps inline-flex items-center gap-1.5 text-[0.6rem] text-cinnabar-ink hover:underline"
        >
          <CalendarDays className="h-3.5 w-3.5" /> See this day in the calendar
        </Link>
      </nav>

      <AlmanacWidget date={date} headingLevel="h1" />
      <section>
        <p className="label-caps text-gold-ink">Full reading · 詳解</p>
        <h2 className="font-display text-3xl leading-tight">
          {viewingToday ? "Today in detail" : `${longDate(date)} in detail`}
        </h2>
        <div className="surface-scroll mt-4 rounded-xl p-5 sm:p-7">
          <DayDetail date={date} />
        </div>
      </section>
    </div>
  );
}
