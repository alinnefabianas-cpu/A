// _cat.js — the stick-style cat for this video (ink silhouette, rim light, white minimal face, gold collar).
// Same look rules as drawFigure: pure ink body, far legs in inkFar, rim offset toward the light, contact shadow.
import { S, seg, circle, poly, glow, alpha, mix, shade, ease } from '/engine/core.js';

export const COLLAR = '#f2c21a';   // the cat's signature colour (same in every shot)

// ---- shape helpers in cat units (sitting cat ≈ 100 units tall; facing right) ----
function ear(g, x, y, r, a, col) { poly(g, [[x + Math.cos(a - 0.5) * r * 0.4, y + Math.sin(a - 0.5) * r * 0.4], [x + Math.cos(a) * r * 1.6, y + Math.sin(a) * r * 1.6], [x + Math.cos(a + 0.55) * r * 0.55, y + Math.sin(a + 0.55) * r * 0.55]], col); }
function head(g, x, y, r, col, tilt = 0) {
  circle(g, x, y, r, col);
  ear(g, x, y, r, -Math.PI / 2 - 0.55 + tilt, col); ear(g, x, y, r, -Math.PI / 2 + 0.45 + tilt, col);
}
function ell(g, x, y, rx, ry, rot, col) { g.fillStyle = col; g.beginPath(); g.ellipse(x, y, Math.max(1, rx), Math.max(1, ry), rot, 0, Math.PI * 2); g.fill(); }

// geometry for each pose → list of drawing ops; t animates tails, walking legs, kneading paws
function geo(pose, t, o) {
  const sw = Math.sin(t * 2.2) * 0.5, tailUp = o.tail === 'up';
  switch (pose) {
    case 'walk': case 'stand': {
      const ph = pose === 'walk' ? t * 2 * Math.PI * 1.4 : 0, a = Math.sin(ph) * 14, b = Math.sin(ph + Math.PI) * 14;
      return { body: [0, -46, 44, 20, 0], head: [50, -66, 20, 0], legsF: [[[30, -40], [30 + a, 0]], [[-30, -40], [-30 + b, 0]]], legsB: [[[24, -40], [24 + b, 0]], [[-24, -40], [-24 + a, 0]]],
        tail: [[-40, -52], [-62, -80 - sw * 6], [-56, -112 - sw * 10]], face: [56, -66, 20] };
    }
    case 'crouch': return { body: [0, -26, 46, 17, 0.05], head: [48, -34, 19, 0], legsF: [[[30, -20], [40, 0]], [[-30, -22], [-34, 0]]], legsB: [], tail: [[-42, -24], [-76, -14], [-96, -6 + sw * 4]], face: [54, -34, 19] };
    case 'loaf': return { body: [0, -26, 46, 26, 0], head: [38, -46, 21, 0], legsF: [], legsB: [], tail: [[-40, -10], [-20, 4], [20, 2]], face: [45, -46, 21] };
    case 'curl': return { body: [0, -24, 44, 24, 0], head: [26, -26, 19, 0.5], legsF: [], legsB: [], tail: [[-36, -10], [0, 6], [40, -4]], face: [28, -24, 19], sleepy: true };
    case 'belly': {   // rolled on its back, paws in the air (social roll)
      const k = Math.sin(t * 3) * 5;
      return { body: [0, -24, 46, 20, 0], head: [50, -24, 20, 1.3], legsF: [[[26, -36], [38, -66 + k]], [[16, -36], [22, -64 - k]]], legsB: [[[-26, -36], [-36, -62 - k]], [[-16, -36], [-12, -60 + k]]],
        tail: [[-42, -14], [-72, -6], [-92, -12 + sw * 8]], face: [56, -24, 20], tiltFace: 0.5 };
    }
    case 'climb': {
      const k = Math.sin(t * 6);
      return { body: [0, -48, 40, 18, -1.15], head: [20, -102, 19, -0.4], legsF: [[[14, -78], [34, -96 + k * 8]], [[-12, -24], [6, -12 - k * 6]]], legsB: [[[10, -76], [30, -88 - k * 8]], [[-14, -20], [2, -4 + k * 6]]],
        tail: [[-14, -14], [-38, 2], [-50, 22 + sw * 6]], face: [26, -100, 19] };
    }
    case 'jump': return { body: [0, -70, 44, 18, -0.45], head: [44, -104, 19, -0.3], legsF: [[[30, -86], [56, -100]], [[-28, -52], [-52, -34]]], legsB: [[[26, -84], [50, -92]], [[-24, -50], [-46, -26]]], tail: [[-38, -54], [-70, -40], [-90, -50]], face: [50, -104, 19] };
    case 'rub': return { body: [0, -44, 44, 22, 0.1], head: [46, -52, 20, 0.6], legsF: [[[30, -36], [32, 0]], [[-30, -36], [-30, 0]]], legsB: [[[24, -36], [24, 0]], [[-24, -36], [-24, 0]]], tail: [[-40, -54], [-58, -90], [-46, -122 + sw * 6]], face: [52, -50, 20], tiltFace: 0.5 };
    case 'swat': {   // sitting, front paw reaching forward (tap / push)
      const k = o.swat ?? (0.5 + 0.5 * Math.sin(t * 5)), look = 0;
      return { body: [0, -40, 30, 40, 0], head: [12, -94, 23, look], legsF: [[[14, -52], [34 + 26 * k, -64 + 8 * k]]], legsB: [[[2, -40], [2, 0]]],
        tail: [[-24, -10], [-56, -6], [-70, -38 + sw * 10]], face: [18, -94, 23] };
    }
    case 'knead': {
      const p1 = Math.max(0, Math.sin(t * 6)) * 12, p2 = Math.max(0, Math.sin(t * 6 + Math.PI)) * 12;
      return { body: [0, -44, 30, 40, 0], head: [8, -94, 23, 0], legsF: [[[14, -40], [20, -p1]]], legsB: [[[0, -40], [4, -p2]]], tail: [[-24, -10], [-60, -4], [-76, -26 + sw * 6]], face: [14, -94, 23] };
    }
    default: { // sit
      const look = tailUp ? -0.15 : 0;
      return { body: [0, -40, 30, 40, 0], head: [8, -94, 23, look], legsF: [[[14, -40], [16, 0]]], legsB: [[[2, -40], [2, 0]]],
        tail: tailUp ? [[-24, -30], [-40, -80], [-30, -120]] : [[-24, -10], [-56, -6], [-66, -34 + sw * 8]], face: [14, -94, 23] };
    }
  }
}

