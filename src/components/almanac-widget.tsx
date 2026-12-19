import { CalendarDays, Circle, Flame, Sparkles, TrendingDown, TrendingUp } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { currentSolarTerm, hourlyReadings, readDay } from "@/lib/fengshui";
import { pillarCn, pillarLabel } from "@/lib/lunar";

const RANK = {
  auspicious: { label: "Auspicious Day", tone: "text-jade-soft", dot: "bg-jade-soft" },
  neutral: { label: "Neutral Day", tone: "text-gold-ink", dot: "bg-gold" },
  caution: { label: "Caution Day", tone: "text-cinnabar-ink", dot: "bg-cinnabar" },
} as const;

export function AlmanacWidget({
  date,
  headingLevel: Heading = "h2",
}: {
  date: Date;
  headingLevel?: "h1" | "h2";
}) {
  const r = readDay(date);
  const term = currentSolarTerm(date);
  const hours = hourlyReadings(date);
  const nextGood = hours.filter((h) => h.quality === "auspicious").slice(0, 3);
  const rank = RANK[r.rank];

  return (
    <section className="paper-grain overflow-hidden rounded-xl border border-gold/30 bg-card shadow-[var(--shadow-lift)]">
      <div className="bg-imperial px-5 py-5 text-primary-foreground sm:px-8 sm:py-7">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4">
          <div className="min-w-0">
            <p className="label-caps text-gold-soft">Today's Energy · 今日能量</p>
            <Heading className="mt-1.5 font-display text-3xl leading-none tracking-tight sm:text-5xl">
              {date.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
            </Heading>
            <p className="mt-2 text-sm text-primary-foreground/80">
              Lunar {r.lunar.monthLabel}, {r.lunar.dayLabel} · Year of the{" "}
              {
                [
                  "Rat",
                  "Ox",
                  "Tiger",
                  "Rabbit",
                  "Dragon",
                  "Snake",
                  "Horse",
                  "Goat",
                  "Monkey",
                  "Rooster",
                  "Dog",
                  "Pig",
                ][r.year.branch]
              }{" "}
              ({pillarCn(r.year)})
            </p>
          </div>
          <div className="shrink-0 rounded-lg border border-gold/50 bg-black/15 px-3 py-2 text-center">
            <p className="font-display text-2xl text-gold-soft sm:text-3xl">{r.pillarCn}</p>
            <p className="label-caps mt-0.5 text-[0.55rem] text-primary-foreground/70">
              Day Pillar
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          <Chip label={`${r.zodiac} Day`} sub={`Clashes with ${r.clash}`} />
          <Chip label={pillarLabel(r.day)} sub={r.pillarElement} />
          <Chip label={`${term.cn} ${term.name}`} sub={term.label} />
          <Chip label={`${r.officer.cn} ${r.officer.name}`} sub="Day Officer" />
        </div>
      </div>

      <div className="grid gap-0 border-t border-border sm:grid-cols-2">
        <div className="border-b border-border p-5 sm:border-b-0 sm:border-r sm:p-6">
          <p className="label-caps flex items-center gap-1.5 text-jade-soft">
            <TrendingUp className="h-3.5 w-3.5" /> Auspicious Activities
          </p>
          <ul className="mt-3 space-y-2">
            {r.officer.good.map((a) => (
              <li key={a} className="flex items-start gap-2.5 text-sm">
                <span className="mt-1 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-jade/10">
                  <Circle className="h-2 w-2 fill-jade-soft text-jade-soft" />
                </span>
                {a}
              </li>
            ))}
          </ul>
        </div>
        <div className="p-5 sm:p-6">
          <p className="label-caps flex items-center gap-1.5 text-cinnabar-ink">
            <TrendingDown className="h-3.5 w-3.5" /> Inauspicious Activities
          </p>
          <ul className="mt-3 space-y-2">
            {r.officer.bad.map((a) => (
              <li key={a} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                <span className="mt-1 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-cinnabar/10">
                  <Flame className="h-2.5 w-2.5 text-caution" />
                </span>
                {a}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border bg-secondary/60 px-5 py-4 sm:px-6">
        <div className="min-w-0">
          <p className="label-caps text-muted-foreground">Best Hours</p>
          <p className="mt-1 truncate font-display text-lg tabular-nums">
            {nextGood.map((h) => h.range).join("  ·  ")}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className={`flex items-center gap-1.5 text-xs font-semibold ${rank.tone}`}>
            <span className={`h-2 w-2 rounded-full ${rank.dot}`} /> {rank.label}
          </span>
          <Link
            to="/calendar"
            className="inline-flex items-center gap-1.5 rounded-full bg-imperial px-4 py-2 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            <CalendarDays className="h-3.5 w-3.5" /> Full calendar
          </Link>
        </div>
      </div>
    </section>
  );
}

function Chip({ label, sub }: { label: string; sub: string }) {
  return (
    <span className="rounded-full border border-primary-foreground/25 bg-black/10 px-3 py-1.5">
      <span className="text-xs font-semibold">{label}</span>
      <span className="ml-1.5 text-[0.65rem] text-primary-foreground/70">{sub}</span>
    </span>
  );
}

export function StarBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-gold/15 px-2.5 py-1 text-xs font-semibold text-gold-ink">
      <Sparkles className="h-3 w-3" />
      {children}
    </span>
  );
}
