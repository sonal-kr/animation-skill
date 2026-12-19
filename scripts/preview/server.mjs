// Fast local preview: renders the real film world in the browser pane and saves a JPEG (contact sheets) to out/zi/
import http from "http"; import fs from "fs"; import path from "path"; import { build } from "esbuild";
const D = path.resolve("out/zi");
http.createServer(async (q, s) => {
  const u = new URL(q.url, "http://x");
  if (u.pathname === "/save" && q.method === "POST") { const n = u.searchParams.get("n").replace(/[^\w.-]/g, ""); const c = []; for await (const d of q) c.push(d); fs.writeFileSync(path.join(D, n + ".jpg"), Buffer.concat(c)); return s.end("saved " + n); }
  if (u.pathname === "/main.js") { try { const r = await build({ entryPoints: [path.join(D, "main.ts")], bundle: true, write: false, format: "esm", jsx: "automatic", define: { "process.env.NODE_ENV": '"production"' }, logLevel: "silent" }); s.setHeader("content-type", "text/javascript"); s.setHeader("cache-control", "no-store"); return s.end(r.outputFiles[0].text); } catch (e) { return s.end("window.buildError=" + JSON.stringify(e.message) + ";document.title='build error'"); } }
  s.setHeader("content-type", "text/html"); s.end('<!doctype html><meta charset=utf8><link rel=stylesheet href="https://fonts.googleapis.com/css2?family=Nunito:wght@800;900&display=block"><body style="margin:0;background:#05002A"><script type=module src=/main.js></script>');
}).listen(4378, "127.0.0.1", () => console.log("up"));
