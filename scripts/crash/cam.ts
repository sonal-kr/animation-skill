/** camera check without drawing: turns per frame, speed against distance, jumps */

import { Path } from "../../src/videos/crash/stage";
const P = new Path([S1, S2, S3, S4, S5, S6, S7, S8].flat().flatMap((s) => s.keys ?? []), [D1, D2, D3, D4, D5, D6, D7, D8].flat());
const d = (f: number) => { const v = P.at(f), l = [v[3] - v[0], v[4] - v[1], v[5] - v[2]], L = Math.hypot(...l); return { p: v.slice(0, 3), l: l.map((x) => x / L), L }; };
const lim = +(process.argv[2] ?? 1.1); let run: { a: number; m: number; mf: number; sp: number } | null = null; let q = d(0);
for (let f = 1; f < 34388; f++) { const c = d(f), por = P.wire(f) || P.wire(f - 1); const an = (Math.acos(Math.min(1, c.l[0] * q.l[0] + c.l[1] * q.l[1] + c.l[2] * q.l[2])) * 180) / Math.PI, sp = Math.hypot(c.p[0] - q.p[0], c.p[1] - q.p[1], c.p[2] - q.p[2]); if (an > lim && !por) { if (!run) run = { a: f, m: an, mf: f, sp }; else { if (an > run.m) { run.m = an; run.mf = f; } run.sp = Math.max(run.sp, sp); } } else if (run) { console.log(`${run.a}-${f - 1} max ${run.m.toFixed(1)} deg/frame at ${run.mf} speed ${run.sp.toFixed(2)} m/f`); run = null; } q = c; }
