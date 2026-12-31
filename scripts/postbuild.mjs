// GitHub Pages serves static files only. The build prerenders every static page (one HTML file
// each, with its own meta tags). The SPA shell is copied to 404.html so other deep links, such as
// /today?date=..., load the app instead of a 404 page.
import {
  copyFileSync,
  existsSync,
  readFileSync,
  readdirSync,
  statSync,
  writeFileSync,
} from "node:fs";

const dir = "dist/client";
const shell = `${dir}/_shell.html`;
if (!existsSync(shell)) throw new Error(`${shell} not found — did the build succeed?`);
copyFileSync(shell, `${dir}/404.html`);
if (!existsSync(`${dir}/index.html`)) throw new Error("the home page was not prerendered");
writeFileSync(`${dir}/.nojekyll`, "");
console.log("postbuild: wrote 404.html, .nojekyll");

// robots.txt and sitemap.xml need absolute URLs: fill in the real site address.
const siteUrl = (
  process.env.VITE_SITE_URL ?? "https://13turtles.github.io/lunisolar-calendar"
).replace(/\/$/, "");
// sitemap.xml is generated from the prerendered pages, so it can never drift from the real routes.
function pagePaths(folder = "") {
  const found = [];
  for (const name of readdirSync(`${dir}/${folder}`)) {
    const rel = folder ? `${folder}/${name}` : name;
    if (name === "assets" || !statSync(`${dir}/${rel}`).isDirectory()) continue;
    if (existsSync(`${dir}/${rel}/index.html`)) found.push(rel);
    found.push(...pagePaths(rel));
  }
  return found;
}
const buildDate = new Date().toISOString().slice(0, 10);
const SITEMAP_META = {
  "": { changefreq: "daily", priority: "1.0", lastmod: buildDate },
  today: { changefreq: "daily", priority: "0.9", lastmod: buildDate },
  calendar: { changefreq: "daily", priority: "0.8", lastmod: buildDate },
  kua: { changefreq: "monthly", priority: "0.7" },
  "flying-stars": { changefreq: "monthly", priority: "0.7" },
  learn: { changefreq: "monthly", priority: "0.6" },
  about: { changefreq: "yearly", priority: "0.4" },
};
const paths = ["", ...pagePaths().sort()];
const urls = paths.map((path) => {
  const m = SITEMAP_META[path] ?? { changefreq: "yearly", priority: "0.6" };
  // Guides carry their own "last updated" date; it is read back from the built page.
  const updated = path.startsWith("learn/")
    ? readFileSync(`${dir}/${path}/index.html`, "utf8").match(/"dateModified":"([\d-]+)"/)?.[1]
    : m.lastmod;
  const lastmod = updated ? `<lastmod>${updated}</lastmod>` : "";
  return `  <url><loc>${siteUrl}/${path ? `${path}/` : ""}</loc>${lastmod}<changefreq>${m.changefreq}</changefreq><priority>${m.priority}</priority></url>`;
});
writeFileSync(
  `${dir}/sitemap.xml`,
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`,
);

// llms.txt: a plain-text overview for AI tools, built from each page's own title and description.
const decode = (t) =>
  t
    .replaceAll("&amp;", "&")
    .replaceAll("&#x27;", "'")
    .replaceAll("&quot;", '"')
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">");
const pageInfo = (path) => {
  const html = readFileSync(`${dir}/${path ? `${path}/` : ""}index.html`, "utf8");
  const title = decode(html.match(/<title>(.*?)<\/title>/s)?.[1] ?? path);
  const description = decode(html.match(/<meta name="description" content="(.*?)"/s)?.[1] ?? "");
  const url = `${siteUrl}/${path ? `${path}/` : ""}`;
  return `- [${title}](${url})${description ? `: ${description}` : ""}`;
};
const main = paths.filter((p) => !p.startsWith("learn/"));
const guides = paths.filter((p) => p.startsWith("learn/"));
writeFileSync(
  `${dir}/llms.txt`,
  `# Xuan Kong: Chinese Almanac & Feng Shui Companion

> A free, static website with a Chinese almanac (Tong Shu) for any date from 1901 to 2100, a monthly auspicious-day calendar, a Kua number calculator, Flying Star charts and practice guides. Everything is calculated in the browser; there are no accounts. Content is for cultural and educational use and may contain errors.

## Pages

${main.map(pageInfo).join("\n")}

## Practice guides

${guides.map(pageInfo).join("\n")}
`,
);

const robots = `${dir}/robots.txt`;
writeFileSync(robots, readFileSync(robots, "utf8").replaceAll("__SITE_URL__", siteUrl));
console.log(
  `postbuild: site URL set to ${siteUrl}, sitemap and llms.txt with ${paths.length} URLs`,
);

// Service worker: list the files to precache (app shell + build assets, latin fonts only)
// and stamp a build id so every deploy gets a fresh cache.
import { createHash } from "node:crypto";

const precache = [
  "404.html",
  // Every prerendered page, so a reload or a direct visit gets that page's own HTML offline too.
  ...paths.map((path) => (path ? `${path}/index.html` : "index.html")),
  "manifest.webmanifest",
  "favicon.svg",
  "favicon.ico",
  "icon-192.png",
  "icon-512.png",
  "apple-touch-icon.png",
  ...readdirSync(`${dir}/assets`)
    .filter((f) => !/\.woff2$/.test(f) || /-latin(-ext)?-wght-normal-/.test(f))
    .filter((f) => !/\.(woff|ttf)$/.test(f))
    .sort()
    .map((f) => `assets/${f}`),
];
// The cache name depends on file contents, so any change to any page starts a fresh cache.
const hash = createHash("sha1");
for (const file of precache) hash.update(file).update(readFileSync(`${dir}/${file}`));
const build = hash.digest("hex").slice(0, 10);
const swPath = `${dir}/sw.js`;
writeFileSync(
  swPath,
  readFileSync(swPath, "utf8")
    .replace("const PRECACHE = __PRECACHE__;", `const PRECACHE = ${JSON.stringify(precache)};`)
    .replace("xuan-kong-__BUILD__", `xuan-kong-${build}`),
);
console.log(`postbuild: service worker ${build}, ${precache.length} files precached`);
