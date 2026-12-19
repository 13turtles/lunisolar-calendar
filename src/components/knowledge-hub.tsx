import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { solarTermCalendar } from "@/lib/fengshui";
import { useToday } from "@/hooks/use-today";
import { ARTICLES } from "@/lib/articles";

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

const FILTERS = ["All", "Basics", "Room Guides", "Solar Terms"] as const;

export function KnowledgeHub() {
  const year = useToday().getFullYear();
  const terms = solarTermCalendar(year);
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const shown = filter === "All" ? ARTICLES : ARTICLES.filter((a) => a.category === filter);

  return (
    <div className="space-y-6">
      <div role="group" aria-label="Filter guides by topic" className="flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            aria-pressed={filter === f}
            className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
              filter === f
                ? "border-gold bg-gold/15 text-foreground"
                : "border-border text-muted-foreground hover:border-gold/50"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((a) => (
          <article
            key={a.slug}
            className="surface-scroll group flex flex-col rounded-xl p-5 transition-shadow hover:shadow-[var(--shadow-lift)]"
          >
            <div className="flex items-start justify-between gap-3">
              <span className="label-caps text-[0.6rem] text-cinnabar-ink">{a.category}</span>
              <span className="font-display text-2xl text-gold-ink/70">{a.cn}</span>
            </div>
            <h3 className="mt-2 font-display text-xl leading-tight">
              <Link
                to="/learn/$slug"
                params={{ slug: a.slug }}
                className="transition-colors group-hover:text-gold-ink"
              >
                {a.title}
              </Link>
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">{a.excerpt}</p>
            <ul className="mt-4 space-y-1.5">
              {a.points.map((p) => (
                <li key={p} className="flex items-start gap-2 text-xs text-foreground/80">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-jade-soft" />
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-auto flex items-center justify-between pt-4">
              <p className="label-caps text-[0.6rem] text-muted-foreground">{a.read} read</p>
              <Link
                to="/learn/$slug"
                params={{ slug: a.slug }}
                className="text-xs font-semibold text-gold-ink hover:underline"
              >
                Read article →
              </Link>
            </div>
          </article>
        ))}
      </div>

      <div className="surface-scroll rounded-xl p-5 sm:p-6">
        <p className="label-caps text-gold-ink">The 24 Solar Terms · 二十四節氣</p>
        <h3 className="mt-1 font-display text-2xl">The year's energetic checkpoints</h3>
        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
          {terms.map((t) => (
            <div key={t.name} className="rounded-lg bg-secondary/60 px-3 py-2">
              <p className="text-sm font-semibold">
                <span className="text-gold-ink">{t.cn}</span> {t.name}
              </p>
              <p className="text-xs text-muted-foreground">
                {t.label} · {monthNames[t.month - 1]} {t.day}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
