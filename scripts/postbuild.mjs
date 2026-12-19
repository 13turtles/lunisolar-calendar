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
  process.env.VITE_SITE_URL ?? "https://YOUR-USERNAME.github.io/lunisolar-calendar"
).replace(/\/$/, "");
for (const file of ["robots.txt", "sitemap.xml"]) {
  const path = `${dir}/${file}`;
  writeFileSync(path, readFileSync(path, "utf8").replaceAll("__SITE_URL__", siteUrl));
}
console.log(`postbuild: site URL set to ${siteUrl}`);
