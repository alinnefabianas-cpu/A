// shots/_town.js — "In this town, whatever a cat sits on becomes theirs": street (side view), town map (top-down),
// clock tower, perch close-up, cat face close-ups and the rule board.
import { E, V, S, mood, layer, blurLayer, veil, backdrop, ease, prog, clamp, lerp, wordTime, seg, circle, ring, rr, poly, glow, alpha, shade, text, FONTS, rng } from '/engine/core.js';
import * as FX from '/engine/fx2d.js';
import { drawCat, bigCatFace, COLLAR } from '../_cat.js';

// ---- cast: every cat is ink; who they are = size + collar colour (= their ownership colour) ----
export const CAST = {
  boss: { s: 2.3, col: '#ff4d6d' },
  pip: { s: 1.9, col: COLLAR, kitten: true },
  c1: { s: 1.6, col: '#8fd3ff' }, c2: { s: 1.6, col: '#9be7a0' }, c3: { s: 1.6, col: '#c9a8ff' },
  c4: { s: 1.6, col: '#ffb38a' }, c5: { s: 1.6, col: '#7fe0d0' },
};
const colOf = (who) => (CAST[who] || {}).col || who || null;
const wt = (info, word, fb) => { if (word == null) return fb; if (typeof word === 'number') return word * info.dur; const w = wordTime(word, info.shot.start - 0.3); return w == null || w > info.shot.end + 0.2 ? fb : Math.max(0, w - info.shot.start); };

function paw(g, x, y, r, col, a = 1) {
  if (a <= 0) return; g.save(); g.globalAlpha *= a; glow(g, x, y, r * 3.2, col, 0.45);
  g.fillStyle = col; g.beginPath(); g.ellipse(x, y + r * 0.35, r * 0.62, r * 0.5, 0, 0, 7); g.fill();
  for (const [dx, dy] of [[-0.62, -0.28], [-0.22, -0.62], [0.22, -0.62], [0.62, -0.28]]) { g.beginPath(); g.ellipse(x + dx * r, y + dy * r, r * 0.22, r * 0.28, dx * 0.5, 0, 7); g.fill(); }
  g.restore();
}
function claimRing(g, x, y, t0, t, col) { const ph = t - t0; if (ph < 0 || ph > 1.4) return; for (let k = 0; k < 3; k++) { const p = clamp((ph - k * 0.12) / 1.0); if (p <= 0 || p >= 1) continue; g.save(); g.globalCompositeOperation = 'lighter'; ring(g, x, y, 40 + p * 520, 10 * (1 - p) + 2, alpha(col, 0.8 * (1 - p))); g.restore(); } }

// ---- town backdrop (side view). returns ground line + centre ----
export function townBack(g, t, cam, o = {}) {
  const M = mood(o.mood || 'dusk'), GY = E.H * V(0.8, 0.66), CX = E.W / 2, night = o.mood === 'night';
  layer(g, cam, 0.15, (g) => {
    backdrop(g, M.sky);
    if (night) { FX.stars(g, t, { count: 160, area: [-E.W * 0.5, -E.H * 0.2, E.W * 2, E.H * 0.7] }); FX.moon(g, E.W * 0.74, E.H * 0.16, 54); }
    else FX.sun(g, E.W * 0.28, E.H * (o.mood === 'golden' ? 0.3 : 0.4), 70, '#fff3e6', M.key || '#ffd0b0', 5);
    FX.clouds(g, { y: E.H * 0.1, h: E.H * 0.2, color: '#fff0f4', a: night ? 0.04 : 0.1, seed: 3 });
  });
  layer(g, cam, 0.4, (g) => FX.skyline(g, { x: -E.W * 0.6, y: GY - 120, w: E.W * 2.2, maxH: E.H * 0.24, color: night ? '#24102a' : shade(M.dark || '#2a1222', 0.15), windowColor: alpha(o.redTown ? '#ff4d6d' : (M.practical || '#ffd8c0'), night ? 0.9 : 0.5), seed: 31 }));
  layer(g, cam, 0.7, (g) => {
    const cols = ['#4a2440', '#3c1c36', '#55304a', '#40203a'];
    for (let i = -3; i < 6; i++) { const w = 330, h = 420 + ((i * 97) % 5 + 5) % 5 * 60, x = i * (w + 24) - 90; FX.facade(g, { x, y: GY - 40, w, h, color: cols[(i + 4) % 4], win: o.redTown ? '#ff6a84' : (M.practical || '#ffd8c0'), dark: '#22101c', cols: 3, rows: 3, lit: night ? 0.7 : 0.35, seed: 40 + i });
      poly(g, [[x - 10, GY - 40 - h], [x + w / 2, GY - 40 - h - 70], [x + w + 10, GY - 40 - h]], shade(cols[(i + 4) % 4], -0.25)); }
  });
  layer(g, cam, 1, (g) => {
    g.fillStyle = M.floor || '#46243a'; g.fillRect(-E.W, GY - 40, E.W * 3, E.H);
    g.fillStyle = 'rgba(255,220,235,.10)'; g.fillRect(-E.W, GY - 40, E.W * 3, 14);
    FX.floorLines(g, GY, E.H, 'rgba(0,0,0,.18)');
    for (const lx of [-260, E.W + 120]) FX.lampPost(g, lx, GY + 10, 520, { on: night || o.mood === 'dusk', light: M.practical || '#ffd8c0' });
  });
  return { M, GY, CX, rimDir: [-0.5, -1] };
}

