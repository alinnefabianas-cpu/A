// sets/home.js — every location of the video. Each returns { GY, CX, M, ...anchors } and draws its own depth layers.
import { E, V, mood, layer, backdrop, rr, seg, circle, poly, linGrad, radGrad, glow, alpha, shade, mix } from '/engine/core.js';
import * as FX from '/engine/fx2d.js';

export const GROUND = () => E.H * V(0.8, 0.68);

function floor(g, M, GY, poolX, poolC, a = 0.22) {
  g.fillStyle = linGrad(g, 0, GY, 0, GY + 500, [shade(M.floor, -0.05), shade(M.dark, -0.3)]); g.fillRect(-E.W, GY, E.W * 3, E.H * 2);
  FX.floorLines(g, GY, GY + 600, 'rgba(0,0,0,.22)', 0.07);
  if (poolX != null) FX.pool(g, poolX, GY + 30, 520, 70, poolC || M.key, a);
}
function wall(g, M, GY, k = -0.3) {
  g.fillStyle = linGrad(g, 0, -E.H, 0, GY, [shade(M.wall, k - 0.25), shade(M.wall, k)]); g.fillRect(-E.W, -E.H, E.W * 3, GY + E.H + 600);
  g.fillStyle = shade(M.wall, k - 0.35); g.fillRect(-E.W, GY - 16, E.W * 3, 16); // baseboard
}
function plant(g, x, GY, s, c) { rr(g, x - 26 * s, GY - 60 * s, 52 * s, 60 * s, 8 * s); g.fillStyle = c; g.fill(); for (const [dx, dy, r] of [[0, -120, 40], [-34, -96, 30], [32, -92, 30], [-10, -150, 26]]) circle(g, x + dx * s, GY + dy * s, r * s, c); }

// ---------- BEDROOM (night, moonlight window, bed) ----------
export function bedroom(g, t, cam, o = {}) {
  const M = mood('night'), GY = GROUND(), CX = E.W / 2, win = { x: CX + V(180, 40), y: GY - V(640, 1000), w: V(420, 380), h: V(360, 420) };
  layer(g, cam, 0.5, (g) => {
    wall(g, M, GY, -0.25);
    FX.windowFrame(g, { x: win.x, y: win.y, w: win.w, h: win.h, cols: 2, rows: 2, frame: shade(M.wall, -0.6), bar: 10 }, (g, x, y, w, h) => {
      g.fillStyle = linGrad(g, 0, y, 0, y + h, M.sky); g.fillRect(x, y, w, h);
      FX.stars(g, t, { area: [x, y, w, h * 0.6], count: 40, seed: 9 }); FX.moon(g, x + w * 0.7, y + h * 0.28, 34);
      FX.skyline(g, { x, y: y + h, w, maxH: h * 0.45, color: shade(M.wall, -0.4), windowColor: alpha(M.practical, 0.7), lit: 0.25, seed: 3 });
    });
    FX.godRays(g, win.x + win.w * 0.5, win.y + win.h * 0.4, { count: 7, angle: Math.PI * 0.62, spread: 0.5, len: 1300, color: '#a9b8ff', a: 0.05, t });
    rr(g, CX - V(780, 470), GY - V(560, 900), 170, 120, 6); g.fillStyle = shade(M.wall, -0.55); g.fill(); // frame on wall
    rr(g, CX - V(770, 460), GY - V(550, 890), 150, 100, 4); g.fillStyle = shade(M.sky[2], -0.35); g.fill();
  });
  layer(g, cam, 0.85, (g) => {
    floor(g, M, GY, win.x + win.w * 0.4, '#a9b8ff', 0.18);
    // nightstand + lamp (warm practical)
    const nx = CX - V(640, 400); rr(g, nx - 60, GY - 120, 120, 120, 6); g.fillStyle = shade(M.wall, -0.6); g.fill();
    seg(g, [[nx, GY - 120], [nx, GY - 190]], 5, '#1b1626'); poly(g, [[nx - 38, GY - 190], [nx + 38, GY - 190], [nx + 24, GY - 236], [nx - 24, GY - 236]], mix(M.practical, '#3a2a20', 0.35));
    glow(g, nx, GY - 205, 260, M.practical, o.lamp === false ? 0.08 : 0.35);
  });
  return { GY, CX, M, bedY: GY - 92, bedX: CX - V(420, 300), bedW: V(840, 600), rimDir: [0.6, -0.8] };
}
export function bedFront(g, b, o = {}) {   // draw the bed (call at depth 1 before the sleeper); returns mattress top y
  const { GY, CX, M } = b, x = b.bedX, w = b.bedW;
  rr(g, x - 30, GY - 200, 36, 200, 8); g.fillStyle = '#1a1626'; g.fill();               // headboard
  rr(g, x, GY - 96, w, 96, 10); g.fillStyle = '#1e1a2e'; g.fill();                       // base
  rr(g, x, GY - 120, w, 40, 16); g.fillStyle = shade('#4a4a8a', -0.25); g.fill();        // mattress
  rr(g, x + 10, GY - 140, 150, 40, 18); g.fillStyle = '#d8d4ec'; g.fill();               // pillow
  if (o.blanket !== false) { rr(g, x + 230, GY - 128, w - 230, 48, 18); g.fillStyle = shade('#5a5aa0', -0.1); g.fill(); g.fillStyle = 'rgba(169,184,255,.18)'; g.fillRect(x + 240, GY - 128, w - 250, 6); }
  return GY - 120;
}

