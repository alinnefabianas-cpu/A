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
for (const c of T.cortes) whoosh(c - 0.27, 0.55, 1.6);
// baques: palavras pesadas caindo no chão
const baque = (t0, amp, f = 46) => add(t0, 0.9, (t) => (Math.sin(TAU * (f * t + 6 * (1 - Math.exp(-t * 22)))) * Math.exp(-t * 6) + ruido() * 0.35 * Math.exp(-t * 45)) * amp);
T.baques.forEach((b, i) => baque(b, 0.45 + i * 0.2));
// lata: estalo do anel + tssss
const chiado = (t0, len, amp, dec) => { let p = 0; add(t0, len, (t) => { const r = ruido(); p += 0.35 * (r - p); return (r - p) * Math.min(1, t / 0.01) * Math.exp(-t * dec) * amp; }); };
add(T.abre - 0.09, 0.06, (t) => (Math.sin(TAU * 2600 * t) + Math.sin(TAU * 4130 * t) + ruido()) * Math.exp(-t * 110) * 0.55);
add(T.abre, 0.09, (t) => (Math.sin(TAU * 1500 * t) + ruido()) * Math.exp(-t * 60) * 0.6);
chiado(T.abre, 1.1, 0.75, 4.2);
baque(T.abre, 0.8);
// decolagem, vento da estratosfera, bater de asas
whoosh(5.2, 1.6, 1.3);
{ let p = 0; add(9.4, 2.7, (t) => { p += 0.05 * (ruido() - p); return p * Math.sin(Math.PI * t / 2.7) * (1.2 + Math.sin(t * 9) * 0.3); }); }
whoosh(12.75, 0.5, 1.2);
[0, 0.62, 1.24, 1.86].forEach((d) => whoosh(T.asas - 0.12 + d, 0.42, 2.2 - d * 0.5));
baque(T.logo, 1, 42);
salvar('efeitos.wav', x, 0.8);
console.log('ok');
