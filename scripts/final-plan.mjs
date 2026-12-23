// Split a long film into render pieces that never cross a part boundary.  node scripts/final-plan.mjs <cues.ts> <frames per piece> [only: "0 5 12"]
import fs from "node:fs";
const [file, size, only = ""] = process.argv.slice(2), src = fs.readFileSync(file, "utf8"), parts = [...src.matchAll(/export const P(\d+) = \{ start: (\d+), total: (\d+) \}/g)].map((m) => m.slice(1).map(Number)).sort((a, b) => a[0] - b[0]);
let at = 0; const include = []; for (const [p, start, total] of parts) { if (start !== at) throw new Error(`gap before part ${p}: ${at} != ${start}`); at = start + total; const n = Math.ceil(total / Number(size)); for (let i = 0; i < n; i++) include.push({ index: String(include.length).padStart(3, "0"), part: p, start: start + Math.round((total * i) / n), end: start + Math.round((total * (i + 1)) / n) - 1 }); }
if (include.length > 256) throw new Error(`${include.length} pieces: GitHub allows 256`);
const pick = only.trim() ? new Set(only.trim().split(/\s+/).map(Number)) : null, list = pick ? include.filter((x) => pick.has(Number(x.index))) : include;
const first = Number(process.env.FIRST) || list.length; // FIRST: pieces drawn before the gate opens
fs.appendFileSync(process.env.GITHUB_OUTPUT ?? "out/plan.txt", `matrix=${JSON.stringify({ include: list.slice(0, first) })}\nlater=${JSON.stringify({ include: list.slice(first) })}\ntotal=${at}\nwhole=${pick ? "no" : "yes"}\n`); console.log(`${parts.length} parts, ${at} frames, ${include.length} pieces, rendering ${list.length}`); if (pick) console.table(list);
