// Put every frame of a joined film exactly at N / fps seconds, then prove it. Lossless: nothing is re-encoded.
//   node scripts/film/sync.mjs <joined.mp4> <out.mp4> [expected frames] [fps, default 60]
//   node scripts/film/sync.mjs --check <film.mp4> [expected frames] [fps]
// Why: pieces in .mkv carry time stamps in whole milliseconds, so after a join the picture runs ahead of the sound
// (0.19 s at the end of a 10 minute film) while the frame count is still right. Exit code 1 = the film is not in sync.
import {spawnSync} from 'node:child_process';
import {closeSync, existsSync, fstatSync, openSync, readSync} from 'node:fs';

const args = process.argv.slice(2), only = args[0] === '--check'; if (only) args.shift();
const input = args.shift(), output = only ? input : args.shift(), want = Number(args[0]) || 0, fps = Number(args[1]) || 60, TS = fps * 256;
if (!input || !output || (!only && input === output)) { console.error('usage: sync.mjs <in.mp4> <out.mp4> [frames] [fps]'); process.exit(2); }

const read = (path) => {
  const fd = openSync(path, 'r'), size = fstatSync(fd).size, bytes = (at, n) => { const b = Buffer.alloc(n); readSync(fd, b, 0, n, at); return b; };
  const boxes = (a, b) => { const list = []; while (a + 8 <= b) { const h = bytes(a, 16); let n = h.readUInt32BE(0), k = 8; if (n === 1) { n = Number(h.readBigUInt64BE(8)); k = 16; } if (n === 0) n = b - a; list.push({type: h.toString('latin1', 4, 8), a: a + k, b: a + n}); a += n; } return list; };
  const find = ([a, b], ...way) => { let at = [{a, b}]; for (const t of way) at = at.flatMap((x) => boxes(x.a, x.b)).filter((x) => x.type === t); return at.map((x) => [x.a, x.b]); };
  const load = (r) => r && bytes(r[0], r[1] - r[0]);
  const runs = (b, signed) => { const out = []; if (b) for (let i = 0, n = b.readUInt32BE(4); i < n; i++) { const c = b.readUInt32BE(8 + 8 * i), v = signed ? b.readInt32BE(12 + 8 * i) : b.readUInt32BE(12 + 8 * i); for (let j = 0; j < c; j++) out.push(v); } return out; };
  const tracks = {};
  for (const t of find([0, size], 'moov', 'trak')) {
    const m = load(find(t, 'mdia', 'mdhd')[0]), long = m[0] === 1, scale = m.readUInt32BE(long ? 20 : 12), st = find(t, 'mdia', 'minf', 'stbl')[0];
    const kind = load(find(t, 'mdia', 'hdlr')[0]).toString('latin1', 8, 12), step = runs(load(find(st, 'stts')[0])), shift = runs(load(find(st, 'ctts')[0]), true);
    let at = 0; const times = step.map((d, i) => { const p = at + (shift[i] ?? 0); at += d; return p; }).sort((x, y) => x - y);
    const z = load(find(st, 'stsz')[0]), same = z.readUInt32BE(4), n = z.readUInt32BE(8); let sum = 0; for (let i = 0; i < n; i++) sum += same || z.readUInt32BE(12 + 4 * i);
    tracks[kind] = {scale, times, n, sum, seconds: at / scale};
  }
  closeSync(fd); return tracks;
};

if (!only) {
  const win = process.platform === 'win32', exe = win ? 'node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe' : 'npx';
  // the picture order comes from the old stamps (they are right to half a frame inside a piece), the clock is new
  const clock = `setts=dts=(N-2)*256:pts=(N-2+round((PTS-DTS)*TB*${fps}))*256:duration=256:time_base=1/${TS}`;
  const r = spawnSync(exe, [...(win ? [] : ['remotion', 'ffmpeg']), '-hide_banner', '-v', 'error', '-y', '-i', input, '-map', '0:v:0', '-map', '0:a:0?', '-c', 'copy', '-bsf:v', clock, '-video_track_timescale', String(TS), '-movflags', '+faststart', output], {stdio: 'inherit'});
  if (r.status !== 0 || !existsSync(output)) { console.error('::error::could not write the synced film'); process.exit(1); }
}

const now = read(output), v = now.vide, a = now.soun, faults = [];
if (!v) { console.error('::error::no picture track'); process.exit(1); }
let off = 0; v.times.forEach((p, i) => { off = Math.max(off, Math.abs(((p - v.times[0]) / v.scale) * fps - i)); });
if (off > 0.05) faults.push(`a frame is ${((off / fps) * 1000).toFixed(0)} ms away from its place`);
if (want && v.n !== want) faults.push(`${v.n} frames instead of ${want}`);
if (a && a.seconds - v.n / fps < -0.1) faults.push(`the sound is ${(v.n / fps - a.seconds).toFixed(2)} s shorter than the picture`);
if (!only) { const old = read(input); for (const k of Object.keys(now)) if (old[k].n !== now[k].n || old[k].sum !== now[k].sum) faults.push(`${k} data changed`); }
console.log(`${output}: ${v.n} frames, ${(v.n / fps).toFixed(3)} s, sound ${a ? a.seconds.toFixed(3) + ' s' : 'none'}, largest time error ${((off / fps) * 1000).toFixed(2)} ms`);
if (faults.length) { console.error(`::error::NOT IN SYNC: ${faults.join('; ')}`); process.exit(1); }
console.log('IN SYNC');
