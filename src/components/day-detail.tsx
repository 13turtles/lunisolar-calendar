import { Clock, ShieldAlert, Sparkles } from "lucide-react";
import { hourlyReadings, readDay } from "@/lib/fengshui";
import { LearnMore } from "@/components/learn-more";
import { RemedyChecklist } from "@/components/remedy-checklist";

const RANK_COPY = {
  auspicious: { label: "Auspicious Day", cls: "bg-jade-grad text-accent-foreground" },
  neutral: { label: "Neutral Day", cls: "bg-secondary text-secondary-foreground" },
  caution: { label: "Caution Day", cls: "bg-bad-grad text-white" },
} as const;

export function DayDetail({ date }: { date: Date }) {
  const reading = readDay(date);
  const hours = hourlyReadings(date);
  const good = hours.filter((h) => h.quality === "auspicious");
  const bad = hours.filter((h) => h.quality === "inauspicious");
  const rank = RANK_COPY[reading.rank];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="min-w-0">
          <p className="label-caps text-muted-foreground">
            Lunar {reading.lunar.monthLabel}, {reading.lunar.dayLabel}
          </p>
          <h3 className="font-display text-2xl leading-tight">
            {date.toLocaleDateString("en-US", {
              weekday: "long",
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            {reading.pillarLabel} Day <span className="text-gold-ink">({reading.pillarCn})</span> ·{" "}
            {reading.pillarElement} · Clashes with {reading.clash}
          </p>
        </div>
        <span className={`rounded-full px-3 py-1 text-sm font-semibold ${rank.cls}`}>
          {rank.label}
        </span>
      </div>

      <div className="rounded-lg border border-gold/40 bg-gold/5 p-4">
        <p className="label-caps text-gold-ink">
          Day Officer · {reading.officer.cn} {reading.officer.name}
        </p>
        <p className="mt-1.5 text-sm text-foreground/85">{reading.officer.meaning}</p>
        <LearnMore slug="twelve-day-officers-guide" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="surface-scroll rounded-lg p-4">
          <p className="label-caps mb-3 flex items-center gap-1.5 text-jade-soft">
            <Clock className="h-3.5 w-3.5" /> Auspicious Hours
          </p>
          <ul className="space-y-2">
            {good.map((h) => (
              <li key={h.branch} className="text-sm">
                <span className="font-semibold tabular-nums">{h.range}</span>{" "}
                <span className="text-muted-foreground">
                  {h.cn} {h.zodiac}
                </span>
                <p className="text-sm text-muted-foreground">{h.note}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="surface-scroll rounded-lg p-4">
          <p className="label-caps mb-3 flex items-center gap-1.5 text-bad-ink">
            <ShieldAlert className="h-3.5 w-3.5" /> Inauspicious Hours
          </p>
          <ul className="space-y-2">
            {bad.map((h) => (
              <li key={h.branch} className="text-sm">
                <span className="font-semibold tabular-nums">{h.range}</span>{" "}
                <span className="text-muted-foreground">
                  {h.cn} {h.zodiac}
                </span>
                <p className="text-sm text-muted-foreground">{h.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <p className="label-caps mb-2 text-jade-soft">Good for</p>
          <ul className="space-y-1.5">
            {reading.officer.good.map((a) => (
              <li key={a} className="flex items-start gap-2 text-sm">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-jade-soft" />
                {a}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="label-caps mb-2 text-bad-ink">Avoid</p>
          <ul className="space-y-1.5">
            {reading.officer.bad.map((a) => (
              <li key={a} className="flex items-start gap-2 text-sm text-muted-foreground">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-caution" />
                {a}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="rounded-lg bg-secondary p-4">
        <p className="label-caps flex items-center gap-1.5 text-muted-foreground">
          <Sparkles className="h-3.5 w-3.5 text-gold-ink" /> Daily Flying Star · #
          {reading.dayStar.number}
        </p>
        <p className="mt-1.5 font-display text-lg">
          {reading.dayStar.name} <span className="text-gold-ink">{reading.dayStar.cn}</span>
        </p>
        <p className="text-sm text-muted-foreground">{reading.dayStar.meaning}</p>
        <p className="mt-2 text-sm">
          <span className="font-semibold text-jade-soft">
            {reading.dayStar.nature === "auspicious" ? "Support it: " : "Remedy: "}
          </span>
          {reading.dayStar.cure}
        </p>
        <LearnMore slug="solar-terms-monthly-star-shifts" />
      </div>
      <p className="text-sm text-muted-foreground">
        What does the clash with {reading.clash} mean? <LearnMore slug="zodiac-clash-and-harmony" />
      </p>

      <RemedyChecklist date={date} />
    </div>
  );
}
