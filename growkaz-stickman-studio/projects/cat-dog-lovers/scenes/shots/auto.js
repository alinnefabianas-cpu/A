// shots/auto.js — every shot of this video is built here from its shots.json `params` (one template per shot type).
// Templates: room, bigface, catface, chapter, title, end, bp, data, insert, wild, kittens.
import { E, V, S, registerShot, mood, layer, blurLayer, veil, backdrop, ease, prog, key, clamp, lerp, wordTime, seg, circle, ring, rr, poly, glow, alpha, shade, mix, text, FONTS, rng } from '/engine/core.js';
import { drawFigure, POSES, posesAt, breathe, bigFace } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import * as UI from '/engine/ui2d.js';
import { SETS, bedFront, sofa, desk } from '../sets/home.js';
import { drawCat, bigCatFace, COLLAR, drawDog, bigDogFace } from '../_cat.js';
import { YOU, DOC, CATP, DOGP, GUESTS, OUTFITS } from '../cast.js';
import { tableShot, pawShot, obj } from './_knock.js';

// ---------- helpers ----------
const W = () => E.W, H = () => E.H;
function camFor(kind, t, dur, alt, focus) {
  const k = ease.inOut(clamp(t / dur)), a = alt ? 1 : 0;
  let z, dx = 0, dy = 0;
  switch (kind) {
    case 'pushClose': z = 1.7 + 0.1 * k + a * 0.3; break;
    case 'pull': z = 1.6 - 0.3 * k + a * 0.3; break;
    case 'left': z = 1.42 + a * 0.4; dx = 50 - 100 * k; break;
    case 'right': z = 1.42 + a * 0.4; dx = -50 + 100 * k; break;
    case 'up': z = 1.45 + a * 0.4; dy = 40 - 90 * k; break;
    default: z = 1.38 + 0.1 * k + a * 0.4; dx = -20 * k;
  }
  const f = focus || [E.W / 2, E.H / 2], w = clamp((z - 1) * 2.5, 0, 0.95);
  return { z, x: (f[0] - E.W / 2) * w + dx, y: (f[1] - E.H / 2) * w + dy };
}
const wt = (info, word, fb = 0.3) => { if (!word) return fb; const w = wordTime(word, info.shot.start - 0.3); return w == null || w > info.shot.end ? fb : Math.max(0, w - info.shot.start); };
const blink = (t, p) => (t % p) > p - 0.13;

function heart(g, x, y, r, col, a = 1) { g.save(); g.globalAlpha *= a; g.fillStyle = col; g.beginPath(); g.moveTo(x, y + r * 0.9); g.bezierCurveTo(x - r * 1.6, y - r * 0.2, x - r * 0.6, y - r * 1.4, x, y - r * 0.4); g.bezierCurveTo(x + r * 0.6, y - r * 1.4, x + r * 1.6, y - r * 0.2, x, y + r * 0.9); g.fill(); g.restore(); glow(g, x, y, r * 3, col, 0.25 * a); }
function hearts(g, t, cx, cy, n = 5, seed = 2) { const r = rng(seed); for (let i = 0; i < n; i++) { const ph = (t * 0.45 + r()) % 1, x = cx + (r() - 0.5) * 260 + Math.sin(t * 2 + i) * 14, y = cy - ph * 260; heart(g, x, y, 12 + r() * 8, '#ff8fb0', Math.sin(ph * Math.PI)); } }
function zzz(g, t, x, y) { for (let i = 0; i < 3; i++) { const ph = (t * 0.4 + i / 3) % 1; text(g, 'z', x + ph * 70, y - ph * 150, { size: 30 + ph * 40, color: S().ui.cream, alpha: Math.sin(ph * Math.PI) * 0.85, glow: 10, glowColor: 'rgba(255,240,220,.6)' }); } }
function heatWaves(g, t, x, y, w = 260) { g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 6; i++) { const ph = (t * 0.5 + i / 6) % 1; g.strokeStyle = alpha('#ff9a5a', 0.35 * Math.sin(ph * Math.PI)); g.lineWidth = 5; g.beginPath(); for (let k = 0; k <= 20; k++) { const yy = y - ph * 220 - k * 6, xx = x - w / 2 + (i / 5) * w + Math.sin(k * 0.6 + t * 4 + i) * 10; k ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke(); } g.restore(); }
function scent(g, t, x, y, spread = 220, seed = 4) { const r = rng(seed), gold = S().ui.gold; g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 26; i++) { const ph = (t * 0.35 + r()) % 1, a0 = r() * Math.PI * 2, d = 30 + ph * spread; const px = x + Math.cos(a0 + ph * 2.5) * d, py = y + Math.sin(a0 + ph * 2.5) * d * 0.6 - ph * 60; circle(g, px, py, 3 + r() * 4, alpha(i % 3 ? gold : '#c9a8ff', 0.7 * Math.sin(ph * Math.PI))); } g.restore(); }
function freezeFX(g, t) { veil(g, '#6fa0ff', 0.12, 'source-over'); FX.drops(g, t, { count: 40, color: '#d8e4ff', rMax: 8, drift: 2 }); FX.rings(g, E.W / 2, E.H * 0.45, t, { count: 3, r0: 140, r1: 620, speed: 0.35, color: '#e8f0ff', a: 0.3 }); UI.badge(g, { str: 'FROZEN', a: ease.out(prog(t, 0.1, 0.4)) }); }

// human pose library for this video (rig units)
const PET = { ...POSES.sit, eF: [30, -118], hF: [52, -98] };
const LAP_ARMS = { ...POSES.sitBack, eF: [16, -110], hF: [36, -100], eB: [8, -112], hB: [28, -104] };
const HOLD = { ...POSES.sit, eF: [26, -126], hF: [44, -140], eB: [20, -128], hB: [38, -142] };
const WAND = { ...POSES.point, eF: [30, -160], hF: [60, -150] };
function humanPose(h, t) {
  if (h.pet) return breathe(PET, t);
  if (h.wand) return breathe(posesAt(t, [[0, WAND], [0.8, { ...WAND, hF: [64, -130] }], [1.6, WAND], [2.4, { ...WAND, hF: [64, -130] }]], 0.5), t);
  if (h.hold) return breathe(HOLD, t);
  const base = { lie: POSES.lie, sitBack: LAP_ARMS }[h.pose] || POSES[h.pose] || POSES.stand;
  return h.pose === 'lie' ? base : breathe(base, t);
}

