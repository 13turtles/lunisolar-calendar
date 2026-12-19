// GitHub Pages serves static files only. The SPA shell becomes index.html, and a
// copy as 404.html makes deep links (e.g. /today?date=...) load the app instead of a 404.
import { copyFileSync, existsSync, writeFileSync } from "node:fs";

const dir = "dist/client";
const shell = `${dir}/_shell.html`;
if (!existsSync(shell)) throw new Error(`${shell} not found — did the build succeed?`);
copyFileSync(shell, `${dir}/index.html`);
copyFileSync(shell, `${dir}/404.html`);
writeFileSync(`${dir}/.nojekyll`, "");
console.log("postbuild: wrote index.html, 404.html, .nojekyll");
