import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { ARTICLES } from "./src/lib/articles.ts";

// Deployed to GitHub Pages as a static single-page app.
// BASE_PATH is "/<repo-name>/" on GitHub Pages (set in the workflow); "/" locally.
const base = process.env["BASE_PATH"] ?? "/";

export default defineConfig({
  base,
  resolve: { tsconfigPaths: true },
  plugins: [
    tanstackStart({
      // SPA mode: unknown URLs (e.g. /today?date=…) are served the app shell via 404.html.
      // The shell needs an address of its own: with the default ("/") it replaces the home page.
      spa: { enabled: true, maskPath: "/?shell" },
      router: { basepath: base },
      // Prerender every static page so each one has its own HTML file with its own
      // title, description, share tags and page text. Date-dependent parts render in the browser.
      pages: [
        { path: "/" },
        { path: "/today" },
        { path: "/calendar" },
        { path: "/kua" },
        { path: "/flying-stars" },
        { path: "/learn" },
        { path: "/about" },
        ...ARTICLES.map((a) => ({ path: `/learn/${a.slug}` })),
      ],
      prerender: { enabled: true, crawlLinks: false, autoSubfolderIndex: true, failOnError: true },
    }),
    viteReact(),
    tailwindcss(),
  ],
});
