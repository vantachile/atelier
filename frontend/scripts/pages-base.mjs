// Adds the GitHub Pages sub-folder to links written as /something.
import fs from 'node:fs';
import path from 'node:path';
const base = (process.env.BASE_PATH || '').replace(/\/$/, '');
const routes = 'assets|favicon|collections|products|campaigns|lookbook|cart|checkout|wishlist|login|contact|atelier|shipping|care|privacy|terms|success';
const link = new RegExp(`(["'\`(]|&quot;|&#34;|, )/(?=(?:${routes})(?:[/"'\`?#.)&\\s]|$))`, 'g');
for (const name of base ? fs.readdirSync('dist', { recursive: true }) : []) {
  if (!/\.(html|js|css)$/.test(name)) continue;
  const file = path.join('dist', name);
  const out = fs.readFileSync(file, 'utf8')
    .replace(link, `$1${base}/`)
    .replace(/(href[=:])(["'`])\/\2/g, `$1$2${base}/$2`);
  fs.writeFileSync(file, out);
}