// ---- viral short FX ----
function fxCorner(g, t) { // something unseen in the corner: faint shimmer the cat sees
  const x = E.W * V(0.8, 0.82), y = E.H * V(0.35, 0.36);
  g.save(); g.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 3; i++) { const ph = (t * 0.5 + i / 3) % 1; ring(g, x, y, 30 + ph * 140, 3, alpha('#c9b8ff', 0.35 * (1 - ph))); }
  glow(g, x, y, 160, '#b58cff', 0.18 + 0.08 * Math.sin(t * 3)); g.restore();
  seg(g, [[E.W * 0.45, E.H * V(0.62, 0.55)], [x, y]], 2, alpha('#ffffff', 0.12));
}
function fxUV(g, t) {
  veil(g, '#3a0a6a', 0.35);
  g.save(); g.globalCompositeOperation = 'lighter';
  const GY = E.H * V(0.8, 0.68), r = rng(7);
  for (let k = 0; k < 3; k++) { g.strokeStyle = alpha(['#c8ff5a', '#7af0ff', '#ff7ae6'][k], 0.55); g.lineWidth = 10; g.beginPath(); for (let i = 0; i <= 30; i++) { const x = -100 + i * 75, y = GY + 30 + k * 40 + Math.sin(i * 0.7 + k) * 18; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }
  for (let i = 0; i < 40; i++) { const x = r() * E.W, y = r() * GY * 0.9, s = 2 + r() * 5; circle(g, x, y, s * (0.8 + 0.3 * Math.sin(t * 4 + i)), alpha(i % 2 ? '#c8ff5a' : '#7af0ff', 0.6)); }
  for (const [cx, cy] of [[E.W * 0.22, GY - 260], [E.W * 0.78, GY - 340]]) { for (let p = 0; p < 6; p++) { const a = p / 6 * Math.PI * 2 + t * 0.4; g.fillStyle = alpha('#ff7ae6', 0.5); g.beginPath(); g.ellipse(cx + Math.cos(a) * 34, cy + Math.sin(a) * 34, 26, 12, a, 0, 7); g.fill(); } circle(g, cx, cy, 16, alpha('#c8ff5a', 0.9)); }
  g.restore();
  UI.badge(g, { str: 'UV VISION', a: 1 });
}
function fxWallMouse(g, t) {
  const x = E.W * V(0.82, 0.84), y = E.H * V(0.62, 0.55);
  g.save(); g.beginPath(); g.arc(x, y, V(150, 170), 0, 7); g.clip(); g.fillStyle = 'rgba(10,20,40,.85)'; g.fillRect(x - 200, y - 200, 400, 400);
  g.strokeStyle = 'rgba(143,184,232,.35)'; g.lineWidth = 2; for (let i = -4; i <= 4; i++) { g.beginPath(); g.moveTo(x - 200, y + i * 40); g.lineTo(x + 200, y + i * 40); g.stroke(); }
  const mx = x - 40 + Math.sin(t * 2) * 50; g.strokeStyle = '#8fb8e8'; g.lineWidth = 4; g.beginPath(); g.ellipse(mx, y + 20, 46, 24, 0, 0, 7); g.stroke(); g.beginPath(); g.arc(mx + 44, y + 8, 16, 0, 7); g.stroke(); g.beginPath(); g.moveTo(mx - 46, y + 24); g.quadraticCurveTo(mx - 90, y + 40, mx - 100, y + 10); g.stroke();
  g.restore(); ring(g, x, y, V(150, 170), 5, '#8fb8e8');
  for (let i = 0; i < 3; i++) { const ph = (t * 1.2 + i / 3) % 1; ring(g, x, y, V(150, 170) + ph * 120, 3, alpha('#ffd47e', 0.6 * (1 - ph))); }
  text(g, 'squeak!', x, y - V(200, 230), { size: V(40, 54), color: S().ui.gold, font: FONTS.ui, weight: 900, alpha: 0.5 + 0.5 * Math.abs(Math.sin(t * 5)) });
}
function fxCeilingBug(g, t) {
  const x = E.W * 0.5 + Math.sin(t * 0.9) * E.W * 0.25, y = E.H * V(0.08, 0.12);
  glow(g, x, y, 90, '#ffd47e', 0.35); circle(g, x, y, 16, '#f4efe6'); for (let k = -1; k <= 1; k++) { seg(g, [[x - 18, y + k * 8], [x - 38, y + k * 14]], 4, '#f4efe6'); seg(g, [[x + 18, y + k * 8], [x + 38, y + k * 14]], 4, '#f4efe6'); } seg(g, [[E.W * 0.5, E.H * 0.62], [x, y]], 2, alpha('#ffd47e', 0.25));
  for (let i = 0; i < 2; i++) { const ph = (t * 1.5 + i / 2) % 1; ring(g, x, y, 20 + ph * 70, 2, alpha('#ffd47e', 0.6 * (1 - ph))); }
}
function fxDustTarget(g, t) {
  const x = E.W * 0.5 + Math.sin(t * 1.3) * 160, y = E.H * V(0.3, 0.32) + Math.sin(t * 2.1) * 60;
  glow(g, x, y, 40, '#fff6e0', 0.8); circle(g, x, y, 5, '#fff6e0');
  const k = clamp(t / 0.5), R = lerp(160, 46, ease.out(k)), col = S().ui.accent;
  g.save(); g.translate(x, y); g.rotate(t * 0.8); ring(g, 0, 0, R, 4, col); for (let i = 0; i < 4; i++) { g.rotate(Math.PI / 2); seg(g, [[R - 16, 0], [R + 16, 0]], 4, col); } g.restore();
  text(g, 'TARGET LOCKED', x, y + R + V(40, 50), { size: V(26, 34), color: col, font: FONTS.ui, weight: 900, alpha: k });
}

function fxGift(g, t, x, y) { // toy mouse "gift" on the floor
  const k = ease.out(clamp(t / 0.6)); g.save(); g.globalAlpha *= k;
  g.fillStyle = '#8a8496'; g.beginPath(); g.ellipse(x, y - 14, 34, 18, 0, 0, 7); g.fill(); circle(g, x + 30, y - 22, 12, '#8a8496'); circle(g, x + 28, y - 36, 7, '#f29ac0');
  g.strokeStyle = '#8a8496'; g.lineWidth = 4; g.beginPath(); g.moveTo(x - 34, y - 12); g.quadraticCurveTo(x - 80, y, x - 90, y - 30); g.stroke(); g.restore();
  for (let i = 0; i < 6; i++) { const a0 = i / 6 * Math.PI * 2 + t * 1.5, d = 70 + 14 * Math.sin(t * 4 + i); circle(g, x + Math.cos(a0) * d, y - 20 + Math.sin(a0) * d * 0.6, 5, alpha('#ffd47e', 0.8 * k)); }
  text(g, 'A GIFT!', x, y - V(120, 130), { size: V(46, 56), color: S().ui.gold, font: FONTS.ui, weight: 900, alpha: k, glow: 12, glowColor: 'rgba(255,200,120,.6)' });
}
function fxBird(g, t, x, y) { // bird flapping outside the window
  const fl = Math.sin(t * 14) * 18, bx = x + Math.sin(t * 1.3) * 30, by = y + Math.sin(t * 2.1) * 12;
  g.fillStyle = '#2a2436'; g.beginPath(); g.ellipse(bx, by, 26, 16, 0, 0, 7); g.fill(); circle(g, bx + 24, by - 10, 11, '#2a2436');
  poly(g, [[bx + 34, by - 12], [bx + 48, by - 8], [bx + 34, by - 5]], '#ffb347');
  poly(g, [[bx - 6, by - 4], [bx - 30, by - 30 - fl], [bx + 10, by - 6]], '#3a3450');
}
function fxChatter(g, t, x, y) {
  const j = Math.sin(t * 40) * 3;
  ['ek', 'ek', 'ek!'].forEach((s0, i) => { const ph = (t * 1.6 + i / 3) % 1; text(g, s0, x + V(90, 60) + i * 50 + j, y - 40 - ph * 70, { size: V(38, 46), color: S().ui.cream, font: FONTS.ui, weight: 900, alpha: Math.sin(ph * Math.PI) }); });
}
function fxBite(g, t, x, y) {
  const tp = 0.9, k = clamp((t - tp) / 0.25); if (k <= 0) return;
  for (let i = 0; i < 8; i++) { const a0 = i / 8 * Math.PI * 2; seg(g, [[x + Math.cos(a0) * 40, y + Math.sin(a0) * 40], [x + Math.cos(a0) * (40 + 60 * k), y + Math.sin(a0) * (40 + 60 * k)]], 5, alpha('#ff6b6b', 1 - k * 0.4)); }
  text(g, 'CHOMP!', x, y - V(110, 130), { size: V(60, 72) * (0.7 + 0.3 * k), color: '#ff6b6b', font: FONTS.ui, weight: 900, glow: 14, glowColor: 'rgba(255,80,80,.6)' });
}
function fxZoom(g, t, x, y) {
  for (let i = 0; i < 9; i++) { const yy = y - 120 + i * 26, len = 140 + 90 * Math.sin(t * 9 + i * 2); seg(g, [[x - 80 - len, yy], [x - 80, yy]], 4, alpha('#f4efe6', 0.5)); }
  text(g, 'ZOOM!', x, y - V(200, 220), { size: V(64, 76), color: S().ui.gold, font: FONTS.ui, weight: 900, alpha: 0.6 + 0.4 * Math.abs(Math.sin(t * 6)), spacing: 4 });
}

function fxMeow(g, t, x, y) {
  for (let i = 0; i < 3; i++) { const ph = (t * 0.9 + i / 3) % 1; ring(g, x + 40, y - 20, 30 + ph * 160, 4, alpha('#ffd47e', 0.55 * (1 - ph))); }
  const k = (t * 0.9) % 1; text(g, 'MEOW!', x + V(120, -60) + k * V(60, 30), y - V(80, 150) - k * 90, { size: V(54, 72) * (0.8 + 0.4 * Math.sin(k * Math.PI)), color: S().ui.gold, glow: 16, glowColor: 'rgba(255,200,120,.7)', alpha: Math.sin(k * Math.PI), spacing: 2 });
}
// ---------- the ROOM template (sets + human + cat(s)) ----------
function focusOf(P) {
  const GY = E.H * V(0.8, 0.68), CX = E.W / 2, s = V(1.45, 1.6), m = P.cat?.mode, set = P.set || 'living';
  if (P.doc) return [CX - 40, GY - 200];
  if (P.cats && !P.human) return [CX, GY - 90];
  if (P.human) {
    if (P.human.pose === 'lie') { const bx = CX - V(420, 300), hip = bx + 90 + 108 * s; return m === 'bedFoot' ? [hip + 60, GY - 150] : [hip - 60, GY - 160]; }
    const hx = set === 'office' ? E.W / 2 + V(40, 0) - 300 + 150 : CX - V(140, 40);
    if (m === 'shoulder' || m === 'shoulderClimb') return [hx, GY - 230 * s * 0.8];
    if (m === 'bedNext') return [hx + 140, GY - 140];
    return [hx + 40, GY - 130 * s * 0.8];
  }
  if (m === 'tape' || m === 'tapeWalk' || m === 'box') return [CX + V(160, 60), GY - 90];
  if (m === 'sill') return [CX + 50, GY - V(660, 1040) + V(440, 520)];
  if (m === 'shelf') return [CX + V(520, 300), GY - V(620, 900)];
  if (m === 'sun') return [CX + 50, GY - 60];
  if (m === 'table') return [CX + 160, GY - 220];
  return [CX + V(300, 120) - 120, GY - 80];
}
function room(g, t, info, P) {
  const cam = camFor(P.cam, t, info.dur, P.alt, focusOf(P));
  const setName = P.set || 'living';
  const b = SETS[setName](g, t, cam, { door: P.door || P.doorFrame });
  const M = b.M, GY = b.GY, CX = b.CX, rim = { color: M.rim, dir: b.rimDir || [0, -1], w: 4.5 };
  const h = P.human, c = P.cat || null, s = V(1.45, 1.6), cs = s * 0.62;
  let anchor = { x: CX + 160, y: GY };   // where cat effects centre
  layer(g, cam, 1, (g) => {
    // ---- furniture + human ----
    let hx = CX - V(140, 40), hy = GY, f = 1, mat = null;
    if (setName === 'office') { const d = desk(g, b, t); hx = b.deskX - 300; f = 1; FX.chair(g, hx - 20, GY, s * 0.9, '#1a1c2c'); b.kb = d; }
    if (h && setName === 'living' && /sit/.test(h.pose)) sofa(g, b, hx, { w: 520 * s / 1.45 });
    if (setName === 'bedroom') mat = bedFront(g, b, {});
    if (P.blanket) { rr(g, hx + 10 * s, GY - 96 * s, 80 * s, 30 * s, 12); }
    if (P.boxes) for (const [dx, w0, h0] of [[260, 140, 110], [380, 110, 160], [320, 90, 70]]) { rr(g, CX + dx, GY - h0 - (dx === 320 ? 160 : 0), w0, h0, 4); g.fillStyle = '#7a5a40'; g.fill(); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(CX + dx, GY - h0 - (dx === 320 ? 160 : 0) + h0 * 0.45, w0, 6); }
    if (P.doorFrame) { /* door drawn by set */ }
    if (P.tape) { const sx = CX + V(160, 60), sq = V(300, 330), d = V(60, 70), col = '#e8d9a8', w0 = 16;
      g.save(); g.translate(sx, GY + 4); g.scale(1, 0.32); g.strokeStyle = col; g.lineWidth = w0 / 0.32 * 0.5; g.strokeRect(-sq / 2, -sq / 2 - d, sq, sq); g.restore();
      glow(g, sx, GY + 4, sq * 0.6, '#ffe7b0', 0.12); }

    if (P.doc) { drawFigure(g, { x: CX - V(260, 120), y: GY - 40, s, facing: 1, outfit: DOC, pose: breathe(posesAt(t, [[0, POSES.stand], [0.6, POSES.explain]]), t), expr: 'smile', blink: blink(t, 3.4), rim }); anchor = { x: CX + 160, y: GY - 200 }; }
    let H = null;
    if (h) {
      const pose = humanPose(h, t);
      if (h.pose === 'lie') {
        const hipX = b.bedX + 90 + 108 * s, hipY = mat + 2 - 14 * s, rot = -Math.PI / 2;
        drawFigure(g, { x: hipX, y: hipY + 100 * s, s, facing: 1, rot, outfit: OUTFITS[h.who] || YOU, pose, expr: h.expr || 'sleepy', blink: blink(t, 3.1), rim, shadow: false });
        // blanket over legs
        rr(g, hipX - 10, mat - 26, b.bedW - (hipX - b.bedX) + 10, 40, 16); g.fillStyle = shade('#5a5aa0', -0.1); g.fill(); g.fillStyle = 'rgba(169,184,255,.18)'; g.fillRect(hipX, mat - 26, b.bedW - (hipX - b.bedX) - 10, 5);
        H = { chest: [hipX - 55 * s, hipY - 18 * s], head: [hipX - 108 * s, hipY - 8 * s], feet: [hipX + 120 * s, hipY], lie: true };
      } else {
        const yy = setName === 'lab' ? GY - 40 : hy;
        drawFigure(g, { x: hx, y: yy, s, facing: f, outfit: OUTFITS[h.who] || YOU, pose, expr: h.expr || 'neutral', blink: blink(t, 3.1), rim, look: c ? [0.6, 0.3] : undefined });
        H = { lap: [hx + f * 30 * s, yy - 78 * s], chest: [hx + f * 18 * s, yy - 112 * s], shoulder: [hx - f * 10 * s, yy - 178 * s], hand: [hx + f * pose.hF[0] * s, yy + pose.hF[1] * s], hx, yy, f };
        if (h.wand) { const hp = [hx + pose.hF[0] * s, yy + pose.hF[1] * s], tip = [hp[0] + 160, hp[1] + 40 + Math.sin(t * 5) * 50]; g.strokeStyle = '#2a2230'; g.lineWidth = 5; g.beginPath(); g.moveTo(hp[0], hp[1]); g.quadraticCurveTo(hp[0] + 120, hp[1] - 40, tip[0], tip[1]); g.stroke(); circle(g, tip[0], tip[1], 12, '#ff8fb0'); }
      }
    }
    // ---- cat(s) ----
    const catO = (o) => drawCat(g, { s: cs, t, rim, expr: 'open', facing: -1, ...o });
    if (c) {
      const m = c.mode || 'floor', k = clamp(t / info.dur);
      const pose = c.pose;
      const o = { pose: pose || 'sit', expr: c.expr || 'open', kitten: c.kitten, meow: c.meow, tail: c.tail };
      if (m === 'floor') { const x = CX + V(300, 120) - (pose === 'walk' ? 260 * k : 0); catO({ ...o, x, y: GY, facing: pose === 'walk' ? -1 : -1 }); anchor = { x, y: GY - 60 }; }
      else if (m === 'lap' && H?.lap) { catO({ ...o, x: H.lap[0] + 10, y: H.lap[1] + 6, facing: -1, shadow: false }); anchor = { x: H.lap[0], y: H.lap[1] - 40 }; }
      else if (m === 'lapArrive' && H?.lap) {
        const ta = 0.25, tb = Math.min(1.1, info.dur * 0.45), p = ease.inOut(prog(t, ta, tb));
        const sx = H.lap[0] + 330, sy = GY, x = lerp(sx, H.lap[0] + 10, p), y = lerp(sy, H.lap[1] + 6, p) - Math.sin(p * Math.PI) * 120;
        catO({ ...o, pose: t < ta ? 'crouch' : p < 1 ? 'jump' : 'sit', expr: p < 1 ? 'wide' : 'happy', x, y, facing: -1, shadow: p >= 1 ? false : true }); anchor = { x, y: y - 40 };
      }
      else if (m === 'chest' && H?.chest) { catO({ ...o, x: H.chest[0] + (H.lie ? 10 : 6), y: H.chest[1] + (H.lie ? 0 : 8), facing: -1, shadow: false, pose: pose || 'curl' }); anchor = { x: H.chest[0], y: H.chest[1] - 50 }; }
      else if (m === 'chestClimb' && H?.chest) {
        const p = ease.inOut(prog(t, 0.2, info.dur * 0.75)), sx = H.feet[0] + 140, sy = GY;
        const x = lerp(sx, H.chest[0] + 10, p), y = lerp(sy, H.chest[1], Math.min(1, p * 1.6));
        catO({ ...o, pose: p < 0.35 ? 'climb' : p < 1 ? 'walk' : 'sit', x, y, facing: -1, shadow: false, expr: 'open' }); anchor = { x, y: y - 50 };
      }
      else if (m === 'head' && H?.head) { catO({ ...o, x: H.head[0] + 6, y: H.head[1] - 20, facing: 1, shadow: false }); anchor = { x: H.head[0], y: H.head[1] - 80 }; }
      else if (m === 'shoulder' && H?.shoulder) { catO({ ...o, s: cs * 0.85, x: H.shoulder[0], y: H.shoulder[1] + 4, facing: pose === 'rub' ? 1 : -1, shadow: false }); anchor = { x: H.shoulder[0], y: H.shoulder[1] - 50 }; }
      else if (m === 'shoulderClimb' && H?.shoulder) {
        const p = ease.inOut(prog(t, 0.2, info.dur * 0.7)), sx = H.hx - 120, x = lerp(sx, H.shoulder[0], p), y = lerp(GY, H.shoulder[1] + 4, p);
        catO({ ...o, s: cs * 0.85, pose: p < 1 ? 'climb' : 'sit', x, y, facing: 1, shadow: p < 0.05, expr: p < 1 ? 'open' : 'happy' }); anchor = { x, y: y - 50 };
      }
      else if (m === 'keyboard' && b.kb) { const x = b.kb.kbX + (pose === 'walk' ? 80 - 160 * k : 0); catO({ ...o, x, y: b.kb.top, facing: -1, shadow: false }); anchor = { x, y: b.kb.top - 60 }; }
      else if (m === 'sill') { catO({ ...o, x: b.sill.x, y: b.sill.y, facing: -1, rim: { color: M.key, dir: [0, -1], w: 5 }, shadow: false }); anchor = { x: b.sill.x, y: b.sill.y - 50 }; }
      else if (m === 'shelf') { catO({ ...o, x: b.shelf.x - 20, y: b.shelf.y, facing: -1, pose: pose || 'loaf', shadow: false }); anchor = { x: b.shelf.x, y: b.shelf.y - 50 }; }
      else if (m === 'sun') { const x = b.win.x + b.win.w * 0.55; catO({ ...o, x, y: GY + 40, facing: 1, rim: { color: M.key, dir: [0, -1], w: 6 } }); anchor = { x, y: GY - 20 }; }
      else if (m === 'hands' && H?.hand) { catO({ ...o, x: H.hand[0] + 6, y: H.hand[1] + 10, facing: -1, shadow: false }); anchor = { x: H.hand[0], y: H.hand[1] - 40 }; }
      else if (m === 'table') { const x = CX + 160; catO({ ...o, x, y: GY - 160, facing: -1 }); anchor = { x, y: GY - 220 }; }
      else if (m === 'bedNext') { const x = H ? H.hx + 260 : CX; g.fillStyle = '#3a3050'; g.beginPath(); g.ellipse(x, GY - 10, 110, 30, 0, 0, 7); g.fill(); catO({ ...o, x, y: GY - 14, facing: -1, pose: pose || 'curl', shadow: false }); anchor = { x, y: GY - 60 }; }
      else if (m === 'bedFoot' && H?.feet) { catO({ ...o, x: H.feet[0] + 20, y: H.feet[1] - 24, facing: -1, pose: pose || 'curl', shadow: false }); anchor = { x: H.feet[0], y: H.feet[1] - 80 }; }
      else if (m === 'nightstand') { const nx = CX - V(640, 400), ny = GY - 120; catO({ ...o, pose: pose || 'sit', x: nx + 10, y: ny, facing: 1, shadow: false }); anchor = { x: nx, y: ny - 60 };
        if (P.nightFall) { const tp = info.dur * 0.35, f0 = Math.max(0, t - tp); const ox = nx + 60 + 120 * Math.min(f0, 0.5), oy = ny + Math.min(120, 1300 * f0 * f0); obj(g, 'cup', ox, oy, 1.1, f0 * 4); if (oy >= ny + 120) FX.rings(g, ox, GY - 10, (t - tp) % 1, { count: 2, r0: 20, r1: 180, speed: 2, color: '#fff', a: 0.4 }); } }
      else if (m === 'tape' || m === 'tapeWalk' || m === 'box') {
        const sx = CX + V(160, 60), sq = V(300, 330);
        if (m === 'box') { rr(g, sx - sq / 2, GY - 170, sq, 170, 6); g.fillStyle = '#b8895a'; g.fill(); }
        const k = m === 'tapeWalk' ? ease.inOut(prog(t, 0.2, Math.min(info.dur * 0.75, 2.2))) : 1;
        const x = lerp(sx + V(520, 380), sx, k), walking = k < 1;
        catO({ ...o, pose: walking ? 'walk' : (m === 'tapeWalk' ? 'sit' : (pose || 'sit')), x, y: m === 'box' ? GY - 100 : GY + 6, facing: -1, expr: walking ? 'open' : (c.expr || 'smug'), shadow: m !== 'box' });
        if (m === 'box') { rr(g, sx - sq / 2, GY - 110, sq, 110, 6); g.fillStyle = '#c89a68'; g.fill(); g.fillStyle = 'rgba(0,0,0,.2)'; g.fillRect(sx - sq / 2, GY - 110, sq, 10); poly(g, [[sx - sq / 2, GY - 170], [sx - sq / 2 - 60, GY - 230], [sx - sq / 2 + 40, GY - 230], [sx - sq / 2 + 20, GY - 170]], '#a87a4a'); }
        anchor = { x: sx, y: GY - 120 };
      }
      else if (m === 'zoom') { const ph = (t * 0.7) % 1, dir = Math.floor(t * 0.7) % 2 ? -1 : 1, x = dir > 0 ? lerp(CX - V(700, 380), CX + V(700, 380), ph) : lerp(CX + V(700, 380), CX - V(700, 380), ph), y = GY - Math.abs(Math.sin(ph * Math.PI * 3)) * 70;
        catO({ ...o, pose: 'jump', expr: 'wide', x, y, facing: dir, shadow: true }); for (let i = 0; i < 8; i++) { const yy = y - 110 + i * 14; seg(g, [[x - dir * (90 + 160), yy], [x - dir * 90, yy]], 4, alpha('#f4efe6', 0.45)); } anchor = { x: CX, y: GY - 60 }; }
      else { catO({ ...o, x: CX + 200, y: GY }); }
    }
    const dg = P.dog;
    if (dg) { const catFloor = c && (c.mode || 'floor') === 'floor';
      let x = CX + V(300, 120) + (catFloor ? 200 : 0); if (setName === 'office' && P.doc) x = CX + 140; if (dg.pose === 'jump' && H) x = H.hx + 230;
      drawDog(g, { x, y: GY, s: s * 0.68, pose: dg.pose || 'sit', t, rim, facing: -1, expr: dg.expr || 'happy' });
      if (!c) anchor = { x, y: GY - 130 }; }
    if (P.shelfFall) { const sx = b.shelf.x + 60, sy = b.shelf.y, tp = info.dur * 0.4, f0 = Math.max(0, t - tp), oy = Math.min(GY - 4, sy + 1300 * f0 * f0), kind = P.balls ? 'ball' : 'cup'; obj(g, kind, sx + 160 * Math.min(f0, 0.6), oy, 1.2, f0 * 4); if (P.balls) { obj(g, 'ball', sx - 30, sy, 1.2); obj(g, 'ball', sx + 10, sy, 1.2); } }
    if (P.feeder) { const fx0 = CX + V(80, 40); rr(g, fx0 - 60, GY - 150, 120, 140, 18); g.fillStyle = '#d8dce8'; g.fill(); rr(g, fx0 - 50, GY - 140, 100, 50, 10); g.fillStyle = 'rgba(159,224,255,.6)'; g.fill(); text(g, '7:00', fx0, GY - 115, { size: 28, color: '#1a2a3a', font: FONTS.ui, weight: 900 }); g.fillStyle = '#c0392b'; g.beginPath(); g.ellipse(fx0, GY - 10, 70, 16, 0, 0, 7); g.fill(); }
    if (P.puzzle) { const px0 = CX + V(160, 60); rr(g, px0 - 130, GY - 40, 260, 40, 14); g.fillStyle = '#7fb7ff'; g.fill(); for (let i = 0; i < 4; i++) circle(g, px0 - 90 + i * 60, GY - 22, 14, '#24304a'); obj(g, 'ball', px0 + 160 + Math.sin(t * 3) * 30, GY, 1.1); }
    if (P.bowlPush) { const bx = CX + V(300, 120) - 40 + Math.max(0, Math.sin(t * 2.2)) * 50; g.fillStyle = '#c0392b'; g.beginPath(); g.ellipse(bx, GY - 10, 66, 16, 0, 0, 7); g.fill(); g.fillStyle = shade('#c0392b', -0.4); g.beginPath(); g.ellipse(bx, GY - 18, 54, 8, 0, 0, 7); g.fill(); }
    // ---- groups of cats ----
    if (P.cats === 'kittensPlay') { [-220, 0, 220].forEach((dx, i) => drawCat(g, { x: CX + dx, y: GY, s: cs * 1.3, kitten: true, pose: ['swat', 'jump', 'crouch'][i], t: t + i * 0.6, rim, facing: i === 2 ? -1 : 1, expr: 'wide', collar: false })); obj(g, 'ball', CX + 110 + Math.sin(t * 4) * 60, GY, 1.3); anchor = { x: CX, y: GY - 120 }; }
    if (P.cats === 'pile') { const x0 = CX + 60; drawCat(g, { x: x0 - 70, y: GY, s: cs * 1.1, pose: 'curl', t, rim, facing: 1, collar: false }); drawCat(g, { x: x0 + 60, y: GY, s: cs, pose: 'loaf', t: t + 1, rim, facing: -1, expr: 'sleepy', collar: false }); drawCat(g, { x: x0, y: GY - 34 * cs, s: cs * 0.95, pose: 'curl', t: t + 2, rim, facing: -1, shadow: false }); anchor = { x: x0, y: GY - 120 }; zzz(g, t, x0 + 40, GY - 140); }
    if (P.cats === 'groom') { const x0 = CX + 40; drawCat(g, { x: x0 - 90, y: GY, s: cs * 1.1, pose: 'sit', t, rim, facing: 1, expr: 'happy', collar: false }); drawCat(g, { x: x0 + 40, y: GY, s: cs * 1.05, pose: 'rub', t, rim, facing: -1, expr: 'happy' }); anchor = { x: x0 - 20, y: GY - 120 }; }
    if (P.cats === 'colony') { const xs = [-300, -120, 80, 270]; xs.forEach((dx, i) => drawCat(g, { x: CX + dx, y: GY, s: cs * (0.9 + (i % 2) * 0.15), pose: ['sit', 'loaf', 'rub', 'sit'][i], t: t + i, rim, facing: i % 2 ? -1 : 1, expr: i === 2 ? 'happy' : 'open', collar: i === 1 })); anchor = { x: CX, y: GY - 80 }; }
    if (P.cats === 'trio' && H?.lap) { drawCat(g, { x: H.lap[0] + 10, y: H.lap[1] + 6, s: cs, pose: 'loaf', t, rim, facing: -1, shadow: false }); drawCat(g, { x: H.shoulder[0], y: H.shoulder[1] + 4, s: cs * 0.8, pose: 'sit', t: t + 1, rim, facing: -1, shadow: false, collarColor: '#f29ac0' }); drawCat(g, { x: H.hx + 330, y: GY - 72 * s, s: cs, pose: 'sit', t: t + 2, rim, facing: -1, shadow: false, collarColor: '#3fb950', expr: 'blink' }); anchor = { x: H.hx + 80, y: H.lap[1] - 120 }; }
  });
  // ---- effects ----
  const fx = P.fx;
  if (fx === 'hearts') layer(g, cam, 1, g => hearts(g, t, anchor.x, anchor.y));
  if (fx === 'zzz') layer(g, cam, 1, g => zzz(g, t, anchor.x + 30, anchor.y));
  if (fx === 'heat') layer(g, cam, 1, g => heatWaves(g, t, anchor.x, anchor.y + 40));
  if (fx === 'scent') layer(g, cam, 1, g => scent(g, t, anchor.x, anchor.y + 20));
  if (fx === 'meow') layer(g, cam, 1, g => fxMeow(g, t, anchor.x, anchor.y));
  if (fx === 'gift') layer(g, cam, 1, g => fxGift(g, t, CX + V(20, 60), GY));
  if (fx === 'chatter') layer(g, cam, 1, g => { if (b.win) fxBird(g, t, b.win.x + b.win.w * 0.72, b.win.y + b.win.h * 0.45); fxChatter(g, t, anchor.x, anchor.y); });
  if (fx === 'bite') layer(g, cam, 1, g => fxBite(g, t, anchor.x - 40, anchor.y + 20));
  if (fx === 'zoom') layer(g, cam, 1, g => text(g, 'ZOOM!', CX, E.H * V(0.2, 0.25), { size: V(80, 90), color: S().ui.gold, font: FONTS.ui, weight: 900, alpha: 0.6 + 0.4 * Math.abs(Math.sin(t * 6)), spacing: 6 }));
  if (fx === 'corner') fxCorner(g, t);
  if (fx === 'uv') fxUV(g, t);
  if (fx === 'wallMouse') fxWallMouse(g, t);
  if (fx === 'ceilingBug') fxCeilingBug(g, t);
  if (fx === 'dustTarget') fxDustTarget(g, t);
  if (fx === 'cold') { veil(g, '#6f90d0', 0.1); FX.snow(g, t, { count: 50, speed: 30 }); }
  if (setName === 'bedroom') FX.dust(g, t, { count: 24, color: '#c9d4ff', a: 0.25 }); else FX.dust(g, t, { count: 34, color: '#ffe2bd', a: 0.3 });
  blurLayer(g, 10, (g) => { if (setName === 'living') { circle(g, E.W - 120, E.H - 60, 140, 'rgba(40,24,30,.85)'); } else if (setName === 'office') { rr(g, 40, E.H - 220, 160, 260, 30); g.fillStyle = 'rgba(20,24,40,.8)'; g.fill(); } }, cam, 1.7);
  // ---- overlays (synced to words) ----
  const ov = P.ov;
  if (ov) {
    const t0 = wt(info, ov.w, 0.3), a = ease.out(prog(t, t0, t0 + 0.35)) * clamp((info.dur - t) / 0.3);
    if (ov.badge) UI.badge(g, { str: ov.badge, a });
    if (ov.readout) UI.readout(g, { label: ov.readout[0], value: ov.readout[1], x: V(140, 90), y: E.H - V(170, 620), a });
    if (ov.callout) UI.callout(g, t, { at: [anchor.x, anchor.y], to: [anchor.x + 260, anchor.y - 180], str: ov.callout, start: t0 });
  }
}

// ---------- giant faces ----------
function bigface(g, t, info, P) {
  const M = mood({ bedroom: 'night', office: 'interiorCool', lab: 'interiorCool' }[P.set] || 'interiorWarm');
  blurLayer(g, 14, (g) => SETS[P.set || 'living'](g, t, { z: 1.5, x: -120, y: -100 })); veil(g, '#0e0a14', 0.35);
  const r = V(300, 330) * (1 + 0.04 * t / info.dur), cx = E.W / 2 + (P.alt ? 220 : 0), cy = E.H * V(0.6, 0.55);
  const expr = P.expr || 'surprised';
  bigFace(g, cx, cy, r, { outfit: P.who === 'dogp' ? { ...DOGP, head: 'none' } : (OUTFITS[P.who] || YOU), expr, blink: blink(t, 3.1), look: [P.alt ? -0.4 : 0.2, -0.1], rimColor: M.rim, rimSide: -1, talk: 0 });
  if (P.catEars) { const k = ease.outBack(prog(t, 0.3, 0.7)); for (const sx of [-1, 1]) { g.save(); g.translate(cx + sx * r * 0.55, cy - r * 0.78); g.scale(k, k); poly(g, [[-r * 0.2, r * 0.12], [sx * r * 0.05, -r * 0.4], [r * 0.2, r * 0.12]], S().ink); g.restore(); } }
  if (P.paw) { const p = ease.out(prog(t, 0.5, 1.0)); const px = lerp(E.W + 200, cx + r * 0.15, p), py = lerp(-200, cy - r * 0.55, p); seg(g, [[px + 420, py - 420], [px, py]], 90, S().ink); circle(g, px, py, 70, S().ink); for (const dx of [-40, 0, 40]) circle(g, px + dx, py + 50, 22, '#f29ac0'); }
  if (P.stamp) { const t0 = wt(info, P.stampWord || 'property', info.dur * 0.6), k = ease.outBack(prog(t, t0, t0 + 0.3)); if (k > 0) { g.save(); g.translate(cx + r * 0.9, cy - r * 0.55); g.rotate(-0.2); g.scale(k, k); rr(g, -190, -70, 380, 140, 18); g.strokeStyle = S().ui.accent; g.lineWidth = 12; g.stroke(); text(g, P.stamp, 0, 4, { size: 104, color: S().ui.accent, glow: 18, glowColor: alpha(S().ui.accent, 0.6), spacing: 6 }); g.restore(); } }
}
function catface(g, t, info, P) {
  const M = mood({ bedroom: 'night', office: 'interiorCool' }[P.set] || 'interiorWarm');
  const cam = { z: 1 + 0.05 * t / info.dur, r: P.fx === 'freeze' ? -0.02 + 0.01 * t : 0 };
  blurLayer(g, 14, (g) => SETS[P.set || 'living'](g, P.fx === 'freeze' ? 0 : t, { z: 1.6, x: 140, y: -120 })); veil(g, '#0e0a14', 0.38);
  layer(g, cam, 1, (g) => bigCatFace(g, E.W / 2 + (P.alt ? -200 : 60), E.H * V(0.58, 0.52), V(300, 320) * (1 + 0.04 * t / info.dur), { expr: P.expr || 'open', t: P.fx === 'freeze' ? 0.5 : t, rimColor: M.rim, rimSide: -1, look: [Math.sin(t * 0.7) * 0.5, 0] }));
  if (P.fx === 'freeze') freezeFX(g, t);
  if (P.fx === 'dustTarget') fxDustTarget(g, t);
  FX.dust(g, t, { count: 24, a: 0.25 });
}

// ---------- chapter / title / end ----------
function chapter(g, t, info, P) {
  const set = P.set === 'wild' ? 'wild' : P.set === 'kittens' ? 'nest' : (P.set || 'living');
  blurLayer(g, 12, (g) => SETS[set](g, t, { z: 1.2 + 0.04 * t, x: -60 * t })); veil(g, '#0c0812', 0.5);
  const a = ease.out(prog(t, 0.1, 0.5)) * clamp((info.dur - t) / 0.35);
  text(g, P.kicker || `REASON ${P.n}`, E.W / 2, E.H * 0.4, { size: V(40, 46), color: S().ui.cream, font: FONTS.ui, weight: 900, spacing: 8, alpha: a });
  if (P.n > 6) { /* chapters 7-8 aren't "reasons" */ }
  UI.bigLine(g, t, { str: P.str, dur: info.dur, y: E.H * 0.52, size: V(96, 84) });
  FX.dust(g, t, { count: 30, color: '#ffd9b0', a: 0.35 });
}
function titleShot(g, t, info, P) {
  const M = mood('night'), cam = { z: 1.06 - 0.06 * ease.inOut(t / info.dur), y: -10 * t };
  layer(g, cam, 0.2, (g) => { backdrop(g, M.sky); FX.stars(g, t, { count: 120 }); FX.moon(g, E.W * 0.72, E.H * 0.24, 60); });
  layer(g, cam, 0.5, (g) => FX.skyline(g, { x: -200, y: E.H * V(0.76, 0.66), w: E.W + 400, maxH: V(300, 500), color: '#1c2040', windowColor: alpha(M.practical, 0.8), seed: 21 }));
  layer(g, cam, 0.85, (g) => { g.fillStyle = '#0e1024'; g.fillRect(-E.W, E.H * V(0.8, 0.7), E.W * 3, E.H); drawCat(g, { x: E.W * 0.74, y: E.H * V(0.8, 0.7), s: 1.4, pose: 'sit', t, facing: -1, rim: { color: '#c9d4ff', dir: [0.4, -1], w: 5 }, expr: 'blink' }); drawDog(g, { x: E.W * 0.24, y: E.H * V(0.8, 0.7), s: 1.4, pose: 'sit', t, facing: 1, rim: { color: '#c9d4ff', dir: [-0.4, -1], w: 5 }, expr: 'happy' }); });
  FX.dust(g, t, { count: 30, color: '#c9d4ff', a: 0.3 });
  UI.titleCard(g, t, { lines: P.lines, sub: P.sub, dur: info.dur, y: E.H * V(0.4, 0.36) });
}
function endShot(g, t, info, P) {
  UI.endScreen(g, t, { question: P.question, cast: [CATP, DOGP], moodColors: ['#160f20', '#26182c', '#3a2224'] });
  const k = ease.out(prog(t, 0.6, 1.1)); drawCat(g, { x: E.W / 2 - V(230, 200), y: E.H - V(170, 420), s: V(0.8, 0.9), pose: 'sit', t, facing: 1, expr: 'blink', rim: { color: '#ffb070', dir: [0, 1] }, alpha: k }); drawDog(g, { x: E.W / 2 + V(240, 200), y: E.H - V(170, 420), s: V(0.8, 0.9), pose: 'wag', t, facing: -1, expr: 'happy', rim: { color: '#ffb070', dir: [0, 1] }, alpha: k });
}

// ---------- blueprint diagrams ----------
function lineCat(g, x, y, s, col, pose = 'sit') {
  g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = col; g.lineWidth = 4 / s * 1.2; g.lineCap = 'round'; g.lineJoin = 'round';
  if (pose === 'sit') { g.beginPath(); g.ellipse(0, -40, 30, 40, 0, 0, 7); g.stroke(); g.beginPath(); g.arc(8, -94, 23, 0, 7); g.stroke(); g.beginPath(); g.moveTo(-6, -112); g.lineTo(-4, -138); g.lineTo(10, -116); g.moveTo(16, -114); g.lineTo(30, -134); g.lineTo(28, -108); g.stroke(); g.beginPath(); g.moveTo(-24, -10); g.quadraticCurveTo(-70, -2, -66, -40); g.stroke(); seg(g, [[14, -40], [16, 0]], 4 / s, col); }
  else { g.beginPath(); g.ellipse(0, -46, 46, 20, 0, 0, 7); g.stroke(); g.beginPath(); g.arc(52, -64, 19, 0, 7); g.stroke(); for (const lx of [-30, -20, 22, 32]) seg(g, [[lx, -32], [lx, 0]], 4 / s, col); g.beginPath(); g.moveTo(-44, -52); g.quadraticCurveTo(-66, -90, -56, -110); g.stroke(); g.beginPath(); g.moveTo(42, -78); g.lineTo(42, -98); g.lineTo(56, -82); g.moveTo(58, -82); g.lineTo(68, -98); g.lineTo(70, -76); g.stroke(); }
  g.restore();
}
function label(g, str, x, y, a, col, align = 'center') { text(g, str, x, y, { size: V(34, 40), color: col, font: FONTS.ui, weight: 900, spacing: 2, alpha: a, align }); }
function dot(g, x, y, a, col, t) { if (a <= 0) return; glow(g, x, y, 60, col, 0.6 * a); circle(g, x, y, 10 * (0.8 + 0.2 * Math.sin(t * 6)), alpha(col, a)); }
function bp(g, t, info, P) {
  UI.blueprint(g); const c = UI.bpStroke(), gold = S().ui.gold, acc = S().ui.accent, cream = S().ui.cream;
  const cam = { z: 1 + 0.04 * t / info.dur }; const T = (w, fb) => wt(info, w, fb);
  const A = (t0, d = 0.35) => ease.out(prog(t, t0, t0 + d));
  layer(g, cam, 1, (g) => {
    switch (P.diagram) {
      case 'humanTemp': {
        UI.lineFigure(g, { x: E.W * 0.32, y: E.H * 0.82, s: 2.2, color: c });
        glow(g, E.W * 0.32, E.H * 0.55, 260, acc, 0.25 * A(0.2, 1));
        const tx = E.W * 0.62, ty = E.H * 0.25, th = E.H * 0.5, lvl = A(T('thirty', 0.5), 1.2);
        rr(g, tx - 20, ty, 40, th, 20); g.strokeStyle = c; g.lineWidth = 4; g.stroke(); circle(g, tx, ty + th + 26, 40, acc);
        rr(g, tx - 10, ty + th * (1 - 0.8 * lvl), 20, th * 0.8 * lvl + 20, 10); g.fillStyle = acc; g.fill();
        UI.readout(g, { value: '37°C', x: tx + 80, y: ty + th * 0.25, a: A(T('thirty', 0.6)), color: gold });
        UI.readout(g, { value: '98.6°F', x: tx + 80, y: ty + th * 0.48, a: A(T('ninety', 1.6)), color: cream, size: V(40, 44) });
        break; }
      case 'heatmap': {
        const x = E.W * 0.42, y = E.H * 0.84; UI.lineFigure(g, { x, y, s: 2.4, pose: POSES.sit, color: c });
        const lap = [x + 30 * 2.4, y - 78 * 2.4], chest = [x + 14 * 2.4, y - 120 * 2.4];
        const k1 = A(T('lap', 0.4), 0.8), k2 = A(T('chest', 1.0), 0.8);
        glow(g, lap[0], lap[1], 200, acc, 0.55 * k1); glow(g, chest[0], chest[1], 200, gold, 0.5 * k2);
        UI.callout(g, t, { at: lap, to: [lap[0] + 330, lap[1] + 40], str: 'LAP', start: T('lap', 0.4), color: acc });
        UI.callout(g, t, { at: chest, to: [chest[0] + 360, chest[1] - 120], str: 'CHEST', start: T('chest', 1.0), color: gold });
        break; }
      case 'loop': {
        const cx = E.W / 2, cy = E.H * 0.5, R = V(300, 320), items = [['CLIMB', 'climb'], ['ATTENTION', 'things'], ['REWARD', 'happen'], ['REPEAT', 'happen']];
        items.forEach(([s0, w], i) => { const ang = -Math.PI / 2 + i * Math.PI / 2, x = cx + Math.cos(ang) * R, y = cy + Math.sin(ang) * R * 0.75, t0 = T(w, 0.3 + i * 0.6) + (i === 3 ? 0.5 : 0), a = A(t0); ring(g, x, y, 70, 4, a > 0.5 ? gold : alpha(c, 0.5)); label(g, s0, x, y + 110, a, a > 0.5 ? gold : c); if (i === 0) lineCat(g, x, y + 36, 0.55, gold, 'stand'); });
        const k = clamp((t - 0.3) / Math.max(1, info.dur - 0.6)); g.strokeStyle = alpha(gold, 0.8); g.lineWidth = 5; g.setLineDash([12, 12]); g.beginPath(); g.ellipse(cx, cy, R, R * 0.75, 0, -Math.PI / 2, -Math.PI / 2 + k * Math.PI * 2); g.stroke(); g.setLineDash([]);
        break; }
      case 'purrcry': {
        const x0 = V(220, 100), x1 = E.W - V(220, 100), y1 = E.H * 0.38, y2 = E.H * 0.66;
        label(g, 'NORMAL PURR', x0, y1 - 110, A(0.2), c, 'left'); label(g, 'PURR + HIDDEN CRY', x0, y2 - 110, A(T('cry', 1.2)), gold, 'left');
        const wave = (y, amp, f2, a, col) => { if (a <= 0) return; g.strokeStyle = alpha(col, a); g.lineWidth = 5; g.beginPath(); for (let i = 0; i <= 300; i++) { const x = lerp(x0, x1, i / 300), v = Math.sin(i * 0.12 - t * 6) * amp + (f2 ? Math.sin(i * 0.9 - t * 30) * f2 : 0); i ? g.lineTo(x, y + v) : g.moveTo(x, y + v); } g.stroke(); };
        wave(y1, 40, 0, A(0.2), c); wave(y2, 40, 18, A(T('cry', 1.2)), gold);
        if (A(T('baby', 2.5)) > 0) UI.readout(g, { label: 'SOUNDS LIKE', value: 'A HUMAN BABY', x: x0, y: E.H * 0.88, a: A(T('baby', 2.5)), color: acc });
        break; }
      case 'neoteny': {
        lineCat(g, E.W * 0.28, E.H * 0.7, 1.1, c); lineCat(g, E.W * 0.62, E.H * 0.74, 2.0, gold);
        const k = A(0.6, 1.0); g.strokeStyle = alpha(gold, k); g.lineWidth = 5; g.beginPath(); g.moveTo(E.W * 0.36, E.H * 0.55); g.lineTo(E.W * 0.36 + 220 * k, E.H * 0.55); g.stroke();
        label(g, 'KITTEN', E.W * 0.28, E.H * 0.82, A(0.2), c); label(g, 'ADULT', E.W * 0.62, E.H * 0.86, A(0.8), gold);
        ['KNEADING', 'PURRING', 'CLIMBING'].forEach((s0, i) => label(g, '✓ ' + s0, E.W * 0.8, E.H * (0.36 + i * 0.1), A(1.2 + i * 0.5), cream, 'left'));
        UI.readout(g, { value: 'NEOTENY', x: E.W / 2, y: E.H * 0.16, a: A(T('neoteny', 2.5)), color: gold, align: 'center' });
        break; }
      case 'glands': {
        const x = E.W * 0.4, y = E.H * 0.86, s = 4.2; lineCat(g, x, y, s, c);
        const pts = [['CHEEKS', 'cheeks', [x + 30 * s, y - 84 * s], [x + 330, y - 84 * s - 60]], ['CHIN', 'chin', [x + 14 * s, y - 74 * s], [x + 330, y - 74 * s + 30]], ['FOREHEAD', 'forehead', [x + 6 * s, y - 114 * s], [x + 280, y - 114 * s - 60]], ['TAIL BASE', 'tail', [x - 24 * s, y - 12 * s], [x - 360, y - 60]], ['PAWS', 'paws', [x + 16 * s, y - 2], [x + 330, y + 10]]];
        pts.forEach(([s0, w, at, to], i) => { const t0 = T(w, 0.8 + i * 0.8); dot(g, at[0], at[1], A(t0), gold, t); UI.callout(g, t, { at, to, str: s0, start: t0, color: gold }); });
        break; }
      case 'pheromone': {
        lineCat(g, E.W * 0.25, E.H * 0.8, 2.4, c); lineCat(g, E.W * 0.75, E.H * 0.8, 2.4, c); g.save(); g.translate(E.W * 1.0, 0); g.restore();
        const k = A(T('chemical', 0.8), 2.5); for (let i = 0; i < 18; i++) { const ph = ((t * 0.4 + i / 18) % 1) * k; const x = lerp(E.W * 0.32, E.W * 0.7, ph), y = E.H * 0.42 + Math.sin(ph * 10 + i) * 30; circle(g, x, y, 6, alpha(gold, Math.sin(ph * Math.PI))); }
        if (A(T('name', 2.5)) > 0) { const a = A(T('name', 2.5)); rr(g, E.W * 0.62, E.H * 0.18, 300, 110, 16); g.fillStyle = alpha(cream, a); g.fill(); text(g, 'HELLO', E.W * 0.62 + 150, E.H * 0.18 + 32, { size: 30, color: '#c0392b', font: FONTS.ui, weight: 900, alpha: a }); text(g, 'MOCHI', E.W * 0.62 + 150, E.H * 0.18 + 76, { size: 40, color: '#1a1622', font: FONTS.ui, weight: 900, alpha: a }); }
        label(g, 'PHEROMONES', E.W / 2, E.H * 0.9, A(T('pheromones', 0.4)), gold);
        break; }
      case 'territory': {
        const x0 = E.W * 0.2, y0 = E.H * 0.18, w = E.W * 0.6, h = E.H * 0.64; g.strokeStyle = c; g.lineWidth = 4; g.strokeRect(x0, y0, w, h); seg(g, [[x0 + w * 0.6, y0], [x0 + w * 0.6, y0 + h * 0.45]], 4, c);
        const spots = [['DOOR', [x0 + w * 0.6, y0 + h * 0.55], 0.4], ['TABLE LEG', [x0 + w * 0.25, y0 + h * 0.4], 1.1], ['SHOES', [x0 + w * 0.15, y0 + h * 0.85], 1.8], ['SOFA', [x0 + w * 0.82, y0 + h * 0.75], 2.5], ['YOU', [x0 + w * 0.45, y0 + h * 0.7], 3.3]];
        spots.forEach(([s0, [x, y], t0], i) => { const a = A(t0); dot(g, x, y, a, i === 4 ? acc : gold, t); label(g, s0, x, y - 46, a, i === 4 ? acc : cream); });
        break; }
      case 'tapQuestions': {
        lineCat(g, E.W * 0.28, E.H * 0.78, 2.4, c, 'sit');
        const qs = [['ALIVE?', 'alive'], ['WILL IT RUN?', 'run'], ['WILL IT BITE?', 'bite']];
        qs.forEach(([s0, w], i) => { const a = A(T(w, 0.4 + i * 0.9)); rr(g, E.W * 0.5, E.H * (0.24 + i * 0.18) - 40, 520, 80, 40); g.strokeStyle = alpha(a > 0.5 ? gold : c, Math.max(0.3, a)); g.lineWidth = 4; g.stroke(); label(g, s0, E.W * 0.5 + 260, E.H * (0.24 + i * 0.18), Math.max(0.3, a), a > 0.5 ? gold : c); });
        label(g, 'ONE TAP = ANSWER', E.W * 0.5 + 260, E.H * 0.84, A(T('answer', 3)), acc);
        break; }
      case 'pawSensors': {
        const x = E.W * 0.36, y = E.H * 0.55, r = 150; g.strokeStyle = c; g.lineWidth = 5; g.beginPath(); g.arc(x, y + 40, r, 0, 7); g.stroke(); for (const [dx, dy] of [[-110, -150], [-38, -190], [38, -190], [110, -150]]) { g.beginPath(); g.arc(x + dx, y + dy, 46, 0, 7); g.stroke(); }
        for (let i = 0; i < 26; i++) { const r0 = rng(i + 4); const px = x + (r0() - 0.5) * 260, py = y + (r0() - 0.5) * 220 + 20; dot(g, px, py, A(0.4 + i * 0.05) * 0.8, gold, t); }
        ['TEXTURE', 'WEIGHT', 'TEMPERATURE', 'VIBRATION'].forEach((s0, i) => label(g, s0, E.W * 0.68, E.H * (0.28 + i * 0.13), A(T(s0.toLowerCase().slice(0, 6), 1 + i * 0.6)), cream, 'left'));
        break; }
      case 'brain': {
        const x = E.W * 0.42, y = E.H * 0.5; g.strokeStyle = c; g.lineWidth = 5; g.beginPath(); g.ellipse(x, y, 300, 190, 0, 0, 7); g.stroke();
        const k1 = A(T('hunting', 0.6)), k2 = A(T('eating', 1.4)); glow(g, x - 120, y - 40, 160, acc, 0.5 * k1); glow(g, x + 130, y + 40, 160, gold, 0.5 * k2);
        label(g, 'HUNT', x - 120, y - 40, k1, acc); label(g, 'EAT', x + 130, y + 40, k2, gold);
        label(g, 'FULL ≠ OFF', E.W * 0.78, E.H * 0.5, A(T('belly', 3)), cream);
        break; }
      case 'soundWave': {
        const x0 = V(220, 100), x1 = E.W - V(220, 100), y = E.H * 0.5; g.strokeStyle = gold; g.lineWidth = 5; g.beginPath();
        for (let i = 0; i <= 400; i++) { const x = lerp(x0, x1, i / 400), u = i / 400, env = Math.exp(-((u - 0.3) ** 2) / 0.003) * 180 + Math.exp(-((u - 0.62) ** 2) / 0.002) * 140 + Math.exp(-((u - 0.85) ** 2) / 0.002) * 100; const v = Math.sin(i * 1.3 + t * 8) * env * A(0.2, 1.5); i ? g.lineTo(x, y + v) : g.moveTo(x, y + v); } g.stroke();
        [['CRASH', 'crash', 0.3], ['CLINK', 'clink', 0.62], ['THUD', 'thud', 0.85]].forEach(([s0, w, u]) => label(g, s0, lerp(x0, x1, u), y - 230, A(T(w, 1)), cream));
        break; }
      case 'toddler': {
        UI.lineFigure(g, { x: E.W * 0.3, y: E.H * 0.8, s: 1.6, pose: POSES.sit, color: c }); lineCat(g, E.W * 0.68, E.H * 0.8, 2.2, gold, 'sit');
        for (const [x0, col] of [[E.W * 0.36, c], [E.W * 0.74, gold]]) { const ph = (t * 0.8) % 1; circle(g, x0, lerp(E.H * 0.45, E.H * 0.78, ph * ph), 14, alpha(col, 1 - ph * 0.3)); }
        label(g, 'TODDLER', E.W * 0.3, E.H * 0.9, A(T('toddlers', 0.6)), c); label(g, 'CAT', E.W * 0.68, E.H * 0.9, A(T('toddlers', 0.9)), gold);
        break; }
      case 'clock': {
        const x = E.W * 0.4, y = E.H * 0.52, R = 230; ring(g, x, y, R, 5, c);
        for (let h = 0; h < 24; h++) { const a = (h / 24) * Math.PI * 2 - Math.PI / 2; seg(g, [[x + Math.cos(a) * (R - 18), y + Math.sin(a) * (R - 18)], [x + Math.cos(a) * R, y + Math.sin(a) * R]], 3, c); }
        const arc = (h0, h1, col, a) => { if (a <= 0) return; g.strokeStyle = alpha(col, a); g.lineWidth = 26; g.beginPath(); g.arc(x, y, R - 40, (h0 / 24) * Math.PI * 2 - Math.PI / 2, (h1 / 24) * Math.PI * 2 - Math.PI / 2); g.stroke(); };
        arc(5, 8, gold, A(T('dawn', 1))); arc(17, 20, acc, A(T('dusk', 1.6)));
        label(g, 'DAWN', x + 300, y - 120, A(T('dawn', 1)), gold, 'left'); label(g, 'DUSK', x - 300, y + 60, A(T('dusk', 1.6)), acc, 'right');
        break; }
      case 'catLogic': {
        UI.lineFigure(g, { x: E.W * 0.25, y: E.H * 0.8, s: 2, color: c }); lineCat(g, E.W * 0.68, E.H * 0.8, 2.6, gold, 'sit');
        label(g, 'GOOD / BAD', E.W * 0.25, E.H * 0.26, A(0.4), c); label(g, '"IT FELL."', E.W * 0.68, E.H * 0.26, A(T('happened', 2)), gold);
        break; }
      case 'punish': {
        const items = [['YELLING', 0.3], ['WATER SPRAY', 0.7], ['CHASING', 1.1]]; items.forEach(([s0, t0], i) => label(g, s0, E.W * 0.22, E.H * (0.3 + i * 0.13), A(t0), c, 'left'));
        const k = A(T('scary', 1.6)); g.strokeStyle = alpha(acc, k); g.lineWidth = 6; g.beginPath(); g.moveTo(E.W * 0.45, E.H * 0.43); g.lineTo(E.W * 0.45 + 220 * k, E.H * 0.43); g.stroke();
        UI.lineFigure(g, { x: E.W * 0.78, y: E.H * 0.74, s: 1.8, color: acc }); label(g, 'FEAR OF YOU', E.W * 0.78, E.H * 0.84, k, acc);
        label(g, 'NOT THE TABLE', E.W * 0.78, E.H * 0.2, A(T('table', 3)), cream);
        break; }
      case 'warning2': {
        const items = [['FRUSTRATION', 'frustrated'], ['OVEREATING', 'overeating'], ['OVERGROOMING', 'overgrooming'], ['ATTACKING FEET', 'attacking']];
        items.forEach(([s0, w], i) => { const t0 = T(w, 0.8 + i * 0.7), a = A(t0), y = E.H * (0.26 + i * 0.16), x = E.W * 0.33; ring(g, x, y, 34, 4, a > 0.5 ? acc : alpha(c, 0.5)); if (a > 0.5) seg(g, [[x - 14, y], [x - 2, y + 12], [x + 18, y - 14]], 6, acc); label(g, s0, x + 70, y, Math.max(0.3, a), a > 0.5 ? cream : c, 'left'); });
        lineCat(g, E.W * 0.76, E.H * 0.78, 2.4, gold, 'stand');
        break; }
      case 'biteSigns': { g.save(); { const k0 = V(1, 1.4); g.translate(E.W / 2, E.H / 2); g.scale(k0, k0); g.translate(-E.W / 2, -E.H / 2); }
        const items = [['TAIL TWITCHING', 'twitching'], ['EARS SIDEWAYS', 'ears'], ['SKIN RIPPLING', 'rippling'], ['PURRING STOPS', 'purring']];
        label(g, 'WARNING SIGNS', E.W / 2, E.H * V(0.12, 0.2), A(0.1), acc);
        items.forEach(([s0, w], i) => { const t0 = T(w, w === 'purring' ? info.dur * 0.92 : 0.8 + i * 0.7), a = A(t0), y = E.H * (V(0.28, 0.27) + i * V(0.15, 0.12)), x = E.W * V(0.3, 0.24); ring(g, x, y, 34, 4, a > 0.5 ? acc : alpha(c, 0.5)); if (a > 0.5) seg(g, [[x - 14, y], [x - 2, y + 12], [x + 18, y - 14]], 6, acc); label(g, s0, x + 70, y, Math.max(0.3, a), a > 0.5 ? cream : c, 'left'); });
        g.restore(); if (V(1, 0)) lineCat(g, E.W * 0.76, E.H * 0.82, 2.4, gold, 'sit');
        break; }
      case 'uvSpectrum': {
        const x0 = V(220, 90), x1 = E.W - V(220, 90), y = E.H * 0.45, h = V(70, 90);
        const cols = ['#5a2aa8', '#3d5afe', '#29b6f6', '#66bb6a', '#ffee58', '#ffa726', '#ef5350'];
        const w = (x1 - x0) / (cols.length + 1); g.fillStyle = 'rgba(120,60,200,.35)'; g.fillRect(x0, y - h / 2, w, h); text(g, 'UV', x0 + w / 2, y, { size: V(34, 40), color: '#e0c8ff', font: FONTS.ui, weight: 900 });
        cols.forEach((c0, i) => { g.fillStyle = c0; g.fillRect(x0 + w * (i + 1), y - h / 2, w + 1, h); });
        const kH = A(0.2, 0.6), kC = A(T('ultraviolet', 0.8), 0.8);
        seg(g, [[x0 + w, y + h], [x1, y + h]], 6, alpha(cream, kH)); label(g, 'YOU', (x0 + w + x1) / 2, y + h + V(46, 56), kH, cream);
        seg(g, [[x0, y - h], [x1, y - h]], 6, alpha(gold, kC)); label(g, 'YOUR CAT', (x0 + x1) / 2, y - h - V(46, 56), kC, gold);
        if (kC > 0.5) glow(g, x0 + w / 2, y, 160, '#b58cff', 0.5 * (0.7 + 0.3 * Math.sin(t * 5)));
        break; }
      case 'eyeshine': {
        g.fillStyle = 'rgba(4,3,10,.75)'; g.fillRect(0, 0, E.W, E.H);
        const cy = E.H * 0.45, open = A(T(P.w || 'pupil', 1.2), 1.2), shine = A(T('tapetum', info.dur * 0.45), 0.8);
        for (const sx of [-1, 1]) { const cx = E.W / 2 + sx * V(340, 200), rw = V(240, 140), rh = V(150, 95);
          g.save(); g.beginPath(); g.ellipse(cx, cy, rw, rh, 0, 0, 7); g.clip(); g.fillStyle = '#c8b040'; g.fillRect(cx - rw, cy - rh, rw * 2, rh * 2);
          glow(g, cx, cy, rw * 1.4, '#9fffb0', 0.7 * shine);
          g.fillStyle = '#05040a'; g.beginPath(); g.ellipse(cx, cy, lerp(12, rw * 0.6, open), rh * 0.95, 0, 0, 7); g.fill();
          if (shine > 0) { glow(g, cx, cy, rw * 0.5, '#b8ffc8', 0.8 * shine); }
          g.restore(); g.strokeStyle = cream; g.lineWidth = 5; g.beginPath(); g.ellipse(cx, cy, rw, rh, 0, 0, 7); g.stroke(); }
        label(g, 'PUPILS OPEN WIDE', E.W / 2, E.H * 0.18, open, cream);
        label(g, 'TAPETUM LUCIDUM = MIRROR', E.W / 2, E.H * 0.72, shine, gold);
        label(g, 'NEEDS ~1/6 OF THE LIGHT', E.W / 2, E.H * 0.82, A(T('sixth', info.dur * 0.75)), acc);
        break; }
      case 'visionCompare': {
        const kB = A(T('blurry', 1.2), 0.8), kC = A(T(P.w || 'red', 2.2), 0.8);
        const cols = ['#ef5350', '#66bb6a', '#3d5afe', '#ffee58'], catCols = ['#7c7866', '#c8c070', '#4a6af0', '#e8dc80'];
        [[0.27, 'YOU', false], [0.73, 'YOUR CAT', true]].forEach(([fx, name, cat]) => { const cx = E.W * fx, cy = E.H * 0.5, w = E.W * 0.38, h = E.H * 0.5;
          rr(g, cx - w / 2, cy - h / 2, w, h, 24); g.strokeStyle = cat ? gold : c; g.lineWidth = 5; g.stroke();
          g.save(); rr(g, cx - w / 2, cy - h / 2, w, h, 24); g.clip(); if (cat && kB > 0) g.filter = `blur(${(7 * kB).toFixed(1)}px)`;
          cols.forEach((c0, i) => circle(g, cx - w * 0.3 + i * w * 0.2, cy - 20, w * 0.075, cat ? (kC > 0.5 ? catCols[i] : c0) : c0));
          text(g, 'BIRD', cx, cy + h * 0.28, { size: V(40, 44), color: cream, font: FONTS.ui, weight: 900 }); g.filter = 'none'; g.restore();
          label(g, name, cx, cy - h / 2 - V(50, 60), A(0.2), cat ? gold : cream); });
        label(g, 'BLURRIER', E.W * 0.73, E.H * 0.85, kB, acc); label(g, 'FEWER COLORS', E.W * 0.73, E.H * 0.92, kC, acc);
        break; }
      case 'fieldOfView': {
        const cx = E.W / 2, cy = E.H * 0.7, R = V(470, 300), kH = A(T('our', 0.5), 0.8), kC = A(T(P.w || 'two', 1.8), 0.8);
        const wedge = (deg, r, col, a) => { if (a <= 0) return; const h0 = deg / 2 * Math.PI / 180; g.fillStyle = alpha(col, 0.18 * a); g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, r, -Math.PI / 2 - h0, -Math.PI / 2 + h0); g.closePath(); g.fill(); g.strokeStyle = alpha(col, a); g.lineWidth = 4; g.stroke(); };
        wedge(200, R, gold, kC); wedge(180, R * 0.8, cream, kH); circle(g, cx, cy, 26, cream);
        label(g, 'YOU: 180°', cx - R * 0.5, cy - R * 0.55, kH, cream); label(g, 'YOUR CAT: 200°', cx + R * 0.55, cy - R * 0.75, kC, gold);
        break; }
      case 'blindSpot': {
        const x = E.W * 0.3, y = E.H * 0.8, s0 = V(3.6, 3.4); lineCat(g, x, y, s0, c);
        const nx = x + 30 * s0, ny = y - 90 * s0, k = A(T(P.w || 'close', 1.2));
        g.fillStyle = alpha(gold, 0.12); g.beginPath(); g.moveTo(nx, ny); g.lineTo(E.W * 0.92, ny - 200); g.lineTo(E.W * 0.92, ny + 200); g.closePath(); g.fill();
        g.fillStyle = alpha(acc, 0.35 * k); g.beginPath(); g.moveTo(nx, ny); g.lineTo(nx + 220, ny - 44); g.lineTo(nx + 220, ny + 44); g.closePath(); g.fill();
        circle(g, nx + 120, ny + 20, 16, '#8a5a30');
        label(g, 'TOO CLOSE TO FOCUS', nx + 120, ny + 120, k, acc); label(g, 'SHARP FROM ~30 CM', E.W * 0.75, ny - 240, A(0.6), gold);
        const kw = A(T('whiskers', info.dur * 0.7)); if (kw > 0) for (let i = -2; i <= 2; i++) seg(g, [[nx, ny + 6], [nx + 170, ny + 6 + i * 26 + Math.sin(t * 3 + i) * 4]], 3, alpha(cream, kw));
        break; }
      case 'motion': {
        const cx = E.W / 2, cy = E.H * 0.52; for (let i = 0; i < 3; i++) ring(g, cx, cy, 120 + i * 120, 3, alpha(c, 0.35));
        const ang = t * 1.6; seg(g, [[cx, cy], [cx + Math.cos(ang) * 360, cy + Math.sin(ang) * 360]], 4, alpha(gold, 0.7));
        [[-250, -60], [180, 140], [-90, 220]].forEach(([dx, dy]) => { rr(g, cx + dx - 30, cy + dy - 30, 60, 60, 8); g.strokeStyle = alpha(c, 0.35); g.lineWidth = 3; g.stroke(); });
        const mx = cx + Math.cos(t * 2.3) * 260, my = cy + Math.sin(t * 3.1) * 140; for (let i = 1; i < 10; i++) circle(g, cx + Math.cos((t - i * 0.04) * 2.3) * 260, cy + Math.sin((t - i * 0.04) * 3.1) * 140, 14 - i, alpha(acc, 0.5 - i * 0.05));
        dot(g, mx, my, 1, acc, t); label(g, 'MOVING = SEEN', E.W * 0.82, E.H * 0.3, A(T('moves', 0.8)), acc); label(g, 'STILL = HARD TO SEE', E.W * 0.82, E.H * 0.72, A(T('still', 2)), c);
        break; }
      case 'earRadar': {
        const x = E.W * 0.36, y = E.H * 0.86, s0 = V(4.4, 4.0); lineCat(g, x, y, s0, c);
        const ex = x + 8 * s0, ey = y - 128 * s0, sx = E.W * 0.8, sy = E.H * 0.3, k1 = A(T('muscles', 0.8)), k2 = A(T(P.w || 'rotate', 2)), k3 = A(T('pinpoint', info.dur * 0.6));
        glow(g, ex, ey, 120, gold, 0.5 * k1); label(g, '32 MUSCLES PER EAR', E.W * 0.7, E.H * 0.62, k1, gold);
        if (k2 > 0) { g.strokeStyle = alpha(acc, k2); g.lineWidth = 5; g.beginPath(); g.arc(ex, ey, 110, Math.PI * 1.05, Math.PI * 1.95); g.stroke(); label(g, 'TURNS ~180°', E.W * 0.7, E.H * 0.72, k2, acc); }
        circle(g, sx, sy, 14, acc); for (let i = 0; i < 3; i++) { const ph = (t * 0.9 + i / 3) % 1; ring(g, sx, sy, 20 + ph * 140, 3, alpha(acc, 0.5 * (1 - ph))); }
        if (k3 > 0) { seg(g, [[ex, ey], [lerp(ex, sx, k3), lerp(ey, sy, k3)]], 3, alpha(gold, 0.8)); label(g, 'PINPOINTS THE SOUND', sx, sy - 90, k3, gold); }
        break; }
      case 'jacobson': {
        const x = E.W * 0.36, y = E.H * V(0.86, 0.62), s0 = V(4.4, 4.4); lineCat(g, x, y, s0, c);
        const mx = x + 22 * s0, my = y - 80 * s0, k = A(T(P.w || 'organ', 1));
        for (let i = 0; i < 12; i++) { const ph = (t * 0.6 + i / 12) % 1; circle(g, lerp(E.W * 0.85, mx + 30, ph), my + Math.sin(ph * 9 + i) * 40 * (1 - ph), 6, alpha(gold, 0.6 * (1 - ph * 0.5))); }
        glow(g, mx, my, 90, acc, 0.6 * k); dot(g, mx, my, k, acc, t);
        label(g, "JACOBSON'S ORGAN", E.W * 0.7, E.H * 0.7, k, acc); label(g, 'ROOF OF THE MOUTH', E.W * 0.7, E.H * 0.78, k, cream);
        label(g, 'SCENT  +  TASTE', E.W * 0.7, E.H * 0.25, A(T('taste', info.dur * 0.6)), gold);
        break; }
      case 'whiskers': {
        const cx = E.W * 0.4, cy = E.H * 0.5, r = V(110, 100), k = A(T(P.w || 'wide', 1.4)), ka = A(T('air', 2.4));
        ring(g, cx, cy, r, 5, c); poly(g, [[cx - r * 0.8, cy - r * 0.5], [cx - r * 0.55, cy - r * 1.35], [cx - r * 0.2, cy - r * 0.9]], 'rgba(0,0,0,0)'); g.strokeStyle = c; g.lineWidth = 5; g.beginPath(); g.moveTo(cx - r * 0.8, cy - r * 0.55); g.lineTo(cx - r * 0.6, cy - r * 1.35); g.lineTo(cx - r * 0.2, cy - r * 0.95); g.moveTo(cx + r * 0.2, cy - r * 0.95); g.lineTo(cx + r * 0.6, cy - r * 1.35); g.lineTo(cx + r * 0.8, cy - r * 0.55); g.stroke();
        const L = V(330, 260); for (const sx of [-1, 1]) for (let i = -2; i <= 2; i++) { const wob = ka > 0 ? Math.sin(t * 6 + i) * 8 * ka : 0; seg(g, [[cx + sx * r * 0.35, cy + r * 0.2 + i * 12], [cx + sx * L, cy + r * 0.2 + i * 40 + wob]], 3, gold); }
        if (k > 0) { g.setLineDash([12, 12]); for (const sx of [-1, 1]) seg(g, [[cx + sx * L, cy - 260], [cx + sx * L, cy + 260]], 3, alpha(acc, k)); g.setLineDash([]); label(g, 'WHISKERS ≈ BODY WIDTH', cx, cy + 320, k, acc); }
        if (ka > 0) for (let i = 0; i < 4; i++) { const ph = (t * 0.8 + i / 4) % 1, xx = lerp(E.W * 0.95, cx + L + 20, ph); g.strokeStyle = alpha(cream, 0.6 * ka * (1 - ph)); g.lineWidth = 3; g.beginPath(); g.arc(xx, cy + r * 0.2, 60 + 40 * i % 80, Math.PI * 0.7, Math.PI * 1.3); g.stroke(); }
        label(g, 'AIR CURRENTS', E.W * 0.86, E.H * 0.25, ka, cream);
        break; }
      case 'noSweet': {
        const cx = E.W * 0.32, cy = E.H * 0.48, k = A(T(P.w || 'sweet', 0.8)), kx = A(T('gene', 2.2), 0.4);
        poly(g, [[cx - 170, cy - 50], [cx - 110, cy], [cx - 170, cy + 50]], alpha('#f29ac0', k)); poly(g, [[cx + 170, cy - 50], [cx + 110, cy], [cx + 170, cy + 50]], alpha('#f29ac0', k)); circle(g, cx, cy, 110, alpha('#f29ac0', k)); circle(g, cx, cy, 70, alpha('#ffd0e4', k));
        if (kx > 0) { seg(g, [[cx - 160 * kx, cy - 160 * kx], [cx + 160 * kx, cy + 160 * kx]], 18, '#ff6b6b'); seg(g, [[cx + 160 * kx, cy - 160 * kx], [cx - 160 * kx, cy + 160 * kx]], 18, '#ff6b6b'); }
        label(g, 'SWEET: CAN\'T TASTE IT', E.W * 0.7, E.H * 0.3, k, cream); label(g, 'TAS1R2 GENE: BROKEN', E.W * 0.7, E.H * 0.45, kx, acc); label(g, 'MEAT: YES!', E.W * 0.7, E.H * 0.62, A(T(P.w2 || 'meat', info.dur * 0.7)), S().ui.good);
        break; }
      case 'righting': {
        const steps = [['HEAD TURNS', 'head', 180], ['FRONT TWISTS', 'front', 110], ['BACK FOLLOWS', 'back', 40], ['FEET DOWN', 'feet', 0]];
        steps.forEach(([s0, w, rot], i) => { const a = A(T(w, 0.5 + i * 0.9)), x = E.W * (0.16 + i * 0.23), y = E.H * (0.3 + i * 0.13);
          g.save(); g.translate(x, y); g.rotate(rot * Math.PI / 180); lineCat(g, -10, 40, 1.5, alpha(a > 0.5 ? (i === 3 ? gold : cream) : c, Math.max(0.25, a)), 'walk'); g.restore();
          label(g, s0, x, y + V(150, 140), Math.max(0.25, a), i === 3 ? gold : cream); });
        seg(g, [[E.W * 0.08, E.H * 0.85], [E.W * 0.92, E.H * 0.85]], 4, alpha(c, 0.6));
        break; }
      case 'senses9': {
        const items = ['NIGHT VISION', 'MOTION VISION', 'UV VISION', 'SUPER HEARING', 'RADAR EARS', 'SUPER NOSE', 'SECRET NOSE', 'WHISKER RADAR', 'PERFECT LANDING'];
        items.forEach((s0, i) => { const col = i % 3, row = Math.floor(i / 3), x = E.W * (0.2 + col * 0.3), y = E.H * (0.3 + row * 0.2), a = A(0.3 + i * Math.max(0.15, (info.dur - 1.5) / 9));
          rr(g, x - V(230, 160), y - 50, V(460, 320), 100, 50); g.strokeStyle = alpha(a > 0.5 ? gold : c, Math.max(0.3, a)); g.lineWidth = 4; g.stroke();
          text(g, s0, x, y, { size: V(34, 28), color: a > 0.5 ? cream : c, font: FONTS.ui, weight: 900, spacing: 2, alpha: Math.max(0.3, a) }); });
        label(g, '9 SUPERPOWERS', E.W / 2, E.H * 0.12, A(0.1), acc);
        break; }
      case 'traits': {   // cat people vs dog people on trait tracks
        const rows = P.rows || [], n = rows.length, x0 = E.W * 0.36, x1 = E.W * 0.86, both = /BOTH/.test(P.title || '');
        label(g, '● CAT PEOPLE', E.W * 0.38, E.H * 0.2, A(0.2), CATC, 'left'); label(g, '● DOG PEOPLE', E.W * 0.62, E.H * 0.2, A(0.4), DOGC, 'left');
        if (both) label(g, '● BOTH', E.W * 0.84, E.H * 0.2, A(T('both', 1)), '#8fe0c0', 'left');
        rows.forEach(([lab, cv, dv, w], i) => {
          const y = n === 1 ? E.H * 0.55 : E.H * (0.38 + i * (0.42 / Math.max(1, n - 1))), a0 = A(0.3 + i * 0.3), p = ease.inOut(prog(t, T(w, 0.8 + i * 0.6), T(w, 0.8 + i * 0.6) + 1.0));
          label(g, lab, E.W * 0.32, y, a0, cream, 'right');
          rr(g, x0, y - 10, x1 - x0, 20, 10); g.fillStyle = alpha(c, 0.25 * a0); g.fill();
          for (const [v, col, dy] of [[cv, CATC, -1], [dv, DOGC, 1]]) { const x = lerp(x0 + (x1 - x0) * 0.5, x0 + (x1 - x0) * v, p); glow(g, x, y, 50, col, 0.5 * a0); circle(g, x, y, 20, alpha(col, a0)); }
          if (both) { const pb = A(T('middle', 2)), x = x0 + (x1 - x0) * (cv + dv) / 2; if (pb > 0) { glow(g, x, y, 50, '#8fe0c0', 0.5 * pb); ring(g, x, y, 22, 6, alpha('#8fe0c0', pb)); } }
        });
        text(g, 'LOWER', x0, E.H * 0.86, { size: 26, color: c, font: FONTS.ui, weight: 900, alpha: 0.6 }); text(g, 'HIGHER', x1, E.H * 0.86, { size: 26, color: c, font: FONTS.ui, weight: 900, alpha: 0.6 });
        if (P.title) label(g, P.title, E.W / 2, E.H * 0.1, A(0.1), acc);
        break; }
      case 'phone': {   // a phone feed: posts appear on their cue word
        const px = E.W * 0.5, py = E.H * 0.53, pw = 520, ph = 860;
        rr(g, px - pw / 2, py - ph / 2, pw, ph, 60); g.fillStyle = '#120c18'; g.fill(); g.strokeStyle = alpha(c, 0.9); g.lineWidth = 6; g.stroke();
        rr(g, px - 60, py - ph / 2 + 22, 120, 22, 11); g.fillStyle = alpha(c, 0.5); g.fill();
        (P.posts || []).forEach(([s0, pet, w], i) => {
          const a = A(T(w, 0.4 + i * 0.9), 0.4), y = py - ph / 2 + 110 + i * 240 + (1 - a) * 40; if (a <= 0) return;
          g.save(); g.globalAlpha *= a; rr(g, px - pw / 2 + 30, y, pw - 60, 210, 24); g.fillStyle = alpha(pet === 'dog' ? DOGC : CATC, 0.16); g.fill(); g.strokeStyle = alpha(pet === 'dog' ? DOGC : CATC, 0.7); g.lineWidth = 3; g.stroke();
          petIcon(g, pet, px - pw / 2 + 95, y + 170, 0.7, pet === 'dog' ? DOGC : CATC);
          text(g, s0, px + 70, y + 80, { size: 30, color: cream, font: FONTS.ui, weight: 900, spacing: 1 });
          heart(g, px + 30, y + 150, 13, '#ff8fb0'); text(g, String(120 + Math.floor((t - T(w, 0)) * 37 + i * 51) % 999), px + 100, y + 152, { size: 30, color: cream, font: FONTS.ui, weight: 900 });
          g.restore(); });
        if (P.title) label(g, P.title, E.W / 2, E.H * 0.06, A(0.1), acc);
        break; }
      case 'network': {   // cat people find each other
        const r0 = rng(11), nodes = [];
        for (let i = 0; i < 16; i++) { const cat = i < 7, a0 = r0() * Math.PI * 2, d = 120 + r0() * 200; nodes.push({ cat, x: (cat ? E.W * 0.34 : E.W * 0.66) + Math.cos(a0) * d * 1.3, y: E.H * 0.52 + Math.sin(a0) * d, a: A(0.2 + i * 0.08) }); }
        const ke = A(1.2, 1.0);
        nodes.forEach((p, i) => nodes.forEach((q, j) => { if (j <= i) return; const same = p.cat === q.cat, d = Math.hypot(p.x - q.x, p.y - q.y); if ((same && d < 330) || (!same && (i + j) % 9 === 0)) { seg(g, [[p.x, p.y], [lerp(p.x, q.x, ke), lerp(p.y, q.y, ke)]], same && p.cat ? 4 : 2, alpha(same ? (p.cat ? CATC : DOGC) : c, same ? 0.75 : 0.3)); } }));
        nodes.forEach((p) => { glow(g, p.x, p.y, 40, p.cat ? CATC : DOGC, 0.4 * p.a); circle(g, p.x, p.y, 16 * (0.9 + 0.1 * Math.sin(t * 3 + p.x)), alpha(p.cat ? CATC : DOGC, p.a)); });
        label(g, 'CAT PEOPLE', E.W * 0.3, E.H * 0.13, A(0.3), CATC); label(g, 'DOG PEOPLE', E.W * 0.7, E.H * 0.13, A(0.5), DOGC);
        label(g, 'CAT PEOPLE FIND EACH OTHER', E.W / 2, E.H * 0.9, A(1.6), gold);
        break; }
      case 'twins': {   // identical vs non-identical twins
        const st = P.stage || 1, ka = A(0.3), kb = A(st === 2 ? T('Non', 1.5) : 0.9);
        for (const [x0, col, lab, sub, k] of [[E.W * 0.3, gold, 'IDENTICAL', '100% SHARED GENES', ka], [E.W * 0.7, c, 'NON-IDENTICAL', '~50% SHARED GENES', kb]]) {
          lineMan(g, x0 - 80, E.H * 0.7, 1.4, alpha(col, k)); lineMan(g, x0 + 80, E.H * 0.7, 1.4, alpha(col, k));
          label(g, lab, x0, E.H * 0.22, k, col); if (st === 2) label(g, sub, x0, E.H * 0.82, k, cream);
          if (st === 2) for (let i = 0; i < 10; i++) { const on = lab === 'IDENTICAL' ? true : i % 2 === 0; circle(g, x0 - 135 + i * 30, E.H * 0.3, 9, alpha(on ? gold : c, k * (on ? 1 : 0.3))); }
        }
        if (st !== 2) label(g, '35,000+ TWIN PAIRS', E.W / 2, E.H * 0.9, A(T('thirty', 1.2)), acc);
        break; }
      case 'dna': {   // rotating double helix + cat & dog
        const cx = E.W / 2, y0 = E.H * 0.2, y1 = E.H * 0.82, ka = A(0.2, 0.6);
        for (let i = 0; i <= 34; i++) { const u = i / 34, y = lerp(y0, y1, u), ph = u * Math.PI * 4 + t * 1.2, x1 = cx + Math.sin(ph) * 140, x2 = cx - Math.sin(ph) * 140, front = Math.cos(ph) > 0;
          if (i % 2 === 0) seg(g, [[x1, y], [x2, y]], 3, alpha(i % 4 ? CATC : DOGC, 0.55 * ka));
          circle(g, x1, y, front ? 9 : 6, alpha(gold, ka * (front ? 1 : 0.5))); circle(g, x2, y, front ? 6 : 9, alpha(c, ka * (front ? 0.5 : 1))); }
        lineCat(g, E.W * 0.22, E.H * 0.72, 2.2, alpha(CATC, A(0.8)), 'sit'); lineDog(g, E.W * 0.78, E.H * 0.72, 2.0, alpha(DOGC, A(1.1)), 'sit');
        label(g, P.title || 'WRITTEN IN YOUR GENES?', cx, E.H * 0.1, A(0.3), acc);
        break; }
      case 'mirror': {   // owner and pet reflecting each other
        const k = A(0.3), k2 = A(0.9), cx = E.W / 2, gy = E.H * 0.74;
        lineMan(g, E.W * 0.28, gy, 2.2, alpha(cream, k)); lineCat(g, E.W * 0.68, gy, 2.0, alpha(CATC, k2), 'sit'); lineDog(g, E.W * 0.84, gy, 1.7, alpha(DOGC, k2), 'sit');
        seg(g, [[cx - 20, E.H * 0.25], [cx - 20, gy + 20]], 4, alpha(gold, 0.6 * k)); glow(g, cx - 20, E.H * 0.5, 160, gold, 0.18 * k);
        for (let i = 0; i < 3; i++) { const ph = (t * 0.6 + i / 3) % 1; seg(g, [[lerp(E.W * 0.36, E.W * 0.58, ph), E.H * 0.46], [lerp(E.W * 0.36, E.W * 0.58, ph) + 30, E.H * 0.46]], 6, alpha(gold, Math.sin(ph * Math.PI))); }
        label(g, P.title || 'LIKE OWNER, LIKE PET', cx, E.H * 0.13, A(0.2), acc);
        break; }
      case 'cortisol': {   // owner and dog stress levels moving together
        const x0 = E.W * 0.14, x1 = E.W * 0.88, yb = E.H * 0.78, yt = E.H * 0.28, pr = clamp((t - 0.4) / Math.max(1, info.dur - 1.2));
        seg(g, [[x0, yt - 20], [x0, yb], [x1, yb]], 4, c);
        const curve = (off, col, lw) => { g.strokeStyle = col; g.lineWidth = lw; g.lineCap = 'round'; g.beginPath(); const N = 80; for (let i = 0; i <= N * pr; i++) { const u = i / N, v = 0.5 + 0.28 * Math.sin(u * 9 + 0.6) + 0.12 * Math.sin(u * 23) + off * Math.sin(u * 40); const x = lerp(x0, x1, u), y = lerp(yb, yt, v); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); };
        curve(0, cream, 6); curve(0.03, DOGC, 6);
        label(g, 'OWNER STRESS', E.W * 0.3, E.H * 0.16, A(0.3), cream); label(g, 'DOG STRESS', E.W * 0.66, E.H * 0.16, A(0.6), DOGC);
        text(g, 'MONTHS →', x1, yb + 50, { size: 28, color: c, font: FONTS.ui, weight: 900, align: 'right' });
        label(g, 'SUNDMAN ET AL., 2019', E.W / 2, E.H * 0.9, A(0.5), acc);
        break; }
      case 'cards': {   // generic list of labelled pills, each lights up on its cue word
        const items = P.items || [], n = items.length, cols = n > 4 ? 2 : 1, rows = Math.ceil(n / cols);
        items.forEach(([s0, w], i) => { const col = cols === 2 ? i % 2 : 0, row = cols === 2 ? Math.floor(i / 2) : i;
          const x = cols === 2 ? E.W * (col ? 0.7 : 0.3) : E.W / 2, y = rows === 1 ? E.H * 0.5 : E.H * (0.3 + row * (0.52 / (rows - 1)));
          const a = A(T(w, 0.4 + i * 0.8)), bw = cols === 2 ? V(600, 470) : V(820, 860);
          rr(g, x - bw / 2, y - 50, bw, 100, 50); g.strokeStyle = alpha(a > 0.5 ? gold : c, Math.max(0.3, a)); g.lineWidth = 4; g.stroke();
          text(g, s0, x, y, { size: V(34, 30), color: a > 0.5 ? cream : c, font: FONTS.ui, weight: 900, spacing: 2, alpha: Math.max(0.3, a) }); });
        if (P.title) label(g, P.title, E.W / 2, E.H * 0.13, A(0.1), acc);
        break; }
      case 'versus': {   // what it looks like vs what it really means
        const k1 = A(0.3), k2 = A(T(P.w || '', info.dur * 0.45)), lx = E.W * V(0.27, 0.5), rx = E.W * V(0.73, 0.5), ly = E.H * V(0.5, 0.3), ry = E.H * V(0.5, 0.62);
        label(g, 'LOOKS LIKE', lx, ly - 90, k1, c); text(g, P.l, lx, ly, { size: V(54, 50), color: cream, font: FONTS.ui, weight: 900, spacing: 2, alpha: k1 * (k2 > 0.5 ? 0.45 : 1) });
        if (k2 > 0) { const hw = V(230, 230) * k2; seg(g, [[lx - hw, ly], [lx + hw, ly]], 8, '#ff6b6b'); }
        label(g, 'REALLY MEANS', rx, ry - 90, k2, acc); text(g, P.r, rx, ry, { size: V(60, 54), color: gold, font: FONTS.ui, weight: 900, spacing: 2, alpha: k2 });
        if (V(1, 0)) { const pet = P.pet || 'cat'; if (pet === 'both') { lineCat(g, E.W / 2 - 90, E.H * 0.84, 1.3, alpha(CATC, 0.8), 'sit'); lineDog(g, E.W / 2 + 70, E.H * 0.84, 1.2, alpha(DOGC, 0.8), 'sit'); } else if (pet === 'dog') lineDog(g, E.W / 2, E.H * 0.84, 1.3, alpha(DOGC, 0.8), 'sit'); else lineCat(g, E.W / 2, E.H * 0.82, 1.4, alpha(CATC, 0.8), 'sit'); }
        break; }
      case 'blinkEyes': {
        const cx = E.W / 2, cy = E.H * 0.45, ex = V(220, 160), er = V(110, 90);
        const ph = (t % 2.4) / 2.4, close = ph < 0.25 ? 0 : ph < 0.55 ? (ph - 0.25) / 0.3 : ph < 0.75 ? 1 : 1 - (ph - 0.75) / 0.25;
        for (const sx of [-1, 1]) { g.save(); g.translate(cx + sx * ex, cy); g.scale(1, Math.max(0.06, 1 - close)); g.strokeStyle = gold; g.lineWidth = 6; g.beginPath(); g.ellipse(0, 0, er, er * 0.62, 0, 0, 7); g.stroke(); circle(g, 0, 0, er * 0.3, gold); g.restore(); }
        label(g, 'SLOW BLINK = "I TRUST YOU"', cx, cy + V(190, 200), A(0.4), cream);
        label(g, '~1-2 SECONDS', cx, cy - V(170, 180), A(0.8), gold);
        break; }
      case 'catRule': {
        const items = [['C', 'CHOICE & CONTROL', 'choice'], ['A', 'ATTENTION', 'attention'], ['T', 'TOUCH', 'touch']];
        items.forEach(([L0, s0, w], i) => { const a0 = A(T(w, 0.4 + i * 1.6)), x = E.W * V(0.24, 0.2), y = E.H * (0.28 + i * 0.22);
          ring(g, x, y, V(70, 80), 6, alpha(a0 > 0.5 ? gold : c, Math.max(0.3, a0))); text(g, L0, x, y + 4, { size: V(90, 100), color: a0 > 0.5 ? gold : c, alpha: Math.max(0.3, a0) });
          label(g, s0, x + V(130, 120), y, Math.max(0.3, a0), a0 > 0.5 ? cream : c, 'left'); });
        lineCat(g, E.W * 0.8, E.H * 0.78, V(2.6, 2.2), gold, 'sit');
        break; }
      case 'voicePitch': {
        const x0 = V(220, 90), x1 = E.W - V(220, 90), y1 = E.H * 0.36, y2 = E.H * 0.66;
        const wave = (y, amp, f, a, col) => { if (a <= 0) return; g.strokeStyle = alpha(col, a); g.lineWidth = 5; g.beginPath(); for (let i = 0; i <= 300; i++) { const x = lerp(x0, x1, i / 300), v = Math.sin(i * f - t * 6) * amp * (0.6 + 0.4 * Math.sin(i * 0.02)); i ? g.lineTo(x, y + v) : g.moveTo(x, y + v); } g.stroke(); };
        label(g, 'NORMAL VOICE', x0, y1 - V(100, 110), A(0.3), c, 'left'); wave(y1, 40, 0.08, A(0.3), c);
        label(g, 'CAT VOICE: HIGH & SOFT', x0, y2 - V(100, 110), A(T('high', 1.6)), gold, 'left'); wave(y2, 30, 0.22, A(T('high', 1.6)), gold);
        break; }
      case 'touchMap': {
        const x = E.W * 0.45, y = E.H * V(0.86, 0.62), s0 = V(4.2, 4.4); lineCat(g, x, y, s0, c);
        const good = [['CHEEKS', [x + 30 * s0, y - 86 * s0], 'cheeks'], ['CHIN', [x + 14 * s0, y - 74 * s0], 'chin'], ['EARS', [x + 4 * s0, y - 112 * s0], 'ears']];
        good.forEach(([s1, at, w], i) => { const a0 = A(T(w, 0.6 + i * 0.6)); glow(g, at[0], at[1], 90, S().ui.good, 0.5 * a0); dot(g, at[0], at[1], a0, S().ui.good, t); });
        const bad = [['BELLY', [x, y - 40 * s0]], ['TAIL', [x - 50 * s0, y - 30 * s0]]];
        bad.forEach(([s1, at], i) => { const a0 = A(2.6 + i * 0.4); glow(g, at[0], at[1], 90, acc, 0.4 * a0); });
        label(g, 'YES: CHEEKS, CHIN, EARS', E.W / 2, E.H * V(0.12, 0.14), A(0.6), S().ui.good);
        label(g, 'CAREFUL: BELLY, TAIL', E.W / 2, E.H * V(0.2, 0.2), A(2.6), acc);
        break; }
      case 'kanizsa': {
        const cx = E.W / 2, cy = E.H * V(0.48, 0.42), half = V(220, 260), r = V(80, 95), corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
        corners.forEach(([sx, sy], i) => { const a0 = A(0.2 + i * 0.25); if (a0 <= 0) return; const x = cx + sx * half, y = cy + sy * half; const start = Math.atan2(-sy, -sx) - Math.PI / 4;
          g.fillStyle = alpha(cream, a0); g.beginPath(); g.moveTo(x, y); g.arc(x, y, r, start + Math.PI / 2, start + Math.PI * 2); g.closePath(); g.fill(); });
        const ill = A(1.4, 1.0); g.strokeStyle = alpha(gold, 0.55 * ill); g.lineWidth = 3; g.setLineDash([14, 14]); g.strokeRect(cx - half, cy - half, half * 2, half * 2); g.setLineDash([]);
        label(g, 'NO REAL SQUARE!', cx, cy + half + V(150, 190), A(T('illusion', 2.2)), acc);
        label(g, '2021 STUDY', cx, cy - half - V(130, 160), A(0.3), gold);
        if (P.catIn) { const k = A(T('sat', 2.6), 0.5); if (k > 0) lineCat(g, cx + 20, cy + half * 0.6, V(2.4, 2.6) * (0.8 + 0.2 * k), gold, 'sit'); }
        break; }
      case 'petMeter': { g.save(); { const k0 = V(1, 1.5); g.translate(E.W / 2, E.H / 2); g.scale(k0, k0); g.translate(-E.W / 2, -E.H / 2); }
        const x0 = E.W * 0.2, x1 = E.W * 0.8, y = E.H * 0.5, lvl = clamp((t - 0.3) / Math.max(1, info.dur * 0.7)), cut = T('bite', info.dur * 0.75);
        rr(g, x0, y - 40, x1 - x0, 80, 40); g.strokeStyle = c; g.lineWidth = 5; g.stroke();
        const col = lvl < 0.5 ? '#3fb950' : lvl < 0.8 ? gold : '#ff6b6b'; rr(g, x0 + 8, y - 32, (x1 - x0 - 16) * lvl, 64, 32); g.fillStyle = col; g.fill();
        label(g, 'PET-O-METER', E.W / 2, y - 110, A(0.1), cream); label(g, 'HAPPY', x0 + 80, y + 100, A(0.4), '#3fb950'); label(g, 'TOO MUCH', x1 - 110, y + 100, A(0.8), '#ff6b6b');
        for (let i = 0; i < Math.floor(lvl * 6); i++) text(g, 'pet', x0 + 60 + i * 110, y - 190 - (i % 2) * 30, { size: 34, color: cream, font: FONTS.ui, weight: 900, alpha: 0.8 });
        if (t > cut) text(g, 'BITE!', E.W / 2, E.H * 0.8, { size: 96, color: '#ff6b6b', font: FONTS.ui, weight: 900, glow: 18, glowColor: 'rgba(255,80,80,.6)', alpha: A(cut, 0.2) });
        g.restore(); break; }
      case 'preyCycle': {
        const steps = [['STALK', 'stalk'], ['POUNCE', 'pounce'], ['CATCH', 'catch'], ['BRING HOME', 'home']], y = E.H * 0.5;
        steps.forEach(([s0, w], i) => { const x = E.W * (0.16 + i * 0.226), a = A(T(w, 0.4 + i * 0.7)); ring(g, x, y, V(80, 70), 5, a > 0.5 ? (i === 3 ? acc : gold) : alpha(c, 0.4)); lineCat(g, x, y + 40, 0.75, alpha(a > 0.5 ? gold : c, 0.4 + 0.6 * a), ['crouch', 'jump', 'sit', 'walk'][i]); label(g, s0, x, y + V(130, 120), a, i === 3 ? acc : cream); if (i < 3) { const k = A(T(steps[i + 1][1], 1 + i * 0.7)); seg(g, [[x + 95, y], [x + 95 + (E.W * 0.226 - 190) * k, y]], 5, alpha(gold, k)); } });
        break; }
      case 'energy': {
        const x = E.W * 0.36, y = E.H * 0.2, w = 220, h = E.H * 0.6, lvl = clamp((t - 0.2) / Math.max(1, info.dur * 0.75));
        rr(g, x, y, w, h, 24); g.strokeStyle = c; g.lineWidth = 6; g.stroke(); rr(g, x + w * 0.3, y - 30, w * 0.4, 30, 8); g.fillStyle = c; g.fill();
        rr(g, x + 14, y + 14 + (h - 28) * (1 - lvl), w - 28, (h - 28) * lvl, 16); g.fillStyle = lvl > 0.85 ? '#ff6b6b' : gold; g.fill();
        label(g, 'SLEEP: 12-16 H', E.W * 0.66, E.H * 0.35, A(T('sleep', 0.5)), cream); label(g, 'ENERGY: FULL', E.W * 0.66, E.H * 0.5, A(T('energy', 1.6)), gold); if (lvl > 0.85) label(g, 'RELEASE!', E.W * 0.66, E.H * 0.65, A(info.dur * 0.75 + 0.2), '#ff6b6b');
        break; }
      case 'warning': {
        const items = [['CLINGY', 'Clinginess'], ['HIDING', 'hiding'], ['EATING LESS', 'eating'], ['SLEEPING MORE', 'sleeping']];
        items.forEach(([s0, w], i) => { const t0 = T(w, 0.8 + i * 0.7), a = A(t0), y = E.H * (0.26 + i * 0.16), x = E.W * 0.33; ring(g, x, y, 34, 4, a > 0.5 ? acc : alpha(c, 0.5)); if (a > 0.5) { seg(g, [[x - 14, y], [x - 2, y + 12], [x + 18, y - 14]], 6, acc); } label(g, s0, x + 70, y, Math.max(0.3, a), a > 0.5 ? cream : c, 'left'); });
        lineCat(g, E.W * 0.76, E.H * 0.78, 2.4, gold, 'sit');
        break; }
    }
  });
}

