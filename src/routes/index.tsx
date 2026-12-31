import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CalendarDays,
  Compass,
  Grid3x3,
  GraduationCap,
  ListChecks,
  Sun,
} from "lucide-react";
import { BaguaMark } from "@/components/bagua-mark";
import { LearnMore } from "@/components/learn-more";
import { NewYearBanner } from "@/components/new-year-banner";
import { InfoSection, LiveContent } from "@/components/page-info";
import { useToday } from "@/hooks/use-today";
import { SITE_URL } from "@/lib/date-param";
import { currentSolarTerm, readDay } from "@/lib/fengshui";
import { ZODIAC, pillarCn, solarYear } from "@/lib/lunar";
import { SECTIONS } from "@/lib/sections";

const URL = `${SITE_URL}/`;
const TITLE = "Chinese Almanac & Feng Shui Calendar | Xuan Kong";
const DESC =
  "Free Chinese almanac (Tong Shu): today's lucky and unlucky activities, a lunar calendar with auspicious days, a Kua calculator and flying star charts.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: "Time your days with the Chinese almanac" },
      {
        property: "og:description",
        content:
          "One calm reference for Tong Shu day readings, auspicious date selection, personal Kua directions and Xuan Kong flying stars.",
      },
      { property: "og:url", content: URL },
      { property: "og:type", content: "website" },
      { name: "twitter:title", content: "Time your days with the Chinese almanac" },
      {
        name: "twitter:description",
        content:
          "Daily almanac, auspicious-day calendar, Kua directions and flying stars — all in one reference.",
      },
    ],
    links: [{ rel: "canonical", href: URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "Xuan Kong Feng Shui Almanac",
          url: URL,
          description: DESC,
          inLanguage: "en",
          publisher: {
            "@type": "Organization",
            name: "Xuan Kong Feng Shui Almanac",
            url: URL,
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Sections of the Xuan Kong almanac",
          itemListElement: CARDS.map((s, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: s.name,
            url: `${SITE_URL}${s.to}`,
          })),
        }),
      },
    ],
  }),
  component: Home,
});

const RANK_TONE = {
  auspicious: "text-jade-soft",
  neutral: "text-mid-ink",
  caution: "text-bad-ink",
} as const;

const CARDS = [
  {
    ...SECTIONS.today,
    icon: Sun,
    cn: "今日通書",
    copy: "What the day is good and bad for, its best hours, the zodiac clash and small remedies.",
  },
  {
    ...SECTIONS.calendar,
    icon: CalendarDays,
    cn: "通書曆",
    copy: "Compare the auspicious, neutral and caution days of a month before you fix a date.",
  },
  {
    ...SECTIONS.kua,
    icon: Compass,
    cn: "本命卦",
    copy: "Your personal number and your four good and four bad directions, from your birth year.",
  },
  {
    ...SECTIONS.stars,
    icon: Grid3x3,
    cn: "玄空飛星",
    copy: "Which parts of your home to use more this year, and which to keep quiet.",
  },
  {
    ...SECTIONS.guides,
    icon: GraduationCap,
    cn: "學習",
    copy: "Lunar New Year, the basics, choosing a date, room by room and the 24 solar terms.",
  },
] as const;

