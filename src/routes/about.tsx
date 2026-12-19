import { createFileRoute, Link } from "@tanstack/react-router";
import { SITE_URL } from "@/lib/date-param";

const URL = `${SITE_URL}/about/`;
const REPO = "https://github.com/13turtles/lunisolar-calendar";
const TITLE = "About & Method — How the Almanac Is Calculated";
const DESC =
  "How Xuan Kong calculates lunar dates, the 24 solar terms, day pillars, day officers, flying stars and Kua numbers, what it can and cannot tell you, and where schools of Feng Shui disagree.";

const SECTIONS: { heading: string; paragraphs: string[] }[] = [
  {
    heading: "What this site is",
    paragraphs: [
      "Xuan Kong is a free reference for the Chinese almanac (Tong Shu) and classical Feng Shui. It shows the almanac reading for any date from 1901 to 2100, a monthly auspicious-day calendar, flying star charts and Kua number directions, with short guides to the ideas behind them.",
      "Everything is calculated in your browser. There are no accounts, nothing you enter is sent anywhere, and the only things saved on your device are your colour theme and the remedy checklist ticks.",
    ],
  },
  {
    heading: "How each part is calculated",
    paragraphs: [
      "Lunar dates come from a compact table of lunar month lengths and leap months for 1900 to 2100. The tests check that every lunar month begins on the astronomical new moon in China time between 1901 and 2099.",
      "The 24 solar terms are computed from the Sun's position using the algorithms in Jean Meeus, Astronomical Algorithms, with dates given in China Standard Time. Compared with a published table for 1930 to 2099, about 99.7% of the term dates match, and the rest differ by a single day when a term falls close to midnight.",
      "Day and year pillars (the stem and branch pairs) follow the standard 60-day and 60-year cycles. The month pillar changes on the solar terms, not on the lunar new moon, and the year changes at Li Chun, the start of spring in early February.",
      "The day officer (the twelve officers from Establish to Close) comes from the classical rule that links the officer to the day's branch and the current solar month. The good and bad activities listed for each officer are summaries of common almanac wording.",
      "Flying stars use the standard nine-palace Lo Shu order. Annual and monthly charts follow the usual Xuan Kong rules. The daily star uses the solstice method, which is one of several schools, so another almanac may show a different star for the same day.",
      "The Kua number uses the common formula based on the last two digits of the birth year, with a separate rule for births before and after the year 2000, and it switches year at Li Chun.",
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
      "Where this site follows one convention, it says so in the guides. If your teacher or almanac says something different, that is not necessarily an error on either side.",
    ],
  },
];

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
          {s.paragraphs.map((p) => (
            <p key={p} className="text-sm leading-relaxed text-foreground/85">
              {p}
            </p>
          ))}
        </section>
      ))}

      <section className="surface-scroll space-y-3 rounded-xl p-5">
        <h2 className="font-display text-2xl leading-tight">Source code and corrections</h2>
        <p className="text-sm leading-relaxed text-foreground/85">
          The code is open source under the MIT licence. If you spot a wrong date or a mistake in a
          guide, please open an issue on{" "}
          <a className="font-semibold text-gold-ink underline" href={REPO}>
            GitHub
          </a>
          .
        </p>
        <p className="text-sm text-muted-foreground">
          Next: read the{" "}
          <Link to="/learn" className="font-semibold text-gold-ink underline">
            practice guides
          </Link>{" "}
          or try{" "}
          <Link to="/today" className="font-semibold text-gold-ink underline">
            today's reading
          </Link>
          .
        </p>
      </section>
    </article>
  );
}
