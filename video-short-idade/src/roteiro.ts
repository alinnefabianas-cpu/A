import duracoes from './duracoes.json';
import tempos from './palavras.json';

export const FPS = 30;
export const LARGURA = 1080;
export const ALTURA = 1920;

/** Short "How old is your cat in human years?" (vertical, estilo kawaii, em inglês). */
export type Cena = 'gancho' | 'a1' | 'a2' | 'a5' | 'a10' | 'a15' | 'a20' | 'fim';
export type Trecho = {cena: Cena; titulo?: string; texto: string; destaque: string[]};

export const ROTEIRO: Trecho[] = [
	{cena: 'gancho', texto: "How old is your cat in human years? Hint: it is not just times seven!", destaque: ["human", "seven"]},
	{cena: 'a1', titulo: 'AGE 1', texto: "A one year old cat is already like a fifteen year old human. A total teenager!", destaque: ["fifteen", "teenager"]},
	{cena: 'a2', titulo: 'AGE 2', texto: "At two, your cat is about twenty four. A young adult, full of energy.", destaque: ["twenty", "energy"]},
	{cena: 'a5', titulo: 'AGE 5', texto: "After that, each year adds about four human years. So a five year old cat is around thirty six.", destaque: ["four", "thirty"]},
	{cena: 'a10', titulo: 'AGE 10', texto: "A ten year old cat is like a person in their mid fifties. Wise, and very comfy.", destaque: ["fifties", "Wise", "comfy"]},
	{cena: 'a15', titulo: 'AGE 15', texto: "At fifteen, your cat is about seventy six. Time for extra cuddles and vet checkups.", destaque: ["seventy", "cuddles", "vet"]},
	{cena: 'a20', titulo: 'AGE 20', texto: "And a twenty year old cat? That is like a ninety six year old human. A true legend!", destaque: ["ninety", "legend"]},
	{cena: 'fim', texto: "So, how old is your cat in human years? Tell me in the comments!", destaque: ["your", "comments"]},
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