// ---------- data cards ----------
function data(g, t, info, P) {
  blurLayer(g, 14, (g) => SETS.living(g, t, { z: 1.3, x: -80 })); veil(g, '#0a0812', 0.55);
  const t0 = wt(info, P.w, 0.4);
  if (P.kind === 'bars') {
    const rows = P.rows; const x0 = V(300, 100), x1 = E.W - V(360, 140), gold = S().ui.gold, cream = S().ui.cream;
    rows.forEach(([lab, v, str], i) => { const p = ease.out(prog(t, t0 + i * 0.4, t0 + i * 0.4 + 1)), y = E.H * (0.36 + i * 0.24), col = i === rows.length - 1 ? gold : UI.bpStroke();
      text(g, lab, x0, y - 60, { size: V(40, 44), color: cream, font: FONTS.ui, weight: 900, align: 'left', spacing: 2, alpha: clamp(p * 3) });
      rr(g, x0, y - 26, x1 - x0, 52, 26); g.fillStyle = alpha(col, 0.12); g.fill(); const w = Math.max(52, (x1 - x0) * v * p); rr(g, x0, y - 26, w, 52, 26); g.fillStyle = col; g.fill(); glow(g, x0 + w, y, 60, col, 0.5);
      text(g, str, x0 + w + 30, y + 2, { size: V(56, 60), color: col, font: FONTS.ui, weight: 900, align: 'left', glow: 14, glowColor: alpha(col, 0.6), alpha: clamp(p * 4) }); });
  } else {
    UI.dataCard(g, t, { title: P.title, subtitle: P.subtitle, from: P.from, to: P.to, decimals: 0, unit: P.unit, start: t0, dur: 1.6, total: info.dur, shape: 0.8 });
  }
}

