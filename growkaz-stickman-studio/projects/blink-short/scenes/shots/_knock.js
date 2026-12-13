// _knock.js — props + templates for "Why do cats knock things off tables?"
import { E, V, S, mood, layer, blurLayer, veil, ease, prog, clamp, lerp, wordTime, seg, circle, ring, rr, poly, glow, alpha, shade, text, FONTS, rng, shake } from '/engine/core.js';
import { drawFigure, POSES, breathe, bigFace } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import * as UI from '/engine/ui2d.js';
import { SETS } from '../sets/home.js';
import { drawCat, bigCatFace } from '../_cat.js';
import { YOU } from '../cast.js';

// ---------- objects (drawn with base at (0,0), facing up) ----------
export function obj(g, kind, x, y, s = 1, rot = 0, broken = false) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  const glass = 'rgba(200,225,255,.55)', ink = '#2a1f2e';
  switch (kind) {
    case 'glass': poly(g, [[-22, 0], [22, 0], [28, -80], [-28, -80]], glass); poly(g, [[-20, -4], [20, -4], [24, -50], [-24, -50]], 'rgba(120,180,255,.45)'); seg(g, [[-26, -78], [26, -78]], 4, 'rgba(255,255,255,.8)'); break;
    case 'cup': rr(g, -26, -60, 52, 60, 8); g.fillStyle = '#f2ece4'; g.fill(); seg(g, [[26, -48], [40, -40], [26, -22]], 6, '#f2ece4'); g.fillStyle = '#e1262d'; g.fillRect(-26, -40, 52, 10); break;
    case 'pen': rr(g, -60, -10, 120, 12, 6); g.fillStyle = '#3a6ea5'; g.fill(); poly(g, [[60, -10], [78, -4], [60, 2]], '#f2ece4'); break;
    case 'keys': ring(g, -10, -16, 14, 5, '#d9c38a'); rr(g, 0, -20, 50, 10, 4); g.fillStyle = '#d9c38a'; g.fill(); rr(g, 6, -10, 40, 9, 4); g.fill(); break;
    case 'phone': rr(g, -30, -12, 60, 12, 4); g.fillStyle = '#14161f'; g.fill(); g.fillStyle = 'rgba(159,224,255,.6)'; g.fillRect(-26, -10, 52, 3); break;
    case 'remote': rr(g, -50, -14, 100, 14, 6); g.fillStyle = '#1e1b26'; g.fill(); for (let i = 0; i < 4; i++) circle(g, -30 + i * 18, -7, 3, i ? '#9aa6b2' : '#e1262d'); break;
    case 'plant': poly(g, [[-26, 0], [26, 0], [32, -46], [-32, -46]], '#c8743a'); for (const [dx, dy, r] of [[0, -80, 28], [-22, -66, 20], [22, -64, 20]]) circle(g, dx, dy, r, '#3d6a48'); break;
    case 'ball': circle(g, 0, -14, 14, '#f4efe6'); break;
  }
  g.restore();
}
function shards(g, kind, x, y, t0, t, seed = 3) {
  if (t < t0) return; const r = rng(seed), k = t - t0, col = kind === 'glass' ? 'rgba(200,225,255,.85)' : kind === 'plant' ? '#c8743a' : kind === 'cup' ? '#f2ece4' : '#9aa6b2';
  for (let i = 0; i < 14; i++) { const a = -Math.PI * (0.1 + 0.8 * r()), v = 220 + r() * 380, px = x + Math.cos(a) * v * Math.min(k, 0.6), py = y + Math.sin(a) * v * Math.min(k, 0.6) + 600 * Math.max(0, Math.min(k, 0.6)) ** 2; poly(g, [[px, py], [px + 10, py + 4], [px + 3, py + 12]], col); }
  if (kind === 'glass') { g.fillStyle = 'rgba(120,180,255,.35)'; g.beginPath(); g.ellipse(x, y + 4, 40 + 120 * Math.min(1, k * 2), 10 + 14 * Math.min(1, k * 2), 0, 0, 7); g.fill(); }
  if (k < 0.5) FX.rings(g, x, y - 10, k, { count: 2, r0: 20, r1: 200, speed: 2.4, color: '#ffffff', a: 0.6 * (1 - k * 2) });
}
const FLAT = new Set(['pen', 'keys', 'phone', 'remote']);
// position of a pushed object: slides off the edge at tp, falls to the floor. Returns {x,y,rot,landed,tLand}
function fallPath(t, tp, x0, x1, top, floor) {
  if (t < tp) return { x: x0, y: top, rot: 0 };
  const ts = 0.35, k = clamp((t - tp) / ts);
  if (k < 1) return { x: lerp(x0, x1, ease.in(k)), y: top, rot: 0 };
  const tf = t - tp - ts, H = floor - top, tl = Math.sqrt((2 * H) / 2600);
  if (tf < tl) return { x: x1 + 180 * tf, y: top + 1300 * tf * tf, rot: 4 * tf };
  return { x: x1 + 180 * tl, y: floor, rot: 4 * tl, landed: true, tLand: tp + ts + tl };
}
const wt = (info, word, fb) => { if (!word) return fb; const w = wordTime(word, info.shot.start - 0.3); return w == null || w > info.shot.end + 0.5 ? fb : Math.max(0, w - info.shot.start); };

