# Xuan Kong Feng Shui Almanac 玄空

A free, static website for the Chinese almanac and classical Feng Shui: today's Tong Shu reading, an
auspicious-day calendar, personal Kua directions, Xuan Kong flying stars and a library of practice guides.

**Live site:** https://13turtles.github.io/lunisolar-calendar/

No accounts, no tracking, no backend. Every calculation runs in your browser.

## What's inside

| Page                             | What it does                                                                                                                                                                                                                                                                          |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Home** `/`                     | A snapshot of today: lunar date, day pillar, zodiac clash, solar term, day officer.                                                                                                                                                                                                   |
| **Today's Almanac** `/today`     | Full daily reading for any date: pillar, officer, auspicious and inauspicious activities, best hours, hour-by-hour timing, daily flying star and a remedy checklist. Shareable via `?date=YYYY-MM-DD`.                                                                                |
| **Calendar** `/calendar`         | A month grid with lunar dates, day officers and auspicious / neutral / caution markers.                                                                                                                                                                                               |
| **Kua Calculator** `/kua`        | Your Kua number, East/West group and eight personal directions from birth year and gender.                                                                                                                                                                                            |
| **Flying Stars** `/flying-stars` | Lo Shu charts for this year, next year and this month, with an explorer for each of the nine sectors.                                                                                                                                                                                 |
| **About** `/about`               | How each part is calculated, what it cannot tell you and where schools disagree.                                                                                                                                                                                                      |
| **Guides** `/learn`              | 44 practice guides, each with a short FAQ: Lunar New Year 2027, the five elements, the Bagua map, chi flow, flying stars, room-by-room placement, choosing a date and the rhythm of the 24 solar terms. The library has search, computed reading times and related-guide suggestions. |

Also: three colour palettes, each with a light and a dark theme (no flash on load), a responsive layout with mobile bottom navigation, offline
support after the first visit, and an installable web manifest. Keyboard and screen-reader friendly: skip link,
labelled calendar days, announced page changes and WCAG AA text contrast.

## How the calculations work

All of the maths lives in `src/lib` and is covered by unit tests.

- **Lunar calendar** (`lunar.ts`) — a lookup table for 1900–2100, validated against astronomically
  computed new moons for every lunar month from 1901 to 2099.
- **Solar terms** (`solar.ts`) — the 24 terms are computed from the Sun's apparent longitude (Jean Meeus,
  _Astronomical Algorithms_) in China Standard Time. They set the year pillar (which changes at Li Chun, not
  on 1 January), the month pillar and the current-term label. Checked against an independent published
  table: about 99.7% of term dates for 1930–2099 match exactly, and the rest fall within roughly ten minutes
  of midnight.
- **Pillars** (`lunar.ts`) — year, month and day stems and branches (Ganzhi).
- **Day officers, hourly timing, flying stars, Kua numbers** (`fengshui.ts`) — Tong Shu day-officer system,
  Xuan Kong flying stars, and the Eight Mansions (Ba Zhai) Kua formula. The Kua directions are tested against the
  classical trigram rule, and the Kua numbers against a published table for 1929–2048.
- **Daily flying star** — the solstice method: an ascending run from the Jia-Zi day nearest the winter
  solstice, a descending run from the one nearest the summer solstice. Other schools differ.

### Known limitations

- Pillars switch on the _date_ of a solar term, not at its exact hour. On a term day, the hours before the
  term may belong to the previous month or year in a traditional almanac.
- Dates before 1929 use modern China Standard Time, not historical local time.
- Different Feng Shui schools disagree on some details (notably the daily flying star). This site follows
  one common tradition and says so; it is not the only valid one.
- Content is for cultural and educational use, not professional, medical or financial advice.

## Tech stack

