/** prints the camera: node scripts/crash/dry.mjs pose <frames…> */
import { CUTS, SHOTS } from "../../src/videos/crash/parts/all"; import { Path } from "../../src/videos/crash/stage";
const P = new Path(SHOTS.flatMap((s) => s.keys ?? []), CUTS); if (process.argv[3] === "cuts") { console.log("CUTS " + P.cuts.map((c) => c.f).join(" ")); process.exit(0); }
for (const f of process.argv.slice(3).map(Number)) { const c = P.pose(f); const d = [0, 0, -1]; void d; console.log(f, P.segOf(f), c.p.toArray().map((x) => x.toFixed(2)).join(","), "q", c.q.toArray().map((x) => x.toFixed(2)).join(","), "fov", c.fov.toFixed(0), "d", c.d.toFixed(1)); }
process.exit(0);
