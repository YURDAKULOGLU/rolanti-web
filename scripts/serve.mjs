import { createServer } from "node:http";
import { readFileSync, existsSync, statSync } from "node:fs";
import { join, extname, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
const out = resolve(dirname(fileURLToPath(import.meta.url)), "../out");
const base = "/rolanti", port = +(process.env.PORT || 4317);
const type = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml", ".webp": "image/webp", ".woff2": "font/woff2", ".mp4": "video/mp4", ".json": "application/json" };
createServer((q, s) => {
  let p = decodeURIComponent(q.url.split("?")[0]);
  if (!p.startsWith(base)) { s.writeHead(302, { location: base + "/" }); return s.end(); }
  let f = join(out, p.slice(base.length)); if (existsSync(f) && statSync(f).isDirectory()) f = join(f, "index.html");
  if (!existsSync(f)) { s.writeHead(404); return s.end("404"); }
  s.writeHead(200, { "content-type": type[extname(f)] || "application/octet-stream" }); s.end(readFileSync(f));
}).listen(port, () => console.log(`http://localhost:${port}${base}/`));