// ---- props: draw full colour, or as a flat silhouette in `mono` (used for the ownership outline). returns sit points ----
const SPOTS = { window: { windowsill: [0, -240] }, fish: { fish: [-40, -160] }, fountain: { fountain: [-170, -112] }, box: { top: [0, -150] }, car: { top: [0, -208] }, mat: { top: [0, -12] }, milk: { top: [0, 0] }, none: {} };
function prop(g, name, x, y, s, t, M, mono) {
  const F = (c) => mono || c; g.save(); g.translate(x, y); g.scale(s, s);
  switch (name) {
    case 'window': {
      rr(g, -280, -620, 560, 600, 16); g.fillStyle = F('#5a3048'); g.fill();
      if (!mono) { g.fillStyle = backdropGrad(g, M); g.fillRect(-190, -560, 380, 300); glow(g, 0, -420, 260, '#ffe0c8', 0.35); g.strokeStyle = '#2a1222'; g.lineWidth = 14; g.strokeRect(-190, -560, 380, 300); seg(g, [[0, -560], [0, -260]], 10, '#2a1222'); seg(g, [[-190, -410], [190, -410]], 10, '#2a1222'); }
      rr(g, -230, -252, 460, 28, 8); g.fillStyle = F('#7a4a64'); g.fill();
      break;
    }
    case 'fish': {
      for (const sx of [-1, 1]) { g.fillStyle = F('#2a1222'); g.fillRect(sx * 190 - 8, -360, 16, 220); }
      for (let i = 0; i < 8; i++) { g.fillStyle = F(i % 2 ? '#ffe0ea' : '#ff6f9c'); g.beginPath(); g.moveTo(-220 + i * 55, -360); g.lineTo(-165 + i * 55, -360); g.lineTo(-160 + i * 55, -300); g.quadraticCurveTo(-187 + i * 55, -280, -215 + i * 55, -300); g.closePath(); g.fill(); }
      rr(g, -230, -160, 460, 160, 14); g.fillStyle = F('#3a1a30'); g.fill();
      if (!mono) { g.fillStyle = '#4e2842'; g.fillRect(-230, -160, 460, 18); for (let i = 0; i < 4; i++) { const fx = 40 + i * 48, fy = -176 - (i % 2) * 6; g.fillStyle = '#a8d8ff'; g.beginPath(); g.ellipse(fx, fy, 22, 10, 0.1, 0, 7); g.fill(); poly(g, [[fx - 20, fy], [fx - 36, fy - 10], [fx - 36, fy + 10]], '#a8d8ff'); circle(g, fx + 12, fy - 2, 2.5, '#1a0c16'); } }
      break;
    }
    case 'fountain': {
      rr(g, -40, -300, 80, 200, 12); g.fillStyle = F('#4a2440'); g.fill();
      g.fillStyle = F('#5a3050'); g.beginPath(); g.ellipse(0, -300, 110, 26, 0, 0, 7); g.fill();
      rr(g, -240, -120, 480, 120, 30); g.fillStyle = F('#4a2440'); g.fill();
      if (!mono) { g.fillStyle = '#6a3a5c'; g.fillRect(-240, -120, 480, 14);
        g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = 'rgba(190,230,255,.55)'; g.lineWidth = 6; g.setLineDash([22, 16]); g.lineDashOffset = -t * 120;
        for (const sx of [-1, 1]) { g.beginPath(); g.moveTo(sx * 30, -310); g.quadraticCurveTo(sx * 150, -400, sx * 180, -120); g.stroke(); }
        g.beginPath(); g.moveTo(0, -310); g.lineTo(0, -420 + Math.sin(t * 6) * 6); g.stroke(); g.restore(); glow(g, 0, -150, 220, '#bfe6ff', 0.18); }
      break;
    }
    case 'box': {
      rr(g, -120, -150, 240, 150, 6); g.fillStyle = F('#7a4c38'); g.fill();
      poly(g, [[-120, -150], [-170, -110], [-120, -110]], F('#8e5c44')); poly(g, [[120, -150], [170, -110], [120, -110]], F('#8e5c44'));
      if (!mono) { seg(g, [[-120, -120], [120, -120]], 4, 'rgba(0,0,0,.25)'); }
      break;
    }
    case 'car': {
      rr(g, -260, -140, 520, 100, 40); g.fillStyle = F('#5a2c4c'); g.fill();
      rr(g, -150, -212, 300, 90, 44); g.fill();
      if (!mono) { rr(g, -126, -196, 120, 62, 18); g.fillStyle = 'rgba(255,220,230,.35)'; g.fill(); rr(g, 10, -196, 116, 62, 18); g.fill(); circle(g, 236, -100, 14, '#ffe6b0'); }
      for (const sx of [-1, 1]) { circle(g, sx * 150, -40, 44, F('#1a0c16')); if (!mono) circle(g, sx * 150, -40, 16, '#8a6a80'); }
      break;
    }
    case 'mat': { rr(g, -170, -14, 340, 22, 10); g.fillStyle = F('#a85a78'); g.fill(); if (!mono) { g.fillStyle = '#c97a96'; for (let i = -3; i <= 3; i++) g.fillRect(i * 44 - 4, -14, 8, 22); } break; }
  }
  g.restore();
}
function backdropGrad(g, M) { const gr = g.createLinearGradient(0, -560, 0, -260); M.sky.forEach((c, i) => gr.addColorStop(i / (M.sky.length - 1), c)); return gr; }
function ownedProp(g, name, x, y, s, t, M, col, k) { // glowing outline in the owner's colour
  if (col && k > 0) { g.save(); g.globalAlpha *= k; const d = 7; for (const [dx, dy] of [[d, 0], [-d, 0], [0, d], [0, -d], [d, d], [-d, -d], [d, -d], [-d, d]]) prop(g, name, x + dx, y + dy, s, t, M, col); g.restore(); }
  prop(g, name, x, y, s, t, M, null);
  if (col && k > 0) glow(g, x, y - 140 * s, 360 * s, col, 0.22 * k);
}

