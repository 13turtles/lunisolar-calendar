import {
  Outlet,
  ClientOnly,
  Link,
  type ErrorComponentProps,
  createRootRoute,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { SITE_URL } from "../lib/date-param";
import { BottomNav, SiteHeader } from "../components/site-header";

function NotFoundComponent() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-7xl text-cinnabar-ink">404</h1>
        <h2 className="mt-4 font-display text-2xl">This path holds no chi</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-imperial px-4 py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            Return to today's almanac
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-2xl tracking-tight">This page didn't load</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-imperial px-4 py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            Try again
          </button>
          <a
            href={import.meta.env.BASE_URL}
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

const BASE = import.meta.env.BASE_URL;

// Runs before first paint so dark-mode visitors never see a flash of the light theme.
// Keep the storage key in sync with theme-toggle.tsx.
const THEME_INIT_SCRIPT = `(function(){try{var s=localStorage.getItem("fs-theme");var d=s?s==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;if(d)document.documentElement.classList.add("dark")}catch(e){}})()`;

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Xuan Kong Feng Shui Almanac" },
      {
        name: "description",
        content:
          "Classical Feng Shui reference for daily practice — almanac readings, date selection, personal directions and flying star charts.",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Xuan Kong Feng Shui Almanac" },
      { name: "theme-color", content: "#ae3226" },
      { property: "og:image", content: `${SITE_URL}/og-image.png` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Xuan Kong Feng Shui Almanac" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: `${SITE_URL}/og-image.png` },
    ],

    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: `${BASE}favicon.svg`, type: "image/svg+xml" },
      { rel: "icon", href: `${BASE}favicon.ico`, sizes: "48x48" },
      { rel: "apple-touch-icon", href: `${BASE}apple-touch-icon.png` },
      { rel: "manifest", href: `${BASE}manifest.webmanifest` },
    ],
  }),
  scripts: () => [{ children: THEME_INIT_SCRIPT }],
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

/** Announces the new page title to screen readers after client-side navigation. */
function RouteAnnouncer() {
  const href = useRouterState({ select: (s) => s.resolvedLocation?.href });
  const [message, setMessage] = useState("");
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const id = setTimeout(() => setMessage(document.title), 100);
    return () => clearTimeout(id);
  }, [href]);
  return (
    <div aria-live="polite" aria-atomic="true" role="status" className="sr-only">
      {message}
    </div>
  );
}

/** Routes whose content never depends on today's date or on browser storage. */
const STATIC_ROUTE_IDS = new Set(["/learn", "/learn_/$slug", "/about"]);

/**
 * Static pages (guides, About) are rendered into the prerendered HTML, so search engines and link
 * previews see their text. Pages that depend on the visitor's date or saved data render only in
 * the browser: the prerendered HTML cannot know today's date, and mounting them after hydration
 * avoids a server/client mismatch.
 */
function PageContent() {
  const isStatic = useRouterState({
    select: (s) =>
      s.matches.length > 0 &&
      s.matches.every((m) => m.routeId === "__root__" || STATIC_ROUTE_IDS.has(m.routeId)),
  });
  if (isStatic) return <Outlet />;
  return (
    <ClientOnly fallback={null}>
      <Outlet />
    </ClientOnly>
  );
}

function RootComponent() {
  useEffect(() => {
    if (import.meta.env.PROD && "serviceWorker" in navigator) {
      navigator.serviceWorker
        .register(`${import.meta.env.BASE_URL}sw.js`, { scope: import.meta.env.BASE_URL })
        .catch((error) => console.warn("Service worker registration failed", error));
    }
  }, []);

  return (
    <>
      <div className="flex min-h-screen flex-col bg-background">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-md focus:bg-background focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:shadow-lg"
        >
          Skip to content
        </a>
        <SiteHeader />
        <RouteAnnouncer />
        <main
          id="main"
          tabIndex={-1}
          className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 pb-24 sm:px-6 sm:pb-12"
        >
          <PageContent />
        </main>
        <footer className="border-t border-border px-4 py-6 text-center text-xs text-muted-foreground sm:px-6">
          <p>
            Xuan Kong · Classical Feng Shui reference for daily practice. Calculations follow the
            Tong Shu day-officer and Xuan Kong flying-star systems.
          </p>
          <p className="mt-2">
            <Link to="/about" className="underline hover:text-foreground">
              About & method
            </Link>{" "}
            ·{" "}
            <Link to="/learn" className="underline hover:text-foreground">
              Practice guides
            </Link>
          </p>
          <p className="mt-2">
            This site is for cultural and educational use only. Its calculations and content may
            contain errors, and different schools of Feng Shui disagree on some details, so nothing
            here is guaranteed to be correct or complete. It is not professional, medical or
            financial advice.
          </p>
        </footer>
        <BottomNav />
      </div>
    </>
  );
}
