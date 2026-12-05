import duracoes from './duracoes.json';
import tempos from './palavras.json';

export const FPS = 30;
export const LARGURA = 1080;
export const ALTURA = 1920;

/** Short "Why does your cat climb on you?" (vertical, estilo kawaii, em inglês). */
export type Cena = 'gancho' | 'calor' | 'alto' | 'atencao' | 'confianca' | 'dono' | 'fim';
export type Trecho = {cena: Cena; titulo?: string; texto: string; destaque: string[]};

export const ROTEIRO: Trecho[] = [
	{cena: 'gancho', texto: "Why does your cat climb all over you? The real reason is a little shocking.", destaque: ["climb", "shocking"]},
	{cena: 'calor', titulo: 'WARMTH', texto: "Reason one: you're a heater. Your body is warm, and cats love warm spots even more than we do.", destaque: ["heater", "warm"]},
	{cena: 'alto', titulo: 'HIGH GROUND', texto: "Reason two: the high ground. Your shoulders are a lookout tower. From up there, your cat can see everything.", destaque: ["shoulders", "lookout", "everything"]},
	{cena: 'atencao', titulo: 'ATTENTION', texto: "Reason three: attention. Climbing on you is the fastest way to say: pet me, play with me, or feed me. Now!", destaque: ["attention", "pet", "feed", "Now"]},
	{cena: 'confianca', titulo: 'TRUST', texto: "Reason four: trust. A cat only relaxes on top of someone it feels completely safe with.", destaque: ["trust", "relaxes", "safe"]},
	{cena: 'dono', titulo: "YOU'RE THEIRS!", texto: "And the shocking one: you belong to them. Cats have scent glands in their cheeks and paws. When they rub and knead on you, they mark you with their scent, like saying: this human is mine!", destaque: ["belong", "scent", "glands", "mark", "mine"]},
	{cena: 'fim', texto: "So next time your cat climbs on you, congratulations. You've been claimed! Does your cat climb on you? Tell me in the comments!", destaque: ["congratulations", "claimed", "comments"]},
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