// ---- STREET ----
export function street(g, t, info, P, camFor) {
  const cam = camFor(P.cam || 'push', t, info.dur, P.alt, [E.W / 2, E.H * 0.55]);
  if (P.shake) { const a = 6 * Math.max(0, Math.sin(t * 5.2)) ** 8; cam.y += a; }
  const b = townBack(g, t, cam, { mood: P.mood, redTown: P.redTown }); const { GY, CX, M } = b;
  const rim = { color: M.rim, dir: b.rimDir, w: 5 }, ps = 1.4, place = P.place || 'none';
  const sitters = (P.cats || []).filter(c => c.sit && c.sit !== 'onBoss' && c.enter);
  const claimT = P.claimed ? -10 : sitters.length ? Math.min(info.dur * 0.55, 1.1) : wt(info, P.claimWord, info.dur * 0.5);
  const prevK = P.prev ? 1 - clamp((t - claimT) / 0.35) : 0, ownK = P.own ? clamp((t - claimT) / 0.35) : 0;
  layer(g, cam, 1, (g) => {
    if (place !== 'none') {
      if (P.prev && prevK > 0) ownedProp(g, place, CX, GY, ps, t, M, colOf(P.prev), prevK);
      if (ownK > 0) ownedProp(g, place, CX, GY, ps, t, M, colOf(P.own), ownK); else if (!(P.prev && prevK > 0)) prop(g, place, CX, GY, ps, t, M, null);
    }
    let bossTop = null;
    for (const c of P.cats || []) {
      const cs = CAST[c.who] || CAST.c1, sp = c.sit && SPOTS[place]?.[c.sit];
      let x = E.W * (c.x ?? 0.5), y = GY, pose = c.pose || 'sit', facing = c.facing ?? -1, expr = c.expr || 'open', alphaC = 1;
      if (sp) { x = CX + sp[0] * ps; y = GY + sp[1] * ps; }
      if (c.sit === 'onBoss' && bossTop) { x = bossTop[0] + 6; y = bossTop[1] + 4; }
      if (c.walk) { const sp2 = c.slow ? 0.55 : 1; x = lerp(-E.W * 0.15, E.W * 0.62, clamp(t / (info.dur * sp2 + 1.2))); y = GY; pose = 'walk'; facing = 1; }
      if (c.enter && sp) { // walk in from the side, hop up, sit
        const side = c.side || 1, tx = x, ty = y, t1 = claimT - 0.45;
        if (t < t1) { x = lerp(tx + side * E.W * 0.7, tx + side * 90, clamp(t / t1)); y = GY; pose = 'walk'; facing = -side; }
        else if (t < claimT) { const k = (t - t1) / 0.45; x = lerp(tx + side * 90, tx, k); y = lerp(GY, ty, k) - Math.sin(k * Math.PI) * 120; pose = 'jump'; facing = -side; }
        else { pose = c.pose || 'sit'; facing = -side; }
      }
      if (c.flee) { const k = clamp((t - claimT + 0.1) / 0.8); const sp3 = SPOTS[place][c.flee]; const sx = CX + sp3[0] * ps + 70, sy = GY + sp3[1] * ps;
        if (t < claimT - 0.1) { x = sx; y = sy; pose = 'sit'; facing = -1; expr = 'open'; } else { x = lerp(sx, E.W * 1.25, k); y = lerp(sy, GY, Math.min(1, k * 2)) - Math.sin(Math.min(1, k * 2) * Math.PI) * 80; pose = k < 0.5 ? 'jump' : 'walk'; facing = 1; expr = 'wide'; } }
      if (c.scared) { pose = t > 0.6 ? 'crouch' : 'sit'; expr = 'wide'; }
      const s = cs.s * (c.sc || 1);
      drawCat(g, { x, y, s, kitten: cs.kitten, pose, t: t * (c.walk && !c.slow ? 1.6 : 1) + (c.who.length), rim, facing, expr, collarColor: cs.col, alpha: alphaC, shadow: !sp || c.sit === 'top' });
      if (c.who === 'boss' && sp) bossTop = [x - 10 * facing, y - 48 * s * (pose === 'loaf' ? 1.05 : 1.4)];
    }
    if (P.own && !P.claimed && place !== 'none') { const sp = Object.values(SPOTS[place])[0]; claimRing(g, CX + sp[0] * ps, GY + sp[1] * ps - 40, claimT, t, colOf(P.own)); }
    if (P.own && place !== 'none') { const pk = ease.outBack(clamp((t - claimT - 0.15) / 0.4)); const py = GY - (place === 'window' ? 860 : place === 'fountain' ? 640 : place === 'mat' ? 330 : 520) + Math.sin(t * 2.6) * 10; if (pk > 0) paw(g, CX + (place === 'fountain' ? 120 : 0), py, 44 * pk, colOf(P.own), Math.min(1, pk)); }
  });
  if (P.hearts) for (let i = 0; i < 4; i++) { const ph = (t * 0.35 + i / 4) % 1; heartAt(g, E.W * (0.42 + 0.18 * Math.sin(i * 2.3)), GY - 560 - ph * 260, 16 + i * 2, '#ff8fb0', Math.sin(ph * Math.PI)); }
  FX.dust(g, t, { count: 26, color: '#ffe2bd', a: P.mood === 'night' ? 0.15 : 0.28 });
}
function heartAt(g, x, y, r, col, a) { g.save(); g.globalAlpha *= a; g.fillStyle = col; g.beginPath(); g.moveTo(x, y + r * 0.9); g.bezierCurveTo(x - r * 1.6, y - r * 0.2, x - r * 0.6, y - r * 1.4, x, y - r * 0.4); g.bezierCurveTo(x + r * 0.6, y - r * 1.4, x + r * 1.6, y - r * 0.2, x, y + r * 0.9); g.fill(); g.restore(); }