// ---------- LIVING ROOM (golden sunset window, sofa, shelf, door) ----------
export function living(g, t, cam, o = {}) {
  const M = mood(o.mood || 'interiorWarm'), GY = GROUND(), CX = E.W / 2;
  const win = { x: CX - V(260, 300), y: GY - V(660, 1040), w: V(620, 600), h: V(440, 520) };
  layer(g, cam, 0.18, (g) => { backdrop(g, M.sky); });
  layer(g, cam, 0.5, (g) => {
    wall(g, M, GY, -0.35);
    FX.windowFrame(g, { x: win.x, y: win.y, w: win.w, h: win.h, cols: 3, rows: 2, frame: shade(M.wall, -0.65), bar: 11 }, (g, x, y, w, h) => {
      g.fillStyle = linGrad(g, 0, y, 0, y + h, ['#7a5a8e', '#e89a6a', '#f9d49c']); g.fillRect(x, y, w, h);
      FX.sun(g, x + w * 0.55, y + h * 0.72, 52, '#fff3dc', M.key, 4);
      FX.skyline(g, { x, y: y + h, w, maxH: h * 0.4, color: '#4a2f3a', windowColor: alpha(M.practical, 0.6), seed: 6 });
    });
    FX.godRays(g, win.x + win.w * 0.55, win.y + win.h * 0.7, { count: 10, angle: Math.PI * 0.55, spread: 0.9, len: 1500, color: M.key, a: 0.06, t });
    // shelves on the right wall (high places)
    const sx = CX + V(560, 300);
    for (const k of [0, 1, 2]) { rr(g, sx - 120, GY - V(300, 500) - k * V(160, 220), 240, 18, 6); g.fillStyle = shade(M.wall, -0.7); g.fill(); }
    for (const k of [0, 1]) for (let i = 0; i < 4; i++) { rr(g, sx - 100 + i * 24, GY - V(300, 500) - k * V(160, 220) - 60 + (i % 2) * 10, 18, 60 - (i % 2) * 10, 3); g.fillStyle = ['#6a3a3a', '#3a4a6a', '#5a5a3a', '#4a3a5a'][i]; g.fill(); }
    if (o.door) { FX.door(g, { x: CX - V(820, 480), y: GY, w: 170, h: V(360, 460), color: shade(M.wall, -0.5), open: 0.45, light: M.practical }); }
    plant(g, CX - V(470, 380), GY, 1, shade(M.dark, -0.2));
  });
  layer(g, cam, 0.85, (g) => floor(g, M, GY, win.x + win.w * 0.55, M.key, 0.25));
  return { GY, CX, M, win, shelf: { x: CX + V(560, 300), y: GY - V(300, 500) - 2 * V(160, 220) }, sill: { x: win.x + win.w * 0.5, y: win.y + win.h + 4 }, rimDir: [-0.3, -1] };
}
export function sofa(g, b, x, o = {}) {   // sofa centred at x (depth 1, behind the sitter); returns seat y
  const { GY } = b, c = o.color || '#3a2230', w = o.w || 520;
  rr(g, x - w / 2, GY - 230, w, 120, 30); g.fillStyle = shade(c, -0.15); g.fill();           // back
  rr(g, x - w / 2, GY - 120, w, 110, 22); g.fillStyle = c; g.fill();                        // seat
  rr(g, x - w / 2 - 40, GY - 170, 70, 160, 26); g.fill(); rr(g, x + w / 2 - 30, GY - 170, 70, 160, 26); g.fill(); // arms
  g.fillStyle = 'rgba(255,200,150,.12)'; g.fillRect(x - w / 2 + 20, GY - 120, w - 40, 5);
  return GY - 72;
}

