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
import { InfoSection, LiveContent } from "@/components/page-info";
import { useToday } from "@/hooks/use-today";
import { SITE_URL } from "@/lib/date-param";
import { currentSolarTerm, readDay } from "@/lib/fengshui";
import { pillarCn, solarYear } from "@/lib/lunar";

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
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Today's almanac", url: `${URL}today/` },
            {
              "@type": "ListItem",
              position: 2,
              name: "Interactive calendar",
              url: `${URL}calendar/`,
            },
            { "@type": "ListItem", position: 3, name: "Kua calculator", url: `${URL}kua/` },
            { "@type": "ListItem", position: 4, name: "Flying stars", url: `${URL}flying-stars/` },
            {
              "@type": "ListItem",
              position: 5,
              name: "Practices & knowledge",
              url: `${URL}learn/`,
            },
          ],
        }),
      },
    ],
  }),
  component: Home,
});

const RANK_TONE = {
  auspicious: "text-jade-soft",
  neutral: "text-gold-ink",
  caution: "text-cinnabar-ink",
} as const;

const SECTIONS = [
  {
    to: "/today/",
    icon: Sun,
    title: "Today's Almanac",
    cn: "今日通書",
    copy: "The full Tong Shu reading for today — pillar, officer, hourly timing and remedies.",
  },
  {
    to: "/calendar/",
    icon: CalendarDays,
    title: "Interactive Calendar",
    cn: "通書曆",
    copy: "Scan the month for auspicious, neutral and caution days before you commit to a date.",
  },
  {
    to: "/kua/",
    icon: Compass,
    title: "Kua Calculator",
    cn: "本命卦",
    copy: "Your personal number, trigram group and eight compass directions from your birth year.",
  },
  {
    to: "/flying-stars/",
    icon: Grid3x3,
    title: "Flying Stars",
    cn: "玄空飛星",
    copy: "Annual and monthly Lo Shu charts showing which sector of your home needs attention.",
  },
  {
    to: "/learn/",
    icon: GraduationCap,
    title: "Practices & Knowledge",
    cn: "學習",
    copy: "Foundations, room-by-room placement guides and the rhythm of the 24 solar terms.",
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

      <section>
        <p className="label-caps text-gold-ink">Explore · 探索</p>
        <h2 className="font-display text-3xl leading-tight">Everything in the almanac</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SECTIONS.map((s) => (
            <Link
              key={s.to}
              to={s.to}
              className="surface-scroll group flex flex-col gap-3 rounded-xl p-5 transition-colors hover:border-gold/60"
            >
              <span className="flex items-center gap-2.5">
                <s.icon className="h-5 w-5 shrink-0 text-cinnabar-ink" />
                <span className="font-display text-xl leading-none">{s.title}</span>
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
            <p className="mt-1.5 text-sm text-primary-foreground/80">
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
          guides={["twelve-day-officers-guide", "feng-shui-month-vs-lunar-month"]}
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
        <Stat label="Lunar" value={`${r.lunar.monthLabel} ${r.lunar.dayLabel}`} />
        <Stat label="Day pillar" value={`${r.pillarLabel} (${r.pillarCn})`} />
        <Stat label="Zodiac" value={`${r.zodiac} · clashes ${r.clash}`} />
        <Stat label="Solar term" value={`${term.cn} ${term.name}`} />
        <Stat label="Day officer" value={`${r.officer.cn} ${r.officer.name}`} />
        <Stat label={`Year ${year}`} value={pillarCn(r.year)} />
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