function Home() {
  return (
    <div className="space-y-12">
      <section className="paper-grain overflow-hidden rounded-xl border border-gold/30 bg-card shadow-[var(--shadow-lift)]">
        <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div className="min-w-0">
            <p className="label-caps text-gold-ink">Classical Feng Shui · 玄空</p>
            <h1 className="mt-2 font-display text-4xl leading-[1.05] tracking-tight sm:text-5xl">
              Time your days with the Chinese almanac
            </h1>
            <p className="mt-4 max-w-xl text-sm text-muted-foreground sm:text-base">
              Xuan Kong brings the Tong Shu almanac, the Xuan Kong flying stars and personal Kua
              directions into one calm reference — so you know when to act, where to sit and what to
              remedy.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/today/"
                className="inline-flex items-center gap-2 rounded-full bg-imperial px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                Read today's almanac <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/calendar/"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-5 py-2.5 text-sm font-semibold transition-colors hover:border-gold hover:text-gold-ink"
              >
                <CalendarDays className="h-4 w-4" /> Browse the calendar
              </Link>
            </div>
          </div>

          <LiveContent placeholderClass="min-h-80">
            <TodayCard />
          </LiveContent>
        </div>
      </section>

      <NewYearBanner />

      <section>
        <p className="label-caps text-gold-ink">Explore · 探索</p>
        <h2 className="font-display text-3xl leading-tight">Everything in the almanac</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CARDS.map((s) => (
            <Link
              key={s.to}
              to={s.to}
              className="surface-scroll group flex flex-col gap-3 rounded-xl p-5 transition-colors hover:border-gold/60"
            >
              <span className="flex items-center gap-2.5">
                <s.icon className="h-5 w-5 shrink-0 text-cinnabar-ink" />
                <span className="font-display text-xl leading-none">{s.name}</span>
              </span>
              <span className="label-caps text-gold-ink">{s.cn}</span>
              <span className="text-sm text-muted-foreground">{s.copy}</span>
              <span className="label-caps mt-auto inline-flex items-center gap-1.5 text-cinnabar-ink">
                Open{" "}
                <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <Link
          to="/today/"
          hash="remedies"
          className="group grid gap-4 rounded-xl bg-imperial p-6 text-primary-foreground transition-shadow hover:shadow-[var(--shadow-lift)] hover:ring-2 hover:ring-gold sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:items-center sm:gap-6 sm:p-8"
        >
          <ListChecks className="h-9 w-9 shrink-0 text-gold-soft" />
          <div className="min-w-0">
            <h2 className="font-display text-2xl leading-tight">A daily remedy checklist</h2>
            <p className="mt-1.5 text-sm text-primary-foreground/90">
              Each day's reading comes with tickable remedies — cures for the day star, the right
              hours to act, and the sign to handle gently. Progress is kept per date on your device.
            </p>
          </div>
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-background px-5 py-2.5 text-sm font-semibold text-foreground">
            Open today's checklist
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </span>
        </Link>
      </section>

      <div className="grid gap-8 lg:grid-cols-2">
        <InfoSection
          title="What is the Chinese almanac?"
          guides={["what-is-the-tong-shu", "twelve-day-officers-guide", "feng-shui-glossary"]}
        >
          <p>
            The Chinese almanac, or Tong Shu (通書), is a calendar that says what each day is good
            for. It combines the lunar date, the 24 solar terms and a 60-day cycle of stems and
            branches, and families have long used it to choose dates for weddings, moving house,
            travel and opening a business.
          </p>
          <p>
            This site calculates the almanac for any date from 1901 to 2100, for free and in your
            browser.
          </p>
        </InfoSection>
        <InfoSection
          title="New to Feng Shui?"
          guides={[
            "bagua-map-floor-plan",
            "bedroom-layout-deep-rest",
            "main-entrance-mouth-of-chi",
            "lunar-new-year-home-preparation",
          ]}
        >
          <p>
            Feng Shui looks at how the layout, light and direction of a space affect the people in
            it. Start with one room or with the map of your home, and add the calendar later.
          </p>
        </InfoSection>
      </div>
    </div>
  );
}

function TodayCard() {
  const today = useToday();
  const r = readDay(today);
  const term = currentSolarTerm(today);
  const year = solarYear(today);

  return (
    <div className="rounded-xl border border-gold/30 bg-secondary/60 p-5">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="label-caps text-muted-foreground">Today at a glance</p>
          <p className="mt-1 font-display text-2xl leading-tight">
            {today.toLocaleDateString("en-US", {
              weekday: "long",
              month: "long",
              day: "numeric",
            })}
          </p>
        </div>
        <span className="text-cinnabar-ink">
          <BaguaMark className="h-10 w-10" />
        </span>
      </div>
      <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
        <Stat label="Lunar date" value={`${r.lunar.monthLabel}, ${r.lunar.dayLabel}`} />
        <Stat label="Day pillar" value={`${r.pillarLabel} (${r.pillarCn})`} />
        <Stat label="Zodiac day" value={`${r.zodiac} · clashes ${r.clash}`} />
        <Stat label="Solar term" value={`${term.cn} ${term.name}`} />
        <Stat label="Day officer" value={`${r.officer.cn} ${r.officer.name}`} />
        <Stat label={`Year ${year}`} value={`${ZODIAC[r.year.branch]} (${pillarCn(r.year)})`} />
      </dl>
      <p className={`mt-4 text-sm font-semibold ${RANK_TONE[r.rank]}`}>
        {r.rank === "auspicious"
          ? "Auspicious day — good for action."
          : r.rank === "caution"
            ? "Caution day — keep plans light."
            : "Neutral day — steady progress."}
      </p>
      <Link
        to="/today/"
        className="label-caps mt-3 inline-flex items-center gap-1.5 text-cinnabar-ink hover:underline"
      >
        Full reading & remedy checklist <ArrowRight className="h-3.5 w-3.5" />
      </Link>
      <div>
        <LearnMore slug="feng-shui-glossary" label="What do these terms mean?" />
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0">
      <dt className="label-caps text-muted-foreground">{label}</dt>
      <dd className="font-semibold">{value}</dd>
    </div>
  );
}