// ---------- inserts ----------
function insert(g, t, info, P) {
  const ink = S().ink, M = mood(P.kind === 'keyboard' ? 'interiorCool' : 'interiorWarm');
  blurLayer(g, 16, (g) => SETS[P.kind === 'keyboard' ? 'office' : 'living'](g, t, { z: 1.8, x: 100, y: -100 })); veil(g, '#0c0812', 0.35);
  const cam = { z: 1 + 0.05 * t / info.dur }; const rimC = M.rim;
  layer(g, cam, 1, (g) => {
    if (P.kind === 'keyboard') {
      rr(g, E.W * 0.12, E.H * 0.58, E.W * 0.76, E.H * 0.3, 30); g.fillStyle = '#20243a'; g.fill();
      for (let r = 0; r < 4; r++) for (let i = 0; i < 14; i++) { rr(g, E.W * 0.15 + i * E.W * 0.05, E.H * 0.62 + r * 60, E.W * 0.042, 48, 8); g.fillStyle = '#2e3352'; g.fill(); }
      const p = t / info.dur; for (let k = 0; k < 4; k++) { const x = lerp(E.W * 0.95, E.W * 0.05, p) + (k % 2) * 90 - (k > 1 ? 200 : 0), lift = Math.max(0, Math.sin(t * 7 + k * 1.6)) * 40; seg(g, [[x + 120, E.H * 0.2], [x, E.H * 0.66 - lift]], 64, ink); circle(g, x, E.H * 0.66 - lift, 50, ink); for (const dx of [-28, 0, 28]) circle(g, x + dx, E.H * 0.66 - lift + 36, 13, '#f29ac0'); circle(g, x - 2, E.H * 0.66 - lift - 2, 54, alpha(rimC, 0.0)); }
      const chars = 'jjjjjjkkkkkkkk;;;;;;;'.slice(0, Math.floor(t * 9)); UI.readout(g, { value: chars, x: E.W * 0.15, y: E.H * 0.3, color: S().ui.cream, size: V(50, 54) });
    } else if (P.kind === 'bowl') {
      const cx = E.W / 2, cy = E.H * 0.72; g.fillStyle = '#c0392b'; g.beginPath(); g.ellipse(cx, cy, 320, 70, 0, 0, Math.PI); g.lineTo(cx - 260, cy + 120); g.lineTo(cx + 260, cy + 120); g.closePath(); g.fill(); g.fillStyle = shade('#c0392b', -0.4); g.beginPath(); g.ellipse(cx, cy, 320, 70, 0, 0, 7); g.fill();
      const n = Math.floor(clamp(t / info.dur) * 60); for (let i = 0; i < n; i++) { const r0 = rng(i + 3); circle(g, cx - 240 + r0() * 480, cy - 10 + r0() * 40 - Math.min(60, n) * 0.4, 14, '#8a5a30'); }
      for (let i = 0; i < 6; i++) { const ph = (t * 1.4 + i / 6) % 1; circle(g, cx - 60 + i * 20, lerp(E.H * 0.1, cy - 30, ph), 13, '#8a5a30'); }
      glow(g, cx, cy - 40, 420, M.practical, 0.2);
    } else if (P.kind === 'paws' || P.kind === 'claws') {
      g.fillStyle = shade('#7a4a5a', -0.15); g.fillRect(-100, E.H * 0.7, E.W + 200, E.H * 0.4);
      for (const k of [0, 1]) { const press = P.kind === 'paws' ? Math.max(0, Math.sin(t * 5 + k * Math.PI)) : 0.2, x = E.W * (0.4 + k * 0.22), y = E.H * 0.7 - 40 + press * 50;
        seg(g, [[x + 260, y - 520], [x, y]], 110, ink); circle(g, x, y, 90, ink); circle(g, x - 6, y - 6, 92, alpha(rimC, 0)); for (const dx of [-55, -18, 18, 55]) circle(g, x + dx, y + 66, 26, '#f29ac0'); circle(g, x, y + 10, 40, '#f29ac0');
        if (P.kind === 'claws') for (const dx of [-55, -18, 18, 55]) poly(g, [[x + dx - 8, y + 86], [x + dx + 8, y + 86], [x + dx, y + 130]], '#f4efe6'); }
      if (P.fx === 'scent') scent(g, t, E.W / 2, E.H * 0.62, 320);
    }
  });
}

