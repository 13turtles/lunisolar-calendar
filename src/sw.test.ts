import { readFileSync } from "node:fs";
import vm from "node:vm";
import { describe, expect, it } from "vitest";

const SCOPE = "https://example.test/site/";

/** Runs public/sw.js in a sandbox with a fake cache and returns what it answers for a page load. */
async function setup() {
  const code = readFileSync("public/sw.js", "utf8")
    .replace("const PRECACHE = __PRECACHE__;", "const PRECACHE = [];")
    .replace("xuan-kong-__BUILD__", "xuan-kong-test");
  const cached = new Set([
    `${SCOPE}404.html`,
    `${SCOPE}index.html`,
    `${SCOPE}kua/index.html`,
    `${SCOPE}learn/chi-flow-meander/index.html`,
  ]);
  const handlers: Record<string, (event: unknown) => void> = {};
  const caches = {
    match: async (key: string | { url: string }) => {
      const url = typeof key === "string" ? key : key.url;
      return cached.has(url) ? { from: url } : undefined;
    },
    open: async () => ({ put: async () => {}, addAll: async () => {} }),
    keys: async () => [],
    delete: async () => true,
  };
  const self = {
    registration: { scope: SCOPE },
    location: new URL(SCOPE),
    skipWaiting() {},
    clients: { claim() {} },
    addEventListener: (type: string, fn: (event: unknown) => void) => (handlers[type] = fn),
  };
  vm.runInNewContext(code, {
    self,
    caches,
    URL,
    Promise,
    fetch: async () => ({ from: "network", ok: false }),
  });
  return async (path: string) => {
    let answer: Promise<{ from: string }> | undefined;
    handlers["fetch"]!({
      request: { url: SCOPE + path, method: "GET", mode: "navigate" },
      respondWith: (value: Promise<{ from: string }>) => (answer = value),
    });
    return answer ? (await answer).from.replace(SCOPE, "") : "not handled";
  };
}

describe("service worker page loads", () => {
  it("answers a page with its own prerendered HTML", async () => {
    const load = await setup();
    expect(await load("learn/chi-flow-meander/")).toBe("learn/chi-flow-meander/index.html");
    expect(await load("learn/chi-flow-meander")).toBe("learn/chi-flow-meander/index.html");
    expect(await load("kua/?x=1")).toBe("kua/index.html");
    expect(await load("")).toBe("index.html");
  });

  it("falls back to the app shell for unknown pages", async () => {
    const load = await setup();
    expect(await load("learn/not-a-page/")).toBe("404.html");
  });

  it("leaves files like sitemap.xml and robots.txt to the network", async () => {
    const load = await setup();
    for (const file of ["sitemap.xml", "robots.txt", "llms.txt", "google123.html", "sw.js"]) {
      expect(await load(file), file).toBe("not handled");
    }
  });
});
