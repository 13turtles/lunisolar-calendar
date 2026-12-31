// Checks the built site (dist/client) for the things search engines, link previews and the
// service worker depend on. Run after `npm run build`; exits with an error if anything is wrong.
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";

const dir = process.argv[2] ?? "dist/client";
const siteUrl = (
  process.env.VITE_SITE_URL ?? "https://13turtles.github.io/lunisolar-calendar"
).replace(/\/$/, "");

const problems = [];
const fail = (message) => problems.push(message);
const read = (file) => readFileSync(`${dir}/${file}`, "utf8");

// --- required files ---------------------------------------------------------------------------
for (const file of [
  "index.html",
  "404.html",
  "robots.txt",
  "sitemap.xml",
  "llms.txt",
  "sw.js",
  "manifest.webmanifest",
  "og-image.png",
  "favicon.svg",
]) {
  if (!existsSync(`${dir}/${file}`)) fail(`missing file: ${file}`);
}
if (problems.length) finish();

// --- pages that were built --------------------------------------------------------------------
function builtPages(folder = "") {
  const found = folder === "" ? [""] : [];
  for (const name of readdirSync(`${dir}/${folder}`)) {
    const rel = folder ? `${folder}/${name}` : name;
    if (name === "assets" || !statSync(`${dir}/${rel}`).isDirectory()) continue;
    if (existsSync(`${dir}/${rel}/index.html`)) found.push(rel);
    found.push(...builtPages(rel));
  }
  return found;
}
const pages = builtPages();
if (pages.length < 10) fail(`only ${pages.length} pages were built`);

const urlOf = (page) => `${siteUrl}/${page ? `${page}/` : ""}`;

// --- sitemap matches the built pages ----------------------------------------------------------
const sitemapUrls = [...read("sitemap.xml").matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
if (new Set(sitemapUrls).size !== sitemapUrls.length) fail("sitemap.xml has duplicate URLs");
for (const url of sitemapUrls) {
  if (!url.endsWith("/")) fail(`sitemap URL without trailing slash: ${url}`);
}
for (const page of pages) {
  if (!sitemapUrls.includes(urlOf(page))) fail(`page missing from sitemap.xml: /${page}`);
}
for (const url of sitemapUrls) {
  if (!pages.some((page) => urlOf(page) === url)) fail(`sitemap URL has no built page: ${url}`);
}

// --- every page has its own metadata ----------------------------------------------------------
const titles = new Map();
const descriptions = new Map();
const unescape = (text) =>
  text
    .replaceAll("&amp;", "&")
    .replaceAll("&#x27;", "'")
    .replaceAll("&quot;", '"')
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">");
for (const page of pages) {
  const html = read(`${page ? `${page}/` : ""}index.html`);
  const where = `/${page}`;
  const url = urlOf(page);

  const title = html.match(/<title>(.*?)<\/title>/s)?.[1];
  if (!title?.trim()) fail(`${where}: empty or missing <title>`);
  else {
    const t = unescape(title);
    if (titles.has(t)) fail(`${where}: same <title> as /${titles.get(t)}`);
    titles.set(t, page);
    if (t.length > 60) fail(`${where}: <title> longer than 60 characters (${t.length})`);
  }

  const description = html.match(/<meta name="description" content="(.*?)"/s)?.[1];
  if (!description || description.length < 50) fail(`${where}: description missing or too short`);
  else {
    const d = unescape(description);
    if (d.length > 160) fail(`${where}: description longer than 160 characters (${d.length})`);
    if (descriptions.has(d)) fail(`${where}: same description as /${descriptions.get(d)}`);
    descriptions.set(d, page);
  }

  const canonical = html.match(/<link rel="canonical" href="(.*?)"/)?.[1];
  if (canonical !== url) fail(`${where}: canonical is ${canonical ?? "missing"}, expected ${url}`);
  const ogUrl = html.match(/<meta property="og:url" content="(.*?)"/)?.[1];
  if (ogUrl !== url) fail(`${where}: og:url is ${ogUrl ?? "missing"}, expected ${url}`);
  if (!/<meta property="og:title"/.test(html)) fail(`${where}: og:title missing`);
  if (!/<meta property="og:image" content="https?:\/\//.test(html)) {
    fail(`${where}: og:image missing or not an absolute URL`);
  }

  for (const block of html.matchAll(
    /<script type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs,
  )) {
    try {
      JSON.parse(block[1]);
      for (const [link] of block[1].matchAll(/https?:\/\/[^"\s]+/g)) {
        if (link.startsWith(`${siteUrl}/`) && !link.endsWith(".png") && !sitemapUrls.includes(link))
          fail(`${where}: structured data links to ${link}, which is not in sitemap.xml`);
      }
    } catch {
      fail(`${where}: structured data is not valid JSON`);
    }
  }

  if (/__SITE_URL__|__PRECACHE__|__BUILD__/.test(html)) fail(`${where}: unreplaced placeholder`);
  if (/fonts\.googleapis\.com|fonts\.gstatic\.com/.test(html)) fail(`${where}: loads Google Fonts`);

  const main = html.match(/<main[^>]*>(.*?)<\/main>/s)?.[1] ?? "";
  const text = main
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (text.length < 500) fail(`${where}: page text missing from prerendered HTML`);
  if ((main.match(/<h1[ >]/g) ?? []).length !== 1) fail(`${where}: needs exactly one <h1>`);
  // GitHub Pages redirects page links without a trailing slash.
  for (const [, href] of main.matchAll(/<a [^>]*?href="(\/[^"#?]*)/g)) {
    if (!href.endsWith("/")) fail(`${where}: internal link without trailing slash: ${href}`);
  }
  if (page.startsWith("learn/") && !/"dateModified":"\d{4}-\d\d-\d\d"/.test(html)) {
    fail(`${where}: guide has no dateModified`);
  }
}

// --- generated text files ---------------------------------------------------------------------
for (const file of ["robots.txt", "sitemap.xml", "llms.txt", "sw.js"]) {
  if (/__SITE_URL__|__PRECACHE__|__BUILD__/.test(read(file)))
    fail(`${file}: unreplaced placeholder`);
}
if (!read("robots.txt").includes(`Sitemap: ${siteUrl}/sitemap.xml`)) {
  fail("robots.txt: Sitemap line missing or wrong");
}
if (!/User-agent: GPTBot\s+Disallow: \//.test(read("robots.txt"))) {
  fail("robots.txt: AI crawler rules missing");
}
const llms = read("llms.txt");
for (const page of pages) {
  if (!llms.includes(`(${urlOf(page)})`)) fail(`llms.txt: missing /${page}`);
}

// --- service worker precache lists only files that exist --------------------------------------
const precache = JSON.parse(read("sw.js").match(/const PRECACHE = (\[.*?\]);/s)?.[1] ?? "[]");
if (precache.length < 5) fail("sw.js: precache list is empty");
for (const file of precache) {
  if (!existsSync(`${dir}/${file}`)) fail(`sw.js: precaches a missing file: ${file}`);
}
for (const page of pages) {
  const file = page ? `${page}/index.html` : "index.html";
  if (!precache.includes(file)) fail(`sw.js: page not precached: ${file}`);
}

finish();

function finish() {
  if (problems.length) {
    console.error(`check-build: ${problems.length} problem(s) found in ${dir}`);
    for (const p of problems) console.error(`  - ${p}`);
    process.exit(1);
  }
  console.log(`check-build: OK (${pages.length} pages, ${sitemapUrls.length} sitemap URLs)`);
}
