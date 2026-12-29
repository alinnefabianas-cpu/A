// node scripts/render.mjs video [largura] | folha  (folha = 2 quadros por cena para conferir)
import { chromium } from 'playwright'; import http from 'http'; import fs from 'fs'; import { spawn, execFileSync } from 'child_process'; import path from 'path';
const R = path.resolve(import.meta.dirname, '..'), TMP = process.env.TMPV || R + '/dist'; fs.mkdirSync(TMP, { recursive: true });
const tipo = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.woff2': 'font/woff2' };
const srv = http.createServer((q, r) => { const f = path.join(R, path.normalize(decodeURIComponent(q.url.split('?')[0]))); fs.readFile(f, (e, d) => { r.writeHead(e ? 404 : 200, { 'content-type': tipo[path.extname(f)] || 'application/octet-stream' }); r.end(d); }); }).listen(0);
const base = `http://localhost:${srv.address().port}/public/index.html`; const [modo = 'folha', larg = modo === 'folha' ? 360 : 1080] = process.argv.slice(2); const FPS = 30, N = 4;
const abre = async () => { const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }); const p = await b.newPage(); p.on('console', (m) => m.type() === 'error' && console.log(m.text())); p.on('pageerror', (e) => console.log(e.stack)); await p.goto(`${base}?w=${larg}`); await p.waitForFunction('window.pronto||window.erro', null, { timeout: 90000 }); const e = await p.evaluate('window.erro'); if (e) throw Error(e); return [b, p]; };
const foto = (p, t) => p.evaluate((t) => { const n = V.quadro(t); return [n, V.out.toDataURL('image/jpeg', .95).slice(23)]; }, t);
if (modo === 'folha') {
  const [b, p] = await abre(); const cs = await p.evaluate(() => V.cenas.map((c, i) => [c.t0, V.cenas[i + 1]?.t0 ?? V.dur])); fs.mkdirSync(R + '/dist', { recursive: true }); fs.writeFileSync(R + '/dist/cenas.json', JSON.stringify(cs.map((c) => c[0]))); let k = 0; const t0 = Date.now();
  for (const [a, z] of cs) for (const f of [.3, .85]) { const [, d] = await foto(p, a + (z - a) * f); fs.writeFileSync(`${TMP}/f${String(k++).padStart(3, '0')}.jpg`, Buffer.from(d, 'base64')); }
  console.log(k, 'quadros', (Date.now() - t0) / k, 'ms/quadro'); await b.close();
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', `${TMP}/f%03d.jpg`, '-vf', 'scale=216:-1,tile=9x4', `${TMP}/folha%d.jpg`]);
} else {
  const dur = JSON.parse(fs.readFileSync(R + '/public/tempo.json')).dur, fimQ = +(process.env.ATE ?? Math.floor(dur * FPS)), de = +(process.env.DE ?? 0), tot = fimQ - de; /* DE=n: só do quadro n em diante; ATE=m: até m */ const t0 = Date.now(); let feitos = 0;
  await Promise.all(Array.from({ length: N }, async (_, w) => { const [b, p] = await abre(), a = de + Math.floor(tot * w / N), z = de + Math.floor(tot * (w + 1) / N);
    const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', FPS, '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', 17, '-pix_fmt', 'yuv420p', '-threads', 1, `${TMP}/p${w}.mp4`], { stdio: ['pipe', 'inherit', 'inherit'] }); const fim = new Promise((r) => ff.on('close', r));
    for (let i = a; i < z; i++) { const [, d] = await foto(p, i / FPS); if (!ff.stdin.write(Buffer.from(d, 'base64'))) await new Promise((r) => ff.stdin.once('drain', r)); if (++feitos % 200 === 0) console.log(feitos, '/', tot, ((Date.now() - t0) / 1000) | 0, 's'); }
    ff.stdin.end(); if (await fim) throw Error('ffmpeg'); await b.close(); }));
  fs.writeFileSync(TMP + '/l.txt', [0, 1, 2, 3].map((w) => `file p${w}.mp4`).join('\n')); execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-i', TMP + '/l.txt', '-c', 'copy', TMP + '/mudo.mp4']); console.log('ok');
}
srv.close(); process.exit(0);
