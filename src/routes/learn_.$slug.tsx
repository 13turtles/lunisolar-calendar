import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ARTICLES, getArticle, type Article } from "@/lib/articles";
import { SITE_URL } from "@/lib/date-param";
import { SECTIONS } from "@/lib/sections";
import { ARTICLE_FAQ } from "@/lib/article-faq";
import { ARTICLE_SEO, TITLE_SUFFIX } from "@/lib/article-seo";
import { readingMinutes, wordTotal } from "@/lib/article-utils";
import { readingTime, relatedArticles } from "@/lib/article-utils";

const ORG = {
  "@type": "Organization",
  name: "Xuan Kong Feng Shui Almanac",
  url: `${SITE_URL}/`,
};

export const Route = createFileRoute("/learn_/$slug")({
  loader: ({ params }) => {
    const article = getArticle(params.slug);
    if (!article) throw notFound();
    return { article };
  },

  head: ({ loaderData }) => {
    const article = loaderData?.article;
    if (!article) return {};
    const url = `${SITE_URL}/learn/${article.slug}/`;
    const seo = ARTICLE_SEO[article.slug]!;
    return {
      meta: [
        { title: `${seo.title}${TITLE_SUFFIX}` },
        { name: "description", content: seo.description },
        { property: "og:title", content: article.title },
        { property: "og:description", content: article.promise },
        { property: "og:url", content: url },
        { property: "og:type", content: "article" },
        { property: "article:published_time", content: seo.published },
        { property: "article:modified_time", content: seo.updated },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: `${article.cn} · ${article.title}` },
        { name: "twitter:description", content: article.promise },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: article.title,
            description: seo.description,
            datePublished: seo.published,
            dateModified: seo.updated,
            articleSection: article.category,
            url,
            inLanguage: "en",
            image: `${SITE_URL}/og-image.png`,
            wordCount: wordTotal(article),
            timeRequired: `PT${readingMinutes(article)}M`,
            author: ORG,
            publisher: ORG,
            isPartOf: {
              "@type": "CollectionPage",
              name: SECTIONS.guides.name,
              url: `${SITE_URL}/learn/`,
            },
            mainEntityOfPage: { "@type": "WebPage", "@id": url },
            about: { "@type": "Thing", name: "Feng Shui" },
          }),
        },
        ...(ARTICLE_FAQ[article.slug]
          ? [
              {
                type: "application/ld+json",
                children: JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": "FAQPage",
                  mainEntity: ARTICLE_FAQ[article.slug]!.map((f) => ({
                    "@type": "Question",
                    name: f.q,
                    acceptedAnswer: { "@type": "Answer", text: f.a },
                  })),
                }),
              },
            ]
          : []),
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
              {
                "@type": "ListItem",
                position: 2,
                name: SECTIONS.guides.name,
                item: `${SITE_URL}/learn/`,
              },
              { "@type": "ListItem", position: 3, name: article.title, item: url },
            ],
          }),
        },
      ],
    };
  },

  component: ArticlePage,
});

const FIND_A_DATE = {
  to: "/calendar/",
  title: "Find a good date in the calendar",
  text: "See every day's officer, pillar and rating for the month, then open a day for its best hours.",
} as const;

/** The tool each topic suggests at the end of its guides. */
const TOOL_LINKS = {
  "New Year": FIND_A_DATE,
  "Date Selection": FIND_A_DATE,
  "Solar Terms": {
    to: "/calendar/",
    title: "Check the dates in the calendar",
    text: "See each day's officer, pillar and rating for the month before you plan.",
  },
  "Room Guides": {
    to: "/kua/",
    title: "Find your personal directions",
    text: "Your Kua number shows which compass directions suit your bed and desk.",
  },
  Basics: {
    to: "/flying-stars/",
    title: "See this year's flying stars",
    text: "Explore the nine sectors of the annual and monthly Lo Shu chart.",
  },
} as const;

/** New Year guides about directions in the home: they suggest the star chart, not the calendar. */
const STAR_GUIDES = new Set(["feng-shui-2027-flying-stars", "tai-sui-three-killings-2027"]);

/** Formats a YYYY-MM-DD date the same way in every time zone, so it matches the prerendered HTML. */
const longDateUtc = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

