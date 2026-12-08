// Render several stills from one composition with a single bundle + browser (local checks only).
// Usage: node scripts/stills.mjs <CompositionId> <outDir> <frame> [frame...]   (scale 0.5)
import path from "node:path";
import fs from "node:fs";
import { bundle } from "@remotion/bundler";
import { selectComposition, renderStill, openBrowser } from "@remotion/renderer";

const [id, outDir, ...frames] = process.argv.slice(2);
const exe = "C:/Users/Admin/Documents/explainer-studio/node_modules/.remotion/chrome-headless-shell/158.0.8127.2-remotion-v3/win64/chrome-headless-shell-win64/chrome-headless-shell.exe";
fs.mkdirSync(outDir, { recursive: true });
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const browser = await openBrowser("chrome", { browserExecutable: exe, chromiumOptions: { gl: "angle" } });
const composition = await selectComposition({ serveUrl, id, puppeteerInstance: browser, browserExecutable: exe, chromiumOptions: { gl: "angle" } });
for (const f of frames) {
  const output = path.join(outDir, `f${String(f).padStart(4, "0")}.png`);
  await renderStill({ serveUrl, composition, frame: Number(f), output, scale: 0.5, puppeteerInstance: browser, browserExecutable: exe, chromiumOptions: { gl: "angle" }, timeoutInMilliseconds: 120000 });
  console.log("still", output);
}
await browser.close({ silent: true });
