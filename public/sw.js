/* Service worker: makes the site work offline after the first visit.
 * The file list and build id below are filled in by scripts/postbuild.mjs after each build.
 * Strategy: the app shell and every build asset are precached; page loads are answered with the
 * cached shell (the app then renders the route in the browser); other same-origin files are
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

  if (request.mode === "navigate") {
    event.respondWith(caches.match(SHELL).then((cached) => cached || fetch(request)));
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
