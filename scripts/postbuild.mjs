// GitHub Pages serves static files only. The SPA shell becomes index.html, and a
// copy as 404.html makes deep links (e.g. /today?date=...) load the app instead of a 404.
import { copyFileSync, existsSync, readFileSync, writeFileSync } from "node:fs";

const dir = "dist/client";
const shell = `${dir}/_shell.html`;
if (!existsSync(shell)) throw new Error(`${shell} not found — did the build succeed?`);
copyFileSync(shell, `${dir}/index.html`);
copyFileSync(shell, `${dir}/404.html`);
writeFileSync(`${dir}/.nojekyll`, "");
console.log("postbuild: wrote index.html, 404.html, .nojekyll");

// robots.txt and sitemap.xml need absolute URLs: fill in the real site address.
const siteUrl = (
  process.env.VITE_SITE_URL ?? "https://13turtles.github.io/lunisolar-calendar"
).replace(/\/$/, "");
for (const file of ["robots.txt", "sitemap.xml"]) {
  const path = `${dir}/${file}`;
  writeFileSync(path, readFileSync(path, "utf8").replaceAll("__SITE_URL__", siteUrl));
}
console.log(`postbuild: site URL set to ${siteUrl}`);

// Service worker: list the files to precache (app shell + build assets, latin fonts only)
// and stamp a build id so every deploy gets a fresh cache.
import { createHash } from "node:crypto";
import { readdirSync } from "node:fs";

const precache = [
  "index.html",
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
const build = createHash("sha1").update(precache.join("\n")).digest("hex").slice(0, 10);
const swPath = `${dir}/sw.js`;
writeFileSync(
  swPath,
  readFileSync(swPath, "utf8")
    .replace("__PRECACHE__", JSON.stringify(precache))
    .replace("__BUILD__", build),
);
console.log(`postbuild: service worker ${build}, ${precache.length} files precached`);
