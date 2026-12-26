import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
export const rnd = (s) => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, k) => a + (b - a) * k;
export const suave = (x) => { x = cl(x); return x * x * (3 - 2 * x); };
export const elast = (x) => { x = cl(x); return x === 0 ? 0 : x === 1 ? 1 : 1 + Math.pow(2, -9 * x) * Math.sin((x * 9 - .75) * 2.1) ; };
// cor: 'sat' do mundo (com onda que devolve a cor) e pedra que sobe pelo corpo
export const U = { sat: { value: 1 }, raio: { value: -1 }, centro: { value: new THREE.Vector2() } };
const UM = { value: 1 }, UN = { value: -1 }, UZ = { value: new THREE.Vector2() }, UB = { value: -99 };
export function tingir(m, u) {
  m.onBeforeCompile = (sh) => { sh.uniforms.uSat = u.sat ?? UM; sh.uniforms.uRaio = u.raio ?? UN; sh.uniforms.uCen = u.centro ?? UZ; sh.uniforms.uPed = u.pedra ?? UB;
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vMu;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvMu=(modelMatrix*vec4(transformed,1.)).xyz;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vMu;uniform float uSat,uRaio,uPed;uniform vec2 uCen;').replace('#include <color_fragment>', `#include <color_fragment>
      float gg=dot(diffuseColor.rgb,vec3(.3,.59,.11)); float dd=distance(vMu.xz,uCen); float ss=dd<uRaio?1.:uSat; diffuseColor.rgb=mix(vec3(gg),diffuseColor.rgb,ss);
      if(uRaio>0.&&uSat<.99) diffuseColor.rgb+=vec3(1.,.85,.4)*smoothstep(1.6,0.,abs(dd-uRaio))*1.2;
      if(uPed>-50.){ float j=vMu.y+sin(vMu.x*23.+vMu.z*17.)*.025; if(j<uPed){ float n=fract(sin(dot(floor(vMu*16.),vec3(12.9,78.2,37.7)))*43758.5); diffuseColor.rgb=vec3(.2+gg*.38+n*.05)*vec3(.96,1.,1.08);} else if(j<uPed+.035) diffuseColor.rgb=vec3(1.4,1.3,1.); }`); };
  m.customProgramCacheKey = () => 'cor'; m.needsUpdate = true; return m;
}
const cinzaDe = (c) => { const l = .3 * c.r + .59 * c.g + .11 * c.b; return new THREE.Color().setScalar(.16 + l * .5); };
// k: 0 = com cor, 1 = sem cor. chave = nome da peça (camisa, calca, sapato, cabelo...)
export function cinza(ch, mapa) { for (const [n, e] of Object.entries(ch.m)) { const k = typeof mapa === 'number' ? mapa : mapa[n] ?? (n === 'saia' ? mapa.calca : n === '#ffd9f0' ? mapa.cabelo : undefined) ?? mapa.resto ?? 0; e.m.color.lerpColors(e.o, e.c, cl(k)); } return ch; }
export const pedra = (ch, y) => { ch.u.pedra.value = y; return ch; };
const mats = {};
export const mat = (c) => mats[c] ??= new THREE.MeshLambertMaterial({ color: c });
const geos = {};
const cx = (w, h, d, r = .06) => geos[[w, h, d, r]] ??= new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.01, h / 2.01, d / 2.01));
export function box(p, w, h, d, c, x = 0, y = 0, z = 0, r) {
  const m = new THREE.Mesh(cx(w, h, d, r), typeof c === 'object' ? c : mat(c)); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; p.add(m); return m;
}
export function cil(p, r1, r2, h, c, x, y, z, n = 24) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, n), typeof c === 'object' ? c : mat(c)); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; p.add(m); return m;
}
export function placa(txt, w, h, bg, cor = '#fff') {
  const c = document.createElement('canvas'); c.width = 512; c.height = 512 * h / w; const g = c.getContext('2d');
  if (bg) { g.fillStyle = bg; g.fillRect(0, 0, c.width, c.height); }
  g.fillStyle = cor; g.textAlign = 'center'; g.textBaseline = 'middle'; let s = c.height * .8; g.font = `${s}px Lilita`;
  s *= Math.min(1, 470 / g.measureText(txt).width); g.font = `${s}px Lilita`; g.fillText(txt, 256, c.height / 2 + s * .04);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshLambertMaterial({ map: t, transparent: !bg }));
}
// junta tudo que é estático por material (menos draw calls)
export function fundir(g) {
  g.updateMatrixWorld(true); const inv = g.matrixWorld.clone().invert(); const m = new Map(), fora = [];
  g.traverse((o) => { if (!o.isMesh) return; if (o.material.map) { fora.push(o); return; }
    let q = o.geometry.clone(); if (q.index) q = q.toNonIndexed(); q.deleteAttribute('uv'); q.applyMatrix4(inv.clone().multiply(o.matrixWorld));
    (m.get(o.material) ?? m.set(o.material, []).get(o.material)).push(q); });
  const r = new THREE.Group();
  for (const o of fora) { const k = o.matrixWorld.clone().premultiply(inv); r.add(o); k.decompose(o.position, o.quaternion, o.scale); }
  for (const [k, l] of m) { const e = new THREE.Mesh(mergeGeometries(l), k); e.castShadow = e.receiveShadow = true; r.add(e); }
  r.position.copy(g.position); r.rotation.copy(g.rotation); r.scale.copy(g.scale); return r;
}
export function casa(cor, telhado, nome, w = 7, h = 6, d = 6) {
  const g = new THREE.Group();
  box(g, w, h, d, cor, 0, h / 2, 0, .05); box(g, w + .3, .5, d + .3, '#cbb99c', 0, .25, 0);
  const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(0, 2.6);
  const e = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }), mat(cor)); e.position.set(0, h, -d / 2); e.castShadow = true; g.add(e);
  const L = Math.hypot(w / 2, 2.6) + .7, a = Math.atan2(2.6, w / 2);
  for (const k of [-1, 1]) { const t = box(g, L, .35, d + 1, telhado, k * (w / 4 + .12), h + 1.3 + .12, 0, .05); t.rotation.z = -k * a; }
  box(g, .9, 1.8, .9, '#8a4b3c', w * .28, h + 2.4, -1);
  const f = d / 2;
  box(g, 1.5, 2.6, .16, '#fff3dc', 0, 1.6, f + .02); box(g, 1.2, 2.4, .2, telhado, 0, 1.5, f + .05); box(g, .12, .12, .15, '#ffd34d', .4, 1.5, f + .2);
  for (const X of [-w * .32, w * .32]) for (const Y of [1.9, h - 1.3]) {
    box(g, 1.5, 1.5, .14, '#fff3dc', X, Y, f + .02); box(g, 1.2, 1.2, .18, '#8fd6f5', X, Y, f + .04, .02); box(g, .09, 1.2, .22, '#fff3dc', X, Y, f + .05, .01); box(g, 1.2, .09, .22, '#fff3dc', X, Y, f + .05, .01);
  }
  const o = cil(g, .5, .5, .15, '#fff3dc', 0, h + 1.1, f + .05, 16); o.rotation.x = Math.PI / 2;
  if (nome) { for (let i = 0; i < 9; i++) { const t = box(g, w / 9, .14, 1.5, i % 2 ? '#fff' : telhado, -w / 2 + w / 18 + i * w / 9, 3.35, f + .65, .02); t.rotation.x = .4; }
    box(g, w * .74, 1.25, .25, telhado, 0, 4.35, f + .15); const p = placa(nome, w * .7, 1.1, null); p.position.set(0, 4.35, f + .3); g.add(p); }
  return g;
}
export function arvore(s = 1, k = 0) {
  const g = new THREE.Group(); cil(g, .22, .32, 2, '#8a5a3b', 0, 1, 0, 7);
  [[0, 3, 0, 1.5], [.9, 2.5, .3, 1], [-.8, 2.6, -.3, 1.1], [.1, 4, -.1, 1]].forEach(([x, y, z, r], i) => {
    const m = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), mat(['#58c13c', '#74d648', '#43a838'][(i + k) % 3])); m.position.set(x, y, z); m.castShadow = true; g.add(m); });
  g.scale.setScalar(s); return g;
}
const PI2 = Math.PI / 2;
export function mundo(cena) {
  const M = {};
  const chao = new THREE.Mesh(new THREE.CircleGeometry(420, 48), mat('#7bd04c')); chao.rotation.x = -Math.PI / 2; chao.receiveShadow = true; cena.add(chao);
  // praça com lajotas
  const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d'); g.fillStyle = '#d3bd9b'; g.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 8; y++) for (let x = 0; x < 5; x++) { g.fillStyle = ['#e6d2b0', '#dfc9a6', '#ead9ba'][Math.floor(rnd(x * 7 + y * 13) * 3)]; g.fillRect(((x + (y % 2) / 2) * 128 - 64) + 2, y * 64 + 2, 124, 60); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = 1000; t.repeat.set(9, 9); t.anisotropy = 8;
  const praca = new THREE.Mesh(new THREE.PlaneGeometry(44, 44), new THREE.MeshLambertMaterial({ map: t })); praca.rotation.x = -Math.PI / 2; praca.position.y = .03; praca.receiveShadow = true; cena.add(praca);
  for (const r of [0, Math.PI / 2]) { const ru = new THREE.Mesh(new THREE.PlaneGeometry(7, 200), mat('#8d8f9c')); ru.rotation.set(-Math.PI / 2, 0, r); ru.position.y = .015; ru.receiveShadow = true; cena.add(ru); }
  // prédios
  const P = ['#e8785a', '#4fb8a8', '#f3c35b', '#7a9be0', '#d98cb3', '#efe0c2'], T = ['#7b3b63', '#c2394f', '#33617f', '#8a4a2f'];
  const est = new THREE.Group();
  const poe = (x, z, ry, i, nome) => { const h = casa(P[i % 6], T[i % 4], nome, 7, 5.5 + (i % 3) * .6); h.position.set(x, 0, z); h.rotation.y = ry; return h; };
  M.padaria = fundir(casa('#f0a04b', '#c2394f', 'BAKERY')); M.padaria.position.set(-9.5, 0, -19); cena.add(M.padaria);
  M.escola = fundir(casa('#e8785a', '#33617f', 'SCHOOL', 8)); M.escola.position.set(9.5, 0, -19); cena.add(M.escola);
  let i = 0;
  for (const z of [-19, 19]) for (const x of [-18.5, 18.5, ...(z > 0 ? [-9.5, 9.5] : [])]) est.add(poe(x, z, z > 0 ? Math.PI : 0, i++));
  for (const x of [-25, 25]) for (const z of [-9.5, 9.5]) est.add(poe(x, z, x < 0 ? Math.PI / 2 : -Math.PI / 2, i++));
  for (let a = -5; a <= 5; a++) for (let b = -5; b <= 5; b++) if (a && b && Math.max(Math.abs(a), Math.abs(b)) > 2) est.add(poe(a * 11 - Math.sign(a) * 3, b * 12.5 - Math.sign(b) * 3, b > 0 ? Math.PI : 0, i++));
  cena.add(fundir(est));
  const v = new THREE.Group();
  for (const [x, z, s] of [[-14, -14, 1.1], [14, -14, 1.2], [-5, -20, .9], [5, -20, .9], [-19, 13.5, 1.2], [19, 13.5, 1.1], [-20, -14, 1], [20, -14, 1], [-19, 4.6, 1], [19, -4.6, 1]]) { const a = arvore(s, Math.abs(x | 0)); a.position.set(x, 0, z); v.add(a); }
  for (let k = 0; k < 170; k++) { const a = rnd(k) * 6.283, r = 75 + rnd(k + 500) * 110; const q = arvore(1.4 + rnd(k + 9) * 1.6, k); q.position.set(Math.cos(a) * r, 0, Math.sin(a) * r); v.add(q); }
  cena.add(fundir(v));
  // montanha
  const mg = new THREE.Group(); const mo = (r, h, x, z, c1) => { const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, 9, 1), new THREE.MeshLambertMaterial({ color: c1, flatShading: true })); m.position.set(x, h / 2, z); mg.add(m);
    const n = new THREE.Mesh(new THREE.ConeGeometry(r * .32, h * .32, 9, 1), new THREE.MeshLambertMaterial({ color: '#fff', flatShading: true })); n.position.set(x, h * .842, z); mg.add(n); };
  mo(62, 85, 0, -190, '#8d8bb5'); mo(50, 48, -75, -200, '#a19fc6'); mo(52, 52, 78, -205, '#9a98c0'); mo(45, 36, -140, -190, '#a9a7cc'); mo(45, 36, 145, -190, '#a9a7cc'); cena.add(mg);
  // fonte
  const f = new THREE.Group(); cil(f, 3.3, 3.5, .8, '#f4ead6', 0, .4, 0, 40); cil(f, 2.95, 2.95, .1, '#4cc7ee', 0, .8, 0, 40); cil(f, .5, .7, 2, '#f4ead6', 0, 1.4, 0, 16); cil(f, 1.5, .5, .4, '#f4ead6', 0, 2.3, 0, 24); cil(f, 1.3, 1.3, .1, '#4cc7ee', 0, 2.5, 0, 24); cil(f, .2, .3, .9, '#f4ead6', 0, 2.9, 0, 12);
  M.casinha = fundir(casa('#e8785a', '#33617f', null, 8)); M.casinha.position.set(9.5, 0, -19); M.casinha.visible = false; cena.add(M.casinha);
  M.fonte = fundir(f); M.fonte.position.set(0, 0, -5); cena.add(M.fonte);
  // caixa de correio (frente +z, aberta)
  const cc = new THREE.Group(); box(cc, .14, 1.2, .14, '#8a5a3b', 0, .6, 0);
  box(cc, .74, .06, .9, '#e23c4e', 0, 1.2, 0); box(cc, .06, .5, .9, '#e23c4e', -.34, 1.45, 0); box(cc, .06, .5, .9, '#e23c4e', .34, 1.45, 0); box(cc, .74, .06, .9, '#c22f41', 0, 1.72, 0); box(cc, .74, .55, .06, '#9e2436', 0, 1.46, -.42);
  box(cc, .06, .4, .06, '#ffd34d', .42, 1.65, .1); box(cc, .2, .14, .06, '#ffd34d', .42, 1.82, .19);
  const pt = box(cc, .7, .04, .5, '#e23c4e', 0, 1.18, .7); pt.rotation.x = .12;
  M.correio = fundir(cc); cena.add(M.correio); M.correio.position.set(6, 0, 5);
  // mesa e xícara
  const x = new THREE.Group(); cil(x, 1.1, 1.1, .1, '#b9784a', 0, 1.2, 0, 30); cil(x, .08, .12, 1.2, '#7c4c2c', 0, .6, 0, 10); cil(x, .34, .3, .03, '#fff', 0, 1.27, 0, 30);
  const xi = new THREE.Mesh(new THREE.CylinderGeometry(.24, .16, .3, 30, 1, true), new THREE.MeshLambertMaterial({ color: '#fff', side: 2 })); xi.position.y = 1.43; xi.castShadow = true; x.add(xi);
  cil(x, .2, .2, .02, '#a8673a', 0, 1.47, 0, 24); const al = new THREE.Mesh(new THREE.TorusGeometry(.08, .025, 8, 16), mat('#fff')); al.position.set(.26, 1.43, 0); x.add(al);
  M.mesa = x; x.position.set(-8, 0, 6); cena.add(x);
  const tw = new THREE.Group(), AR = ['#ff4f5e', '#ff9a2e', '#ffd93b', '#4fce5d', '#38b6ff', '#8a5cf0', '#ff6fb5']; for (let k = 0; k < 14; k++) cil(tw, 4.6 - k * .13, 4.75 - k * .13, 2.1, AR[k % 7], 0, 1.05 + k * 2.1, 0, 28);
  cil(tw, 4.2, 3.4, .8, '#ffc928', 0, 29.6, 0, 28); cil(tw, .01, 3.8, 6, '#ffc928', 0, 33, 0, 28); box(tw, 2.6, 4, .5, '#ffc928', 0, 2, 4.6); box(tw, 2.1, 3.6, .6, '#5a2a86', 0, 1.8, 4.65); for (let k = 0; k < 4; k++) box(tw, 1.3, 1.9, .4, '#fff3b0', 0, 8 + k * 5.5, 4.45 - k * .33);
  M.torre = fundir(tw); M.torre.visible = false; cena.add(M.torre);
  // casa do Sr. Grin
  const cg = new THREE.Group(); const c1 = casa('#fff0cf', '#e0604f', null, 8, 9, 7); cg.add(c1); const c2 = casa('#ffd08a', '#e0604f', null, 4.2, 14, 4.5); c2.position.set(-3.6, 0, -.6); cg.add(c2); M.casag = fundir(cg); M.casag.position.set(0, 0, -29); cena.add(M.casag);
  M.luzes = new THREE.Group(); for (const [x, y] of [[-2.5, 1.9], [2.6, 1.9], [2.6, 7.7], [-2.5, 7.7]]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 1.15), new THREE.MeshBasicMaterial({ color: '#ffd35c', fog: false })); m.position.set(x, y, -25.3); M.luzes.add(m); } cena.add(M.luzes);
  // muro para o teatro de sombras
  const mu = new THREE.Group(); box(mu, 26, 7.2, .5, '#f2d9a8', 0, 3.6, 0, .02); box(mu, 26.4, .5, .9, '#c9773f', 0, 7.3, 0, .05); box(mu, 26.2, .6, .7, '#c9a878', 0, .3, 0, .03); for (let k = 0; k < 34; k++) box(mu, 1.1, .34, .06, k % 3 ? '#e9cb94' : '#e2c088', (rnd(k) - .5) * 24, .95 + Math.floor(rnd(k + 60) * 11) * .52, .24, .02);
  M.muro = fundir(mu); M.muro.position.set(0, 0, -3.3); cena.add(M.muro);
  // interior (y=-50) e porão (y=-100)
  const sala = (y, piso, par, roda) => { const g = new THREE.Group(); for (let k = 0; k < 14; k++) box(g, 1, .2, 14, k % 2 ? piso[0] : piso[1], -6.5 + k, -.1, 0, .02); box(g, 14, 9, .3, par, 0, 4.5, -4, .01); for (const s of [-1, 1]) box(g, .3, 9, 14, par, s * 7, 4.5, 0, .01); box(g, 14, .35, .2, roda, 0, .18, -3.8, .03); return g; };
  const q1 = sala(0, ['#c98f5c', '#bd8351'], '#9fd6d2', '#fff3df'); for (const [x, yy, c] of [[-4.6, 4.2, '#d9a441'], [4.7, 4.4, '#d9a441']]) { box(q1, 1.5, 1.9, .14, c, x, yy, -3.78, .04); box(q1, 1.2, 1.6, .16, '#bfe9ff', x, yy, -3.76, .02); } M.sala = fundir(q1); M.sala.position.y = -50; cena.add(M.sala);
  M.porta = new THREE.Group(); box(M.porta, 2, 3.4, .16, '#3a2a1e', 0, 1.7, 0); box(M.porta, 1.7, 3.1, .22, '#8a5a3b', 0, 1.6, 0); box(M.porta, .16, .16, .3, '#ffd34d', .6, 1.6, 0); const fr = new THREE.Mesh(new THREE.PlaneGeometry(1.75, .1), new THREE.MeshBasicMaterial({ color: '#ffe08a' })); fr.position.set(0, .07, .14); M.porta.add(fr); M.porta.position.set(4.6, -50, -3.75); cena.add(M.porta);
  const q2 = sala(0, ['#77727e', '#6d6875'], '#8f8a99', '#5c5766'); for (let k = 0; k < 40; k++) box(q2, 1.2, .5, .06, k % 2 ? '#857f90' : '#99939f', (rnd(k) - .5) * 13, .6 + Math.floor(rnd(k + 80) * 12) * .62, -3.84, .03); for (const [x, z, s] of [[-3.1, -2.9, 1.1], [3.3, -3, 1.3], [3.2, -3, .8]]) box(q2, s, s, s, '#a9743f', x, s / 2 + (s < 1 ? 1.3 : 0), z, .05); M.porao = fundir(q2); M.porao.position.y = -100; cena.add(M.porao);
  const ca = new THREE.Group(); box(ca, 2.2, 1, 1.1, '#ffffff', 0, .85, 0); box(ca, 2.24, .3, 1.14, '#ff6fb5', 0, 1.1, 0); for (const X of [-.7, .7]) { const q = cil(ca, .36, .36, .1, '#5a4636', X, .36, .55, 18); q.rotation.x = PI2; } for (const X of [-1, 1]) box(ca, .07, 1.7, .07, '#fff', X, 2.1, -.4); for (let k = 0; k < 8; k++) box(ca, .32, .1, 1.6, k % 2 ? '#fff' : '#ff6fb5', -1.12 + k * .32, 2.95, 0, .03);
  M.carro = fundir(ca); M.carro.position.set(-8, 0, 3); cena.add(M.carro);
  const cm = new THREE.Group(); box(cm, 1.5, .35, 2.8, '#8a5a3b', 0, .3, 0); box(cm, 1.4, .3, 2.7, '#f4ead6', 0, .6, 0, .1); box(cm, 1.55, 1.3, .15, '#8a5a3b', 0, .7, -1.4); box(cm, 1, .22, .6, '#fff', 0, .82, -.98, .1);
  M.cama = fundir(cm); M.cama.position.set(9, 0, 6); cena.add(M.cama);
  M.colcha = box(cena, 1.5, .34, 1.7, '#b9b3aa', 9, .86, 6.5, .12);
  // nuvens
  const nu = new THREE.Group(); for (let k = 0; k < 16; k++) for (let j = 0; j < 4; j++) { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(7 + rnd(k * 4 + j) * 6, 2), mat('#ffffff')); m.scale.y = .5; m.position.set(Math.cos(k * 1.7) * (130 + k * 6) + j * 9 - 14, 62 + rnd(k) * 30 + (j % 2) * 3, Math.sin(k * 1.7) * (130 + k * 6)); nu.add(m); }
  M.nuvens = fundir(nu); M.nuvens.children.forEach((m) => { m.castShadow = m.receiveShadow = false; m.material = new THREE.MeshLambertMaterial({ color: '#fff', emissive: '#8fa3b5' }); }); cena.add(M.nuvens);
  const fora = new Set(); M.torre.traverse((o) => o.material && fora.add(o)); // a torre usa materiais próprios, sempre vivos
  const cop = new Map(); M.torre.traverse((o) => { if (o.isMesh) o.material = cop.get(o.material) ?? (cop.set(o.material, o.material.clone()), cop.get(o.material)); });
  cena.traverse((o) => { if (o.isMesh && o.material.isMeshLambertMaterial && !fora.has(o)) tingir(o.material, U); });
  M.correio.visible = M.mesa.visible = false;
  return M;
}
// ---------- personagens ----------
export function rosto(ch, { olho = 'normal', boca = 'sorriso', abre = 0, ox = 0, oy = 0, pisca = false } = {}) {
  const k = [olho, boca, Math.round(abre * 5), Math.round(ox * 6), Math.round(oy * 6), pisca].join(); if (ch.fk === k) return; ch.fk = k;
  const g = ch.g2; g.clearRect(0, 0, 256, 256); g.lineCap = 'round'; const E = '#221a2b';
  for (const s of [-1, 1]) { const X = 128 + s * 50, Y = 108;
    if (pisca || olho === 'feliz') { g.strokeStyle = E; g.lineWidth = 9; g.beginPath(); olho === 'feliz' ? g.arc(X, Y + 10, 20, Math.PI * 1.1, Math.PI * 1.9) : (g.moveTo(X - 20, Y), g.lineTo(X + 20, Y)); g.stroke(); }
    else { const R = olho === 'susto' ? 32 : 27; g.fillStyle = '#fff'; g.strokeStyle = E; g.lineWidth = 5; g.beginPath(); g.ellipse(X, Y, R * .86, R, 0, 0, 7); g.fill(); g.stroke();
      const px = X + ox * 11, py = Y + oy * 11, pr = olho === 'susto' ? 12 : olho === 'mau' ? 11 : 17; g.fillStyle = ch.op.iris ?? '#4a2f1d'; g.beginPath(); g.arc(px, py, pr, 0, 7); g.fill(); g.fillStyle = E; g.beginPath(); g.arc(px, py, pr * .6, 0, 7); g.fill(); if (olho !== 'mau') { g.fillStyle = '#fff'; g.beginPath(); g.arc(px - 5, py - 6, 5, 0, 7); g.fill(); }
      if (olho === 'mau' || olho === 'bravo') { g.save(); g.beginPath(); g.ellipse(X, Y, R * .86 + 3.5, R + 3.5, 0, 0, 7); g.clip(); g.fillStyle = ch.op.pele; g.beginPath(); g.moveTo(X - 36, Y - 38); g.lineTo(X + 36, Y - 38); g.lineTo(X + 36, Y - (s > 0 ? 26 : 6)); g.lineTo(X - 36, Y - (s > 0 ? 6 : 26)); g.fill(); g.restore(); } }
    g.strokeStyle = ch.op.sobr ?? '#3a241c'; g.lineWidth = 11; const d = { bravo: 13, mau: 12, triste: -11, susto: -4 }[olho] ?? 0, up = olho === 'susto' ? 48 : olho === 'mau' || olho === 'bravo' ? 28 : 42;
    g.beginPath(); g.moveTo(X - s * 22, Y - up + d); g.lineTo(X + s * 22, Y - up - d); g.stroke(); }
  g.strokeStyle = E; g.fillStyle = '#7a2230'; g.lineWidth = 7; g.beginPath(); const Y = 186;
  if (boca === 'dentes') { const a = 7 + abre * 9; g.fillStyle = '#fff'; g.beginPath(); g.moveTo(74, Y - 22); g.quadraticCurveTo(128, Y + 6 - a, 182, Y - 22); g.quadraticCurveTo(128, Y + 34 + a * 2, 74, Y - 22); g.fill(); g.stroke(); g.save(); g.clip(); g.lineWidth = 4; for (let q = 88; q < 182; q += 15) { g.beginPath(); g.moveTo(q, Y - 40); g.lineTo(q, Y + 40); g.stroke(); } g.restore(); }
  else if (abre > .08) { g.ellipse(128, Y, 20 + abre * 14, 5 + abre * 30, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#fff'; g.fillRect(114, Y - 3 - abre * 25, 28, 4 + abre * 7); }
  else { if (boca === 'sorriso') g.arc(128, Y - 24, 32, .5, Math.PI - .5); else if (boca === 'triste') g.arc(128, Y + 26, 28, Math.PI + .6, -.6); else if (boca === 'mau') { g.moveTo(92, Y - 6); g.quadraticCurveTo(130, Y + 22, 170, Y - 18); } else { g.moveTo(110, Y); g.lineTo(146, Y); } g.stroke(); }
  ch.tex.needsUpdate = true;
}
export function pessoa(op) {
  const G = new THREE.Group(), ch = { G, op }; const { pele = '#f0b48c', cabelo = '#4a2c20', camisa = '#4fb8a8', calca = '#3b4668', sapato = '#fff', manga = camisa, est = 'curto' } = op;
  const corpo = ch.corpo = new THREE.Group(); G.add(corpo);
  const tronco = new THREE.Group(); tronco.position.y = .72; corpo.add(tronco); ch.tronco = tronco;
  box(tronco, .8, .74, .44, camisa, 0, .37, 0, .07); box(tronco, .78, .12, .46, calca, 0, .05, 0, .04);
  if (op.simbolo) { const p = placa(op.simbolo, .36, .36, null, op.corS ?? '#fff'); p.position.set(0, .42, .228); tronco.add(p); }
  if (op.jardineira) { box(tronco, .54, .4, .47, op.jardineira, 0, .25, .012, .04); for (const s of [-1, 1]) { box(tronco, .1, .42, .47, op.jardineira, s * .24, .55, .008, .03); box(tronco, .08, .08, .03, '#ffd34d', s * .24, .42, .25, .02); } }
  if (op.casaco) { for (const s of [-1, 1]) { box(tronco, .16, .7, .04, '#ffd34d', s * .13, .38, .22, .02); box(tronco, .36, .14, .5, '#ffd34d', s * .4, .74, 0, .05); } box(tronco, .92, 1.25, .06, '#f8f0e0', 0, .1, -.27, .04); box(tronco, .8, 1.15, .05, op.casaco, 0, .1, -.3, .04); }
  if (op.saia) box(tronco, .92, .34, .58, op.saia, 0, .02, 0, .1);
  const membro = (x, y, w, h, c1, c2, h2) => { const p = new THREE.Group(); p.position.set(x, y, 0); box(p, w, h - h2, w * 1.05, c1, 0, -(h - h2) / 2, 0, .06); box(p, w * .98, h2, w * 1.03, c2, 0, -h + h2 / 2, 0, .06); return p; };
  ch.pE = membro(-.2, .72, .37, .72, calca, sapato, .2); ch.pD = membro(.2, .72, .37, .72, calca, sapato, .2); for (const p of [ch.pE, ch.pD]) box(p, .37, .16, .16, sapato, 0, -.64, .22, .06); corpo.add(ch.pE, ch.pD);
  ch.bE = membro(-.57, .7, .31, .76, manga, pele, .34); ch.bD = membro(.57, .7, .31, .76, manga, pele, .34); tronco.add(ch.bE, ch.bD);
  const c = ch.cab = new THREE.Group(); c.position.y = .76; tronco.add(c); box(c, .74, .68, .68, pele, 0, .36, 0, .12);
  const cv = document.createElement('canvas'); const Q = op.hd ? 1024 : 256; cv.width = cv.height = Q; ch.g2 = cv.getContext('2d'); ch.g2.scale(Q / 256, Q / 256); ch.tex = new THREE.CanvasTexture(cv); ch.tex.colorSpace = THREE.SRGBColorSpace;
  const fa = new THREE.Mesh(new THREE.PlaneGeometry(.64, .64), new THREE.MeshLambertMaterial({ map: ch.tex, transparent: true })); fa.receiveShadow = true; fa.position.set(0, .35, .345); c.add(fa);
  box(c, .8, .2, .76, cabelo, 0, .68, -.02, .08); box(c, .8, .55, .2, cabelo, 0, .46, -.3, .08);
  if (est === 'cachos') for (let i = 0; i < 9; i++) box(c, .26, .24, .26, cabelo, -.3 + (i % 3) * .3, .78 + rnd(i) * .06, .24 - ((i / 3) | 0) * .28, .1);
  if (est === 'curto') { box(c, .5, .14, .16, cabelo, -.12, .66, .3, .06); }
  if (est === 'longo') for (const s of [-1, 1]) box(c, .14, .72, .5, cabelo, s * .39, .36, -.1, .06);
  if (est === 'coques') { for (const s of [-1, 1]) { box(c, .34, .34, .34, cabelo, s * .34, .92, -.05, .15); box(c, .2, .08, .2, '#ff5fa2', s * .3, .77, -.05, .03); } box(c, .74, .12, .1, cabelo, 0, .64, .33, .04); }
  if (op.bone) { box(c, .8, .3, .76, op.gorro, 0, .78, 0, .13); box(c, .62, .07, .36, op.gorro, 0, .68, .48, .03); } else if (op.gorro) { box(c, .82, .3, .78, op.gorro, 0, .78, 0, .13); box(c, .85, .15, .81, '#ffe9c7', 0, .64, 0, .05); box(c, .2, .2, .2, '#ffe9c7', 0, .99, 0, .09); }
  if (op.coroa) { box(c, .84, .2, .8, '#ffc928', 0, .84, 0, .03); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283; box(c, .15, .3, .15, '#ffc928', Math.cos(a) * .34, 1.0, Math.sin(a) * .32, .03); } box(c, .13, .13, .05, '#ff3d6e', 0, .85, .41, .03); box(c, .5, .1, .08, cabelo, 0, .17, .34, .03).visible = false; }
  if (op.cachecol) { box(tronco, .74, .2, .6, op.cachecol, 0, .77, 0, .08); const f = ch.ponta = box(tronco, .2, .55, .1, op.cachecol, .18, .48, .27, .04); f.rotation.z = .08; }
  if (op.rabo) { for (const d of [-1, 1]) { box(c, .2, .2, .2, '#ffd9f0', d * .45, .56, -.08, .07); box(c, .3, .34, .3, cabelo, d * .57, .42, -.08, .12); box(c, .25, .42, .25, cabelo, d * .61, .12, -.08, .11); } box(c, .76, .14, .12, cabelo, 0, .63, .32, .05); }
  if (op.cartola) { box(c, 1.02, .08, .98, op.cartola, 0, .76, 0, .03); box(c, .68, .62, .64, op.cartola, 0, 1.08, 0, .05); box(c, .7, .13, .66, '#ffc928', 0, .87, 0, .03); }
  if (op.listras) { op.listras.forEach((q, i) => { box(tronco, .815, .105, .455, q, 0, .1 + i * .112, 0, .03); }); for (const s of [-1, 1]) box(tronco, .1, .74, .04, '#ffc928', s * .09, .38, .235, .02); box(tronco, .9, 1.1, .06, op.listras[4], 0, .15, -.27, .03); box(c, .3, .2, .12, cabelo, 0, .06, .34, .05); }
  if (op.chef) { box(c, .72, .22, .68, '#ffffff', 0, .8, 0, .04); box(c, .92, .4, .88, '#ffffff', 0, 1.05, 0, .19); }
  if (op.gravata) { for (const s of [-1, 1]) box(tronco, .17, .15, .07, op.gravata, s * .1, .67, .24, .04); box(tronco, .26, .5, .02, '#f4efe2', 0, .42, .222, .01); }
  if (op.avental) box(tronco, .6, .62, .03, op.avental, 0, .3, .235, .02);
  if (op.capuz) { box(tronco, .7, .24, .3, camisa, 0, .74, -.2, .1); box(tronco, .44, .22, .04, op.capuz, 0, .18, .225, .03); for (const s of [-1, 1]) box(tronco, .035, .26, .03, '#fff', s * .1, .56, .23, .01); }
  if (op.oculos) for (const s of [-1, 1]) box(c, .2, .05, .04, '#222', s * .13, .3, .37, .01);
  ch.u = { pedra: { value: -99 } }; ch.m = {}; ch.base = 0; const nomes = {}; for (const k of ['camisa', 'calca', 'sapato', 'cabelo', 'gorro', 'cachecol', 'casaco', 'saia']) if (op[k]) nomes['#' + mat(op[k]).color.getHexString()] = k;
  G.traverse((o) => { if (!o.isMesh) return; if (o.material.map) { tingir(o.material, ch.u); return; } const h = '#' + o.material.color.getHexString(), n = nomes[h] ?? h, cp = h === '#' + mat(pele).color.getHexString();
    if (cp) { ch.mp ??= tingir(new THREE.MeshLambertMaterial({ color: h }), ch.u); o.material = ch.mp; return; }
    ch.m[n] ??= (() => { const m = tingir(new THREE.MeshLambertMaterial({ color: h }), ch.u); return { m, o: m.color.clone(), c: cinzaDe(m.color) }; })(); o.material = ch.m[n].m; });
  G.visible = false; return ch;
}
// ---------- sombras independentes ----------
export function sombra(op) { // gêmeo preto, projetado no chão ou na parede; pode fazer outra pose
  const sh = pessoa({ ...op, hd: 1 }); sh.mat = new THREE.MeshBasicMaterial({ color: '#33264f', side: 2, fog: false }); sh.face = null;
  sh.G.traverse((o) => { if (!o.isMesh) return; o.castShadow = o.receiveShadow = false; if (o.material.map) { if (o.material.map === sh.tex) { sh.face = o; o.material = new THREE.MeshBasicMaterial({ map: sh.tex, transparent: true, side: 2, fog: false }); } else o.visible = false; } else o.material = sh.mat; });
  sh.garras = []; for (const b of [sh.bE, sh.bD]) for (const d of [-1, 0, 1]) { const m = new THREE.Mesh(new THREE.ConeGeometry(.055, .42, 5), sh.mat); m.position.set(d * .11, -.93, 0); m.rotation.x = PI2 * 2; b.add(m); sh.garras.push(m); }
  const h = sh.martelo = new THREE.Group(); const cb = new THREE.Mesh(new THREE.BoxGeometry(.1, 1.2, .1), sh.mat), cc = new THREE.Mesh(new THREE.BoxGeometry(.75, .42, .4), sh.mat); cb.position.set(0, -1.2, 0); cc.position.set(0, -1.85, 0); h.add(cb, cc); sh.bD.add(h);
  sh.P = new THREE.Group(); sh.P.matrixAutoUpdate = false; sh.P.add(sh.G); sh.G.traverse((o) => { o.frustumCulled = false; }); return sh;
}
export function copia(sh, ch) { sh.G.visible = true; sh.G.position.copy(ch.G.position); sh.G.rotation.copy(ch.G.rotation); sh.G.scale.copy(ch.G.scale); for (const k of ['pE', 'pD', 'bE', 'bD', 'cab', 'tronco', 'corpo']) { sh[k].rotation.copy(ch[k].rotation); sh[k].scale.set(1, 1, 1); } sh.corpo.position.copy(ch.corpo.position); sh.corpo.scale.copy(ch.corpo.scale); sh.garras.forEach((g) => { g.visible = false; }); sh.martelo.visible = false; sh.face.visible = false; sh.mat.color.set('#33264f'); return sh; }
export function noChao(sh, dx = .75, dz = .6, lev = 0) { const y0 = sh.G.position.y, z0 = sh.G.position.z; sh.P.matrix.set(1, dx, 0, -dx * y0, 0, lev, .012 * (1 - lev), y0 + .055 - lev * y0 - .012 * (1 - lev) * z0, 0, dz, 1, -dz * y0, 0, 0, 0, 1); sh.P.matrixWorldNeedsUpdate = true; return sh; }
export function naParede(sh, zw, s = 1.5, off = .8, sub = 0) { const x0 = sh.G.position.x, y0 = sh.G.position.y, z0 = sh.G.position.z; sh.P.matrix.set(s, 0, 0, x0 - s * x0 + off, 0, s, 0, y0 - s * y0 + sub, 0, 0, .06, zw - .06 * z0, 0, 0, 0, 1); sh.P.matrixWorldNeedsUpdate = true; return sh; }
export function monstro(sh, { garras = 1, olhos = 0, abre = 0, braco = 1.25 } = {}) { sh.garras.forEach((g) => { g.visible = garras > 0; }); sh.bE.scale.y = sh.bD.scale.y = garras > 0 ? braco : 1; sh.face.visible = olhos > 0; if (olhos > 0) { const g = sh.g2; g.clearRect(0, 0, 256, 256); g.fillStyle = '#fff'; const e = olhos;
    for (const s of [-1, 1]) { g.beginPath(); g.moveTo(128 + s * 18, 118); g.quadraticCurveTo(128 + s * 50, 118 - 46 * e, 128 + s * 92, 118 - 52 * e); g.quadraticCurveTo(128 + s * 70, 118 + 22 * e, 128 + s * 18, 118); g.fill(); }
    if (e > .6) { const k = (e - .6) / .4, n = 9, A = 16 + abre * 30; g.beginPath(); for (let i = 0; i <= n; i++) { const x = 128 + (i / n - .5) * 190 * k, y = 170 + Math.sin(i / n * Math.PI) * 26; g.lineTo(x, y - (i % 2 ? 0 : 13)); } for (let i = n; i >= 0; i--) { const x = 128 + (i / n - .5) * 190 * k, y = 170 + Math.sin(i / n * Math.PI) * (26 + A); g.lineTo(x, y + (i % 2 ? 12 : -2)); } g.fill(); } sh.tex.needsUpdate = true; } return sh; }
export function pose(ch, x, y, z, ry = 0, s = 1) { ch.G.visible = true; ch.G.position.set(x, y, z); ch.G.rotation.set(0, ry, 0); ch.G.scale.setScalar(s);
  for (const k of ['pE', 'pD', 'bE', 'bD', 'cab', 'tronco', 'corpo']) ch[k].rotation.set(0, 0, 0); ch.corpo.position.y = 0; ch.corpo.scale.set(1, 1, 1); ch.u.pedra.value = -99; cinza(ch, ch.base); return ch; }
export const parado = (c, t) => { c.corpo.scale.y = 1 + Math.sin(t * 4) * .012; c.bE.rotation.z = -.07; c.bD.rotation.z = .07; return c; };
export const anda = (c, t, v = 9, a = .75) => { const k = Math.sin(t * v) * a; c.pE.rotation.x = k; c.pD.rotation.x = -k; c.bE.rotation.x = -k; c.bD.rotation.x = k; c.corpo.position.y = Math.abs(Math.cos(t * v)) * .07; c.tronco.rotation.x = .08; return c; };
export const vibra = (c, t, f = 0) => { const k = Math.abs(Math.sin(t * 7.48 + f)); c.corpo.position.y = k * .22; c.bE.rotation.set(0, 0, -2.6 - k * .35); c.bD.rotation.set(0, 0, 2.6 + k * .35); return c; };

export function chapeu(cor = '#8a5cf0', fita = '#ffd34d') { const g = new THREE.Group(); const c = (r1, r2, h, y, k) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, 28), new THREE.MeshLambertMaterial({ color: k })); m.position.y = y; m.castShadow = true; g.add(m); }; c(.98, 1.04, .1, 0, cor); c(.5, .6, .55, .3, cor); c(.605, .615, .14, .12, fita); return g; }