// ---- TOWN MAP (top-down) ----
const PLACES = { clock: [500, 360, 'clock'], fountain: [500, 560, 'drop'], fish: [220, 250, 'fish'], milk: [780, 250, 'milk'], window: [220, 560, 'house'], car: [780, 560, 'car'], box: [250, 790, 'box'], bridge: [760, 820, 'bridge'] };
function icon(g, kind, x, y, r, col) {
  g.save(); g.translate(x, y); g.fillStyle = col; g.strokeStyle = col; g.lineWidth = r * 0.14; g.lineCap = 'round';
  switch (kind) {
    case 'clock': ring(g, 0, 0, r * 0.7, r * 0.14, col); seg(g, [[0, 0], [0, -r * 0.45]], r * 0.12, col); seg(g, [[0, 0], [r * 0.32, 0]], r * 0.12, col); break;
    case 'drop': g.beginPath(); g.moveTo(0, -r * 0.8); g.quadraticCurveTo(r * 0.7, 0, 0, r * 0.6); g.quadraticCurveTo(-r * 0.7, 0, 0, -r * 0.8); g.fill(); break;
    case 'fish': g.beginPath(); g.ellipse(r * 0.1, 0, r * 0.6, r * 0.32, 0, 0, 7); g.fill(); poly(g, [[-r * 0.4, 0], [-r * 0.85, -r * 0.35], [-r * 0.85, r * 0.35]], col); break;
    case 'milk': rr(g, -r * 0.32, -r * 0.3, r * 0.64, r * 0.95, r * 0.12); g.fill(); g.fillRect(-r * 0.16, -r * 0.7, r * 0.32, r * 0.42); break;
    case 'house': poly(g, [[-r * 0.65, -r * 0.05], [0, -r * 0.7], [r * 0.65, -r * 0.05]], col); g.fillRect(-r * 0.5, -r * 0.08, r, r * 0.65); break;
    case 'car': rr(g, -r * 0.75, -r * 0.1, r * 1.5, r * 0.45, r * 0.2); g.fill(); rr(g, -r * 0.42, -r * 0.45, r * 0.84, r * 0.4, r * 0.18); g.fill(); break;
    case 'box': g.fillRect(-r * 0.55, -r * 0.4, r * 1.1, r * 0.85); break;
    case 'bridge': g.beginPath(); g.arc(0, r * 0.4, r * 0.7, Math.PI, 0); g.stroke(); seg(g, [[-r * 0.9, -r * 0.3], [r * 0.9, -r * 0.3]], r * 0.16, col); break;
  }
  g.restore();
}
export function townmap(g, t, info, P) {
  const night = P.night, M = mood(night ? 'night' : P.morning ? 'golden' : 'dusk');
  backdrop(g, night ? ['#120818', '#1e0c26'] : ['#2a1226', '#3a1a32']);
  const size = E.W * 0.98, ox = (E.W - size) / 2, oy = E.H * V(0.5, 0.42) - size / 2, z = 1 + 0.06 * t / info.dur, sc = size / 1000 * z;
  const P2 = (x, y) => [E.W / 2 + (x - 500) * sc, E.H * V(0.5, 0.42) + (y - 500) * sc];
  g.save();
  // ground, river, roads
  const [gx, gy] = P2(40, 60); rr(g, gx, gy, 920 * sc, 900 * sc, 60 * sc); g.fillStyle = night ? '#2a1430' : '#4a2442'; g.fill();
  const [rx, ry] = P2(40, 690); g.fillStyle = night ? '#1c2a4a' : '#5a6aa8'; g.fillRect(rx, ry, 920 * sc, 70 * sc);
  g.strokeStyle = night ? '#3a2240' : '#6a3a5c'; g.lineWidth = 36 * sc; g.lineCap = 'round';
  for (const [a, b2, c, d] of [[60, 420, 940, 420], [60, 660, 940, 660], [380, 80, 380, 940], [620, 80, 620, 940]]) { const [x1, y1] = P2(a, b2), [x2, y2] = P2(c, d); g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); }
  const [fx, fy] = P2(500, 560); circle(g, fx, fy, 110 * sc, night ? '#3a2240' : '#6a3a5c');
  // trees
  const r0 = rng(9); for (let i = 0; i < 22; i++) { const [tx, ty] = P2(70 + r0() * 860, 90 + r0() * 840); if (Object.values(PLACES).some(([px, py]) => Math.hypot(px - (tx - E.W / 2) / sc - 500, py - (ty - E.H * V(0.5, 0.42)) / sc - 500) < 120)) continue; circle(g, tx, ty, (18 + r0() * 12) * sc, night ? '#3a1a3a' : '#8a3a6a'); }
  // ownership over time
  const owner = {}; for (const k in PLACES) owner[k] = (P.owners || {})[k] || null;
  let token = null; const claims = P.claims || [];
  claims.forEach(([pl, who, cue], i) => { const tc = wt(info, cue, info.dur * (0.2 + 0.2 * i)); if (t >= tc) { if (pl === '*') for (const k in owner) owner[k] = who; else owner[pl] = who; } });
  if (P.token) { const pts = claims.filter(c => c[0] !== '*').map(c => [PLACES[c[0]], wt(info, c[2], 0)]); const start = [PLACES.fountain, 0]; const seq = [start, ...pts];
    let pos = seq[seq.length - 1][0]; for (let i = 1; i < seq.length; i++) { const [pa, ta] = seq[i - 1], [pb, tb] = seq[i]; if (t < tb) { const k = ease.inOut(clamp((t - Math.max(ta, tb - 0.9)) / Math.min(0.9, tb - ta || 0.9))); pos = [lerp(pa[0], pb[0], k), lerp(pa[1], pb[1], k)]; break; } }
    token = pos; }
  let waveR = -1, waveC = null, waveO = null;
  if (P.wave) { const tc = wt(info, P.wave.cue, info.dur * 0.5); waveR = Math.max(0, (t - tc + 0.6) * 650); waveC = P.wave.who; waveO = PLACES[P.wave.from]; }
  const restoreK = P.restore ? clamp((t - 0.4) / (info.dur * 0.75)) : 0;
  const keys = Object.keys(PLACES);
  keys.forEach((k, idx) => {
    const [px, py, ic] = PLACES[k], [x, y] = P2(px, py), r = 78 * sc; let who = owner[k];
    if (waveO && Math.hypot(px - waveO[0], py - waveO[1]) < waveR) who = waveC;
    if (P.restore && restoreK > (idx + 1) / (keys.length + 1)) who = P.restore[k];
    const col = colOf(who);
    rr(g, x - r, y - r, r * 2, r * 2, r * 0.3); g.fillStyle = night ? '#3a2040' : '#5a3050'; g.fill();
    if (col) { g.save(); g.globalAlpha = 0.5; rr(g, x - r, y - r, r * 2, r * 2, r * 0.3); g.fillStyle = col; g.fill(); g.restore(); g.strokeStyle = col; g.lineWidth = 6 * sc; rr(g, x - r, y - r, r * 2, r * 2, r * 0.3); g.stroke(); glow(g, x, y, r * 2.2, col, 0.25); }
    icon(g, ic, x, y, r * 0.75, col ? '#fff4f6' : 'rgba(255,230,240,.55)');
  });
  if (waveO && waveR > 0 && waveR < 1600) { const [wx, wy] = P2(waveO[0], waveO[1]); g.save(); g.globalCompositeOperation = 'lighter'; ring(g, wx, wy, waveR * sc, 16 * sc, alpha(colOf(waveC), 0.7 * (1 - waveR / 1600))); g.restore(); }
  if (token) { const [x, y] = P2(token[0], token[1]); topCat(g, x, y, 34 * sc * 1.4, colOf(P.token), t); }
  g.restore();
  if (night) veil(g, '#0a0614', 0.15);
}
function topCat(g, x, y, r, col, t) { // little top-down cat token
  glow(g, x, y, r * 3, col, 0.4); circle(g, x, y, r * 1.15, col); circle(g, x, y, r, '#1a0c16');
  poly(g, [[x - r * 0.8, y - r * 0.4], [x - r * 0.5, y - r * 1.25], [x - r * 0.1, y - r * 0.8]], '#1a0c16'); poly(g, [[x + r * 0.8, y - r * 0.4], [x + r * 0.5, y - r * 1.25], [x + r * 0.1, y - r * 0.8]], '#1a0c16');
  circle(g, x - r * 0.35, y - r * 0.05, r * 0.14, '#fff4f6'); circle(g, x + r * 0.35, y - r * 0.05, r * 0.14, '#fff4f6');
}