function silhouette(g, G, col, far, grow = 0) {
  for (const l of G.legsB) seg(g, [l[0], l[1]], 9 + grow, far);
  seg(g, G.tail, 9 + grow, col);
  ell(g, G.body[0], G.body[1], G.body[2] + grow, G.body[3] + grow, G.body[4], col);
  for (const l of G.legsF) seg(g, [l[0], l[1]], 10 + grow, col);
  head(g, G.head[0], G.head[1], G.head[2] + grow * 0.6, col, G.head[3]);
}

// cat face (side 3/4 view). expr: open | blink | happy | sleepy | wide | stare | smug
export function catFace(g, x, y, r, o = {}) {
  const st = S(), w = st.feature || '#f4efe6', expr = o.expr || 'open';
  const blink = o.blink || expr === 'blink' && ((o.t ?? 0) % 2.2) < 1.0;
  const ex = [x - r * 0.18, x + r * 0.42], ey = y - r * 0.08, er = r * (expr === 'wide' || expr === 'stare' ? 0.2 : 0.15);
  for (const xx of ex) {
    if (blink || expr === 'sleepy') seg(g, [[xx - er, ey], [xx + er, ey]], r * 0.07, w);
    else if (expr === 'happy') { g.strokeStyle = w; g.lineWidth = r * 0.08; g.lineCap = 'round'; g.beginPath(); g.arc(xx, ey + er * 0.5, er, Math.PI * 1.15, Math.PI * 1.85); g.stroke(); }
    else if (expr === 'smug') { seg(g, [[xx - er, ey - er * 0.2], [xx + er, ey - er * 0.2]], r * 0.07, w); circle(g, xx, ey + er * 0.25, er * 0.55, w); }
    else { circle(g, xx, ey, er, w); if (expr === 'stare') { circle(g, xx, ey, er * 0.45, st.ink); glow(g, xx, ey, er * 3, '#d8ffb0', 0.35); } }
  }
  poly(g, [[x + r * 0.16, y + r * 0.2], [x + r * 0.3, y + r * 0.2], [x + r * 0.23, y + r * 0.3]], '#f29ac0');
  if (o.meow) { g.fillStyle = w; g.beginPath(); g.ellipse(x + r * 0.23, y + r * 0.48, r * 0.1, r * 0.13 * (0.6 + 0.4 * Math.abs(Math.sin((o.t || 0) * 8))), 0, 0, 7); g.fill(); }
  g.strokeStyle = alpha(w, 0.55); g.lineWidth = Math.max(1, r * 0.035);
  for (const k of [-1, 1]) { g.beginPath(); g.moveTo(x + r * 0.45, y + r * 0.26); g.lineTo(x + r * 1.05, y + r * (0.16 + k * 0.12)); g.stroke(); }
}

