// Download the finished Norhaven 4K film with live progress. Safe to close and start again: it resumes.
import {execFileSync, spawnSync} from 'node:child_process';
import {createReadStream, createWriteStream, existsSync, statSync, renameSync, mkdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {once} from 'node:events';
import path from 'node:path';
const HERE = path.resolve(import.meta.dirname, '../..');
process.chdir(path.resolve(HERE, '../../..')); // the main folder, where all finished films are
const ID = 17864906942, TOTAL = 3486173635;
const SHA = '1e2f30a604922fa28be715f32ea095c43904930115b7cc9073304fd33549ad62';
const DIR = 'out/cloud/norhaven-final', ZIP = `${DIR}/film.zip`, OUT = 'out/cloud/Norhaven-Full-4K60.mp4';
const FF = 'node_modules/@remotion/compositor-win32-x64-msvc/ffprobe.exe';
const TAR = `${process.env.SystemRoot}\\System32\\tar.exe`;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const size = () => (existsSync(ZIP) ? statSync(ZIP).size : 0);
const clock = (s) => !isFinite(s) ? '--:--' : `${Math.floor(s / 3600)}h ${String(Math.floor(s / 60) % 60).padStart(2, '0')}m ${String(Math.floor(s % 60)).padStart(2, '0')}s`;
mkdirSync(DIR, {recursive: true});
if (existsSync(OUT)) { console.log('Already downloaded:', path.resolve(OUT)); process.exit(0); }

let got = size(), samples = [];
const draw = () => {
  const now = Date.now(); samples.push([now, got]);
  while (samples.length > 2 && now - samples[0][0] > 20000) samples.shift();
  const [t0, b0] = samples[0], v = now > t0 ? (got - b0) / ((now - t0) / 1000) : 0;
  const p = got / TOTAL, wide = (process.stdout.columns || 80) - 2, left = v > 0 ? (TOTAL - got) / v : Infinity;
  const time = !isFinite(left) ? '--:--' : left >= 3600 ? `${Math.floor(left / 3600)}h${String(Math.floor(left / 60) % 60).padStart(2, '0')}m` : `${Math.floor(left / 60)}m${String(Math.floor(left % 60)).padStart(2, '0')}s`;
  const text = ` ${(p * 100).toFixed(1)}% ${(got / 1e9).toFixed(2)}/${(TOTAL / 1e9).toFixed(2)}GB ${(v / 1e6).toFixed(1)}MB/s ${time} left`;
  const room = Math.max(0, Math.min(40, wide - text.length - 2)), n = Math.floor(p * room);
  const line = (room > 5 ? `[${'#'.repeat(n)}${'-'.repeat(room - n)}]` : '') + text;
  process.stdout.write('\r' + line.slice(0, wide).padEnd(wide)); // always one line, however narrow the window is
};
const link = async () => {
  const token = execFileSync('gh', ['auth', 'token'], {encoding: 'utf8'}).trim();
  const r = await fetch(`https://api.github.com/repos/sonal-kr/animation-skill/actions/artifacts/${ID}/zip`, {redirect: 'manual', headers: {Authorization: `Bearer ${token}`}, signal: AbortSignal.timeout(30000)});
  const u = r.headers.get('location'); if (!u) throw new Error(`GitHub gave no link (${r.status})`); return u;
};
console.log('\n VIDEO 10: LEAVE 3 AIs ALONE  -  full 4K 60 fps film\n You can close this window: running it again carries on from the same place.\n');
while (got < TOTAL) {
  const stop = new AbortController(); let last = Date.now(), file;
  const tick = setInterval(() => { draw(); if (Date.now() - last > 45000) stop.abort(new Error('connection stalled')); }, 1000);
  try {
    const url = await link(); got = size(); samples = []; last = Date.now();
    const r = await fetch(url, {headers: {Range: `bytes=${got}-`}, signal: stop.signal});
    if (r.status !== 206 || !r.headers.get('content-range')?.startsWith(`bytes ${got}-`)) throw new Error(`server answered ${r.status}`);
    file = createWriteStream(ZIP, {flags: 'a'});
    for await (const c of r.body) { if (!file.write(c)) await once(file, 'drain'); got += c.length; last = Date.now(); }
  } catch (e) { console.log(`\n ${e.message}: trying again in 5 seconds...`); await sleep(5000); }
  finally { clearInterval(tick); if (file) { file.end(); await once(file, 'close'); } got = size(); }
}
draw(); console.log('\n\n Download finished. Checking the file...');
const h = createHash('sha256'); for await (const c of createReadStream(ZIP, {highWaterMark: 1 << 22})) h.update(c);
if (h.digest('hex') !== SHA) { console.log(` CHECK FAILED: the file does not match GitHub's copy. It is kept at ${ZIP}`); process.exit(1); }
console.log(' File matches GitHub. Unpacking...');
const names = execFileSync(TAR, ['-tf', ZIP], {encoding: 'utf8'}).split(/\r?\n/).filter((n) => n.endsWith('.mp4'));
if (names.length !== 1 || spawnSync(TAR, ['-xf', ZIP, '-C', DIR, names[0]], {stdio: 'inherit'}).status !== 0) { console.log(' Unpacking failed.', names); process.exit(1); }
renameSync(path.join(DIR, names[0]), OUT);
spawnSync(FF, ['-hide_banner', OUT], {stdio: 'inherit'});
console.log('\n Checking that picture and voice are together...');
spawnSync('node', [path.join(HERE, 'scripts/film/sync.mjs'), '--check', OUT, '42890'], {stdio: 'inherit'});
console.log(`\n DONE. Saved to: ${path.resolve(OUT)}`);
