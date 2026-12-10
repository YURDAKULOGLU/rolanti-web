// Static build: src + public -> out/, for the path in PREVIEW_BASE_PATH (default /rolanti).
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "out");
const base = (process.env.PREVIEW_BASE_PATH ?? "/rolanti").replace(/\/$/, "");
const hash = (file) => createHash("sha1").update(readFileSync(file)).digest("hex").slice(0, 8);
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
cpSync(join(root, "public"), out, { recursive: true });
let html = readFileSync(join(root, "src/index.html"), "utf8");
// films on the page come from showcase.json (written by `studio.py live`)
let films = [];
const sc = join(root, "showcase.json");
if (existsSync(sc)) {
  const j = JSON.parse(readFileSync(sc, "utf8"));
  for (const r of j.reels || []) {
    if (!existsSync(join(root, r.video))) continue;
    mkdirSync(join(out, dirname(r.video)), { recursive: true });
    cpSync(join(root, r.video), join(out, r.video)); cpSync(join(root, r.poster), join(out, r.poster));
    films.push({ title: r.title, video: `${base}/${r.video}?v=${hash(join(root, r.video))}`, poster: `${base}/${r.poster}?v=${hash(join(root, r.poster))}` });
  }
}
// a figure whose picture is not there yet is left out
html = html.replace(/<figure[^>]*>(?:(?!<\/figure>)[\s\S])*?\{\{media:([^}]+)\}\}[\s\S]*?<\/figure>/g, (m, n) => (existsSync(join(root, "public/media", n)) ? m : ""));
html = html
  .replace(/\{\{asset:([^}]+)\}\}/g, (_, n) => { cpSync(join(root, "src", n), join(out, n)); return `${base}/${n}?v=${hash(join(root, "src", n))}`; })
  .replace(/\{\{media:([^}]+)\}\}/g, (_, n) => `${base}/media/${n}?v=${hash(join(root, "public/media", n))}`)
  .replace(/\{\{base\}\}/g, base)
  .replace('<script src=', `<script>window.__FILMS=${JSON.stringify(films)}</script>\n<script src=`);
writeFileSync(join(out, "index.html"), html);
console.log(`built ${out} for ${base || "/"} (${films.length} films)`);