// main entry. o: {x, y, s, facing, pose, t, rim:{color,dir,w}, expr, collar, shadow, rot, kitten, meow, tail}
export function drawCat(g, o) {
  const st = S(), ink = st.ink, far = st.inkFar, s = (o.s ?? 1) * (o.kitten ? 0.6 : 1), f = o.facing ?? 1, t = o.t ?? 0;
  const G = geo(o.pose || 'sit', t, o);
  const breath = 1 + Math.sin(t * 2.4 + (o.seed || 0)) * 0.015;
  g.save();
  if (o.alpha != null) g.globalAlpha *= o.alpha;
  if (o.shadow !== false) { g.fillStyle = 'rgba(0,0,0,.28)'; g.beginPath(); g.ellipse(o.x, o.y + 2, 44 * s, 6 * s, 0, 0, Math.PI * 2); g.fill(); }
  const tf = (dx = 0, dy = 0) => { g.translate(o.x + dx, o.y + dy); if (o.rot) g.rotate(o.rot); g.scale(f * s, s * breath); };
  const rim = o.rim === false ? null : { dir: [0, -1], w: st.rimWidth || 4, color: '#ffc68a', ...(o.rim || {}) };
  if (rim) { g.save(); tf(rim.dir[0] * rim.w, rim.dir[1] * rim.w); silhouette(g, G, rim.color, rim.color, 1.6); g.restore(); }
  g.save(); tf(); silhouette(g, G, ink, far);
  // collar (signature colour) + bell
  const hx = G.head[0], hy = G.head[1], hr = G.head[2];
  if (o.collar !== false) { g.strokeStyle = o.collarColor || COLLAR; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); g.arc(hx - 2, hy + hr * 0.55, hr * 0.75, Math.PI * 0.25, Math.PI * 0.95); g.stroke(); circle(g, hx + hr * 0.15, hy + hr * 1.2, 4.5, o.collarColor || COLLAR); }
  // face
  g.save(); g.translate(G.face[0] - G.head[0], 0);
  catFace(g, hx, hy, hr, { expr: G.sleepy ? 'sleepy' : o.expr, t, meow: o.meow });
  g.restore();
  g.restore();
  g.restore();
}

