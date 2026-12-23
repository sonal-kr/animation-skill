/** node scripts/three-shops/sculpt.mjs <names…>: bundles the sculptor and runs it */
import { build } from "esbuild"; import { spawnSync } from "child_process"; import path from "path";
await build({ entryPoints: ["scripts/three-shops/sculpt/run.ts"], bundle: true, platform: "node", format: "esm", outfile: "out/ts/sculpt.mjs", logLevel: "error" });
if (process.argv[2] !== "--build") process.exit(spawnSync(process.execPath, [path.resolve("out/ts/sculpt.mjs"), ...process.argv.slice(2)], { stdio: "inherit" }).status ?? 1);
