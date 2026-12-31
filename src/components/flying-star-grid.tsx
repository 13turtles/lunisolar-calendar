import { LearnMore } from "@/components/learn-more";
import { useToday } from "@/hooks/use-today";
import { useState } from "react";
import { Sparkles } from "lucide-react";
import {
  SECTORS,
  STARS,
  annualCenterStar,
  monthlyCenterStar,
  solarTermCalendar,
  starGrid,
  type Sector,
} from "@/lib/fengshui";
import { solarYear } from "@/lib/lunar";

const NATURE = {
  auspicious: {
    cell: "border-jade/45 bg-jade/8 hover:bg-jade/15",
    text: "text-jade-soft",
    label: "Auspicious",
  },
  neutral: { cell: "border-border bg-secondary/50", text: "text-mid-ink", label: "Neutral" },
  inauspicious: {
    cell: "border-bad/40 bg-bad/8 hover:bg-bad/15",
    text: "text-bad-ink",
    label: "Afflicted",
  },
} as const;

type Period = "year" | "next" | "month";

/** The date Li Chun falls on, when the annual chart of that year takes over. */
function liChun(year: number) {
  const term = solarTermCalendar(year).find((t) => t.name === "Li Chun")!;
  return new Date(year, term.month - 1, term.day).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export function FlyingStarGrid() {
  const today = useToday();
  const [mode, setMode] = useState<Period>("year");
  const [active, setActive] = useState<string>("C");

  const year = solarYear(today) + (mode === "next" ? 1 : 0);
  const center = mode === "month" ? monthlyCenterStar(today) : annualCenterStar(year);
  const periods: { id: Period; label: string }[] = [
    { id: "year", label: `${solarYear(today)}` },
    { id: "next", label: `${solarYear(today) + 1}` },
    { id: "month", label: "This month" },
  ];
  const grid = starGrid(center);
  const current = grid.find((g) => g.sector.key === active) ?? grid[4]!;
  const star = STARS[current.star]!;
  const nature = NATURE[star.nature];

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,20rem)]">
      <div className="surface-scroll rounded-xl p-3 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="label-caps text-gold-ink">Lo Shu Square · 洛書</p>
            <h2 className="font-display text-2xl leading-tight">
              {mode === "month" ? "This month's stars" : `Annual stars ${year}`}
            </h2>
            <p className="text-sm text-muted-foreground">
              Centre star #{center} · {STARS[center]?.name}
              {mode === "next" && (
                <span className="block">Applies from Li Chun, {liChun(year)}</span>
              )}
            </p>
          </div>
          <div
            role="group"
            aria-label="Chart period"
            className="flex shrink-0 rounded-full border border-border p-1"
          >
            {periods.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setMode(p.id)}
                aria-pressed={mode === p.id}
                className={`rounded-full px-3 py-1.5 text-sm font-semibold transition-colors ${
                  mode === p.id ? "bg-imperial text-primary-foreground" : "text-muted-foreground"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-1.5 sm:gap-3">
          {grid.map(({ sector, star: n }) => {
            const info = STARS[n]!;
            const tone = NATURE[info.nature];
            const isActive = sector.key === active;
            return (
              <button
                key={sector.key}
                type="button"
                onClick={() => setActive(sector.key)}
                aria-pressed={isActive}
                aria-label={`${sector.key} sector, ${sector.lifeArea}: star ${n}, ${info.element}, ${tone.label}`}
                className={`rounded-lg border p-1.5 text-left transition-all sm:p-4 ${tone.cell} ${
                  isActive ? "ring-2 ring-gold" : ""
                }`}
              >
                <div className="flex items-start justify-between gap-1">
                  <span className="label-caps text-muted-foreground">{sector.key}</span>
                  <span className="font-display text-base text-muted-foreground">{sector.cn}</span>
                </div>
                <p className={`mt-1 font-display text-3xl leading-none sm:text-4xl ${tone.text}`}>
                  {n}
                </p>
                <p className="mt-1 text-sm font-medium leading-snug text-foreground/75">
                  <span className="block">{info.element}</span>
                  <span className="block tracking-tight sm:tracking-normal">{tone.label}</span>
                </p>
                <p className="hidden truncate text-sm text-muted-foreground sm:block">
                  {sector.lifeArea}
                </p>
              </button>
            );
          })}
        </div>
        <p className="mt-4 text-sm text-muted-foreground">
          Turn the grid with South at the top, as in classical Chinese cartography. Tap a sector for
          its life area, active star and remedy.
        </p>
      </div>

      <aside aria-live="polite" className="surface-scroll h-fit rounded-xl p-5 sm:p-6">
        <SectorDetail sector={current.sector} starNumber={current.star} />
      </aside>
    </div>
  );
}

function SectorDetail({ sector, starNumber }: { sector: Sector; starNumber: number }) {
  const star = STARS[starNumber]!;
  const tone = NATURE[star.nature];
  return (
    <div>
      <p className="label-caps text-gold-ink">
        {sector.direction} · {sector.cn}
      </p>
      <h3 className="mt-1 font-display text-2xl leading-tight">{sector.lifeArea}</h3>
      <p className="text-sm text-muted-foreground">Sector element: {sector.element}</p>

      <div className={`mt-5 rounded-lg border p-4 ${tone.cell}`}>
        <p className="label-caps flex items-center gap-1.5 text-muted-foreground">
          <Sparkles className="h-3.5 w-3.5 text-gold-ink" /> Active star
        </p>
        <p className={`mt-1 font-display text-2xl ${tone.text}`}>
          #{star.number} {star.name}
        </p>
        <p className="text-sm text-muted-foreground">
          {star.cn} · {star.element} · {tone.label}
        </p>
        <p className="mt-2.5 text-sm">{star.meaning}</p>
      </div>

      <div className="mt-4 rounded-lg bg-secondary p-4">
        <p className="label-caps text-jade-soft">Cure / Enhancer</p>
        <p className="mt-1.5 text-sm">{star.cure}</p>
      </div>

      <div className="mt-4 space-y-1">
        <LearnMore slug="li-chun-annual-star-reset" />
        <br />
        <LearnMore slug="solar-terms-monthly-star-shifts" />
      </div>

      <div className="mt-4 space-y-1.5 text-sm text-muted-foreground">
        {SECTORS.map((s) => (
          <p key={s.key}>
            <span className="font-semibold text-foreground/80">{s.key}</span> — {s.lifeArea}
          </p>
        ))}
      </div>
    </div>
  );
}
