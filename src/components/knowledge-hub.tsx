import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { LearnMore } from "@/components/learn-more";
import { ClientOnly, Link } from "@tanstack/react-router";
import { solarTermCalendar } from "@/lib/fengshui";
import { useToday } from "@/hooks/use-today";
import { ARTICLES } from "@/lib/articles";
import { ARTICLE_CATEGORIES } from "@/lib/article-types";
import { readingTime, searchArticles } from "@/lib/article-utils";

const monthNames = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const FILTERS = ["All", ...ARTICLE_CATEGORIES] as const;

export function KnowledgeHub() {
  const year = useToday().getFullYear();
  const terms = solarTermCalendar(year);
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [query, setQuery] = useState("");
  const shown = useMemo(() => {
    const inTopic = filter === "All" ? ARTICLES : ARTICLES.filter((a) => a.category === filter);
    return searchArticles(query, inTopic);
  }, [filter, query]);
  const searching = query.trim().length > 0;

  return (
    <div className="space-y-6">
      <div className="relative max-w-md">
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
        />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search guides: new year, kitchen, wedding…"
          aria-label="Search guides"
          className="w-full rounded-full border border-border bg-background py-2 pl-9 pr-9 text-sm placeholder:text-muted-foreground/70 focus:border-gold focus:outline-none"
        />
        {searching ? (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear search"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        ) : null}
      </div>

      <div role="group" aria-label="Filter guides by topic" className="flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            aria-pressed={filter === f}
            className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
              filter === f
                ? "border-gold bg-gold/15 text-foreground"
                : "border-border text-muted-foreground hover:border-gold/50"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <p role="status" aria-live="polite" className="text-sm text-muted-foreground">
        {shown.length === 0
          ? `No guides match “${query.trim()}”${filter === "All" ? "" : ` in ${filter}`}.`
          : searching
            ? `${shown.length} ${shown.length === 1 ? "guide" : "guides"} found`
            : `${shown.length} guides`}
        {shown.length === 0 && filter !== "All" ? (
          <button
            type="button"
            onClick={() => setFilter("All")}
            className="ml-2 font-semibold text-gold-ink hover:underline"
          >
            Search all topics
          </button>
        ) : null}
      </p>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((a) => (
          <article
            key={a.slug}
            className="surface-scroll group flex flex-col rounded-xl p-5 transition-shadow hover:shadow-[var(--shadow-lift)]"
          >
            <div className="flex items-start justify-between gap-3">
              <span className="label-caps text-cinnabar-ink">{a.category}</span>
              <span className="font-display text-2xl text-gold-ink/70">{a.cn}</span>
            </div>
            <h3 className="mt-2 font-display text-xl leading-tight">
              <Link
                to="/learn/$slug/"
                params={{ slug: a.slug }}
                className="transition-colors group-hover:text-gold-ink"
              >
                {a.title}
              </Link>
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">{a.excerpt}</p>
            <ul className="mt-4 space-y-1.5">
              {a.points.map((p) => (
                <li key={p} className="flex items-start gap-2 text-sm text-foreground/80">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-jade-soft" />
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-auto flex items-center justify-between pt-4">
              <p className="label-caps text-muted-foreground">{readingTime(a)}</p>
              <Link
                to="/learn/$slug/"
                params={{ slug: a.slug }}
                className="text-sm font-semibold text-gold-ink hover:underline"
              >
                Read guide →
              </Link>
            </div>
          </article>
        ))}
      </div>

      <div className="surface-scroll rounded-xl p-5 sm:p-6">
        <p className="label-caps text-gold-ink">The 24 Solar Terms · 二十四節氣</p>
        <h3 className="mt-1 font-display text-2xl">The sun's calendar</h3>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          The solar terms divide the year by the position of the sun, about 15 days each. Every
          second one opens a new Feng Shui month.
        </p>
        <LearnMore slug="24-solar-terms-2027" />
        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
          {terms.map((t) => (
            <div key={t.name} className="rounded-lg bg-secondary/60 px-3 py-2">
              <p className="text-sm font-semibold">
                <span className="text-gold-ink">{t.cn}</span> {t.name}
              </p>
              <p className="text-sm text-muted-foreground">
                {t.label}
                {/* Term dates move by a day between years, so the current year's are added live. */}
                <ClientOnly fallback={null}>
                  {" "}
                  · {monthNames[t.month - 1]} {t.day}
                </ClientOnly>
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
