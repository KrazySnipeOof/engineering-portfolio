// Refresh language, last push and stars for the public repos in projects.js
// from the public GitHub API (no token needed). Usage: node scripts/sync.mjs
import fs from 'node:fs';
import vm from 'node:vm';

const file = new URL('../projects.js', import.meta.url);
const src = fs.readFileSync(file, 'utf8');
const ctx = { window: {} };
vm.runInNewContext(src, ctx);
const data = ctx.window.PORTFOLIO;

for (const p of data.projects.filter(p => p.status === 'public')) {
  const r = await fetch(`https://api.github.com/repos/${data.owner}/${p.repo}`, { headers: { 'User-Agent': 'portfolio-sync' } });
  if (!r.ok) { console.warn(`${p.repo}: HTTP ${r.status}, kept as is`); continue; }
  const j = await r.json();
  if (j.private) { p.status = 'private'; console.warn(`${p.repo}: now private`); continue; }
  p.language = j.language || p.language;
  p.pushed = (j.pushed_at || '').slice(0, 10) || p.pushed;
  p.stars = j.stargazers_count || 0;
  console.log(`${p.repo}: ${p.language} ${p.pushed} ★${p.stars}`);
}

const header = src.slice(0, src.indexOf('window.PORTFOLIO'));
fs.writeFileSync(file, header + 'window.PORTFOLIO = ' + JSON.stringify(data, null, 2) + ';\n');