// ---- CLOCK TOWER (night) ----
function towerBody(g, x, top, GY, w) {
  g.fillStyle = '#2e1430'; g.fillRect(x - w / 2, top, w, GY - top);
  g.fillStyle = '#3e1c3c'; g.fillRect(x - w / 2 - 24, top - 30, w + 48, 34);
  for (let yy = top + 420; yy < GY - 60; yy += 150) { rr(g, x - 26, yy, 52, 80, 26); g.fillStyle = '#ff6a84'; g.fill(); glow(g, x, yy + 40, 80, '#ff4d6d', 0.25); }
  FX.clock(g, x, top + 170, w * 0.32, 3 * 3600 + 7 * 60, { face: '#ffe8d8', ink: '#1a0c16' }); glow(g, x, top + 170, w * 0.7, '#ffe0c8', 0.3);
}
export function tower(g, t, info, P) {
  const GY = E.H * 0.97, CX = E.W / 2, top = E.H * 0.3, w = 300;
  const climb = P.mode === 'climb', k = climb ? ease.inOut(clamp(t / (info.dur * 0.62))) : 0;
  const pipY = lerp(GY - 40, top + 40, k), focusY = climb ? lerp(E.H * 0.62, E.H * 0.42, k) : E.H * 0.5;
  const cam = { z: climb ? 1.35 : 1.0 + 0.05 * t / info.dur, x: climb ? 60 : 0, y: (focusY - E.H / 2) * 0.5 };
  const M = mood('night');
  layer(g, cam, 0.15, (g) => { backdrop(g, M.sky); FX.stars(g, t, { count: 200, area: [-E.W, -E.H * 0.5, E.W * 3, E.H * 1.2] }); FX.moon(g, E.W * 0.78, E.H * 0.13, 60); });
  layer(g, cam, 0.5, (g) => FX.skyline(g, { x: -E.W, y: GY, w: E.W * 3, maxH: E.H * 0.36, color: '#1e0c22', windowColor: alpha('#ff4d6d', 0.85), seed: 12 }));
  layer(g, cam, 1, (g) => {
    towerBody(g, CX, top, GY, w);
    drawCat(g, { x: CX - 20, y: top - 30, s: CAST.boss.s, pose: 'curl', t, rim: { color: '#ff9ad0', dir: [0.4, -1], w: 5 }, facing: 1, collarColor: CAST.boss.col, shadow: false });
    if (climb) { const wob = Math.sin(t * 9) * 4; drawCat(g, { x: CX + w / 2 + 8 + wob, y: pipY, s: CAST.pip.s, kitten: true, pose: 'climb', t: t * 1.5, rim: { color: '#ffd0a0', dir: [1, -0.3], w: 5 }, facing: -1, collarColor: CAST.pip.col, shadow: false }); }
  });
  zzzAt(g, t, CX + 60, top - 150);
  FX.dust(g, t, { count: 20, color: '#ffd0e0', a: 0.18 });
}
function zzzAt(g, t, x, y) { for (let i = 0; i < 3; i++) { const ph = (t * 0.4 + i / 3) % 1; text(g, 'z', x + ph * 70, y - ph * 150, { size: 34 + ph * 40, color: '#ffe8f0', alpha: Math.sin(ph * Math.PI) * 0.85, glow: 10, glowColor: 'rgba(255,240,220,.6)' }); } }

