import { readFileSync, readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";

const MIN_REM = 0.875; // 14px at the default browser font size

const files = readdirSync("src", { recursive: true, encoding: "utf8" }).filter((f) =>
  /\.(tsx|css)$/.test(f),
);

describe("minimum font size", () => {
  it.each(files)("%s has no text below 14px", (file) => {
    const source = readFileSync(`src/${file}`, "utf8");
    expect(source).not.toMatch(/\btext-xs\b/);
    const sizes = [
      ...source.matchAll(/\btext-\[([\d.]+)(rem|px)\]/g),
      ...source.matchAll(/font-size:\s*([\d.]+)(rem|px)/g),
    ].map((m) => Number(m[1]) / (m[2] === "px" ? 16 : 1));
    for (const size of sizes) expect(size).toBeGreaterThanOrEqual(MIN_REM);
  });
});
