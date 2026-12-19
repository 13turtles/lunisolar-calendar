# Xuan Kong Feng Shui Almanac

A static website: daily Tong Shu almanac readings, an auspicious-day calendar, Kua number calculator,
flying-star charts and a small knowledge hub. No accounts, no backend — everything is calculated in the browser.

Built with TanStack Start (SPA mode), React, TypeScript and Tailwind CSS. Hosted on GitHub Pages.

## Develop

Requires Node.js 20+.

```sh
npm install
npm run dev        # http://localhost:3000
npm run lint
npm test            # calendar-maths unit tests (Vitest)
npm run build      # static site in dist/client
```

## Deploy

Pushing to `main` builds and publishes the site via `.github/workflows/deploy.yml`
(Settings → Pages → Source must be **GitHub Actions**).

The workflow sets two build variables automatically:

- `BASE_PATH` — `/<repo-name>/` (GitHub Pages project sites live in a sub-folder)
- `VITE_SITE_URL` — public URL, used for canonical links, `sitemap.xml` and `robots.txt`

Using a custom domain? Set `BASE_PATH: /` and `VITE_SITE_URL: https://your-domain` in the workflow.

## Project notes

- Pages render client-side only; the build prerenders just the layout shell (`index.html`, copied to `404.html` for deep links).
- "Today" comes from the visitor's local date (`src/hooks/use-today.ts`) and rolls over at midnight.
- Icons and the share image are generated from `public/favicon.svg` and `scripts/assets/*.svg` by `scripts/generate-icons.mjs` (needs `sharp` and `to-ico`, see the header of that file).
- Solar terms are computed from the Sun's longitude (`src/lib/solar.ts`, Meeus' algorithms) and drive the
  year pillar, month pillar and term labels. Dates are in China Standard Time. Tested against an independent
  published table (chinesezodiac.com, CC BY 4.0): about 99.7% of 1930–2099 term dates match; the rest fall
  within ~10 minutes of midnight. Year/month pillars switch on the term's date, not at the exact hour.
