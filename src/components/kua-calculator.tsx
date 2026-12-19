import { LearnMore } from "@/components/learn-more";
import { useState } from "react";
import { Compass, Heart, HeartPulse, Sprout, Wallet } from "lucide-react";
import { KUA_TABLE, kuaNumber, zodiacOfYear } from "@/lib/fengshui";

const DIR_POS = {
  N: { x: 50, y: 8 },
  NE: { x: 82, y: 18 },
  E: { x: 92, y: 50 },
  SE: { x: 82, y: 82 },
  S: { x: 50, y: 92 },
  SW: { x: 18, y: 82 },
  W: { x: 8, y: 50 },
  NW: { x: 18, y: 18 },
} as const;

type Dir = keyof typeof DIR_POS;

const GOOD_META = [
  { key: "wealth", label: "Sheng Chi", sub: "Wealth & Success", icon: Wallet },
  { key: "health", label: "Tian Yi", sub: "Health & Vitality", icon: HeartPulse },
  { key: "love", label: "Yan Nian", sub: "Love & Relationships", icon: Heart },
  { key: "growth", label: "Fu Wei", sub: "Personal Growth", icon: Sprout },
] as const;

const BAD_META = [
  { key: "harm", label: "Huo Hai", sub: "Mishaps & setbacks" },
  { key: "fiveGhosts", label: "Wu Gui", sub: "Five ghosts, betrayal" },
  { key: "sixKillings", label: "Liu Sha", sub: "Six killings, loss" },
  { key: "totalLoss", label: "Jue Ming", sub: "Total loss, worst" },
] as const;

