// Render several stills from one composition with a single bundle + browser.
// Usage: node scripts/stills.mjs <CompositionId> <outDir> <frame> [frame...]
// Env: STILL_SCALE (default 0.5), STILL_GL (default "angle" on Windows, "swangle" elsewhere).
// Default place to run this is the cloud (.github/workflows/stills.yml); locally it borrows
// explainer-studio's cached headless browser.
import path from "node:path";
import fs from "node:fs";
import { bundle } from "@remotion/bundler";
import { selectComposition, renderStill, openBrowser, ensureBrowser } from "@remotion/renderer";

const [id, outDir, ...frames] = process.argv.slice(2);
const winExe = "C:/Users/Admin/Documents/explainer-studio/node_modules/.remotion/chrome-headless-shell/158.0.8127.2-remotion-v3/win64/chrome-headless-shell-win64/chrome-headless-shell.exe";
const exe = process.platform === "win32" && fs.existsSync(winExe) ? winExe : null;
const gl = process.env.STILL_GL || (process.platform === "win32" ? "angle" : "swangle");
const scale = Number(process.env.STILL_SCALE || 0.5);
fs.mkdirSync(outDir, { recursive: true });
const t0 = Date.now();
if (!exe) await ensureBrowser();
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const browser = await openBrowser("chrome", { browserExecutable: exe, chromiumOptions: { gl } });
const composition = await selectComposition({ serveUrl, id, puppeteerInstance: browser, browserExecutable: exe, chromiumOptions: { gl } });
for (const f of frames) {
  const output = path.join(outDir, `f${String(f).padStart(4, "0")}.png`);
  await renderStill({ serveUrl, composition, frame: Number(f), output, scale, puppeteerInstance: browser, browserExecutable: exe, chromiumOptions: { gl }, timeoutInMilliseconds: 600000 });
  console.log("still", output, ((Date.now() - t0) / 1000).toFixed(1) + " s");
}
await browser.close({ silent: true });
console.log(`done: ${frames.length} stills in ${((Date.now() - t0) / 1000).toFixed(1)} s`);
