const { chromium } = require('playwright');
const fs = require('fs');
const { spawn } = require('child_process');
const NM = '/home/user/A/zero-filtro/node_modules';
const b64 = (f) => fs.readFileSync(f).toString('base64');
const fonts = `@font-face{font-family:AB;src:url(data:font/woff2;base64,${b64(NM + '/@fontsource/archivo-black/files/archivo-black-latin-400-normal.woff2')})}
@font-face{font-family:SG;font-weight:300 700;src:url(data:font/woff2;base64,${b64(NM + '/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2')})}`;
const html = fs.readFileSync(__dirname + '/anim.html', 'utf8').replace('/*FONTS*/', fonts);
const FPS = 30, DUR = 18;
const out = process.argv[2];
const only = process.argv[3]; // tempos para prévia, ex.: "1,3,5"
(async () => {
  const b = await chromium.launch();
  const pg = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  await pg.setContent(html);
  await pg.evaluate(() => document.fonts.ready);
  if (only) {
    for (const t of only.split(',').map(Number)) {
      await pg.evaluate((t) => render(t), t);
      await pg.screenshot({ path: `${__dirname}/prev-${t}.png` });
    }
    return b.close();
  }
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
    '-c:v', 'libx264', '-preset', 'slow', '-crf', '18', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let i = 0; i < FPS * DUR; i++) {
    await pg.evaluate((t) => render(t), i / FPS);
    const buf = await pg.screenshot({ type: 'jpeg', quality: 95 });
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
  }
  ff.stdin.end();
  await new Promise((r) => ff.on('close', r));
  await b.close();
})();
