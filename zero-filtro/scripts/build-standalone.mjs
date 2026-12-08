// Gera dist/standalone/index.html: um único arquivo com JS, CSS e fontes embutidos (só o modo presencial).
import { execSync } from 'node:child_process';
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import path from 'node:path';

const out = 'dist/standalone';
execSync(`npx vite build --base ./ --outDir ${out}`, { stdio: 'inherit', env: { ...process.env, VITE_STANDALONE: '1', VITE_NO_DIALOGS: '1' } });
const assets = path.join(out, 'assets');
let html = readFileSync(path.join(out, 'index.html'), 'utf8');
const files = readdirSync(assets);
for (const f of files.filter((f) => f.endsWith('.css'))) {
  let css = readFileSync(path.join(assets, f), 'utf8');
  css = css.replace(/url\((?:\.\/|\/assets\/|\.\.\/assets\/)?([^)'"]+\.woff2?)\)/g, (m, name) => {
    const file = path.basename(name);
    if (!files.includes(file)) return m;
    return `url(data:font/woff2;base64,${readFileSync(path.join(assets, file)).toString('base64')})`;
  });
  css = css.replace(/url\((?:\.\/|\/assets\/|\.\.\/assets\/)?[^)'"]+\.woff\)/g, 'url()');
  html = html.replace(new RegExp(`<link rel="stylesheet"[^>]*${f}[^>]*>`), () => `<style>${css}</style>`);
}
for (const f of files.filter((f) => f.endsWith('.js'))) {
  const js = readFileSync(path.join(assets, f), 'utf8').replace(/<\/script/g, '<\\/script');
  html = html.replace(new RegExp(`<script type="module"[^>]*${f}[^>]*></script>`), '');
  html = html.replace('</body>', () => `<script type="module">${js}</script></body>`);
}
const favicon = readFileSync('public/favicon.svg', 'utf8');
html = html.replace(/<link rel="icon"[^>]*>/, `<link rel="icon" href="data:image/svg+xml,${encodeURIComponent(favicon)}">`);
html = html.replace('</title>', '</title>\n    <meta name="claude:search" content="Zero Filtro é um jogo de cartas de festa +16 com humor ácido e absurdo, no estilo cartas pretas de pergunta e cartas brancas de resposta. Os jogadores passam o celular de mão em mão, escolhem respostas em segredo e um juiz por rodada escolhe a mais engraçada. Visual escuro com cartas pretas e brancas, animações de virar cartas e placar.">');
writeFileSync(path.join(out, 'index.html'), html);
console.log('standalone:', (html.length / 1024).toFixed(0), 'KB');
