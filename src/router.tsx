import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  const router = createRouter({
    routeTree,
    scrollRestoration: true,
    // GitHub Pages serves every page from a folder and redirects "/today" to "/today/". Linking to
    // the final address avoids that redirect and matches the canonical URLs and the sitemap.
    trailingSlash: "always",
    defaultPreloadStaleTime: 0,
  });

  return router;
};
