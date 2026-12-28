/** node scripts/moth/sculpt.mjs <names…>: bundles the sculptor and runs it */
import { build } from "esbuild"; import { spawnSync } from "child_process"; import path from "path";
await build({ entryPoints: ["scripts/moth/sculpt/run.ts"], bundle: true, platform: "node", format: "esm", outfile: "out/mo/sculpt.mjs", logLevel: "error" });
if (process.argv[2] !== "--build") process.exit(spawnSync(process.execPath, [path.resolve("out/mo/sculpt.mjs"), ...process.argv.slice(2)], { stdio: "inherit" }).status ?? 1);
