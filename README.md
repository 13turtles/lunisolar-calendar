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
npm run build      # static site in dist/client
```

## Deploy

Pushing to `main` builds and publishes the site via `.github/workflows/deploy.yml`
(Settings → Pages → Source must be **GitHub Actions**).

The workflow sets two build variables automatically:

- `BASE_PATH` — `/<repo-name>/` (GitHub Pages project sites live in a sub-folder)
- `VITE_SITE_URL` — public URL, used for canonical links, `sitemap.xml` and `robots.txt`

Using a custom domain? Set `BASE_PATH: /` and `VITE_SITE_URL: https://your-domain` in the workflow.