// ---- PERCH: tower top close-up, Pip sits on sleeping Boss ----
export function perch(g, t, info, P) {
  const M = mood('night'), GY = E.H * 0.64, CX = E.W / 2, ts = wt(info, P.sitWord, info.dur * 0.7);
  const cam = { z: 1 + 0.08 * clamp(t / info.dur), x: 0, y: 0 };
  layer(g, cam, 0.15, (g) => { backdrop(g, M.sky); FX.stars(g, t, { count: 180 }); FX.moon(g, E.W * 0.22, E.H * 0.16, 70); });
  layer(g, cam, 0.5, (g) => FX.skyline(g, { x: -E.W, y: E.H * 1.05, w: E.W * 3, maxH: E.H * 0.3, color: '#1e0c22', windowColor: alpha('#ff4d6d', 0.85), seed: 12 }));
  const bs = 3.2, owned = clamp((t - ts) / 0.4);
  layer(g, cam, 1, (g) => {
    g.fillStyle = '#3e1c3c'; g.fillRect(-E.W, GY, E.W * 3, 60); g.fillStyle = '#2e1430'; g.fillRect(-E.W, GY + 60, E.W * 3, E.H);
    const bx = CX - 80, top = [bx - 10, GY - 46 * bs - 6];
    drawCat(g, { x: bx, y: GY, s: bs, pose: 'curl', t, rim: { color: owned > 0 ? COLLAR : '#ff9ad0', dir: [0.3, -1], w: 6 + 6 * owned }, facing: 1, collarColor: CAST.boss.col, shadow: false });
    // Pip: walks in along the ledge, hops, sits on Boss
    const t1 = ts - 0.5, sx = top[0] + 40, sy = top[1] + 10;
    let x, y, pose, facing = -1;
    if (t < t1) { x = lerp(E.W * 1.15, sx + 230, clamp(t / t1)); y = GY; pose = 'walk'; }
    else if (t < ts) { const k = (t - t1) / 0.5; x = lerp(sx + 230, sx, k); y = lerp(GY, sy, k) - Math.sin(k * Math.PI) * 160; pose = 'jump'; }
    else { x = sx; y = sy; pose = 'sit'; }
    drawCat(g, { x, y, s: 2.0, kitten: true, pose, t: t * 1.2, rim: { color: '#ffd0a0', dir: [0.3, -1], w: 5 }, facing, collarColor: COLLAR, expr: t > ts + 0.3 ? 'happy' : 'open', shadow: false });
    claimRing(g, sx, sy - 60, ts, t, COLLAR);
  });
  if (owned > 0) glow(g, CX - 80, GY - 120, 600, COLLAR, 0.25 * owned);
}

