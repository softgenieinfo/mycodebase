// Local preview of ./public with the same URL rules as the live .htaccess
// Run: node dev-server.mjs   →  http://localhost:5190
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), 'public');
const PORT = +process.env.PORT || 5190;
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain', '.ico': 'image/x-icon' };

function resolve(p) {
  const safe = path.normalize(decodeURIComponent(p)).replace(/^([.][.][\\/])+/, '');
  let f = path.join(ROOT, safe);
  if (!f.startsWith(ROOT)) return null;
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (fs.existsSync(f)) return f;
  const m = p.match(/^\/(services|blog|page)\/[a-z0-9-]+\/?$/);
  if (m) return path.join(ROOT, m[1], '_shell.html');
  return null;
}
http.createServer((req, res) => {
  const url = new URL(req.url, 'http://x');
  const f = resolve(url.pathname);
  if (!f) { res.writeHead(404, { 'Content-Type': TYPES['.html'] }); return fs.createReadStream(path.join(ROOT, '404.html')).pipe(res); }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-cache' });
  fs.createReadStream(f).pipe(res);
}).listen(PORT, () => console.log('Softgenie preview on http://localhost:' + PORT));
