import { useMemo, useState } from "react";
import { Check, ListChecks, RotateCcw } from "lucide-react";
import { formatDateParam } from "@/lib/date-param";
import { hourlyReadings, readDay } from "@/lib/fengshui";

const ELEMENT_ACTION: Record<string, string> = {
  Wood: "Add a living plant or fresh greenery to the room you work in.",
  Fire: "Light a candle or warm lamp at dusk to lift stagnant chi.",
  Earth: "Wipe down one flat surface — desk, sill or shelf — and clear its clutter.",
  Metal: "Ring a bell, chime or singing bowl once in the entrance hall.",
  Water: "Refresh standing water: vase, humidifier or drinking carafe.",
};

function storageKey(date: Date) {
  return `fs-remedies-${formatDateParam(date)}`;
}

function loadDone(key: string): string[] {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

export function RemedyChecklist({ date }: { date: Date }) {
  const items = useMemo(() => {
    const r = readDay(date);
    const hours = hourlyReadings(date);
    const best = hours.find((h) => h.quality === "auspicious");
    const worst = hours.find((h) => h.quality === "inauspicious");
    const element = r.pillarElement.trim().split(/\s+/).pop() ?? "Earth";

    return [
      {
        id: "star",
        title: `Cure the #${r.dayStar.number} ${r.dayStar.name} star`,
        detail: r.dayStar.cure,
      },
      {
        id: "element",
        title: `Honour the ${element} day pillar`,
        detail: ELEMENT_ACTION[element] ?? ELEMENT_ACTION["Earth"]!,
      },
      {
        id: "officer",
        title: `Use the ${r.officer.name} officer`,
        detail: `Favourable today: ${r.officer.good.slice(0, 2).join(", ").toLowerCase()}.`,
      },
      ...(best
        ? [
            {
              id: "hour",
              title: `Act inside ${best.range}`,
              detail: `${best.cn} ${best.zodiac} hour — ${best.note}`,
            },
          ]
        : []),
      ...(worst
        ? [
            {
              id: "avoid",
              title: `Rest through ${worst.range}`,
              detail: `Avoid signing, launching or arguing in the ${worst.zodiac} hour.`,
            },
          ]
        : []),
      {
        id: "clash",
        title: `Take care around the ${r.clash}`,
        detail: `${r.zodiac} clashes with ${r.clash} today — postpone friction-prone meetings with that sign.`,
      },
    ];
  }, [date]);

  const key = storageKey(date);
  // Completed items are kept per day in localStorage. When the day changes, reload them while
  // rendering (instead of in an effect) so we never show the previous day's ticks.
  const [saved, setSaved] = useState(() => ({ key, done: loadDone(key) }));
  if (saved.key !== key) setSaved({ key, done: loadDone(key) });
  const done = saved.key === key ? saved.done : loadDone(key);

  const persist = (next: string[]) => {
    setSaved({ key, done: next });
    try {
      window.localStorage.setItem(key, JSON.stringify(next));
    } catch {
      /* storage unavailable */
    }
  };

  const toggle = (id: string) =>
    persist(done.includes(id) ? done.filter((d) => d !== id) : [...done, id]);

  const completed = items.filter((i) => done.includes(i.id)).length;

  return (
    <section className="rounded-lg border border-gold/40 bg-card p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="label-caps flex items-center gap-1.5 text-gold-ink">
          <ListChecks className="h-3.5 w-3.5" /> Remedy checklist · 化解
        </p>
        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold tabular-nums text-muted-foreground">
            {completed}/{items.length} done
          </span>
          {completed > 0 && (
            <button
              type="button"
              onClick={() => persist([])}
              className="inline-flex items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-cinnabar-ink"
            >
              <RotateCcw className="h-3 w-3" /> Reset
            </button>
          )}
        </div>
      </div>

      <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-secondary">
        <div
          className="h-full bg-jade-grad transition-all"
          style={{ width: `${(completed / items.length) * 100}%` }}
        />
      </div>

      <ul className="mt-4 space-y-2">
        {items.map((item) => {
          const checked = done.includes(item.id);
          return (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => toggle(item.id)}
                aria-pressed={checked}
                className="flex w-full items-start gap-3 rounded-md border border-border/70 bg-background/60 p-3 text-left transition-colors hover:border-gold/60"
              >
                <span
                  className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md border transition-colors ${
                    checked
                      ? "border-jade bg-jade-grad text-accent-foreground"
                      : "border-border bg-card"
                  }`}
                >
                  {checked && <Check className="h-3.5 w-3.5" />}
                </span>
                <span className="min-w-0">
                  <span
                    className={`block text-sm font-semibold ${
                      checked ? "text-muted-foreground line-through" : ""
                    }`}
                  >
                    {item.title}
                  </span>
                  <span className="mt-0.5 block text-xs text-muted-foreground">{item.detail}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
