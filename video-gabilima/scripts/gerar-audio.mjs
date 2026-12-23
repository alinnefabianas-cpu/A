// Monta a narração nos tempos de src/tempo.json e sintetiza os efeitos (whoosh, pop, clique, impacto).
// Uso: node scripts/gerar-audio.mjs
import {writeFileSync, readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const T = JSON.parse(readFileSync(join(raiz, 'src/tempo.json')));
const A = join(raiz, 'public/audio');
const SR = 44100, n = Math.ceil(T.duracao * SR), TAU = Math.PI * 2;
const salvar = (nome, x, pico) => {
	let mx = 0;
	for (const v of x) mx = Math.max(mx, Math.abs(v));
	const b = Buffer.alloc(44 + n * 2);
	b.write('RIFF', 0); b.writeUInt32LE(36 + n * 2, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16);
	b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(SR, 24); b.writeUInt32LE(SR * 2, 28);
	b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(n * 2, 40);
	for (let i = 0; i < n; i++) b.writeInt16LE(Math.round((x[i] / mx) * pico * 32767), 44 + i * 2);
	writeFileSync(join(A, nome), b);
};
// narração
const pcm = execFileSync('ffmpeg', ['-v', 'error', '-i', join(A, 'narracao-original.mp3'), '-ac', '1', '-ar', String(SR), '-f', 'f32le', '-'], {maxBuffer: 1e9});
const orig = new Float32Array(pcm.buffer, pcm.byteOffset, pcm.length / 4);
const voz = new Float32Array(n), F = 0.012 * SR;
for (const {de, ate, delta} of T.voz) {
	const a = Math.floor(de * SR), z = Math.min(orig.length, Math.floor(ate * SR));
	for (let i = a; i < z; i++) voz[i + Math.round(delta * SR)] += orig[i] * Math.min(1, (i - a) / F, (z - i) / F);
}
salvar('voz.wav', voz, 0.95);
// efeitos
let seed = 97;
const ruido = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296) * 2 - 1;
const x = new Float32Array(n);
const add = (t0, len, fn) => {
	const s = Math.floor(t0 * SR);
	for (let i = 0; i < len * SR && s + i < n; i++) if (s + i >= 0) x[s + i] += fn(i / SR);
};
const whoosh = (t0, len, amp) => {
	let p = 0, q = 0;
	add(t0, len, (t) => {
		const u = t / len, k = 0.02 + 0.3 * Math.sin(Math.PI * u) ** 2;
		p += k * (ruido() - p); q += k * (p - q);
		return q * Math.sin(Math.PI * u) ** 2 * amp;
	});
};
for (const c of T.cortes) whoosh(c - 0.27, 0.55, 1.4);
const sino = (t0, f, amp, dec = 5) => add(t0, 1.6, (t) => (Math.sin(TAU * f * t) + 0.3 * Math.sin(TAU * f * 2.76 * t) * Math.exp(-t * 8)) * Math.exp(-t * dec) * Math.min(1, t / 0.002) * amp);
for (const p of T.pops) add(p, 0.12, (t) => Math.sin(TAU * (520 * t + 1400 * t * t)) * Math.exp(-t * 38) * Math.min(1, t / 0.002) * 0.3);
// tesoura: dois cliques metálicos
for (const c of T.tesoura) for (const d of [0, 0.055]) add(c + d, 0.05, (t) => (ruido() * 0.7 + Math.sin(TAU * 3400 * t)) * Math.exp(-t * 120) * 0.45);
whoosh(T.patada + 0.02, 0.35, 1.4);
[0.28, 0.38, 0.5].forEach((d) => add(T.patada + d, 0.25, (t) => (Math.sin(TAU * 150 * t) + ruido() * 0.4) * Math.exp(-t * 26) * 0.35));
// som sujo que fica limpo
{ let p = 0; add(9.95, T.limpa - 9.95, (t) => { p += 0.25 * (ruido() - p); return (ruido() * 0.05 + p * 0.22) * Math.min(1, t / 0.08); }); }
sino(T.limpa, 1319, 0.18); sino(T.limpa + 0.08, 1976, 0.14);
// ronronar e brilho a cada lambida
{ let p = 0; add(14.3, 3.5, (t) => { p += 0.03 * (ruido() - p); return p * Math.max(0, Math.sin(TAU * 24 * t)) * 0.8 * Math.min(1, t / 0.4, (3.5 - t) / 0.4); }); }
T.lambidas.forEach((l, i) => sino(l, [1047, 1175, 1319, 1568, 2093][i], 0.04, 10));
// a caneta escrevendo a logo
{ let p = 0; add(21.3, 1.3, (t) => { p += 0.4 * (ruido() - p); return (ruido() - p) * 0.05 * (0.6 + 0.4 * Math.sin(t * 24)); }); }
// golpe final
add(T.logo, 1.6, (t) => Math.sin(TAU * (52 * t + 5 * (1 - Math.exp(-t * 16)))) * Math.exp(-t * 3.2) * 0.8);
[523, 659, 784, 1047].forEach((f) => sino(T.logo, f, 0.13, 2.2));
salvar('efeitos.wav', x, 0.8);
console.log('ok');