// ---------- TABLE shot: side table, object, cat on table, optional human ----------
export function tableShot(g, t, info, P, camFor) {
  const setName = P.set || 'living', GY = E.H * V(0.8, 0.68), CX = E.W / 2;
  const tx = CX + V(120, 40), top = GY - V(230, 260), edge = tx + V(170, 150);
  const cam = camFor(P.cam, t, info.dur, P.alt, [tx + 40, GY - 260]); cam.z += 0.45; cam.x = (tx + 40 - E.W / 2) * 0.95 + (cam.x - (tx + 40 - E.W / 2) * 0.9); cam.y = (GY - 260 - E.H / 2) * 0.95;
  const b = SETS[setName](g, t, cam, {});
  const M = b.M, rim = { color: M.rim, dir: b.rimDir || [0, -1], w: 4.5 }, s = V(1.45, 1.6);
  const tp = P.fall ? wt(info, P.push, info.dur * 0.45) : 1e9;
  const x0 = P.center ? tx : edge - 30, fp = fallPath(t, tp, x0, edge + 30, top, GY);
  const freezeOn = P.freeze && t > tp + 0.35 + 0.18;
  const tt = freezeOn ? tp + 0.53 : t;   // world time freezes mid-air
  const fpx = freezeOn ? fallPath(tt, tp, x0, edge + 30, top, GY) : fp;
  layer(g, cam, 1, (g) => {
    if (P.human === 'stand' || P.human === 'sitShock' || P.human === 'sit') {
      const hx = tx - V(380, 260);
      if (setName === 'office' && P.human !== 'stand') FX.chair(g, hx - 20, GY, s * 0.9, '#1a1c2c');
      const pose = P.human === 'stand' ? POSES.stand : P.human === 'sitShock' && t > tp + 0.3 ? POSES.handsOnHead : POSES.sit;
      drawFigure(g, { x: hx, y: GY, s, facing: 1, outfit: YOU, pose: breathe(pose, t), expr: t > tp + 0.3 ? 'shocked' : 'neutral', rim, blink: (t % 3.1) > 2.97 });
    }
    // table
    rr(g, tx - V(200, 170), top - 6, V(400, 340), 18, 6); g.fillStyle = '#2a1c26'; g.fill(); g.fillStyle = 'rgba(255,210,170,.18)'; g.fillRect(tx - V(196, 166), top - 6, V(392, 332), 3);
    seg(g, [[tx - V(170, 140), top + 10], [tx - V(180, 150), GY]], 12, '#24161f'); seg(g, [[tx + V(170, 140), top + 10], [tx + V(180, 150), GY]], 12, '#24161f');
    if (P.tape) { g.fillStyle = 'rgba(240,240,220,.5)'; g.fillRect(edge - 120, top - 8, 110, 6); }
    // other objects on table (still life)
    obj(g, 'plant', tx - V(110, 90), top - 4, 0.8);
    // the cat on the table, left of the object, facing right
    const catX = x0 - V(140, 120), swatK = P.cat === 'swat' ? clamp(1 - Math.abs((freezeOn ? tt : t) - tp) * 2.2) : 0;
    if (!P.empty) drawCat(g, { x: catX, y: top - 4, s: s * 0.8, pose: P.cat === 'swat' ? 'swat' : 'sit', swat: P.cat === 'swat' ? (t < tp ? 0.4 + 0.25 * Math.sin(t * 3) : swatK) : 0, t: freezeOn ? tt : t, rim, facing: 1, expr: P.cat === 'sit' ? (t % 4 > 2 ? 'stare' : 'open') : 'smug', shadow: false });
    // object
    const bigObj = FLAT.has(P.obj) ? 1.6 : 1.45;
    if (P.broken) shards(g, P.obj, edge + 120, GY, -1, 2);
    else if (fpx.landed) { if (P.obj === 'glass' || P.obj === 'cup' || P.obj === 'plant') shards(g, P.obj, fpx.x, GY, fpx.tLand, t); else obj(g, P.obj, fpx.x, GY, bigObj, Math.PI * 0.5 * 0); }
    else obj(g, P.obj, fpx.x, fpx.y - 4, bigObj, fpx.rot);
  });
  if (freezeOn) { veil(g, '#6fa0ff', 0.12); FX.drops(g, t, { count: 40, color: '#d8e4ff', rMax: 8, drift: 2 }); UI.badge(g, { str: 'FROZEN', a: ease.out(prog(t, tp + 0.55, tp + 0.9)) }); FX.rings(g, fpx.x, fpx.y - 40, t, { count: 3, r0: 60, r1: 400, speed: 0.4, color: '#e8f0ff', a: 0.3 }); }
  if (fp.landed && !freezeOn) { const k = t - fp.tLand; if (k < 0.3) { const [sx, sy] = shake(t, 8 * (1 - k / 0.3), 30); g.translate(sx, sy); } }
  FX.dust(g, t, { count: 30, color: '#ffe2bd', a: 0.3 });
}

