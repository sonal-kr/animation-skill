// Fast local preview for Three Shops: draws the real film world in the browser pane and saves contact sheets to out/ts/
import http from "http"; import fs from "fs"; import path from "path"; import { build } from "esbuild";
const D = path.resolve("out/ts"), PUB = path.resolve("public/three-shops");
http.createServer(async (q, s) => {
  const u = new URL(q.url, "http://x");
  if (u.pathname === "/save" && q.method === "POST") { const n = u.searchParams.get("n").replace(/[^\w.-]/g, ""), c = []; for await (const d of q) c.push(d); fs.writeFileSync(path.join(D, n + ".jpg"), Buffer.concat(c)); return s.end("saved " + n); }
  if (u.pathname.startsWith("/three-shops/")) { const p = path.resolve(PUB, "." + decodeURIComponent(u.pathname.slice(12))); if (!p.startsWith(PUB) || !fs.existsSync(p)) { s.statusCode = 404; return s.end(); } s.setHeader("content-type", { ".jpg": "image/jpeg", ".png": "image/png", ".gltf": "model/gltf+json" }[path.extname(p)] ?? "application/octet-stream"); return fs.createReadStream(p).pipe(s); }
  if (u.pathname === "/main.js") { try { const r = await build({ entryPoints: [path.resolve("scripts/three-shops/main.ts")], bundle: true, write: false, format: "esm", jsx: "automatic", define: { "process.env.NODE_ENV": '"production"' }, logLevel: "silent" }); s.setHeader("content-type", "text/javascript"); s.setHeader("cache-control", "no-store"); return s.end(r.outputFiles[0].text); } catch (e) { fs.writeFileSync(path.join(D, "log.jpg"), "ERR build " + e.message); return s.end("document.title='build error'"); } }
  s.setHeader("content-type", "text/html"); s.end('<!doctype html><meta charset=utf8><link rel=stylesheet href="https://fonts.googleapis.com/css2?family=Nunito:wght@800;900&family=Caveat:wght@600;700&display=block"><body style="margin:0;background:#020617"><script type=module src=/main.js></script>');
}).listen(4390, "127.0.0.1", () => console.log("up"));