// ---------- the wild ancestor ----------
function wildShot(g, t, info, P) {
  const cam = camFor(P.cam, t, info.dur, P.alt, P.cat?.pose === 'tree' ? [E.W / 2 + V(420, 200), E.H * 0.5] : [E.W / 2 - 100, E.H * 0.7]); const b = SETS.wild(g, t, cam, { sun: P.sun });
  const rim = { color: b.M.rim, dir: b.rimDir, w: 5 }, s = 1.0, k = clamp(t / info.dur);
  layer(g, cam, 1, (g) => {
    const pose = P.cat?.pose || 'walk';
    if (pose === 'tree') drawCat(g, { x: b.branch.x, y: b.branch.y - 30, s: 0.8, pose: 'loaf', t, rim, facing: -1, collar: false, shadow: false });
    else drawCat(g, { x: b.CX - 200 + (pose === 'walk' ? 260 * k : 0), y: b.GY, s: P.big ? 1.8 : s, pose, t, rim, facing: 1, collar: false, expr: P.danger ? 'wide' : 'open' });
    if (P.mouse) { const mx = b.CX - 40 + Math.sin(t * 3) * 10, my = b.GY; g.fillStyle = '#1a1420'; g.beginPath(); g.ellipse(mx, my - 12, 24, 13, 0, 0, 7); g.fill(); circle(g, mx + 22, my - 18, 9, '#1a1420'); seg(g, [[mx - 22, my - 10], [mx - 50, my - 4]], 3, '#1a1420'); }
  });
  if (P.danger) { const ex = E.W * 0.5 + Math.cos(t * 0.8) * 380, ey = E.H * 0.2 + Math.sin(t * 0.8) * 50; seg(g, [[ex - 70, ey - 10], [ex - 20, ey + 6], [ex, ey], [ex + 20, ey + 6], [ex + 70, ey - 10]], 12, '#1a1420'); veil(g, '#200810', 0.12); }
  FX.dust(g, t, { count: 30, color: '#ffd9b0', a: 0.3 }); FX.lensStreak(g, E.W * 0.3, E.H * 0.55, E.W, '#ffe0b0', 0.15);
}