export function KuaCalculator() {
  const [year, setYear] = useState("");
  const [gender, setGender] = useState<"male" | "female">("female");
  const [beforeLiChun, setBeforeLiChun] = useState(false);
  const [result, setResult] = useState<number | null>(null);
  const [resolvedYear, setResolvedYear] = useState<number | null>(null);
  const [error, setError] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const y = Number(year);
    if (!Number.isInteger(y) || y < 1900 || y > 2100) {
      setError("Enter a birth year between 1900 and 2100.");
      setResult(null);
      return;
    }
    setError("");
    setResult(kuaNumber(y, gender, beforeLiChun));
    setResolvedYear(beforeLiChun ? y - 1 : y);
  };

  const info = result ? KUA_TABLE[result] : undefined;
  const goodDirs = info ? [info.wealth, info.health, info.love, info.growth] : [];
  const badDirs = info ? [info.harm, info.fiveGhosts, info.sixKillings, info.totalLoss] : [];

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]">
      <form onSubmit={submit} className="surface-scroll h-fit rounded-xl p-5 sm:p-6">
        <p className="label-caps text-gold-ink">Kua Calculator · 卦數</p>
        <h2 className="mt-1 font-display text-2xl">Find your personal directions</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Your Kua (Gua) number comes from your birth year in the Chinese solar calendar and reveals
          four supportive and four draining compass directions.
        </p>

        <label className="label-caps mt-6 block text-muted-foreground" htmlFor="birth-year">
          Birth year
        </label>
        <input
          id="birth-year"
          inputMode="numeric"
          autoComplete="off"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "birth-year-error" : undefined}
          value={year}
          onChange={(e) => setYear(e.target.value.replace(/\D/g, "").slice(0, 4))}
          placeholder="1991"
          className="mt-2 w-full rounded-md border border-input bg-background px-3 py-2.5 font-display text-xl tabular-nums outline-none focus:border-gold focus:ring-2 focus:ring-gold/30"
        />

        <p id="gender-label" className="label-caps mt-5 text-muted-foreground">
          Gender
        </p>
        <div
          role="radiogroup"
          aria-labelledby="gender-label"
          className="mt-2 grid grid-cols-2 gap-2"
        >
          {(["female", "male"] as const).map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setGender(g)}
              role="radio"
              aria-checked={gender === g}
              className={`rounded-md border px-3 py-2.5 text-sm font-medium capitalize transition-colors ${
                gender === g
                  ? "border-gold bg-gold/15 text-foreground"
                  : "border-input text-muted-foreground hover:border-gold/50"
              }`}
            >
              {g}
            </button>
          ))}
        </div>

        <label className="mt-5 flex cursor-pointer items-start gap-2.5 text-sm text-muted-foreground">
          <input
            type="checkbox"
            checked={beforeLiChun}
            onChange={(e) => setBeforeLiChun(e.target.checked)}
            className="mt-0.5 h-4 w-4 accent-[var(--cinnabar)]"
          />
          I was born before Li Chun (approx. 4 February) — use the previous solar year
        </label>

        {error && (
          <p id="birth-year-error" role="alert" className="mt-4 text-sm text-destructive">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="mt-6 w-full rounded-md bg-imperial px-4 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
        >
          Calculate my Kua number
        </button>
      </form>

      <div aria-live="polite" className="min-w-0">
        {info && result ? (
          <div className="space-y-6">
            <div className="paper-grain grid gap-6 rounded-xl border border-gold/30 bg-card p-5 sm:grid-cols-[auto_minmax(0,1fr)] sm:p-6">
              <div className="grid h-24 w-24 shrink-0 place-items-center rounded-full bg-imperial text-primary-foreground">
                <div className="text-center">
                  <p className="font-display text-4xl leading-none">{result}</p>
                  <p className="label-caps text-[0.5rem] text-gold-soft">Kua</p>
                </div>
              </div>
              <div className="min-w-0">
                <h2 className="font-display text-2xl">
                  {info.trigram} <span className="text-gold-ink">{info.cn}</span> · {info.element}
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  {info.group} Group · Born {resolvedYear}, year of the{" "}
                  {zodiacOfYear(resolvedYear ?? 0)}
                </p>
                <p className="mt-3 text-sm">
                  Sleep with your head pointing to a favourable direction, sit facing one at your
                  desk, and place your main door within the {info.group} group sectors where
                  possible.
                </p>
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <div className="surface-scroll rounded-xl p-5">
                <p className="label-caps text-jade-soft">Four Auspicious Directions</p>
                <ul className="mt-3 space-y-3">
                  {GOOD_META.map((m, i) => (
                    <li key={m.key} className="flex items-center gap-3">
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-jade-grad text-accent-foreground">
                        <m.icon className="h-4 w-4" />
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-semibold">
                          {goodDirs[i]} · {m.label}
                        </span>
                        <span className="block truncate text-xs text-muted-foreground">
                          {m.sub}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="surface-scroll rounded-xl p-5">
                <p className="label-caps text-cinnabar-ink">Four Inauspicious Directions</p>
                <ul className="mt-3 space-y-3">
                  {BAD_META.map((m, i) => (
                    <li key={m.key} className="flex items-center gap-3">
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-cinnabar/40 text-xs font-bold text-cinnabar-ink">
                        {badDirs[i]}
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-semibold">{m.label}</span>
                        <span className="block truncate text-xs text-muted-foreground">
                          {m.sub}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="surface-scroll rounded-xl p-5 sm:p-6">
              <p className="label-caps flex items-center gap-1.5 text-gold-ink">
                <Compass className="h-3.5 w-3.5" /> Your eight-direction guide
              </p>
              <div className="relative mx-auto mt-4 aspect-square w-full max-w-sm">
                <div className="absolute inset-[14%] rounded-full border border-dashed border-border" />
                <div className="absolute inset-[30%] grid place-items-center rounded-full border border-gold/40 text-center">
                  <span className="font-display text-lg">{info.cn}</span>
                </div>
                {(Object.keys(DIR_POS) as Dir[]).map((d) => {
                  const goodIdx = goodDirs.indexOf(d);
                  const isGood = goodIdx >= 0;
                  const badIdx = badDirs.indexOf(d);
                  return (
                    <div
                      key={d}
                      className="absolute -translate-x-1/2 -translate-y-1/2"
                      style={{ left: `${DIR_POS[d].x}%`, top: `${DIR_POS[d].y}%` }}
                    >
                      <div
                        className={`w-20 rounded-lg border px-2 py-1.5 text-center ${
                          isGood ? "border-jade/50 bg-jade/10" : "border-cinnabar/40 bg-cinnabar/5"
                        }`}
                      >
                        <p className="text-sm font-bold">{d}</p>
                        <p
                          className={`text-[0.6rem] leading-tight ${
                            isGood ? "text-jade-soft" : "text-cinnabar-ink"
                          }`}
                        >
                          {isGood ? GOOD_META[goodIdx]?.label : BAD_META[badIdx]?.label}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
              <LearnMore slug="eight-mansions-house-sitting" />
            </div>
          </div>
        ) : (
          <div className="surface-scroll grid place-items-center rounded-xl p-10 text-center">
            <div>
              <Compass className="mx-auto h-10 w-10 text-gold-ink" />
              <p className="mt-3 font-display text-xl">Your compass awaits</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Enter a birth year and gender to reveal your Kua number and personal directions.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