// ---------- HOME OFFICE (night, monitor glow) ----------
export function office(g, t, cam, o = {}) {
  const M = mood('interiorCool'), GY = GROUND(), CX = E.W / 2;
  layer(g, cam, 0.5, (g) => {
    wall(g, M, GY, -0.4);
    const wx = CX - V(740, 450), wy = GY - V(640, 980);
    FX.windowFrame(g, { x: wx, y: wy, w: 280, h: 300, cols: 1, rows: 2, frame: shade(M.wall, -0.6), bar: 9, blinds: 7 }, (g, x, y, w, h) => { g.fillStyle = linGrad(g, 0, y, 0, y + h, ['#0b1028', '#2a3570']); g.fillRect(x, y, w, h); FX.moon(g, x + w * 0.6, y + h * 0.3, 22); });
    FX.clock(g, CX + V(620, 360), GY - V(620, 1000), 36, 23 * 3600 + 48 * 60 + t, { face: '#d8dcf0' });
  });
  layer(g, cam, 0.85, (g) => floor(g, M, GY, CX + 60, '#9fe0ff', 0.22));
  return { GY, CX, M, deskX: CX + V(40, 0), deskTop: GY - 150, rimDir: [0.8, -0.4] };
}
export function desk(g, b, t, o = {}) {   // desk + monitor + keyboard at depth 1; returns {top, kbX, monX}
  const { GY, deskX: x, M } = b, top = GY - 150;
  rr(g, x - 300, top - 14, 600, 18, 6); g.fillStyle = '#141626'; g.fill(); seg(g, [[x - 270, top], [x - 270, GY]], 12, '#141626'); seg(g, [[x + 270, top], [x + 270, GY]], 12, '#141626');
  const mx = x + 110; seg(g, [[mx, top - 14], [mx, top - 70]], 10, '#0d0f1a');
  FX.screen(g, { x: mx - 130, y: top - 230, w: 260, h: 160, glowC: '#9fe0ff', a: 0.35 }, (g, sx, sy, w, h) => { for (let i = 0; i < 6; i++) { g.fillStyle = alpha('#9fe0ff', 0.45); g.fillRect(sx + 18, sy + 20 + i * 22, (w - 36) * (0.4 + 0.5 * ((i * 37) % 10) / 10), 8); } });
  glow(g, mx, top - 150, 420, '#9fe0ff', 0.18);
  rr(g, x - 150, top - 26, 190, 14, 4); g.fillStyle = '#2a2e48'; g.fill(); // keyboard
  for (let i = 0; i < 12; i++) { g.fillStyle = 'rgba(159,224,255,.35)'; g.fillRect(x - 144 + i * 15, top - 23, 10, 4); }
  return { top: top - 14, kbX: x - 55, monX: mx };
}

// ---------- LAB (vet / research, cool light) ----------
export function lab(g, t, cam, o = {}) {
  const M = mood('interiorCool'), GY = GROUND(), CX = E.W / 2;
  layer(g, cam, 0.45, (g) => {
    wall(g, M, GY, -0.3);
    const wx = CX - V(320, 300), wy = GY - V(600, 960), ww = V(640, 600), wh = V(320, 380);
    FX.windowFrame(g, { x: wx, y: wy, w: ww, h: wh, cols: 3, frame: shade(M.wall, -0.55), bar: 10, blinds: 6 }, (g, x, y, w, h) => { g.fillStyle = linGrad(g, 0, y, 0, y + h, ['#1d2550', '#5a6aa0', '#9fb0e0']); g.fillRect(x, y, w, h); FX.skyline(g, { x, y: y + h, w, maxH: h * 0.6, color: '#1a1f3a', windowColor: alpha('#9fe0ff', 0.6), seed: 12 }); });
    // wall chart: cat outline
    const bx = CX + V(470, 260), by = GY - V(560, 980); rr(g, bx, by, 240, 160, 8); g.fillStyle = '#111528'; g.fill();
    g.strokeStyle = '#9fe0ff'; g.lineWidth = 3; g.beginPath(); g.ellipse(bx + 120, by + 100, 60, 30, 0, 0, 7); g.stroke(); g.beginPath(); g.arc(bx + 180, by + 70, 20, 0, 7); g.stroke();
  });
  layer(g, cam, 0.75, (g) => {
    FX.counter(g, { x: CX - V(560, 520), y: GY - 40, w: V(1120, 1040), h: 120, color: shade(M.wall, -0.45), top: shade(M.wall, -0.2), doors: 9 });
    FX.screen(g, { x: CX + V(330, 200), y: GY - 260, w: 140, h: 90, glowC: '#7fd0d6', a: 0.2 }, (g, x, y, w, h) => { g.strokeStyle = '#7fd0d6'; g.lineWidth = 2; g.beginPath(); for (let i = 0; i < 20; i++) g.lineTo(x + 8 + i * 6.5, y + h / 2 - Math.sin(i * 0.9 + t * 3) * 14 * (i % 5 === 0 ? 2 : 1)); g.stroke(); });
    floor(g, M, GY - 40, E.W / 2, M.key, 0.2);
  });
  return { GY, CX, M, rimDir: [0, -1] };
}

