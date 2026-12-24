import { build } from 'esbuild';
import fs from 'node:fs';
const prod = { 'process.env.NODE_ENV': '"production"' };
fs.rmSync('dist', { recursive: true, force: true });
// public/ is optional: Git does not keep empty folders, so a fresh clone may not have it.
fs.mkdirSync('dist', { recursive: true });
if (fs.existsSync('public')) fs.cpSync('public', 'dist', { recursive: true });
await build({ entryPoints: ['src/main.tsx'], bundle: true, minify: true, jsx: 'automatic', define: prod, outfile: 'dist/app.js' });
await build({ entryPoints: ['src/styles.css'], minify: true, outfile: 'dist/styles.css' });
await build({ stdin: { contents: "import {renderToString} from 'react-dom/server';import {App} from './App';import {routes,missing} from './routes';export const pages=[...Object.entries(routes),['/404',missing]].map(([path,r])=>({path,title:r.title,desc:r.desc,html:renderToString(<App initial={path}/>)}))", resolveDir: 'src', loader: 'tsx' }, bundle: true, platform: 'node', format: 'cjs', jsx: 'automatic', define: prod, outfile: '.ssr.cjs' });
const mod = await import('./.ssr.cjs');
const pages = mod.pages ?? mod.default.pages;
fs.rmSync('.ssr.cjs');
const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
for (const p of pages) {
  const url = `https://ramshasindhu.com${p.path}`;
  const file = `dist${p.path === '/' ? '/index' : p.path}.html`;
  fs.mkdirSync(file.slice(0, file.lastIndexOf('/')), { recursive: true });
  fs.writeFileSync(file, `<!doctype html><html lang="en-CA"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(p.title)}</title><meta name="description" content="${esc(p.desc)}"><link rel="canonical" href="${url}">
<meta property="og:type" content="website"><meta property="og:title" content="${esc(p.title)}"><meta property="og:description" content="${esc(p.desc)}"><meta property="og:url" content="${url}">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400&family=Caveat&family=Manrope:wght@300;400;600&display=swap">
<link rel="stylesheet" href="/styles.css"></head><body><div id="root">${p.html}</div><script src="/app.js" defer></script></body></html>`);
}
console.log('Built', pages.length, 'pages');