- [TanStack Start](https://tanstack.com/start) and TanStack Router, run as a static single-page app
- React 19 and TypeScript (strict)
- Tailwind CSS 4, Radix UI (dialog), Lucide icons
- Vite 8 and Vitest
- GitHub Actions and GitHub Pages

## Getting started

Requires Node.js 22 (see `.nvmrc`; 20+ works).

```sh
npm install
npm run dev        # dev server with hot reload (http://localhost:5173)
npm test           # unit tests for the calendar maths
npm run lint       # ESLint + Prettier check
npm run build && npm run check:build   # build, then verify pages, metadata, sitemap and service worker
npm run build      # static site in dist/client
npm run preview    # serve the production build locally
```

To preview the build under the same sub-path as GitHub Pages:

```sh
BASE_PATH=/lunisolar-calendar/ npm run build
BASE_PATH=/lunisolar-calendar/ npm run preview
```

## Project structure

```
src/
  routes/        one file per page (file-based routing); __root.tsx is the shell
  components/    calendar, flying-star grid, Kua calculator, header and more
  hooks/         use-today: the visitor's local date, updates at midnight
  lib/
    lunar.ts       lunar calendar, pillars
    solar.ts       solar terms from the Sun's longitude
    fengshui.ts    day officers, flying stars, Kua, hourly readings
    articles*.ts   the guides
    sections.ts    the names of the main sections, used by every menu
    theme.ts       the colour palettes (their colours are in styles.css)
    *.test.ts      unit tests
public/          icons, manifest, share image, robots.txt, service worker, Search Console file
                 (sitemap.xml and llms.txt are generated at build time)
scripts/         postbuild.mjs (Pages fixes), preview.mjs, generate-icons.mjs, icon sources
.github/         deploy and CI workflows, Dependabot
```

## Deployment

Pushes to `main` run lint, type-check, tests and build, then publish to GitHub Pages through
`.github/workflows/deploy.yml`. Pull requests run the same checks (`ci.yml`). In the repository settings,
Pages → Source must be **GitHub Actions**.

The workflow sets two build variables:

- `BASE_PATH` — `/<repo-name>/`, because project sites are served from a sub-folder.
- `VITE_SITE_URL` — the public URL, used for canonical links, `sitemap.xml` and `robots.txt`.

For a custom domain, set `BASE_PATH: /` and `VITE_SITE_URL: https://your-domain` in the workflow.

### How a static host serves this app

The build prerenders every static page (home, Today, Calendar, Kua, Flying Stars, Guides, About and each guide) to its
own `…/index.html`, so each has its own title, description, canonical link and share tags in the HTML that
search engines and link previews read, along with the page's text. Anything that depends on today's date or on
saved data goes inside `<LiveContent>` (`src/components/page-info.tsx`) and renders in the browser only, because
the HTML is built once per deploy. The list of pages is in `vite.config.ts`; add a new route there too. `scripts/postbuild.mjs` also copies the app shell to
`404.html`, so a link such as `/today?date=2026-02-17` still loads the app, and generates `sitemap.xml` from
the prerendered pages. Links use a trailing slash (`/today/`), which is the address GitHub Pages serves without
a redirect. `/today/` and `/calendar/` answer every `?date=` from one HTML file, so their canonical link never
includes the date.

## Search and AI crawlers

- `robots.txt` allows search engines and link-preview bots and asks AI model-training crawlers (GPTBot,
  ClaudeBot, CCBot and others) not to fetch the site. It is a request, not enforcement.
- `llms.txt` is generated from each page's own title and description.
- Every page is prerendered with its text. Guides also carry Article, FAQ and Breadcrumb structured data.
- Each guide's search title, description and dates live in `src/lib/article-seo.ts`. Change `updated` when you
  change a guide's content; it is shown on the page and used in `sitemap.xml`. Tests check the lengths (title
  60 characters, description 160).
- Each guide's FAQ lives in `src/lib/article-faq.ts`; a test fails if a guide has fewer than three entries.

### Yearly update

Six guides, the home page banner (`src/components/new-year-banner.tsx`) and the solar-term guide are about 2027. Each autumn, write the next year's versions; `articles-new-year.test.ts` shows how their dates are checked
against the almanac.

The banner follows the date by itself (`src/lib/new-year.ts`): a countdown, the festival days, the rest of the
year, and hidden from 26 January 2028.

## Offline support

`public/sw.js` is a small service worker, registered only in production builds. `scripts/postbuild.mjs`
stamps it with the list of build files and a build id, so each deploy gets a fresh cache and old caches are
deleted. After the first visit, the app shell and all pages work without a connection. To reset it while
testing, unregister it under DevTools → Application → Service Workers.

## Regenerating icons

The favicon, touch icons, PWA icons and the share image are generated from SVG sources
(`public/favicon.svg`, `scripts/assets/*.svg`):

```sh
npm i --no-save sharp to-ico
node scripts/generate-icons.mjs
```

## Contributing

Issues and pull requests are welcome. Please run `npm run lint`, `npx tsc --noEmit`, `npm test` and `npm run build && npm run check:build` first.
Changes to the calendar maths should come with a test that cites an independent source.

## Acknowledgements

- Solar-term calculation follows Jean Meeus, _Astronomical Algorithms_.
- Solar-term times were cross-checked against open data from
  [chinesezodiac.com](https://chinesezodiac.com/data/chinese-calendar) (CC BY 4.0). No data from it is
  included in this repository.
- Fonts: Cormorant Garamond and Manrope, self-hosted through [Fontsource](https://fontsource.org) (SIL Open Font License).

## License

[MIT](LICENSE) © 2026 13turtles.

The guides and site copy are part of the repository and covered by the same license. The software and
its calculations are provided as is, with no guarantee of accuracy (see the disclaimer in the site footer).
