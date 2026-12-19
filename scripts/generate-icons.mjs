// Regenerates PNG/ICO icons and the social share image from the SVG sources.
// Not part of the normal build — run manually after changing the artwork:
//   npm i --no-save sharp to-ico && node scripts/generate-icons.mjs
import sharp from "sharp";
import toIco from "to-ico";
import { readFileSync, writeFileSync } from "node:fs";

const svg = (p) => readFileSync(p);
const png = (src, size, out) =>
  sharp(svg(src), { density: 384 }).resize(size, size).png().toFile(out);

await png("public/favicon.svg", 180, "public/apple-touch-icon.png");
await png("public/favicon.svg", 192, "public/icon-192.png");
await png("public/favicon.svg", 512, "public/icon-512.png");
await png("scripts/assets/icon-maskable.svg", 512, "public/icon-maskable-512.png");

const sizes = [16, 32, 48];
const bufs = await Promise.all(
  sizes.map((s) =>
    sharp(svg("public/favicon.svg"), { density: 384 }).resize(s, s).png().toBuffer(),
  ),
);
writeFileSync("public/favicon.ico", await toIco(bufs));

await sharp(svg("scripts/assets/og.svg")).png().toFile("public/og-image.png");
console.log("icons generated");
