import { ClientOnly, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useToday } from "@/hooks/use-today";
import { newYearBannerState, type NewYearBannerState } from "@/lib/new-year";

const LINKS: { slug: string; label: string; festivalOnly?: boolean }[] = [
  { slug: "chinese-new-year-2027", label: "Dates and key days", festivalOnly: true },
  { slug: "year-of-the-goat-2027", label: "What the Fire Goat means" },
  { slug: "feng-shui-2027-flying-stars", label: "Flying stars 2027" },
  { slug: "tai-sui-three-killings-2027", label: "Tai Sui and the four signs" },
  { slug: "lunar-new-year-customs-day-by-day", label: "Customs, day by day", festivalOnly: true },
  { slug: "auspicious-dates-2027", label: "Auspicious dates 2027" },
];

/**
 * Changes by itself with the date: a countdown, the fifteen festival days, the rest of the year,
 * and nothing from the next Lunar New Year (26 January 2028) on. The prerendered HTML cannot know
 * the date, so it holds the version from before the festival.
 */
export function NewYearBanner() {
  return (
    <ClientOnly fallback={<Banner phase="before" label={null} />}>
      <LiveBanner />
    </ClientOnly>
  );
}

function LiveBanner() {
  return <Banner {...newYearBannerState(useToday())} />;
}

function Banner({ phase, label }: NewYearBannerState) {
  if (phase === "over") return null;
  const links = LINKS.filter((l) => phase !== "year" || !l.festivalOnly);

  return (
    <section
      aria-labelledby="new-year-heading"
      className="grid gap-6 rounded-xl border border-gold/60 bg-gold/10 p-6 sm:p-8 lg:grid-cols-[1fr_1.4fr] lg:items-center"
    >
      <div className="min-w-0">
        <p className="label-caps text-gold-ink">
          {phase === "year" ? "The year 2027" : "Lunar New Year 2027"} · 丁未
        </p>
        <h2 id="new-year-heading" className="mt-1 font-display text-3xl leading-tight">
          The Year of the Fire Goat
        </h2>
        <p className="mt-2 text-sm text-foreground/85">
          {phase === "before"
            ? "It begins on Saturday 6 February 2027. The Feng Shui year starts two days earlier, at Li Chun on 4 February, when the flying stars move to new places in your home."
            : "It began on 6 February 2027 and runs until 25 January 2028. The flying stars moved to new places in your home at Li Chun, on 4 February."}
        </p>
        {phase !== "year" && (
          <p className="mt-3 h-7">
            {label && (
              <span className="inline-block rounded-full bg-imperial px-3 py-1 text-sm font-semibold text-primary-foreground">
                {label}
              </span>
            )}
          </p>
        )}
      </div>
      <ul className="grid gap-2 sm:grid-cols-2">
        {links.map((l) => (
          <li key={l.slug}>
            <Link
              to="/learn/$slug/"
              params={{ slug: l.slug }}
              className="flex h-full items-center justify-between gap-3 rounded-lg border border-border bg-card px-4 py-3 text-sm font-semibold transition-colors hover:border-gold hover:text-gold-ink"
            >
              {l.label}
              <ArrowRight className="h-4 w-4 shrink-0 text-cinnabar-ink" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
