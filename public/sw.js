/* Service worker: makes the site work offline after the first visit.
 * The file list and build id below are filled in by scripts/postbuild.mjs after each build.
 * Strategy: every prerendered page and build asset is precached; page loads are answered with
 * that page's cached HTML (or the app shell for unknown URLs); other same-origin files are
 * served cache-first. A new deploy ships a new cache name, and old caches are deleted on activate.
 */
const CACHE = "xuan-kong-__BUILD__";
const PRECACHE = __PRECACHE__;
const SHELL = new URL("404.html", self.registration.scope).href;

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) =>
        cache.addAll(PRECACHE.map((path) => new URL(path, self.registration.scope).href)),
      )
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k.startsWith("xuan-kong-") && k !== CACHE)
            .map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin || !request.url.startsWith(self.registration.scope))
    return;

  // Files such as sitemap.xml, robots.txt, llms.txt or the Search Console file are not app pages:
  // open them from the network, never answer them with the app shell.
  if (/\.[a-z0-9]+$/i.test(url.pathname)) return;

  if (request.mode === "navigate") {
    // Answer with the page's own prerendered HTML, so what the app hydrates matches it exactly.
    // Links with ?date=... and other unknown URLs fall back to the app shell.
    const page = `${url.origin}${url.pathname.replace(/\/?$/, "/")}index.html`;
    event.respondWith(
      caches
        .match(page)
        .then((cached) => cached || caches.match(SHELL))
        .then((cached) => cached || fetch(request)),
    );
    return;
  }

  event.respondWith(
    caches.match(request).then(
      (cached) =>
        cached ||
        fetch(request).then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE).then((cache) => cache.put(request, copy));
          }
          return response;
        }),
    ),
  );
});