// giant cat face close-up (like bigFace): r ≈ 280–360 at 1080p
export function bigCatFace(g, cx, cy, r, o = {}) {
  const st = S(), ink = st.ink, rimC = o.rimColor || '#ffc68a', side = o.rimSide ?? -1, t = o.t ?? 0;
  g.save(); g.translate(cx, cy); g.rotate((o.tilt || 0) + Math.sin(t * 0.8) * 0.015);
  // rim crescent
  g.save(); g.translate(side * r * 0.05, -r * 0.05); circle(g, 0, 0, r * 1.01, rimC); ear(g, 0, 0, r, -Math.PI / 2 - 0.55, rimC); ear(g, 0, 0, r, -Math.PI / 2 + 0.55, rimC); g.restore();
  // shoulders/body
  ell(g, 0, r * 1.25, r * 1.25, r * 0.6, 0, ink);
  circle(g, 0, 0, r, ink); ear(g, 0, 0, r, -Math.PI / 2 - 0.55, ink); ear(g, 0, 0, r, -Math.PI / 2 + 0.55, ink);
  // collar
  g.strokeStyle = o.collarColor || COLLAR; g.lineWidth = r * 0.07; g.beginPath(); g.arc(0, r * 0.2, r * 0.82, Math.PI * 0.28, Math.PI * 0.72); g.stroke(); circle(g, 0, r * 1.0, r * 0.07, o.collarColor || COLLAR);
  // eyes
  const w = st.feature || '#f4efe6', expr = o.expr || 'open', er = r * (expr === 'wide' || expr === 'stare' ? 0.17 : 0.13);
  const blink = expr === 'blink' ? Math.max(0, Math.sin(t * 1.4)) ** 6 > 0.5 || (t % 2.6) > 1.6 : (t % 3.4) > 3.28;
  for (const sx of [-1, 1]) {
    const x = sx * r * 0.36, y = -r * 0.08;
    if (blink || expr === 'sleepy') seg(g, [[x - er, y], [x + er, y]], r * 0.045, w);
    else if (expr === 'happy') { g.strokeStyle = w; g.lineWidth = r * 0.05; g.lineCap = 'round'; g.beginPath(); g.arc(x, y + er * 0.6, er, Math.PI * 1.15, Math.PI * 1.85); g.stroke(); }
    else if (expr === 'smug') { seg(g, [[x - er * 1.1, y - er * 0.1], [x + er * 1.1, y - er * 0.1]], r * 0.04, w); g.fillStyle = w; g.beginPath(); g.arc(x, y, er, 0, Math.PI); g.fill(); }
    else { circle(g, x, y, er, w); circle(g, x + (o.look?.[0] || 0) * er * 0.4, y, er * (expr === 'stare' ? 0.35 : 0.5), ink); circle(g, x - er * 0.3, y - er * 0.35, er * 0.22, w); if (expr === 'stare') glow(g, x, y, er * 4, '#d8ffb0', 0.3); }
  }
  // nose + mouth + whiskers
  poly(g, [[-r * 0.07, r * 0.14], [r * 0.07, r * 0.14], [0, r * 0.23]], '#f29ac0');
  g.strokeStyle = w; g.lineWidth = r * 0.025; g.lineCap = 'round';
  g.beginPath(); g.moveTo(0, r * 0.23); g.quadraticCurveTo(-r * 0.06, r * 0.33, -r * 0.13, r * 0.28); g.moveTo(0, r * 0.23); g.quadraticCurveTo(r * 0.06, r * 0.33, r * 0.13, r * 0.28); g.stroke();
  g.strokeStyle = alpha(w, 0.5); g.lineWidth = r * 0.012;
  for (const sx of [-1, 1]) for (const k of [-1, 0, 1]) { g.beginPath(); g.moveTo(sx * r * 0.22, r * 0.22 + k * r * 0.04); g.lineTo(sx * r * 0.95, r * 0.14 + k * r * 0.1); g.stroke(); }
  g.restore();
}