// ---------- mother cat + kittens ----------
function kittens(g, t, info, P) {
  const cam = camFor(P.cam, t, info.dur, P.alt, [E.W / 2 + 60, E.H * 0.66]); cam.z += 0.25; const b = SETS.nest(g, t, cam);
  const rim = { color: b.M.rim, dir: b.rimDir, w: 5 };
  layer(g, cam, 1, (g) => {
    drawCat(g, { x: b.CX - 60, y: b.GY, s: 2.2, pose: 'curl', t, rim, facing: 1, collar: false, shadow: false });
    const ks = P.mode === 'knead' ? ['knead', 'knead', 'knead'] : ['climb', 'knead', 'sit'];
    [-150, 0, 150].forEach((dx, i) => drawCat(g, { x: b.CX + 170 + dx * 0.9, y: b.GY + 4, s: 1.35, kitten: true, pose: ks[i], t: t + i * 0.7, rim, facing: -1, collar: false, expr: 'sleepy', shadow: false }));
  });
  hearts(g, t, b.CX, b.GY - 200, 3, 7); FX.dust(g, t, { count: 30, color: '#ffe2bd', a: 0.3 });
}

// ================= cat people vs dog people: extra templates =================
const CATC = '#b48cff', DOGC = '#ff9a4a';
const STRIDE = { ...POSES.stand, kF: [16, -50], fF: [24, 0], kB: [-10, -50], fB: [-28, 0], hF: [20, -104], hB: [-16, -100] };
const walkPose = (t) => breathe(posesAt(t, [[0, POSES.stand], [0.35, STRIDE], [0.7, POSES.stand], [1.05, STRIDE]], 0.35), t);
function lineDog(g, x, y, s, col, pose = 'sit') {
  g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = col; g.lineWidth = 4 / s * 1.2; g.lineCap = 'round'; g.lineJoin = 'round';
  const L = (pts) => { g.beginPath(); pts.forEach(([a, b], i) => i ? g.lineTo(a, b) : g.moveTo(a, b)); g.stroke(); };
  const headD = (hx, hy) => { g.beginPath(); g.arc(hx, hy, 20, 0, 7); g.stroke(); L([[hx + 12, hy - 4], [hx + 34, hy - 2], [hx + 36, hy + 10], [hx + 14, hy + 12]]); g.fillStyle = col; g.beginPath(); g.arc(hx + 35, hy - 1, 4, 0, 7); g.fill();
    g.beginPath(); g.moveTo(hx - 8, hy - 16); g.quadraticCurveTo(hx - 26, hy - 2, hx - 18, hy + 20); g.quadraticCurveTo(hx - 6, hy + 10, hx - 2, hy - 14); g.stroke(); };
  if (pose === 'sit') { g.beginPath(); g.ellipse(0, -54, 26, 44, 0.32, 0, 7); g.stroke(); headD(26, -112); L([[18, -54], [24, 0]]); L([[-26, -18], [-52, -36], [-50, -68]]); }
  else { g.beginPath(); g.ellipse(0, -62, 54, 23, 0, 0, 7); g.stroke(); headD(64, -98); for (const lx of [-38, -26, 28, 40]) L([[lx, -44], [lx, 0]]); L([[-52, -72], [-72, -100], [-66, -126]]); }
  g.restore();
}
function lineMan(g, x, y, s, col) { g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = col; g.lineWidth = 5 / s; g.lineCap = 'round'; g.beginPath(); g.arc(0, -150, 24, 0, 7); g.stroke(); g.beginPath(); g.moveTo(0, -126); g.lineTo(0, -60); g.moveTo(-34, -100); g.lineTo(0, -116); g.lineTo(34, -100); g.moveTo(-22, 0); g.lineTo(0, -60); g.lineTo(22, 0); g.stroke(); g.restore(); }
function petIcon(g, pet, x, y, s, col) { if (pet === 'dog') lineDog(g, x, y, s, col, 'sit'); else lineCat(g, x, y, s, col, 'sit'); }

