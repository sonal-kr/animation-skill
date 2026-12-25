// Download the finished Three Shops 4K film with live progress, then sync picture and voice. Safe to close and start again: it resumes.
import {execFileSync, spawn, spawnSync} from 'node:child_process';
import {createReadStream, createWriteStream, existsSync, statSync, renameSync, mkdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {once} from 'node:events';
import path from 'node:path';
process.chdir(path.resolve(import.meta.dirname, '../..'));
const ID = 17838474283, TOTAL = 3467147491, FRAMES = 41920;
const SHA = '2d260d178d72b97dabe591a5d13620f39be2ae74e7b8b2d6dd65e996bcabd5a1';
const DIR = 'out/cloud/shops-final', ZIP = `${DIR}/film.zip`, RAW = 'out/cloud/ThreeShops-Full-4K60-unsynced.mp4', TMP = `${DIR}/synced.mp4`, OUT = 'out/cloud/ThreeShops-Full-4K60.mp4';
const FF = 'node_modules/@remotion/compositor-win32-x64-msvc/ffprobe.exe';
const TAR = `${process.env.SystemRoot}\\System32\\tar.exe`;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const size = () => (existsSync(ZIP) ? statSync(ZIP).size : 0);
const clock = (s) => !isFinite(s) ? '--:--' : `${Math.floor(s / 3600)}h ${String(Math.floor(s / 60) % 60).padStart(2, '0')}m ${String(Math.floor(s % 60)).padStart(2, '0')}s`;
mkdirSync(DIR, {recursive: true});
if (existsSync(OUT)) { console.log('Already downloaded:', path.resolve(OUT)); process.exit(0); }

// one line that always fits the window, so that it is drawn over itself
const line = (p, text) => {
  const room = (process.stdout.columns || 80) - 2, tail = ` ${(p * 100).toFixed(1)}% ${text}`.slice(0, room), n = Math.min(30, room - tail.length - 3), k = Math.floor(p * n);
  process.stdout.write(`\r\x1b[2K${n > 4 ? ` [${'#'.repeat(k)}${'-'.repeat(n - k)}]` : ''}${tail}`);
};
let got = size(), samples = [];
const draw = () => {
  const now = Date.now(); samples.push([now, got]);
  while (samples.length > 2 && now - samples[0][0] > 20000) samples.shift();
  const [t0, b0] = samples[0], v = now > t0 ? (got - b0) / ((now - t0) / 1000) : 0;
  line(got / TOTAL, `${(got / 1e6).toFixed(0)}/${(TOTAL / 1e6).toFixed(0)} MB ${(v / 1e6).toFixed(1)} MB/s ${clock(v > 0 ? (TOTAL - got) / v : Infinity)} left`);
};
const link = async () => {
  const token = execFileSync('gh', ['auth', 'token'], {encoding: 'utf8'}).trim();
  const r = await fetch(`https://api.github.com/repos/sonal-kr/animation-skill/actions/artifacts/${ID}/zip`, {redirect: 'manual', headers: {Authorization: `Bearer ${token}`}, signal: AbortSignal.timeout(30000)});
  const u = r.headers.get('location'); if (!u) throw new Error(`GitHub gave no link (${r.status})`); return u;
};
console.log('\n VIDEO 9: CHATGPT vs GROK vs CLAUDE  -  full 4K 60 fps film\n You can close this window: running it again carries on from the same place.\n');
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
renameSync(path.join(DIR, names[0]), RAW);
console.log('\n Syncing picture and voice (nothing is re-encoded)...');
const sync = spawn(process.execPath, ['scripts/film/sync.mjs', RAW, TMP, String(FRAMES), '60'], {stdio: ['ignore', 'pipe', 'pipe']});
let said = ''; sync.stdout.on('data', (d) => (said += d)); sync.stderr.on('data', (d) => (said += d));
const whole = statSync(RAW).size, bar = setInterval(() => { line(Math.min(0.99, (existsSync(TMP) ? statSync(TMP).size : 0) / whole), 'synced'); }, 1000);
const [code] = await once(sync, 'close'); clearInterval(bar); console.log(`\n ${said.trim().split('\n').join('\n ')}`);
if (code !== 0 || !/^IN SYNC/m.test(said)) { console.log(' SYNC FAILED: do not use this film yet.'); process.exit(1); }
renameSync(TMP, OUT);
spawnSync(FF, ['-hide_banner', OUT], {stdio: 'inherit'});
console.log(`\n DONE. Saved to: ${path.resolve(OUT)}`);