// ---- close-up face in town ----
export function townface(g, t, info, P, camFor) {
  const cam = camFor('pushClose', t, info.dur, P.alt, [E.W / 2, E.H / 2]);
  blurLayer(g, 14, (g) => townBack(g, t, { z: 1.4, x: 120, y: -60 }, { mood: P.mood || 'dusk', redTown: P.mood === 'night' })); veil(g, '#0e0a14', 0.35);
  const cs = CAST[P.who] || CAST.c1, small = P.small, r = (small ? 250 : 330) * (1 + 0.04 * t / info.dur), cx = E.W / 2 + (P.alt ? -60 : 40), cy = E.H * (small ? 0.56 : 0.5);
  if (P.gold) { const k = ease.out(clamp(t / 0.6)); glow(g, cx, cy, r * 3, COLLAR, 0.45 * k); FX.rings(g, cx, cy, t, { count: 3, r0: r * 1.1, r1: r * 2.2, color: COLLAR, a: 0.5 * k, speed: 0.6, w: 6 }); }
  layer(g, cam, 1, (g) => bigCatFace(g, cx, cy, r, { expr: P.expr || 'open', t, rimColor: P.gold ? COLLAR : (cs.col === COLLAR ? '#ffd0a0' : '#ffa0c8'), rimSide: -1, collarColor: cs.col, look: [Math.sin(t * 0.7) * 0.5, 0] }));
  if (P.gold) FX.dust(g, t, { count: 40, color: COLLAR, a: 0.5 });
}

