import { createFileRoute, Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { SITE_URL } from "@/lib/date-param";
import { REPO_URL, ISSUES_URL } from "@/lib/links";
import { SECTIONS as SITE } from "@/lib/sections";

const URL = `${SITE_URL}/about/`;
const TITLE = "About & Method — How the Almanac Is Calculated";
const DESC =
  "How this Chinese almanac calculates lunar dates, solar terms, day officers, flying stars and Kua numbers, its limits, and where Feng Shui schools disagree.";

const linkCls = "font-semibold text-gold-ink underline";

function Guide({ slug, children }: { slug: string; children: ReactNode }) {
  return (
    <Link to="/learn/$slug/" params={{ slug }} className={linkCls}>
      {children}
    </Link>
  );
}

const SECTIONS: { heading: string; paragraphs: ReactNode[] }[] = [
  {
    heading: "What this site is",
    paragraphs: [
      <>
        Xuan Kong is a free reference for the Chinese almanac (Tong Shu) and classical Feng Shui. It
        shows the{" "}
        <Link to="/today/" className={linkCls}>
          almanac reading for any date
        </Link>{" "}
        from 1901 to 2100, a{" "}
        <Link to="/calendar/" className={linkCls}>
          monthly auspicious-day calendar
        </Link>
        ,{" "}
        <Link to="/flying-stars/" className={linkCls}>
          flying star charts
        </Link>{" "}
        and{" "}
        <Link to="/kua/" className={linkCls}>
          Kua number directions
        </Link>
        , with short{" "}
        <Link to="/learn/" className={linkCls}>
          guides
        </Link>{" "}
        to the ideas behind them.
      </>,
      "Everything is calculated in your browser. There are no accounts, nothing you enter is sent anywhere, and the only things saved on your device are your colour choices and the remedy checklist ticks.",
    ],
  },
  {
    heading: "How each part is calculated",
    paragraphs: [
      "Lunar dates come from a compact table of lunar month lengths and leap months for 1900 to 2100. The tests check that every lunar month begins on the astronomical new moon in China time between 1901 and 2099.",
      <>
        The 24 solar terms are computed from the Sun's position using the algorithms in Jean Meeus,
        Astronomical Algorithms, with dates given in China Standard Time. Compared with a published
        table for 1930 to 2099, about 99.7% of the term dates match, and the rest differ by a single
        day when a term falls close to midnight. See{" "}
        <Guide slug="feng-shui-month-vs-lunar-month">Feng Shui month vs lunar month</Guide> for why
        the solar terms, not the moon, set the year and month.
      </>,
      <>
        Day and year pillars (the stem and branch pairs) follow the standard 60-day and 60-year
        cycles. The month pillar changes on the solar terms, not on the lunar new moon, and the year
        changes at Li Chun, the start of spring in early February (see{" "}
        <Guide slug="li-chun-annual-star-reset">Li Chun: reset your annual stars</Guide>).
      </>,
      <>
        The day officer (the twelve officers from Establish to Close) comes from the classical rule
        that links the officer to the day's branch and the current solar month. The good and bad
        activities listed for each officer are summaries of common almanac wording. The{" "}
        <Guide slug="twelve-day-officers-guide">twelve day officers guide</Guide> explains each one,
        and <Guide slug="zodiac-clash-and-harmony">zodiac clash and harmony</Guide> covers clash
        days.
      </>,
      <>
        Flying stars use the standard nine-palace Lo Shu order. Annual and monthly charts follow the
        usual Xuan Kong rules. The daily star uses the solstice method, which is one of several
        schools, so another almanac may show a different star for the same day. New to the charts?
        Start with{" "}
        <Guide slug="how-to-read-a-flying-star-chart">how to read a flying star chart</Guide>.
      </>,
      <>
        The Kua number uses the common formula based on the last two digits of the birth year, with
        a separate rule for births before and after the year 2000, and it switches year at Li Chun.
        See <Guide slug="what-is-my-kua-number">what is my Kua number</Guide> for worked examples
        and <Guide slug="eight-mansions-house-sitting">Eight Mansions house sitting</Guide> for
        using the directions.
      </>,
    ],
  },
  {
    heading: "What it cannot tell you",
    paragraphs: [
      "This site gives a general reading for a date, not a personal one. A full Chinese almanac or Ba Zi reading would also use your birth hour, your own pillars and more rules than are shown here.",
      "It also does not use your location. Hour ranges are given in local clock time without correction for longitude or daylight saving.",
      "Treat every rating as a prompt for thought, not as advice. Nothing here is professional, medical or financial advice, and the calculations may contain mistakes.",
    ],
  },
  {
    heading: "Where schools of Feng Shui disagree",
    paragraphs: [
      "Feng Shui is a living tradition with many schools, and they differ on real details: how to compute the daily flying star, which activities suit which day officer, where the year changes, and how to read the eight directions for a person.",
      <>
        Where this site follows one convention, it says so in the{" "}
        <Link to="/learn/" className={linkCls}>
          guides
        </Link>
        . If your teacher or almanac says something different, that is not necessarily an error on
        either side.
      </>,
    ],
  },
];

const EXPLORE = [
  {
    to: "/today/",
    title: SITE.today.name,
    text: "Pillar, officer, best hours and remedies for any date.",
  },
  {
    to: "/calendar/",
    title: SITE.calendar.name,
    text: "A month of auspicious, neutral and caution days.",
  },
  {
    to: "/flying-stars/",
    title: SITE.stars.name,
    text: "Annual and monthly Lo Shu charts by sector.",
  },
  { to: "/kua/", title: SITE.kua.name, text: "Your Kua number and eight personal directions." },
  {
    to: "/learn/",
    title: SITE.guides.name,
    text: "Searchable guides to elements, rooms, dates and seasons.",
  },
] as const;

const START_GUIDES = [
  ["what-is-the-tong-shu", "What is the Tong Shu?"],
  ["feng-shui-glossary", "Glossary of terms"],
  ["five-elements-cycles", "The five elements and their cycles"],
  ["bagua-map-floor-plan", "Placing the Bagua map on a floor plan"],
  ["twelve-day-officers-guide", "The twelve day officers"],
  ["how-to-read-a-flying-star-chart", "How to read a flying star chart"],
  ["feng-shui-month-vs-lunar-month", "Feng Shui month vs lunar month"],
] as const;

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: "How the Xuan Kong almanac works" },
      { property: "og:description", content: DESC },
      { property: "og:url", content: URL },
      { property: "og:type", content: "website" },
      { name: "twitter:title", content: "How the Xuan Kong almanac works" },
      { name: "twitter:description", content: DESC },
    ],
    links: [{ rel: "canonical", href: URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: TITLE,
          description: DESC,
          url: URL,
          inLanguage: "en",
          isPartOf: {
            "@type": "WebSite",
            name: "Xuan Kong Feng Shui Almanac",
            url: `${SITE_URL}/`,
          },
          about: { "@type": "Thing", name: "Chinese almanac (Tong Shu) and Feng Shui calculation" },
          license: "https://opensource.org/licenses/MIT",
          codeRepository: REPO_URL,
          significantLink: EXPLORE.map((e) => `${SITE_URL}${e.to}`),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "About", item: URL },
          ],
        }),
      },
    ],
  }),

  component: AboutPage,
});

function AboutPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-8">
      <header>
        <p className="label-caps text-gold-ink">About & Method · 說明</p>
        <h1 className="font-display text-4xl leading-tight">How the almanac works</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          What is calculated, how, and where to be careful.
        </p>
      </header>

      {SECTIONS.map((s) => (
        <section key={s.heading} className="space-y-3">
          <h2 className="font-display text-2xl leading-tight">{s.heading}</h2>
          {s.paragraphs.map((p, i) => (
            <p key={i} className="text-sm leading-relaxed text-foreground/85">
              {p}
            </p>
          ))}
        </section>
      ))}

      <section className="surface-scroll space-y-3 rounded-xl p-5">
        <h2 className="font-display text-2xl leading-tight">Source code and corrections</h2>
        <p className="text-sm leading-relaxed text-foreground/85">
          If you spot a wrong date or a mistake in a guide, please{" "}
          <a className={linkCls} href={ISSUES_URL} target="_blank" rel="noreferrer">
            report the error on GitHub<span className="sr-only"> (opens in a new tab)</span>
          </a>
          . You need a free GitHub account, and reports are public. The{" "}
          <a className={linkCls} href={REPO_URL}>
            source code
          </a>{" "}
          is open under the MIT licence.
        </p>
      </section>

      <section aria-labelledby="explore-heading" className="space-y-3">
        <h2 id="explore-heading" className="font-display text-2xl leading-tight">
          Explore the almanac
        </h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {EXPLORE.map((e) => (
            <li key={e.to} className="surface-scroll rounded-xl p-4">
              <Link to={e.to} className="font-display text-lg leading-snug hover:text-gold-ink">
                {e.title} →
              </Link>
              <p className="mt-1 text-sm text-muted-foreground">{e.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="start-heading" className="space-y-3">
        <h2 id="start-heading" className="font-display text-2xl leading-tight">
          Where to start reading
        </h2>
        <ul className="space-y-2 rounded-xl bg-secondary/60 p-4">
          {START_GUIDES.map(([slug, label]) => (
            <li key={slug} className="text-sm">
              <Guide slug={slug}>{label}</Guide>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