// ---------- WILD (dusk savanna, acacia tree) ----------
export function wild(g, t, cam, o = {}) {
  const M = mood(o.sun ? 'golden' : 'dusk'), GY = GROUND(), CX = E.W / 2;
  layer(g, cam, 0.1, (g) => { backdrop(g, M.sky); FX.sun(g, CX - V(380, 120), GY - V(260, 500), 70, '#fff3dc', M.key, 5); FX.clouds(g, { y: GY - V(700, 1300), h: 160, color: '#ffe0c0', a: 0.14, seed: 4 }); });
  layer(g, cam, 0.35, (g) => { FX.hills(g, { y: GY - 60, amp: 50, color: shade(M.grass, -0.55), seed: 5 }); });
  layer(g, cam, 0.6, (g) => { FX.hills(g, { y: GY - 10, amp: 30, color: shade(M.grass, -0.68), seed: 9 }); });
  // acacia tree (flat-top silhouette) on the right
  const tx = CX + V(380, 160), ink = '#1a1420';
  layer(g, cam, 0.85, (g) => {
    g.fillStyle = linGrad(g, 0, GY, 0, GY + 400, [shade(M.grass, -0.6), shade(M.dark, -0.4)]); g.fillRect(-E.W, GY, E.W * 3, E.H * 2);
    seg(g, [[tx, GY], [tx - 10, GY - 200], [tx - 70, GY - 330]], 22, ink); seg(g, [[tx - 10, GY - 200], [tx + 80, GY - 340]], 18, ink);
    for (const [dx, dy, rx] of [[-90, -350, 150], [70, -362, 170], [0, -390, 140]]) { g.fillStyle = ink; g.beginPath(); g.ellipse(tx + dx, GY + dy, rx, 34, 0, 0, 7); g.fill(); }
    for (let i = 0; i < 26; i++) { const x = CX - 900 + i * 75; seg(g, [[x, GY + 6], [x + 6, GY - 26 - (i % 3) * 10]], 3, shade(M.grass, -0.45)); }
    FX.pool(g, CX - V(300, 100), GY + 20, 600, 60, M.key, 0.18);
  });
  return { GY, CX, M, branch: { x: tx + 40, y: GY - 345 }, rimDir: [-0.9, -0.4] };
}

// ---------- NEST (warm close-up blanket corner for kittens) ----------
export function nest(g, t, cam, o = {}) {
  const M = mood('interiorWarm'), GY = E.H * V(0.78, 0.66), CX = E.W / 2;
  layer(g, cam, 0.4, (g) => { wall(g, M, GY, -0.45); glow(g, CX - 500, GY - 420, 700, M.practical, 0.18); });
  layer(g, cam, 0.85, (g) => {
    g.fillStyle = shade(M.floor, -0.3); g.fillRect(-E.W, GY, E.W * 3, E.H);
    g.fillStyle = shade('#7a4a5a', -0.2); g.beginPath(); g.ellipse(CX, GY + 10, 720, 120, 0, 0, 7); g.fill();     // blanket
    g.fillStyle = 'rgba(255,210,160,.12)'; g.beginPath(); g.ellipse(CX - 100, GY - 20, 520, 40, 0, Math.PI, 0); g.fill();
    FX.pool(g, CX, GY, 560, 90, M.key, 0.2);
  });
  return { GY, CX, M, rimDir: [-0.6, -0.8] };
}

export const SETS = { bedroom, living, office, lab, wild, nest };