// ================= DOG (same look rules: ink silhouette, rim, white face, red collar) =================
export const DOG_COLLAR = '#e0483a';
function dogGeo(pose, t) {
  const wagF = pose === 'wag' || pose === 'jump' ? 12 : 3.5, wag = Math.sin(t * wagF) * (pose === 'wag' || pose === 'jump' ? 12 : 5);
  switch (pose) {
    case 'sit': return { body: [0, -54, 26, 44, 0.32], head: [24, -112, 22], snout: [46, -106, 18, 11], ear: [16, -104],
      legsF: [[[18, -54], [24, 0]]], legsB: [[[10, -50], [26, 0]]], haunch: [-10, -22, 30, 22], tail: [[-30, -10], [-62, -4], [-82, -12 + wag]], eye: [30, -118] };
    case 'lie': return { body: [0, -26, 58, 21, 0], head: [60, -50, 21], snout: [82, -44, 17, 10], ear: [52, -44],
      legsF: [[[40, -12], [92, -4]], [[30, -10], [80, -2]]], legsB: [[[-40, -10], [-70, -2]]], tail: [[-56, -20], [-86, -10], [-106, -14 + wag]], eye: [66, -56], flat: true };
    case 'jump': { const k = Math.abs(Math.sin(t * 5)) * 26;
      return { body: [0, -82 - k, 54, 23, -0.35], head: [58, -126 - k, 22], snout: [80, -122 - k, 18, 11], ear: [50, -118 - k],
        legsF: [[[34, -96 - k], [60, -122 - k]], [[26, -92 - k], [52, -110 - k]]], legsB: [[[-38, -66 - k], [-46, -24 - k]], [[-28, -66 - k], [-30, -22 - k]]], tail: [[-50, -88 - k], [-72, -120 - k], [-66, -146 - k + wag]], eye: [64, -132 - k] }; }
    default: { // stand / walk / wag
      const ph = pose === 'walk' ? t * 2 * Math.PI * 1.5 : 0, a = Math.sin(ph) * 14, b = Math.sin(ph + Math.PI) * 14;
      return { body: [0, -62, 54, 23, 0], head: [62, -98, 22], snout: [84, -92, 18, 11], ear: [54, -92],
        legsF: [[[38, -52], [40 + a, 0]], [[28, -52], [28 + b, 0]]], legsB: [[[-38, -52], [-40 + b, 0]], [[-28, -52], [-26 + a, 0]]],
        tail: [[-52, -72], [-72, -100 + wag * 0.4], [-66, -126 + wag]], eye: [68, -104] };
    }
  }
}
function dogSil(g, G, col, far, grow = 0) {
  for (const l of G.legsB.slice(0, 1)) seg(g, [l[0], l[1]], 11 + grow, far);
  for (const l of G.legsF.slice(1)) seg(g, [l[0], l[1]], 11 + grow, far);
  seg(g, G.tail, 9 + grow, col);
  if (G.haunch) ell(g, G.haunch[0], G.haunch[1], G.haunch[2] + grow, G.haunch[3] + grow, 0, col);
  ell(g, G.body[0], G.body[1], G.body[2] + grow, G.body[3] + grow, G.body[4], col);
  for (const l of G.legsB.slice(1)) seg(g, [l[0], l[1]], 12 + grow, col);
  for (const l of G.legsF.slice(0, 1)) seg(g, [l[0], l[1]], 12 + grow, col);
  seg(g, [[G.body[0] + G.body[2] * 0.7, G.body[1] - 6], [G.head[0], G.head[1] + 6]], 22 + grow, col); // neck
  circle(g, G.head[0], G.head[1], G.head[2] + grow * 0.6, col);
  ell(g, G.snout[0], G.snout[1], G.snout[2] + grow * 0.6, G.snout[3] + grow * 0.6, 0.08, col);
}
// o: {x, y, s, facing, pose: sit|stand|walk|wag|lie|jump, t, rim, expr: open|happy|sleepy|sad|wide, collar, shadow}
export function drawDog(g, o) {
  const st = S(), ink = st.ink, far = st.inkFar, s = (o.s ?? 1), f = o.facing ?? 1, t = o.t ?? 0;
  const G = dogGeo(o.pose || 'sit', t), expr = o.expr || 'open';
  g.save(); if (o.alpha != null) g.globalAlpha *= o.alpha;
  if (o.shadow !== false) { g.fillStyle = 'rgba(0,0,0,.28)'; g.beginPath(); g.ellipse(o.x, o.y + 2, 58 * s, 7 * s, 0, 0, Math.PI * 2); g.fill(); }
  const tf = (dx = 0, dy = 0) => { g.translate(o.x + dx, o.y + dy); g.scale(f * s, s * (1 + Math.sin(t * 2.6) * 0.012)); };
  const rim = o.rim === false ? null : { dir: [0, -1], w: st.rimWidth || 4, color: '#ffc68a', ...(o.rim || {}) };
  if (rim) { g.save(); tf(rim.dir[0] * rim.w, rim.dir[1] * rim.w); dogSil(g, G, rim.color, rim.color, 1.6); g.restore(); }
  g.save(); tf(); dogSil(g, G, ink, far);
  // floppy ear (slightly lighter ink so it reads), swings a little
  const [ex, ey] = G.ear, sw = Math.sin(t * 3) * 0.08 + (expr === 'sad' ? 0.35 : 0);
  ell(g, ex - 4, ey + 14, 9, 21, 0.35 + sw, shade(ink, 0.18));
  // collar + tag
  const hx = G.head[0], hy = G.head[1];
  if (o.collar !== false) { seg(g, [[hx - 18, hy + 14], [hx - 4, hy + 24]], 6, o.collarColor || DOG_COLLAR); circle(g, hx - 10, hy + 30, 5, '#f2c21a'); }
  // face
  const w = st.feature || '#f4efe6', [eX, eY] = G.eye, bl = (t % 3.1) > 2.98;
  if (expr === 'sleepy' || bl) seg(g, [[eX - 4, eY], [eX + 4, eY]], 2.4, w);
  else if (expr === 'happy') { g.strokeStyle = w; g.lineWidth = 2.6; g.lineCap = 'round'; g.beginPath(); g.arc(eX, eY + 2, 4.5, Math.PI * 1.15, Math.PI * 1.85); g.stroke(); }
  else { circle(g, eX, eY, expr === 'wide' ? 5 : 3.8, w); if (expr === 'sad') seg(g, [[eX - 6, eY - 9], [eX + 4, eY - 6]], 2, w); }
  const [sx, sy, srx] = G.snout; circle(g, sx + srx - 2, sy - 4, 5, '#2a1620'); circle(g, sx + srx - 3, sy - 5.5, 1.6, alpha(w, 0.6));
  if (expr === 'happy' || o.tongue) { const k = 1 + Math.sin(t * 10) * 0.1; g.fillStyle = '#ff7a9a'; g.beginPath(); g.ellipse(sx + 2, sy + 12 * k, 5, 9 * k, 0.1, 0, Math.PI * 2); g.fill(); }
  g.restore(); g.restore();
}
// big frontal dog face (like bigCatFace)
export function bigDogFace(g, cx, cy, r, o = {}) {
  const st = S(), ink = st.ink, rimC = o.rimColor || '#ffc68a', side = o.rimSide ?? -1, t = o.t ?? 0, w = st.feature || '#f4efe6', expr = o.expr || 'happy';
  g.save(); g.translate(cx, cy); g.rotate((o.tilt || 0) + Math.sin(t * 0.9) * 0.02);
  const ears = (col, grow = 0) => { for (const sx of [-1, 1]) { const sw = Math.sin(t * 2.4 + sx) * 0.05 + (expr === 'sad' ? 0.2 : 0); ell(g, sx * r * 0.88, r * 0.12, r * 0.3 + grow, r * 0.62 + grow, sx * (0.32 + sw), col); } };
  g.save(); g.translate(side * r * 0.05, -r * 0.05); circle(g, 0, 0, r * 1.01, rimC); ears(rimC, r * 0.02); g.restore();
  ell(g, 0, r * 1.3, r * 1.3, r * 0.62, 0, ink);
  circle(g, 0, 0, r, ink);
  ears(shade(ink, 0.16));
  ell(g, 0, r * 0.38, r * 0.5, r * 0.36, 0, shade(ink, 0.12));   // muzzle
  // collar + tag
  g.strokeStyle = o.collarColor || DOG_COLLAR; g.lineWidth = r * 0.08; g.beginPath(); g.arc(0, r * 0.2, r * 0.86, Math.PI * 0.27, Math.PI * 0.73); g.stroke(); circle(g, 0, r * 1.08, r * 0.08, '#f2c21a');
  // eyes
  const er = r * (expr === 'wide' ? 0.15 : 0.12), bl = (t % 3.2) > 3.08;
  for (const sx of [-1, 1]) {
    const x = sx * r * 0.34, y = -r * 0.12;
    if (expr === 'sleepy' || bl) seg(g, [[x - er, y], [x + er, y]], r * 0.045, w);
    else if (expr === 'happy') { g.strokeStyle = w; g.lineWidth = r * 0.05; g.lineCap = 'round'; g.beginPath(); g.arc(x, y + er * 0.6, er, Math.PI * 1.15, Math.PI * 1.85); g.stroke(); }
    else { circle(g, x, y, er, w); circle(g, x + (o.look?.[0] || 0) * er * 0.4, y + er * 0.1, er * 0.55, ink); circle(g, x - er * 0.3, y - er * 0.3, er * 0.22, w);
      if (expr === 'sad') seg(g, [[x - sx * er * 1.2, y - er * 1.8], [x + sx * er * 0.8, y - er * 1.3]], r * 0.035, w); }
  }
  // nose + mouth
  ell(g, 0, r * 0.2, r * 0.14, r * 0.1, 0, '#1a0e14'); circle(g, -r * 0.04, r * 0.17, r * 0.03, alpha(w, 0.5));
  g.strokeStyle = w; g.lineWidth = r * 0.025; g.lineCap = 'round';
  g.beginPath(); g.moveTo(0, r * 0.3); g.lineTo(0, r * 0.4); g.moveTo(0, r * 0.4); g.quadraticCurveTo(-r * 0.1, r * 0.5, -r * 0.2, r * 0.42); g.moveTo(0, r * 0.4); g.quadraticCurveTo(r * 0.1, r * 0.5, r * 0.2, r * 0.42); g.stroke();
  if (expr === 'happy') { const k = 1 + Math.sin(t * 9) * 0.08; g.fillStyle = '#ff7a9a'; g.beginPath(); g.ellipse(0, r * 0.58 * k, r * 0.1, r * 0.16 * k, 0, 0, Math.PI * 2); g.fill(); seg(g, [[0, r * 0.48], [0, r * 0.62]], r * 0.012, shade('#ff7a9a', -0.3)); }
  g.restore();
}