function ArticlePage() {
  const { article } = Route.useLoaderData() as { article: Article };
  const tool = TOOL_LINKS[STAR_GUIDES.has(article.slug) ? "Basics" : article.category];
  const faq = ARTICLE_FAQ[article.slug] ?? [];
  const related = relatedArticles(article, ARTICLES);
  const { updated } = ARTICLE_SEO[article.slug]!;

  return (
    <article className="space-y-8">
      <nav className="label-caps text-muted-foreground">
        <Link to="/learn/" className="hover:text-gold-ink">
          {SECTIONS.guides.name}
        </Link>
        <span className="px-2 text-gold-ink">/</span>
        <span>{article.category}</span>
      </nav>

      <header className="surface-scroll rounded-xl p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <p className="label-caps text-cinnabar-ink">{article.category}</p>
          <span className="font-display text-4xl text-gold-ink/70">{article.cn}</span>
        </div>
        <h1 className="mt-2 font-display text-4xl leading-tight">{article.title}</h1>
        <p className="mt-3 max-w-2xl text-sm text-muted-foreground">{article.intro}</p>
        <p className="mt-4 text-sm text-muted-foreground">
          {readingTime(article)} · Updated <time dateTime={updated}>{longDateUtc(updated)}</time>
        </p>
      </header>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_16rem]">
        <div className="space-y-8">
          {article.sections.map((section) => (
            <section key={section.heading} className="space-y-3">
              <h2 className="font-display text-2xl leading-tight">{section.heading}</h2>
              {section.paragraphs.map((p) => (
                <p key={p} className="text-sm leading-relaxed text-foreground/85">
                  {p}
                </p>
              ))}
              {section.list ? (
                <ul className="space-y-2 rounded-xl bg-secondary/60 p-4">
                  {section.list.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-foreground/85">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-jade-soft" />
                      {item}
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}

          <section className="surface-scroll rounded-xl p-5">
            <p className="label-caps text-gold-ink">In one line</p>
            <p className="mt-2 font-display text-xl leading-snug">{article.takeaway}</p>
          </section>

          {faq.length > 0 ? (
            <section className="space-y-3">
              <h2 className="font-display text-2xl leading-tight">Common questions</h2>
              <dl className="space-y-4">
                {faq.map((f) => (
                  <div key={f.q}>
                    <dt className="text-sm font-semibold">{f.q}</dt>
                    <dd className="mt-1 text-sm leading-relaxed text-foreground/85">{f.a}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ) : null}

          <section aria-label="Try it" className="rounded-xl border border-gold/40 bg-gold/5 p-5">
            <p className="label-caps text-gold-ink">Try it</p>
            <Link
              to={tool.to}
              className="mt-2 block font-display text-xl leading-snug hover:underline"
            >
              {tool.title} →
            </Link>
            <p className="mt-1 text-sm text-muted-foreground">{tool.text}</p>
          </section>

          {related.length > 0 ? (
            <section aria-labelledby="related-heading" className="space-y-3">
              <h2 id="related-heading" className="font-display text-2xl leading-tight">
                Related guides
              </h2>
              <ul className="grid gap-3 sm:grid-cols-3">
                {related.map((r) => (
                  <li key={r.slug} className="surface-scroll rounded-xl p-4">
                    <p className="label-caps text-cinnabar-ink">{r.category}</p>
                    <Link
                      to="/learn/$slug/"
                      params={{ slug: r.slug }}
                      className="mt-1 block font-display text-lg leading-snug hover:text-gold-ink"
                    >
                      {r.title}
                    </Link>
                    <p className="mt-1 text-sm text-muted-foreground">{readingTime(r)}</p>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>

        <aside className="space-y-6">
          <div className="surface-scroll rounded-xl p-5">
            <p className="label-caps text-gold-ink">Key points</p>
            <ul className="mt-3 space-y-2">
              {article.points.map((p) => (
                <li key={p} className="flex items-start gap-2 text-sm text-foreground/80">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-cinnabar" />
                  {p}
                </li>
              ))}
            </ul>
          </div>

          <Link
            to="/learn/"
            className="block rounded-xl border border-border px-4 py-3 text-center text-sm font-semibold hover:border-gold/60"
          >
            ← All guides
          </Link>
        </aside>
      </div>
    </article>
  );
}
