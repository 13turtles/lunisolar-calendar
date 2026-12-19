import { useToday } from "@/hooks/use-today";
import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { DayDetail } from "./day-detail";
import { readDay } from "@/lib/fengshui";
import { toLunar } from "@/lib/lunar";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const DOT = {
  auspicious: "bg-jade-soft",
  neutral: "bg-gold",
  caution: "bg-cinnabar",
} as const;

type Props = {
  selected?: Date | null;
  onSelect?: (date: Date | null) => void;
};

export function FengShuiCalendar({ selected = null, onSelect }: Props) {
  const today = useToday();
  const [cursor, setCursor] = useState(() => {
    const base = selected ?? today;
    return new Date(base.getFullYear(), base.getMonth(), 1);
  });
  const [internal, setInternal] = useState<Date | null>(null);

  const controlled = Boolean(onSelect);
  const active = controlled ? selected : internal;

  // When the selected date moves to another month, bring that month into view. Adjusting state
  // during render (instead of in an effect) avoids an extra render pass.
  const selectedKey = selected ? selected.toDateString() : null;
  const [seenKey, setSeenKey] = useState(selectedKey);
  if (selectedKey !== seenKey) {
    setSeenKey(selectedKey);
    if (
      selected &&
      (selected.getFullYear() !== cursor.getFullYear() || selected.getMonth() !== cursor.getMonth())
    ) {
      setCursor(new Date(selected.getFullYear(), selected.getMonth(), 1));
    }
  }

  const pick = (d: Date | null) => (onSelect ? onSelect(d) : setInternal(d));

  const cells = useMemo(() => {
    const first = new Date(cursor.getFullYear(), cursor.getMonth(), 1);
    const lead = first.getDay();
    const days = new Date(cursor.getFullYear(), cursor.getMonth() + 1, 0).getDate();
    const out: (Date | null)[] = Array.from({ length: lead }, () => null);
    for (let d = 1; d <= days; d++) out.push(new Date(cursor.getFullYear(), cursor.getMonth(), d));
    while (out.length % 7 !== 0) out.push(null);
    return out;
  }, [cursor]);

  const shift = (n: number) => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() + n, 1));

  const isToday = (d: Date) => d.toDateString() === today.toDateString();

  return (
    <div className="surface-scroll overflow-hidden rounded-xl">
      <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 border-b border-border px-4 py-4 sm:px-6">
        <button
          type="button"
          onClick={() => shift(-1)}
          aria-label="Previous month"
          className="grid h-9 w-9 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-gold hover:text-gold"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <div className="min-w-0 text-center">
          <h2 className="truncate font-display text-2xl leading-tight">
            {cursor.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
          </h2>
          <p className="label-caps text-[0.6rem] text-muted-foreground">
            Lunar {toLunar(cursor).monthLabel}
          </p>
        </div>
        <button
          type="button"
          onClick={() => shift(1)}
          aria-label="Next month"
          className="grid h-9 w-9 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-gold hover:text-gold"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      <div className="grid grid-cols-7 border-b border-border bg-secondary/50">
        {WEEKDAYS.map((d) => (
          <div key={d} className="label-caps py-2 text-center text-[0.6rem] text-muted-foreground">
            <span className="hidden sm:inline">{d}</span>
            <span className="sm:hidden">{d[0]}</span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7">
        {cells.map((d, i) => {
          if (!d)
            return (
              <div
                key={`e${i}`}
                className="min-h-16 border-b border-r border-border/60 sm:min-h-24"
              />
            );
          const r = readDay(d);
          const isActive = active ? active.toDateString() === d.toDateString() : false;
          return (
            <button
              key={d.toISOString()}
              type="button"
              onClick={() => pick(d)}
              className={`min-h-16 border-b border-r border-border/60 p-1.5 text-left transition-colors hover:bg-secondary sm:min-h-24 sm:p-2.5 ${
                isToday(d) ? "bg-gold/10 ring-1 ring-inset ring-gold" : ""
              } ${isActive ? "bg-cinnabar/10 ring-1 ring-inset ring-cinnabar" : ""}`}
            >
              <div className="flex items-start justify-between gap-1">
                <span
                  className={`font-display text-base leading-none sm:text-lg ${
                    isToday(d) ? "text-gold" : ""
                  }`}
                >
                  {d.getDate()}
                </span>
                <span className={`mt-1 h-1.5 w-1.5 shrink-0 rounded-full ${DOT[r.rank]}`} />
              </div>
              <p className="mt-1 truncate text-[0.6rem] text-muted-foreground">
                {r.lunar.dayLabel}
              </p>
              <p className="hidden truncate text-[0.65rem] font-medium text-foreground/70 sm:block">
                {r.officer.cn} {r.officer.name}
              </p>
              <p className="hidden truncate text-[0.6rem] text-muted-foreground sm:block">
                {r.pillarCn} · {r.zodiac}
              </p>
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-4 px-4 py-3 text-xs text-muted-foreground sm:px-6">
        <Legend dot="bg-jade-soft" label="High auspiciousness" />
        <Legend dot="bg-gold" label="Neutral" />
        <Legend dot="bg-cinnabar" label="Caution" />
      </div>

      <Dialog open={!!active} onOpenChange={(o) => !o && pick(null)}>
        <DialogContent className="max-h-[88vh] overflow-y-auto sm:max-w-2xl">
          <DialogHeader className="sr-only">
            <DialogTitle>Daily Feng Shui detail</DialogTitle>
            <DialogDescription>Hourly timing, flying star and remedies</DialogDescription>
          </DialogHeader>
          {active && <DayDetail date={active} />}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function Legend({ dot, label }: { dot: string; label: string }) {
  return (
    <span className="flex items-center gap-1.5">
      <span className={`h-1.5 w-1.5 rounded-full ${dot}`} /> {label}
    </span>
  );
}
