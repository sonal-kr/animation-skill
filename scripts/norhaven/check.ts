/** node: do the coloured blocks always match the score table of the brief? */
import { counts, blockAt } from "../../src/videos/norhaven/blocks"; import { SHOT } from "../../src/videos/norhaven/cues";
const T: Record<number, number[]> = { 10: [20, 20, 20], 23: [28, 20, 20], 28: [28, 28, 20], 33: [28, 28, 16], 40: [24, 36, 12], 45: [32, 36, 12], 49: [32, 36, 8], 55: [22, 26, 8], 56: [22, 26, 0], 60: [14, 34, 0], 62: [22, 34, 0], 70: [22, 34, 12], 100: [22, 0, 12], 101: [0, 0, 12], 102: [0, 0, 0] };
let bad = 0; for (const [n, w] of Object.entries(T)) { const c = counts(SHOT[+n].b - 1).slice(1); const ok = c.every((x, i) => x === w[i]); if (!ok) bad++; console.log(n, c.join(" "), ok ? "ok" : "WANT " + w.join(" ")); }
for (const n of [20, 34, 55, 63, 80]) { console.log("shot", n); for (let r = 0; r < 10; r++) console.log(Array.from({ length: 12 }, (_, c) => ".JLC"[blockAt(r * 12 + c, SHOT[n].b - 1).now]).join(" ")); } process.exit(bad ? 1 : 0);
