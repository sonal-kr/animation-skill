/** node scripts/crash/sculpt.mjs robot <names…>: bundles a sculptor and runs it */
import { build } from "esbuild"; import { spawnSync } from "child_process"; import path from "path";
const [what, ...names] = process.argv.slice(2), out = `out/cr/sculpt-${what}.mjs`; await build({ entryPoints: [`scripts/crash/sculpt/${what}.ts`], bundle: true, platform: "node", format: "esm", outfile: out, logLevel: "error" });
process.exit(spawnSync(process.execPath, [path.resolve(out), ...names], { stdio: "inherit" }).status ?? 1);
