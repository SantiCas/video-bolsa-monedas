// Render many verification stills with a single bundle.
// Usage: node scripts/stills.mjs 1.0 4.2 9.8 ...
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import path from "node:path";
import fs from "node:fs";
import { fileURLToPath } from "node:url";

const secs = process.argv.slice(2).map(Number);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "out", "stills");
fs.mkdirSync(outDir, { recursive: true });
const serveUrl = await bundle({ entryPoint: path.join(root, "src", "index.ts") });
const composition = await selectComposition({ serveUrl, id: "VentaPropiedad" });
for (const s of secs) {
  const frame = Math.round(s * 30);
  const output = path.join(outDir, `t_${s.toFixed(2)}.png`);
  await renderStill({ composition, serveUrl, output, frame, scale: 0.5 });
  console.log(output);
}
