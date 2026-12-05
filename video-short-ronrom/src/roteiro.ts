import duracoes from './duracoes.json';
import tempos from './palavras.json';

export const FPS = 30;
export const LARGURA = 1080;
export const ALTURA = 1920;

/** Short "5 secret reasons your cat purrs" (vertical, estilo kawaii, em inglês). */
export type Cena = 'gancho' | 'feliz' | 'fome' | 'bebe' | 'calma' | 'cura' | 'fim';
export type Trecho = {cena: Cena; titulo?: string; texto: string; destaque: string[]};

export const ROTEIRO: Trecho[] = [
	{cena: 'gancho', texto: "Your cat's purr doesn't always mean happy. Here are five secret reasons cats purr.", destaque: ["always", "happy", "secret"]},
	{cena: 'feliz', titulo: 'HAPPY', texto: "Number one: happy and relaxed. The classic purr, on your lap, with sleepy half closed eyes.", destaque: ["happy", "relaxed", "lap"]},
	{cena: 'fome', titulo: 'FEED ME!', texto: "Number two: feed me! Scientists found a special purr with a hidden cry inside, a lot like a human baby. Very hard to ignore!", destaque: ["feed", "cry", "baby", "ignore"]},
	{cena: 'bebe', titulo: 'BABY TALK', texto: "Number three: baby talk. Kittens start purring when they are just a few days old, to tell mom: I'm okay.", destaque: ["Kittens", "days", "okay"]},
	{cena: 'calma', titulo: 'SELF-CARE', texto: "Number four: self care. Cats also purr when they are hurt or stressed, to help calm themselves down.", destaque: ["hurt", "stressed", "calm"]},
	{cena: 'cura', titulo: 'HEALING?', texto: "And number five: maybe healing! Purrs vibrate at about twenty five to one hundred fifty hertz, and some scientists think that could help bones heal.", destaque: ["healing", "twenty", "bones"]},
	{cena: 'fim', texto: "So next time your cat purrs, look for clues. When does your cat purr the most? Tell me in the comments!", destaque: ["clues", "most", "comments"]},
];

// ---------- tempo ----------
const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]/g, '');
const PAUSA = 0.45;
const MEDIDAS = duracoes as Record<string, number>;
const TEMPOS = tempos as Record<string, {t: string; ini: number; fim: number}[]>;
const estimar = (t: string) => t.split(/\s+/).length / 2.7 + 0.3;

export type Palavra = {txt: string; ini: number; fim: number};
export type Bloco = Trecho & {n: number; arquivo: string; temVoz: boolean; inicio: number; fala: number; total: number; palavras: Palavra[]};

const alinhar = (texto: string, ts: {t: string; ini: number; fim: number}[]): Palavra[] | null => {
	const letras: number[] = [];
	let fluxo = '';
	for (const tk of ts) {
		const n = norm(tk.t);
		for (let i = 0; i < n.length; i++) {
			fluxo += n[i];
			letras.push(tk.ini + ((tk.fim - tk.ini) * (i + 0.5)) / n.length);
		}
	}
	const out: Palavra[] = [];
	let pos = 0;
	for (const txt of texto.split(/\s+/)) {
		const alvo = norm(txt);
		if (!alvo) continue;
		const achou = fluxo.indexOf(alvo, pos);
		if (achou < 0 || achou - pos > 12) return null;
		out.push({txt, ini: Math.round(letras[achou] * FPS), fim: Math.round(letras[achou + alvo.length - 1] * FPS)});
		pos = achou + alvo.length;
	}
	return out;
};

const distribuir = (texto: string, frames: number): Palavra[] => {
	const ps = texto.split(/\s+/);
	const peso = ps.map((p) => p.replace(/[^\p{L}\p{N}]/gu, '').length + 2 + (/[.?!:]$/.test(p) ? 7 : /,$/.test(p) ? 4 : 0));
	const soma = peso.reduce((a, b) => a + b, 0);
	let acc = 0;
	return ps.map((txt, i) => {
		const ini = (acc / soma) * frames;
		acc += peso[i];
		return {txt, ini: Math.round(ini), fim: Math.round((acc / soma) * frames)};
	});
};

let cursor = 6;
export const BLOCOS: Bloco[] = ROTEIRO.map((t, n) => {
	const id = String(n).padStart(2, '0');
	const seg = MEDIDAS[id] ?? estimar(t.texto);
	const fala = Math.round(seg * FPS);
	const total = fala + Math.round(PAUSA * FPS);
	const b: Bloco = {...t, n, arquivo: `voz/${id}.mp3`, temVoz: id in MEDIDAS, inicio: cursor, fala, total, palavras: (TEMPOS[id] && alinhar(t.texto, TEMPOS[id])) || distribuir(t.texto, fala)};
	cursor += total;
	return b;
});
export const DURACAO_TOTAL = cursor + 30;

export const em = (b: Bloco, palavra: string): number => {
	const alvo = norm(palavra);
	const p = b.palavras.find((x) => norm(x.txt) === alvo) ?? b.palavras.find((x) => norm(x.txt).startsWith(alvo));
	if (!p) throw new Error(`Palavra "${palavra}" não está no trecho ${b.n}`);
	return p.ini;
};