// ---- the rule board ----
export function ruleBoard(g, t, info, P) {
  blurLayer(g, 16, (g) => townBack(g, t, { z: 1.3, x: -80, y: 0 }, { mood: 'night', redTown: true })); veil(g, '#0c0812', 0.45);
  const cx = E.W / 2, cy = E.H * 0.42, w = E.W * 0.82, h = E.H * 0.38, a = ease.out(clamp(t / 0.4)), th = wt(info, P.hlWord, info.dur * 0.7), hk = ease.outBack(clamp((t - th + 0.1) / 0.35));
  g.save(); g.globalAlpha = a; g.translate(cx, cy + (1 - a) * 60); g.rotate(-0.02);
  for (const sx of [-1, 1]) { g.fillStyle = '#2a1222'; g.fillRect(sx * w * 0.36 - 12, h * 0.4, 24, h * 0.9); }
  rr(g, -w / 2, -h / 2, w, h, 26); g.fillStyle = '#5a3048'; g.fill(); g.strokeStyle = '#ffa0c8'; g.lineWidth = 6; g.stroke();
  text(g, 'TOWN RULE #1', 0, -h * 0.34, { size: 46, font: FONTS.ui, weight: 900, color: '#ffd0a0', spacing: 6 });
  const lines = [['WHATEVER', true], ['A CAT SITS ON', false], ['IS THEIRS', false]];
  lines.forEach(([s, hl], i) => { const y = -h * 0.12 + i * h * 0.22, sz = 96;
    if (hl && hk > 0) { g.save(); g.scale(1 + 0.12 * hk, 1 + 0.12 * hk); const ww = 560; rr(g, -ww / 2, y - sz * 0.62, ww, sz * 1.24, 22); g.fillStyle = alpha(COLLAR, 0.95 * Math.min(1, hk)); g.fill(); text(g, s, 0, y + 4, { size: sz, weight: 700, color: '#1a0c16' }); g.restore(); glow(g, 0, y, 420, COLLAR, 0.3 * Math.min(1, hk)); }
    else text(g, s, 0, y, { size: sz, weight: 700, color: '#fff4f6' }); });
  g.restore();
}