// split screen: cat person (left) vs dog person (right)
function duo(g, t, info, P) {
  const half = E.W / 2, s = 1.3, focus = P.focus;
  const side = (k) => {
    g.save(); g.beginPath(); g.rect(k ? half : 0, 0, half, E.H); g.clip(); g.translate(k ? E.W * 0.25 : -E.W * 0.25, 0);
    const z = 1.12 + 0.05 * t / info.dur;
    const setName = k ? (P.rset === 'living' ? 'living' : 'wild') : (P.l === 'sleepy' ? 'bedroom' : 'living');
    const b = SETS[setName](g, t, { z, x: (k ? -1 : 1) * 10 * t / info.dur, y: 0 }, { sun: true });
    const GY = b.GY, CX = b.CX, rim = { color: b.M.rim, dir: b.rimDir || [0, -1], w: 4.5 };
    layer(g, { z, x: 0, y: 0 }, 1, (g) => {
      if (!k) {
        const expr = P.l || 'smile';
        drawFigure(g, { x: CX - 90, y: GY, s, facing: 1, outfit: CATP, pose: breathe(P.lprop ? POSES.holdFront : POSES.relaxed, t), expr, blink: blink(t, 3.3), rim, prop: P.lprop ? 'paper' : undefined, look: [0.5, 0.3] });
        drawCat(g, { x: CX + 120, y: GY, s: 0.95, pose: 'sit', t, rim, facing: -1, expr: expr === 'sleepy' ? 'sleepy' : 'blink' });
        if (P.lsolo) { drawCat(g, { x: CX - 260, y: GY, s: 0.8, pose: 'loaf', t: t + 1, rim, facing: 1, expr: 'open', collar: false }); drawCat(g, { x: CX + 250, y: GY, s: 0.75, pose: 'walk', t: t + 2, rim, facing: -1, collar: false }); drawCat(g, { x: CX - 40, y: GY - 290, s: 0.6, pose: 'loaf', t: t + 3, rim, facing: 1, collar: false, shadow: false }); }
      } else {
        const expr = P.r || 'happy', excited = /joy|happy/.test(expr);
        drawFigure(g, { x: CX - 90, y: GY, s, facing: 1, outfit: DOGP, pose: breathe(P.rprop ? POSES.holdFront : excited ? posesAt(t, [[0, POSES.relaxed], [0.5, POSES.wave], [1.4, POSES.relaxed]], 0.3) : POSES.relaxed, t), expr, blink: blink(t, 2.9), rim, prop: P.rprop ? 'paper' : undefined, look: [0.5, 0.3] });
        drawDog(g, { x: CX + 140, y: GY, s: 1.05, pose: excited ? 'wag' : 'sit', t, rim, facing: -1, expr: 'happy' });
      }
    });
    FX.dust(g, t, { count: 16, color: '#ffe2bd', a: 0.25 });
    if ((focus === 'l' && k) || (focus === 'r' && !k)) veil(g, '#0a0610', 0.55, 'source-over');
    g.restore();
  };
  side(0); side(1);
  seg(g, [[half, 0], [half, E.H]], 6, S().ui.gold); glow(g, half, E.H / 2, 200, S().ui.gold, 0.25);
  const a = ease.out(prog(t, 0.15, 0.5));
  text(g, 'CAT PERSON', E.W * 0.25, 110, { size: 54, color: CATC, font: FONTS.ui, weight: 900, spacing: 4, alpha: a * (focus === 'r' ? 0.4 : 1), glow: 16, glowColor: alpha(CATC, 0.6) });
  text(g, 'DOG PERSON', E.W * 0.75, 110, { size: 54, color: DOGC, font: FONTS.ui, weight: 900, spacing: 4, alpha: a * (focus === 'l' ? 0.4 : 1), glow: 16, glowColor: alpha(DOGC, 0.6) });
  if (focus === 'both') { const k = ease.outBack(prog(t, 0.4, 0.9)); text(g, '+', half, E.H * 0.5, { size: 140 * k, color: S().ui.gold, font: FONTS.ui, weight: 900, glow: 20, glowColor: 'rgba(255,200,120,.7)' }); }
  else { circle(g, half, E.H * 0.5, 70, alpha('#140c1c', 0.85 * a)); ring(g, half, E.H * 0.5, 70, 4, alpha(S().ui.gold, a)); } if (focus !== 'both') text(g, 'VS', half, E.H * 0.5, { size: 90, color: S().ui.cream, font: FONTS.ui, weight: 900, alpha: a * (focus === 'none' ? 0.5 : 1), glow: 20, glowColor: 'rgba(255,220,180,.6)' });
}

