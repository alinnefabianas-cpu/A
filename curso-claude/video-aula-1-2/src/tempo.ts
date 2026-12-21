import roteiro from './roteiro.json';
import palavras from './palavras.json';
import duracoes from './duracoes.json';
import {FPS} from './tema';

export type Palavra = {t: string; ini: number; fim: number};
const PAD_INI = 8; // frames antes da fala começar
const PAD_FIM = 14; // frames depois que a fala termina

const chave = (i: number) => String(i).padStart(2, '0');
export const TRECHOS = roteiro.map((r, i) => {
	const dur = (duracoes as Record<string, number>)[chave(i)];
	return {
		...r,
		i,
		arquivo: `voz/${chave(i)}.mp3`,
		palavras: ((palavras as any)[chave(i)]?.palavras ?? []) as Palavra[],
		frames: Math.ceil(dur * FPS) + PAD_INI + PAD_FIM,
	};
});
export const INICIO_FALA = PAD_INI;
export const TOTAL = TRECHOS.reduce((s, t) => s + t.frames, 0);

const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9-]/g, '');

/** Frame (relativo à cena) em que a palavra começa a ser falada. */
export const quando = (i: number, palavra: string, ocorrencia = 0): number => {
	if (palavra.includes('#')) {
		const [w, n] = palavra.split('#');
		return quando(i, w, Number(n));
	}
	const alvo = norm(palavra);
	let n = 0;
	for (const p of TRECHOS[i].palavras) {
		if (norm(p.t) === alvo || norm(p.t).startsWith(alvo)) {
			if (n === ocorrencia) return Math.round(p.ini * FPS) + PAD_INI;
			n++;
		}
	}
	throw new Error(`Palavra "${palavra}" não encontrada no trecho ${i}`);
};