// ---------- PAW insert: giant paw tapping / pushing an object at the table edge ----------
export function pawShot(g, t, info, P) {
  const M = mood('interiorWarm'), ink = S().ink;
  blurLayer(g, 16, (g) => SETS.living(g, t, { z: 1.8, x: 120, y: -80 })); veil(g, '#0c0812', 0.3);
  const top = E.H * V(0.62, 0.6), edge = E.W * V(0.62, 0.7);
  rr(g, -100, top, edge + 100, E.H, 0); g.fillStyle = '#2a1c26'; g.fillRect(-100, top, edge + 100, E.H); g.fillStyle = 'rgba(255,210,170,.25)'; g.fillRect(-100, top, edge + 100, 6);
  const taps = (P.taps || []).map((w) => wt(info, w, null)).filter((x) => x != null);
  const pushT = taps.length ? taps[taps.length - 1] : info.dur * 0.7;
  // object slides when pushed
  const k = clamp((t - pushT) / 0.5), ox = lerp(edge - V(160, 130), edge + 40, ease.in(k)), fall = Math.max(0, t - pushT - 0.5);
  const oy = top + 1600 * fall * fall, orot = fall * 3;
  obj(g, P.obj || 'glass', ox, oy, V(3.2, 2.8), orot);
  // paw: comes from the left, taps on each tap word
  let reach = 0.55; for (const tw of taps) { const d = t - tw; if (d > -0.15 && d < 0.35) reach = Math.max(reach, 1 - Math.abs(d - 0.05) * 3); }
  const px = lerp(E.W * 0.1, ox - V(150, 120), clamp(reach)), py = top - V(70, 60);
  seg(g, [[px - 700, py - 80], [px, py]], V(150, 130), alpha(M.rim, 0.9)); seg(g, [[px - 700, py - 86], [px, py - 6]], V(150, 130), ink);
  circle(g, px, py, V(100, 90), ink); for (const dy of [-50, -14, 22, 58]) circle(g, px + V(70, 60), py + dy, V(22, 20), '#f29ac0');
  if (reach > 0.85) FX.rings(g, ox - 40, top - 60, (t * 3) % 1, { count: 2, r0: 20, r1: 120, speed: 2, color: '#fff', a: 0.4 });
  FX.dust(g, t, { count: 24, a: 0.3 });
}
