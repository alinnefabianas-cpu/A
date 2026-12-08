const { chromium } = require('playwright');
const path = require('path');
const NM = '/home/user/A/zero-filtro/node_modules';
const OUT = '/home/user/A/zero-filtro/marketing/post-01';
const fs = require('fs');
const b64 = (f) => fs.readFileSync(f).toString('base64');
const css = `
@font-face{font-family:AB;src:url(data:font/woff2;base64,${b64(NM + '/@fontsource/archivo-black/files/archivo-black-latin-400-normal.woff2')})}
@font-face{font-family:SG;font-weight:300 700;src:url(data:font/woff2;base64,${b64(NM + '/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2')})}
*{box-sizing:border-box;margin:0}
body{width:var(--w);height:var(--h);overflow:hidden;background:#0c0a0f;color:#f4efe6;font-family:SG;position:relative;
background-image:radial-gradient(900px 700px at 0% 0%,rgba(255,61,127,.30),transparent 60%),radial-gradient(800px 600px at 110% 40%,rgba(215,255,61,.13),transparent 60%),radial-gradient(900px 600px at 50% 115%,rgba(90,215,255,.14),transparent 60%)}
.d{font-family:AB;text-transform:uppercase;line-height:.88}
.logo{font-family:AB;line-height:.85}.logo .f{color:#d7ff3d;display:block;transform:rotate(-2deg);transform-origin:left}.logo .dot{color:#ff3d7f}
.pill{display:inline-block;border:3px solid rgba(255,61,127,.5);background:rgba(255,61,127,.12);color:#ff3d7f;font-weight:700;letter-spacing:.14em;text-transform:uppercase;border-radius:999px;padding:12px 26px;font-size:24px}
.card{border-radius:44px;padding:56px;box-shadow:0 40px 80px -20px rgba(0,0,0,.8);font-family:AB;line-height:1.14;position:relative}
.black{background:#121016;border:3px solid rgba(255,255,255,.12);color:#f4efe6}
.white{background:#f4efe6;color:#0c0a0f}
.card .brand{position:absolute;left:56px;bottom:40px;font-family:SG;font-weight:700;font-size:20px;letter-spacing:.2em;opacity:.4}
.hl{background:#d7ff3d;color:#0c0a0f;padding:0 10px;border-radius:8px;box-decoration-break:clone;-webkit-box-decoration-break:clone}
.kicker{color:#ff3d7f;font-weight:700;letter-spacing:.2em;text-transform:uppercase;font-size:28px}
.foot{position:absolute;left:0;right:0;bottom:56px;text-align:center;font-size:26px;color:rgba(244,239,230,.5);letter-spacing:.06em}
.num{position:absolute;top:-26px;left:-14px;width:72px;height:72px;border-radius:50%;background:#ff3d7f;color:#fff;display:grid;place-items:center;font-family:AB;font-size:36px;box-shadow:0 10px 20px rgba(0,0,0,.5)}
`;
const swipe = `<div class="foot">arrasta para o lado →</div>`;
const combo = (kicker, before, ans, after, n) => `
<div style="position:absolute;inset:0;padding:90px 80px 150px;display:flex;flex-direction:column">
  <div class="kicker">${kicker}</div>
  <div style="flex:1;display:flex;align-items:center">
    <div class="card black" style="font-size:72px;width:100%;padding:72px 72px 110px">${before}<span class="hl">${ans}</span>${after}<div class="brand">ZERO FILTRO</div></div>
  </div>
  <div style="font-size:30px;color:rgba(244,239,230,.6)">Rodada ${n} · o juiz escolheu essa. Sem arrependimentos.</div>
</div>${swipe}`;
const slides = {
  '1-capa': `
<div style="position:absolute;right:-150px;top:330px;transform:rotate(12deg)"><div class="card white" style="width:400px;height:520px;font-size:42px">Uma conta conjunta com o amante.<div class="brand">ZERO FILTRO</div></div></div>
<div style="position:absolute;right:80px;top:640px;transform:rotate(-7deg)"><div class="card black" style="width:400px;height:520px;font-size:42px">Mãe, pai, eu preciso contar uma coisa sobre ____.<div class="brand">ZERO FILTRO</div></div></div>
<div style="position:absolute;left:80px;top:110px;right:80px">
  <span class="pill">+16 · humor sem filtro</span>
  <div class="logo" style="font-size:150px;margin-top:56px">ZERO<span class="f">FILTRO<span class="dot">.</span></span></div>
</div>
<div style="position:absolute;left:80px;bottom:150px;width:560px">
  <div class="d" style="font-size:66px;line-height:.95">O jogo de cartas para amigos que <span style="color:#d7ff3d">aguentam.</span></div>
  <div style="font-size:30px;margin-top:26px;color:rgba(244,239,230,.75)">Grátis, no navegador, sem baixar nada.</div>
</div>${swipe}`,
  '2-combo': combo('Exemplo 1', 'No meu velório, alguém com certeza vai comentar sobre ', 'a camisinha que está na carteira desde 2015', '.', 3),
  '3-combo': combo('Exemplo 2', 'Minha avó me ensinou que tudo na vida se resolve com ', 'uma pá, um saco de cal e nenhuma pergunta', '.', 5),
  '4-qual-vence': `
<div style="position:absolute;inset:0;padding:80px 80px 70px;display:flex;flex-direction:column;gap:34px">
  <div class="d" style="font-size:104px">Qual <span style="color:#d7ff3d">vence?</span></div>
  <div class="card black" style="font-size:58px;padding:48px 56px">Mãe, pai, eu preciso contar uma coisa sobre ____.</div>
  <div style="display:flex;flex-direction:column;gap:32px;margin-top:8px">
    ${['Um nude enviado no grupo da família.', 'Um teste de DNA de presente de Dia dos Pais.', 'Ver o próprio pai num aplicativo de namoro.']
      .map((t, i) => `<div class="card white" style="font-size:38px;padding:30px 44px 30px 84px;transform:rotate(${[-1.2, 0.8, -0.6][i]}deg)"><div class="num">${i + 1}</div>${t}</div>`)
      .join('')}
  </div>
  <div style="margin-top:auto;text-align:center;font-family:AB;font-size:40px;text-transform:uppercase">Comenta <span style="color:#ff3d7f">1, 2 ou 3</span> 👇</div>
</div>`,
  '5-cta': `
<div style="position:absolute;inset:0;padding:110px 80px;display:flex;flex-direction:column">
  <div class="logo" style="font-size:110px">ZERO<span class="f">FILTRO<span class="dot">.</span></span></div>
  <div class="d" style="font-size:74px;margin-top:70px;line-height:.98">Junta a galera.<br>Escolhe a pior resposta.<br><span style="color:#d7ff3d">Torce pro juiz.</span></div>
  <div style="margin-top:60px;display:flex;flex-direction:column;gap:22px;font-size:34px">
    <div>📱 Num celular só, passando de mão em mão</div>
    <div>🌐 Ou online, cada um no seu, com código da sala</div>
    <div>👥 De 3 a 10 jogadores · grátis · sem cadastro</div>
  </div>
  <div style="margin-top:auto;background:#d7ff3d;color:#0c0a0f;border-radius:32px;padding:38px;text-align:center;box-shadow:0 10px 0 #7f9a1a">
    <div class="d" style="font-size:58px">Link na bio</div>
    <div style="font-size:28px;font-weight:600;margin-top:10px">Salva esse post pra próxima resenha</div>
  </div>
</div>`,
};
const story = `
<div style="position:absolute;inset:0;padding:200px 80px 220px;display:flex;flex-direction:column;gap:44px">
  <span class="pill" style="align-self:flex-start">Zero Filtro · +16</span>
  <div class="d" style="font-size:120px">Qual <span style="color:#d7ff3d">vence?</span></div>
  <div class="card black" style="font-size:66px;padding:60px">Mãe, pai, eu preciso contar uma coisa sobre ____.</div>
  <div style="display:flex;flex-direction:column;gap:34px">
    ${['Um nude enviado no grupo da família.', 'Um teste de DNA de presente de Dia dos Pais.', 'Ver o próprio pai num aplicativo de namoro.']
      .map((t, i) => `<div class="card white" style="font-size:46px;padding:40px 48px 40px 86px;transform:rotate(${[-1.2, 0.8, -0.6][i]}deg)"><div class="num">${i + 1}</div>${t}</div>`)
      .join('')}
  </div>
  
</div>`;
(async () => {
  const b = await chromium.launch();
  const shot = async (name, html, w, h) => {
    const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    await p.setContent(`<html><head><style>:root{--w:${w}px;--h:${h}px}${css}</style></head><body>${html}</body></html>`);
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(200);
    await p.screenshot({ path: path.join(OUT, name + '.png') });
    await p.close();
  };
  for (const [n, h] of Object.entries(slides)) await shot(n, h, 1080, 1350);
  await shot('stories-qual-vence', story, 1080, 1920);
  await b.close();
})();