// party: a crowd in the living room; dog person holds court, cat person in a quiet corner
function party(g, t, info, P) {
  const f = P.focus, foc = f === 'dogp' ? [E.W / 2 - 420, E.H * 0.6] : f === 'catp' ? [E.W / 2 + 430, E.H * 0.6] : [E.W / 2, E.H * 0.6];
  const cam = camFor(P.cam, t, info.dur, P.alt, foc); cam.z = Math.max(1.05, cam.z - 0.3);
  const b = SETS.living(g, t, cam, {}); const GY = b.GY, CX = b.CX, rim = { color: b.M.rim, dir: b.rimDir || [0, -1], w: 4 }, s = 1.12;
  layer(g, cam, 1, (g) => {
    // string lights
    for (let i = 0; i < 18; i++) { const x = CX - 860 + i * 100, y = GY - 640 + Math.sin(i * 0.9) * 20; circle(g, x, y, 7, ['#ffd47e', '#ff8fb0', '#9fe0ff'][i % 3]); glow(g, x, y, 40, ['#ffd47e', '#ff8fb0', '#9fe0ff'][i % 3], 0.35 + 0.15 * Math.sin(t * 3 + i)); }
    const talk = (ph) => breathe(posesAt(t + ph, [[0, POSES.talk], [0.6, POSES.explain], [1.3, POSES.talk], [2.0, POSES.relaxed]], 0.3), t + ph);
    // dog person's big group
    drawFigure(g, { x: CX - 650, y: GY, s, facing: 1, outfit: GUESTS[0], pose: breathe(POSES.relaxed, t), expr: 'happy', blink: blink(t, 3.1), rim, prop: 'cup' });
    drawFigure(g, { x: CX - 420, y: GY, s, facing: 1, outfit: DOGP, pose: talk(0), expr: 'joy', blink: blink(t, 2.7), rim });
    drawFigure(g, { x: CX - 220, y: GY, s, facing: -1, outfit: GUESTS[1], pose: breathe(POSES.relaxed, t + 1), expr: 'happy', blink: blink(t + 1, 3.5), rim, prop: 'cup' });
    drawFigure(g, { x: CX - 80, y: GY, s, facing: -1, outfit: GUESTS[2], pose: breathe(posesAt(t, [[0, POSES.relaxed], [1.5, POSES.cheer], [2.2, POSES.relaxed]], 0.3), t + 2), expr: 'joy', blink: blink(t + 2, 3.2), rim });
    // cat person + one close friend, quieter corner
    drawFigure(g, { x: CX + 360, y: GY, s, facing: 1, outfit: CATP, pose: breathe(POSES.relaxed, t), expr: 'smile', blink: blink(t, 3.6), rim, prop: 'cup' });
    drawFigure(g, { x: CX + 530, y: GY, s, facing: -1, outfit: GUESTS[3], pose: talk(1.1), expr: 'smile', blink: blink(t + 0.5, 3.3), rim });
    drawCat(g, { x: CX + 700, y: GY, s: 0.85, pose: 'loaf', t, rim, facing: -1, expr: 'blink' });
    // chatter
    for (let i = 0; i < 3; i++) { const ph = (t * 0.8 + i / 3) % 1; text(g, ['haha!', 'no way!', 'woof!'][i], CX - 420 + (i - 1) * 140, GY - 340 - ph * 90, { size: 34, color: S().ui.cream, font: FONTS.ui, weight: 900, alpha: Math.sin(ph * Math.PI) * 0.8 }); }
    const ph2 = (t * 0.5) % 1; text(g, '...', CX + 450, GY - 330 - ph2 * 40, { size: 40, color: S().ui.cream, font: FONTS.ui, weight: 900, alpha: Math.sin(ph2 * Math.PI) * 0.7 });
    if (f === 'dogp' || f === 'catp') { const x = f === 'dogp' ? CX - 420 : CX + 360; FX.pool(g, x, GY + 10, 260, 40, f === 'dogp' ? DOGC : CATC, 0.35); }
  });
  FX.dust(g, t, { count: 30, color: '#ffe2bd', a: 0.3 });
  if (f === 'none') { const a = ease.out(prog(t, 0.3, 0.8)) * clamp((info.dur - t) / 0.3); text(g, 'CAT PERSON OR DOG PERSON?', E.W / 2, E.H * 0.14, { size: 56, color: S().ui.gold, font: FONTS.ui, weight: 900, spacing: 3, alpha: a, glow: 16, glowColor: 'rgba(255,200,120,.6)' }); }
}

// park: dog person walking the dog at golden hour (train: "SIT!", social: strangers stop to say hi)
function park(g, t, info, P) {
  const k = clamp(t / info.dur), walking = !P.train && !P.social;
  const cam = camFor(P.cam, t, info.dur, P.alt, [E.W / 2 - 60 + (walking ? 200 * k : 0), E.H * 0.66]); cam.z = Math.max(1.1, cam.z - 0.15);
  const b = SETS.wild(g, t, cam, { sun: true }); const GY = b.GY, CX = b.CX, rim = { color: b.M.rim, dir: b.rimDir, w: 5 }, s = 1.3;
  layer(g, cam, 1, (g) => {
    const hx = CX - 260 + (walking ? 260 * k : 0);
    const pose = P.train ? breathe(posesAt(t, [[0, POSES.stand], [0.4, POSES.point], [2.0, POSES.point], [2.4, POSES.relaxed]], 0.3), t) : walking ? walkPose(t) : breathe(POSES.relaxed, t);
    drawFigure(g, { x: hx, y: GY, s, facing: 1, outfit: DOGP, pose, expr: P.train ? 'determined' : 'happy', blink: blink(t, 3), rim });
    const dx = hx + (P.train ? 230 : 210), sat = P.train && t > 0.9;
    drawDog(g, { x: dx, y: GY, s: 1.0, pose: walking ? 'walk' : sat ? 'sit' : P.social ? 'wag' : 'stand', t, rim, facing: P.train ? -1 : 1, expr: 'happy' });
    // leash
    const hand = [hx + pose.hF[0] * s, GY + pose.hF[1] * s], col = [dx + (P.train ? -1 : 1) * 50, GY - (sat ? 92 : 78)];
    g.strokeStyle = '#e0483a'; g.lineWidth = 3; g.beginPath(); g.moveTo(hand[0], hand[1]); g.quadraticCurveTo((hand[0] + col[0]) / 2, Math.max(hand[1], col[1]) + 40, col[0], col[1]); g.stroke();
    if (P.train) { const a = ease.outBack(prog(t, 0.5, 0.8)); text(g, 'SIT!', hx + 60, GY - 360, { size: 64 * a, color: S().ui.gold, font: FONTS.ui, weight: 900, glow: 14, glowColor: 'rgba(255,200,120,.6)' }); if (sat) { const a2 = ease.outBack(prog(t, 1.0, 1.3)); text(g, '✓', dx + 20, GY - 200, { size: 70 * a2, color: '#8fe0a0', font: FONTS.ui, weight: 900 }); } }
    if (P.social) {
      const p = ease.inOut(prog(t, 0.2, 1.6));
      drawFigure(g, { x: lerp(CX + 700, dx + 200, p), y: GY, s, facing: -1, outfit: GUESTS[2], pose: p < 1 ? walkPose(t) : breathe(POSES.kneel, t), expr: 'joy', blink: blink(t, 3.2), rim });
      drawFigure(g, { x: lerp(CX + 900, dx + 380, p), y: GY, s, facing: -1, outfit: GUESTS[0], pose: p < 1 ? walkPose(t + 0.3) : breathe(POSES.wave, t), expr: 'happy', blink: blink(t, 2.8), rim });
      if (p >= 1) { hearts(g, t, dx + 60, GY - 160, 4, 5); text(g, 'Hi! Can I pet him?', dx + 300, GY - 400, { size: 36, color: S().ui.cream, font: FONTS.ui, weight: 900, alpha: ease.out(prog(t, 1.7, 2.0)) }); }
    }
    if (!P.social) for (const [x0, i] of [[CX + 560, 0]]) { FX.tree(g, x0, GY, 1.6, '#1a1420'); }
  });
  FX.dust(g, t, { count: 30, color: '#ffd9b0', a: 0.3 }); FX.lensStreak(g, E.W * 0.3, E.H * 0.55, E.W, '#ffe0b0', 0.15);
}

function dogface(g, t, info, P) {
  const M = mood({ bedroom: 'night', office: 'interiorCool' }[P.set] || 'interiorWarm');
  const cam = { z: 1 + 0.05 * t / info.dur };
  blurLayer(g, 14, (g) => SETS[P.set || 'living'](g, t, { z: 1.6, x: -140, y: -120 })); veil(g, '#0e0a14', 0.38);
  layer(g, cam, 1, (g) => bigDogFace(g, E.W / 2 + (P.alt ? 200 : -60), E.H * V(0.56, 0.52), V(290, 310) * (1 + 0.04 * t / info.dur), { expr: P.expr || 'happy', t, rimColor: M.rim, rimSide: 1, look: [Math.sin(t * 0.7) * 0.5, 0] }));
  if (P.expr === 'happy') hearts(g, t, E.W / 2 + 380, E.H * 0.5, 3, 9);
  FX.dust(g, t, { count: 24, a: 0.25 });
}

// ---------- registration ----------
const TPL = { room, bigface, catface, chapter, title: titleShot, end: endShot, bp, data, insert, wild: wildShot, kittens, duo, party, park, dogface, table: (g, t, info, P) => tableShot(g, t, info, P, camFor), paw: pawShot };
for (const sh of E.shots) {
  const P = sh.params || {};
  registerShot(sh.id, { draw(g, t, info) { (TPL[P.tpl] || room)(g, t, info, P); } });
}
