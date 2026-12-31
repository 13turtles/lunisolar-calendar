// Serves the production build the way GitHub Pages does: under BASE_PATH, with a redirect to the
// trailing slash and 404.html for unknown addresses. Run after `npm run build`, with the same
// BASE_PATH. (`vite preview` cannot be used: TanStack Start expects a server build there.)
import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, resolve, sep } from "node:path";

const root = resolve("dist/client");
const base = process.env.BASE_PATH ?? "/";
const port = Number(process.env.PORT ?? 4173);

const TYPES = {
  ".css": "text/css",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".js": "text/javascript",
  ".json": "application/json",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".webmanifest": "application/manifest+json",
  ".woff2": "font/woff2",
  ".xml": "application/xml",
};

if (!existsSync(join(root, "index.html"))) {
  console.error("No build found in dist/client. Run `npm run build` first.");
  process.exit(1);
}

const isFile = (path) => existsSync(path) && statSync(path).isFile();

createServer((req, res) => {
  const send = (status, file) => {
    res.writeHead(status, { "content-type": TYPES[extname(file)] ?? "application/octet-stream" });
    createReadStream(file).pipe(res);
  };
  const redirect = (location) => res.writeHead(301, { location }).end();

  const url = new URL(req.url, "http://localhost");
  let path;
  try {
    path = decodeURIComponent(url.pathname);
  } catch {
    return send(404, join(root, "404.html"));
  }
  if (!path.startsWith(base)) {
    return path === "/" ? redirect(base) : send(404, join(root, "404.html"));
  }
  const file = join(root, path.slice(base.length));
  if (file !== root && !file.startsWith(root + sep)) return send(404, join(root, "404.html"));
  if (isFile(file)) return send(200, file);
  if (isFile(join(file, "index.html"))) {
    if (path.endsWith("/")) return send(200, join(file, "index.html"));
    return redirect(`${url.pathname}/${url.search}`);
  }
  send(404, join(root, "404.html"));
}).listen(port, "127.0.0.1", () => {
  console.log(`Preview: http://localhost:${port}${base}`);
});
