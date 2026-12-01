import duracoes from './duracoes.json';
import tempos from './palavras.json';

export const FPS = 30;
export const LARGURA = 1080;
export const ALTURA = 1920;

/** Short "5 foods you should NEVER give your cat" (vertical, estilo kawaii, em inglês). */
export type Cena = 'gancho' | 'cebola' | 'chocolate' | 'uva' | 'massa' | 'leite' | 'fim';
export type Trecho = {cena: Cena; titulo?: string; texto: string; destaque: string[]};

export const ROTEIRO: Trecho[] = [
	{cena: 'gancho', texto: "These five foods look harmless, but they can make your cat really sick. Number five might surprise you!", destaque: ["harmless", "sick", "five"]},
	{cena: 'cebola', titulo: 'ONIONS & GARLIC', texto: "Number one: onions and garlic. Even the powder in sauces can damage your cat's red blood cells.", destaque: ["onions", "garlic", "powder", "blood"]},
	{cena: 'chocolate', titulo: 'CHOCOLATE', texto: "Number two: chocolate. It contains theobromine, and the darker the chocolate, the more dangerous it is.", destaque: ["chocolate", "theobromine", "darker"]},
	{cena: 'uva', titulo: 'GRAPES & RAISINS', texto: "Number three: grapes and raisins. They can hurt the kidneys, so vets say keep them far away.", destaque: ["grapes", "raisins", "kidneys"]},
	{cena: 'massa', titulo: 'RAW DOUGH', texto: "Number four: raw bread dough. The yeast keeps rising inside the warm tummy. Yikes!", destaque: ["dough", "rising", "Yikes"]},
	{cena: 'leite', titulo: 'MILK', texto: "And number five: milk! Most adult cats are lactose intolerant. Sorry, cartoons.", destaque: ["milk", "lactose", "cartoons"]},
	{cena: 'fim', texto: "If your cat eats something dangerous, call your vet right away. Save this, and share it with a cat lover!", destaque: ["vet", "Save", "share"]},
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
