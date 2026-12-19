import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Deployed to GitHub Pages as a static single-page app.
// BASE_PATH is "/<repo-name>/" on GitHub Pages (set in the workflow); "/" locally.
const base = process.env["BASE_PATH"] ?? "/";

export default defineConfig({
  base,
  resolve: { tsconfigPaths: true },
  plugins: [
    tanstackStart({
      spa: { enabled: true },
      router: { basepath: base },
    }),
    viteReact(),
    tailwindcss(),
  ],
});
