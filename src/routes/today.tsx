import { useEffect } from "react";
import { useToday } from "@/hooks/use-today";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, CalendarDays } from "lucide-react";
import { AlmanacWidget } from "@/components/almanac-widget";
import { DayDetail } from "@/components/day-detail";
import { InfoSection, LiveContent } from "@/components/page-info";
import { readDay } from "@/lib/fengshui";
import { SECTIONS } from "@/lib/sections";
import {
  SITE_URL,
  formatDateParam,
  isSameDay,
  longDate,
  parseDateParam,
  shiftDay,
  validateDateSearch,
} from "@/lib/date-param";

const URL = `${SITE_URL}/today/`;
const TITLE = "Chinese Almanac Today: Tong Shu Reading";
const DESC =
  "Is today a lucky day? Check today's Chinese almanac: lunar date, good and bad activities, best hours, zodiac clash and flying star, or look up any other date.";

const RANK_COPY = {
  auspicious: "an auspicious day for action",
  neutral: "a neutral day for steady progress",
  caution: "a caution day best kept light",
} as const;

/** Browser-tab title and description for a day the visitor asked for with ?date=. */
function dayMeta(date: Date) {
  const r = readDay(date);
  return {
    title: `${longDate(date)} — Tong Shu Daily Reading`,
    description: `${longDate(date)} is ${RANK_COPY[r.rank]}: ${r.pillarLabel} (${r.pillarCn}) day pillar, ${r.officer.cn} ${r.officer.name} officer, ${r.zodiac} zodiac clashing with ${r.clash}, flying star #${r.dayStar.number} ${r.dayStar.name}.`,
  };
}

export const Route = createFileRoute("/today")({
  validateSearch: validateDateSearch,
  // One HTML file, built once per deploy, answers every ?date=. So there is no loader (its data
  // would be frozen at the build date), and only the title and description depend on the date.
  head: ({ match }) => {
    const date = parseDateParam(match.search.date);
    const { title, description } = date ? dayMeta(date) : { title: TITLE, description: DESC };
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:url", content: URL },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
      ],
      links: [{ rel: "canonical", href: URL }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
              { "@type": "ListItem", position: 2, name: SECTIONS.today.name, item: URL },
            ],
          }),
        },
      ],
    };
  },
  component: TodayPage,
});

function TodayPage() {
  return (
    <div className="space-y-8">
      <header>
        <p className="label-caps text-gold-ink">Tong Shu · 通書</p>
        <h1 className="font-display text-4xl leading-tight">Daily Chinese almanac</h1>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          The lunar date, what the day is good and bad for, the best hours and which zodiac sign it
          clashes with. Use the arrows to move to another day.
        </p>
      </header>

      <LiveContent placeholderClass="min-h-[60rem]">
        <DayReading />
      </LiveContent>

      <InfoSection
        title="How to read the almanac"
        guides={[
          "what-is-the-tong-shu",
          "twelve-day-officers-guide",
          "zodiac-clash-and-harmony",
          "feng-shui-glossary",
        ]}
      >
        <ul className="space-y-2">
          <li>
            <strong>Lunar date:</strong> the month and day in the Chinese lunar calendar, counted
            from the new moon.
          </li>
          <li>
            <strong>Day pillar:</strong> the pair of Chinese characters (a stem and a branch) that
            names the day in a repeating cycle of 60. The branch gives the day its zodiac animal.
          </li>
          <li>
            <strong>Day officer:</strong> one of twelve roles that decides which activities the day
            favours, and whether it is rated auspicious, neutral or caution.
          </li>
          <li>
            <strong>Clash:</strong> the zodiac animal opposite the day's own animal. People born
            under that sign keep important plans for another day.
          </li>
          <li>
            <strong>Best hours:</strong> the day is split into twelve two-hour periods, each with
            its own animal, and each is compared with the animal of the day.
          </li>
        </ul>
        <p>
          Planning ahead? The{" "}
          <Link to="/calendar/" className="font-semibold text-gold-ink underline">
            Chinese lunar calendar
          </Link>{" "}
          shows the good and bad days of a whole month.
        </p>
      </InfoSection>
    </div>
  );
}

function DayReading() {
  const { date: raw } = Route.useSearch();
  const today = useToday();
  const date = parseDateParam(raw) ?? today;
  const viewingToday = isSameDay(date, today);

  // This part mounts after the page has loaded, too late for the browser to find "#remedies" itself.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);

  return (
    <div className="space-y-8">
      <nav className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Link
            to="/today/"
            search={{ date: formatDateParam(shiftDay(date, -1)) }}
            aria-label="Previous day"
            className="grid h-9 w-9 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-gold hover:text-gold-ink"
          >
            <ChevronLeft className="h-4 w-4" />
          </Link>
          <Link
            to="/today/"
            search={{ date: formatDateParam(shiftDay(date, 1)) }}
            aria-label="Next day"
            className="grid h-9 w-9 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-gold hover:text-gold-ink"
          >
            <ChevronRight className="h-4 w-4" />
          </Link>
          {!viewingToday && (
            <Link
              to="/today/"
              search={{}}
              className="label-caps rounded-full border border-border px-3 py-1.5 transition-colors hover:border-gold hover:text-gold-ink"
            >
              Back to today
            </Link>
          )}
        </div>
        <Link
          to="/calendar/"
          search={{ date: formatDateParam(date) }}
          className="label-caps inline-flex items-center gap-1.5 text-cinnabar-ink hover:underline"
        >
          <CalendarDays className="h-3.5 w-3.5" /> See this day in the calendar
        </Link>
      </nav>

      <AlmanacWidget date={date} />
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
