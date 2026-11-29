// Roteiro visual: um item por trecho do roteiro (mesma ordem de ROTEIRO).
// `w` = palavra da narração que faz o elemento aparecer (sem `w`, aparece logo no começo).
import type {GatoSpec} from './gato';

export type Pose = 'frente' | 'pao' | 'barriga' | 'arco' | 'arcoAssustado' | 'agachado' | 'rebola' | 'dorme' | 'lado' | 'correndo';
export type GatoVis = GatoSpec & {pose?: Pose; x?: number; y?: number; escala?: number; w?: string; rot?: number; virado?: boolean; muda?: ({w: string} & GatoSpec)[]};
export type TextoVis = {w?: string; txt: string; cor?: 'vermelho' | 'verde' | 'grafite'; marca?: boolean; tam?: number; x?: number; y?: number};
export type Extra =
	| {tipo: 'pessoa'; w?: string; x: number; escala?: number; bracos?: 'baixo' | 'cima'}
	| {tipo: 'coracao'; w?: string; x: number; y: number; s?: number}
	| {tipo: 'balao'; w?: string; x: number; y: number; txt: string; cauda: {x: number; y: number}; largura?: number}
	| {tipo: 'som'; w?: string; x: number; y: number; dir?: 1 | -1}
	| {tipo: 'passaro'; w?: string; x: number; y: number}
	| {tipo: 'rato'; w?: string; x: number; y: number; s?: number}
	| {tipo: 'mao'; w?: string; x: number; y: number; rot?: number; acariciar?: boolean; ate?: string}
	| {tipo: 'check' | 'xis'; w?: string; x: number; y: number; s?: number}
	| {tipo: 'circulo'; w?: string; x: number; y: number; rx: number; ry: number}
	| {tipo: 'seta'; w?: string; de: {x: number; y: number}; para: {x: number; y: number}; cor?: 'vermelho'}
	| {tipo: 'janela'; w?: string; x: number; y: number}
	| {tipo: 'geladeira'; w?: string; x: number; topo: number}
	| {tipo: 'olho'; w?: string; x: number; y: number; s?: number; brilho?: string; dilata?: boolean}
	| {tipo: 'cores' | 'nitidez' | 'campo'; w?: string; x: number; y: number}
	| {tipo: 'barras'; w?: string; x: number; y: number; largura: number; itens: {rotulo: string; valor: number; txt?: string; cor?: string}[]}
	| {tipo: 'onda'; w?: string; x: number; y: number; largura: number; alta?: boolean; cor?: 'vermelho' | 'verde'}
	| {tipo: 'nariz' | 'fonte' | 'aspirador' | 'laranja' | 'jornal' | 'folhas' | 'lua'; w?: string; x: number; y: number; s?: number}
	| {tipo: 'pata'; w?: string; x: number; y: number; s?: number; suor?: string}
	| {tipo: 'cerca'; w?: string; x: number; y: number; largura: number}
	| {tipo: 'tigela'; w?: string; x: number; y: number; s?: number; funda?: boolean}
	| {tipo: 'fresta'; w?: string; x: number; y: number}
	| {tipo: 'sofa'; w?: string; x: number; y: number; s?: number; arranha?: string}
	| {tipo: 'relogio'; w?: string; x: number; y: number; txt: string}
	| {tipo: 'linhaTempo'; w?: string; x: number; y: number; largura: number; marcas: {pos: number; txt: string}[]; destaque?: number}
	| {tipo: 'mapa'; w?: string; x: number; y: number; lugares: {x: number; y: number; txt: string}[]; rota?: string}
	| {tipo: 'piramide' | 'mumia' | 'bastet' | 'trigo' | 'maneki' | 'ilha' | 'foguete' | 'porta10' | 'chapeu' | 'tumulo'; w?: string; x: number; y: number; s?: number}
	| {tipo: 'barco'; w?: string; x: number; y: number; s?: number; viking?: boolean}
	| {tipo: 'roseta' | 'pergaminho'; w?: string; x: number; y: number; s?: number; txt?: string}
	| {tipo: 'carimbo'; w?: string; x: number; y: number; s?: number; txt?: string}
	| {tipo: 'verdade' | 'leite' | 'lata' | 'banheira' | 'torneira' | 'varinha' | 'arranhador' | 'lirio'; w?: string; x: number; y: number; s?: number}
	| {tipo: 'balanca'; w?: string; x: number; y: number; s?: number; peso?: string}
	| {tipo: 'caixaAreia'; w?: string; x: number; y: number; s?: number; luvas?: boolean}
	| {tipo: 'cerebro'; w?: string; x: number; y: number; s?: number; brilha?: boolean}
	| {tipo: 'lampada' | 'capelo' | 'chaves' | 'transportadora' | 'portaMacaneta' | 'sino' | 'clicker'; w?: string; x: number; y: number; s?: number}
	| {tipo: 'travesseiro'; w?: string; x: number; y: number; s?: number; revela?: string}
	| {tipo: 'pote'; w?: string; x: number; y: number; s?: number; vira?: string}
	| {tipo: 'pontos'; w?: string; x: number; y: number; s?: number; n: number; grande?: boolean}
	| {tipo: 'tela'; w?: string; x: number; y: number; s?: number; preto?: boolean}
	| {tipo: 'altoFalante'; w?: string; x: number; y: number; s?: number; fala?: string}
	| {tipo: 'prova'; w?: string; x: number; y: number; s?: number; nota?: string}
	| {tipo: 'planta' | 'plantaAmassada' | 'mosquito' | 'xicara' | 'gravetos'; w?: string; x: number; y: number; s?: number}
	| {tipo: 'zzz' | 'sol' | 'cama' | 'laptop' | 'leao' | 'leaoDorme' | 'caixaGato' | 'caixaVazia'; w?: string; x: number; y: number; s?: number}
	| {tipo: 'termometro'; w?: string; x: number; y: number; s?: number; txt?: string; nivel?: number}
	| {tipo: 'faixaSol' | 'estante' | 'hipno'; w?: string; x: number; y: number; largura: number}
	| {tipo: 'pizza'; w?: string; x: number; y: number; s?: number; fracao: number; txt?: string}
	| {tipo: 'texto'; w?: string; x: number; y: number; txt: string; tam?: number; cor?: 'vermelho' | 'verde' | 'grafite'; marca?: boolean};

export type Vis = {
	abre?: boolean;
	gato?: GatoVis;
	gatos?: GatoVis[];
	textos?: TextoVis[];
	colX?: number;
	postit?: {w: string; linhas: string[]; x?: number; y?: number; rot?: number};
	extras?: Extra[];
};

export const CAPITULOS = ['', 'What is catnip?', 'Inside the brain', 'The four stages', "Why some cats don't care", 'The real reason', "Catnip's cousins", 'Is catnip safe?', 'Smart ways to use it', 'Catnip & humans'];

export const VIS: Vis[] = [
	// 0
	{
		gato: {pose: 'rebola', x: 560, w: 'rolling'},
		colX: 1050,
		textos: [
			{w: 'leaves', txt: 'a pinch of leaves...'},
			{w: 'rolling', txt: 'rolling!'},
			{w: 'drooling', txt: 'drooling, purring'},
			{w: 'invisible', txt: 'fighting invisible enemies', marca: true},
		],
		extras: [{tipo: 'texto', x: 260, y: 215, txt: 'Why do cats go crazy for catnip?', tam: 80, marca: true}, {tipo: 'plantaAmassada', w: 'leaves', x: 860, y: 850, s: 0.7}],
	},
	// 1
	{
		gato: {x: 520, olhos: 'meio'},
		colX: 1050,
		textos: [
			{w: 'ten', txt: '10 minutes later...'},
			{w: 'nothing', txt: '"nothing happened"', cor: 'grafite'},
			{w: 'catnip', txt: 'CATNIP', tam: 84, marca: true},
		],
		extras: [{tipo: 'relogio', w: 'ten', x: 1550, y: 760, txt: '10m'}, {tipo: 'planta', w: 'catnip', x: 860, y: 850, s: 0.8}],
	},
	// 2
	{
		gato: {x: 520, olhos: 'dilatado', orelhas: 'gira'},
		colX: 1000,
		textos: [
			{w: 'brain', txt: '1. what it does to the brain'},
			{w: 'ignore', txt: '2. why some cats ignore it'},
			{w: 'surprising', txt: '3. the surprising reason', marca: true},
		],
		extras: [{tipo: 'cerebro', w: 'brain', x: 1650, y: 780, s: 0.7}],
	},
	// 3 — CAP 1
	{
		abre: true,
		textos: [
			{w: 'Nepeta', txt: 'Nepeta cataria', x: 1000, y: 400, tam: 72},
			{w: 'mint', txt: 'mint family', x: 1000, y: 500},
			{w: 'Europe', txt: 'wild in Europe & Asia', x: 1000, y: 595, marca: true},
		],
		extras: [{tipo: 'planta', x: 560, y: 860, s: 1.4}],
	},
	// 4
	{
		textos: [
			{w: 'ordinary', txt: 'looks ordinary:', x: 1000, y: 400},
			{w: 'leaves', txt: 'heart-shaped leaves', x: 1000, y: 495},
			{w: 'flowers', txt: 'white / purple flowers', x: 1000, y: 590, marca: true},
		],
		extras: [{tipo: 'planta', x: 560, y: 860, s: 1.4}, {tipo: 'circulo', w: 'leaves', x: 600, y: 590, rx: 130, ry: 60}, {tipo: 'circulo', w: 'flowers', x: 560, y: 420, rx: 90, ry: 60}],
	},
	// 5
	{
		textos: [
			{w: 'glands', txt: 'tiny glands', x: 1000, y: 400},
			{w: 'oil', txt: 'full of oil', x: 1000, y: 495},
			{w: 'nepetalactone', txt: 'NEPETALACTONE', x: 1000, y: 610, tam: 76, marca: true},
		],
		extras: [{tipo: 'planta', x: 520, y: 860, s: 1.4}, {tipo: 'pontos', w: 'glands', x: 620, y: 560, n: 8}],
	},
	// 6
	{
		gato: {x: 640, boca: 'flehmen', olhos: 'meio'},
		colX: 1080,
		textos: [
			{w: 'air', txt: 'floats into the air'},
			{w: 'sniffs', txt: 'one sniff...'},
			{w: 'receptors', txt: 'hits scent receptors', marca: true},
		],
		extras: [{tipo: 'planta', x: 300, y: 860, s: 1}, {tipo: 'seta', w: 'air', de: {x: 360, y: 560}, para: {x: 600, y: 600}}, {tipo: 'nariz', w: 'receptors', x: 1650, y: 800, s: 0.8}],
	},
	// 7
	{
		gato: {pose: 'rebola', x: 560},
		colX: 1050,
		textos: [
			{w: 'centuries', txt: 'known for centuries'},
			{w: 'catmint', txt: '"catnip" / "catmint"'},
			{w: 'gardens', txt: 'cats rolled in gardens', marca: true},
		],
		extras: [{tipo: 'planta', x: 860, y: 850, s: 0.7}, {tipo: 'planta', x: 300, y: 850, s: 0.6}],
	},
	// 8
	{
		textos: [
			{w: 'crushed', txt: 'cats crushed the plants!', x: 300, y: 400},
			{w: 'set', txt: '"If you set it, the cats will eat it.', x: 300, y: 520, tam: 58},
			{w: 'sow', txt: 'If you sow it, the cats won\'t know it."', x: 300, y: 610, tam: 58, marca: true},
		],
		extras: [{tipo: 'plantaAmassada', w: 'set', x: 1300, y: 880, s: 0.8}, {tipo: 'planta', w: 'sow', x: 1600, y: 880, s: 0.8}],
	},
	// 9
	{
		textos: [
			{w: 'clue', txt: 'a clue for later...', x: 1050, y: 400},
			{w: 'damaged', txt: 'damaged plant =', x: 1050, y: 495},
			{w: 'stronger', txt: 'MUCH stronger smell', x: 1050, y: 590, marca: true},
		],
		extras: [{tipo: 'plantaAmassada', w: 'damaged', x: 560, y: 860, s: 1.3}, {tipo: 'onda', w: 'stronger', x: 380, y: 420, largura: 360, alta: true, cor: 'verde'}],
	},
	// 10 — CAP 2
	{
		abre: true,
		textos: [
			{w: 'binds', txt: 'binds in the nose', x: 1050, y: 400},
			{w: 'signal', txt: 'signal -> brain', x: 1050, y: 495, marca: true},
		],
		extras: [{tipo: 'nariz', x: 380, y: 600, s: 1}, {tipo: 'seta', w: 'signal', de: {x: 480, y: 600}, para: {x: 640, y: 600}, cor: 'vermelho'}, {tipo: 'cerebro', w: 'signal', x: 790, y: 640, s: 0.8, brilha: true}],
	},
	// 11
	{
		textos: [
			{w: 'emotion', txt: 'emotion & behavior', x: 1050, y: 400},
			{w: 'amygdala', txt: 'amygdala', x: 1050, y: 495},
			{w: 'hypothalamus', txt: 'hypothalamus', x: 1050, y: 590},
			{w: 'instinct', txt: 'mood, pleasure, instinct', x: 1050, y: 685, marca: true},
		],
		extras: [{tipo: 'cerebro', x: 560, y: 640, s: 1.2, brilha: true}],
	},
	// 12
	{
		textos: [
			{w: '2021', txt: '2021, Japan', x: 1050, y: 400, tam: 72},
			{w: 'blood', txt: 'blood tests after sniffing', x: 1050, y: 500},
			{w: 'endorphin', txt: 'beta-endorphin: UP!', x: 1050, y: 600, marca: true},
		],
		extras: [{tipo: 'barras', w: 'endorphin', x: 300, y: 450, largura: 560, itens: [{rotulo: 'before', valor: 0.35}, {rotulo: 'after', valor: 0.85, cor: '#7ed6a0'}]}],
	},
	// 13
	{
		gato: {x: 520, olhos: 'lento', rabo: 'alto'},
		colX: 1050,
		textos: [
			{w: 'natural', txt: 'a natural "feel good" chemical'},
			{w: 'reward', txt: 'the reward system'},
			{w: 'laughing', txt: 'like us after laughing', marca: true},
		],
		extras: [{tipo: 'coracao', w: 'natural', x: 760, y: 420}],
	},
	// 14
	{
		gato: {pose: 'rebola', x: 560},
		colX: 1050,
		textos: [
			{w: 'burst', txt: 'a short burst of happiness'},
			{w: 'drug', txt: 'not a "drug"...'},
			{w: 'already', txt: 'it switches on what\'s inside', marca: true},
		],
		extras: [{tipo: 'lampada', w: 'already', x: 1650, y: 800, s: 0.8}],
	},
	// 15
	{
		gato: {pose: 'rebola', x: 560},
		colX: 1050,
		textos: [
			{w: 'compare', txt: 'looks like...'},
			{w: 'heat', txt: 'a female cat "in heat"'},
			{w: 'male', txt: 'even in male cats!', marca: true},
		],
	},
	// 16
	{
		textos: [
			{w: 'ten', txt: '~10 minutes of fun', x: 300, y: 400},
			{w: 'interest', txt: 'then: lost interest', x: 300, y: 495},
			{w: 'half', txt: '30+ min "immune"', x: 300, y: 590, marca: true},
		],
		extras: [{tipo: 'relogio', w: 'ten', x: 1250, y: 560, txt: '10m'}, {tipo: 'relogio', w: 'half', x: 1550, y: 560, txt: '30m'}],
	},
	// 17
	{
		gato: {pose: 'dorme', x: 560, escala: 1.15},
		colX: 1050,
		textos: [
			{w: 'reset', txt: 'the brain resets'},
			{w: 'bored', txt: 'not bored of you!'},
			{w: 'recharging', txt: 'just recharging', marca: true},
		],
		extras: [{tipo: 'zzz', x: 520, y: 650}],
	},
	// 18 — CAP 3
	{
		abre: true,
		textos: [
			{w: 'four', txt: '1. sniff', x: 1000, y: 400},
			{w: 'four', txt: '2. lick & chew', x: 1000, y: 495},
			{w: 'stages', txt: '3. rub & roll', x: 1000, y: 590},
			{w: 'pattern', txt: '4. chill', x: 1000, y: 685, marca: true},
		],
		extras: [{tipo: 'planta', x: 560, y: 860, s: 1.2}],
	},
	// 19
	{
		gato: {x: 640, boca: 'flehmen', olhos: 'meio'},
		colX: 1080,
		textos: [
			{w: 'sniff', txt: 'STAGE 1: SNIFF', tam: 74, marca: true},
			{w: 'carefully', txt: 'careful approach'},
			{w: 'tasting', txt: '"tasting" the air'},
		],
		extras: [{tipo: 'planta', x: 330, y: 860, s: 0.9}],
	},
	// 20
	{
		gato: {x: 640, boca: 'lingua', olhos: 'fechados'},
		colX: 1080,
		textos: [
			{w: 'lick', txt: 'STAGE 2: LICK & CHEW', tam: 74, marca: true},
			{w: 'chew', txt: 'chewing breaks leaves'},
			{w: 'releases', txt: '= more nepetalactone!'},
		],
		extras: [{tipo: 'plantaAmassada', x: 330, y: 860, s: 0.9}],
	},
	// 21
	{
		gato: {pose: 'rebola', x: 560},
		colX: 1080,
		textos: [
			{w: 'rub', txt: 'STAGE 3: RUB & ROLL', tam: 74, marca: true},
			{w: 'cheeks', txt: 'cheeks & chin'},
			{w: 'heaven', txt: 'rolling in heaven'},
		],
		extras: [{tipo: 'coracao', w: 'heaven', x: 560, y: 520}, {tipo: 'plantaAmassada', x: 880, y: 860, s: 0.6}],
	},
	// 22
	{
		gato: {pose: 'correndo', x: 620, y: 830},
		colX: 1080,
		textos: [
			{w: 'drool', txt: 'drool, purr, meow'},
			{w: 'kick', txt: 'bunny kicks'},
			{w: 'sprint', txt: 'sprinting at nothing!', marca: true},
		],
		extras: [{tipo: 'som', w: 'meow', x: 340, y: 620, dir: -1}],
	},
	// 23
	{
		gato: {pose: 'pao', x: 560, olhos: 'lento'},
		colX: 1080,
		textos: [
			{w: 'chill', txt: 'STAGE 4: CHILL', tam: 74, marca: true},
			{w: 'relaxed', txt: 'relaxed & sleepy'},
			{w: 'storm', txt: 'calm after the storm'},
		],
		extras: [{tipo: 'zzz', w: 'relaxed', x: 600, y: 520}],
	},
	// 24
	{
		textos: [
			{w: 'sniffing', txt: 'sniffing it = ACTIVE', x: 300, y: 420, cor: 'vermelho'},
			{w: 'eating', txt: 'eating a lot = mellow', x: 300, y: 540, cor: 'verde', marca: true},
		],
		extras: [{tipo: 'nariz', w: 'sniffing', x: 1300, y: 420, s: 0.7}, {tipo: 'zzz', w: 'mellow', x: 1300, y: 600}],
	},
	// 25 — CAP 4
	{
		abre: true,
		gato: {x: 520, olhos: 'meio', orelhas: 'lado'},
		colX: 1050,
		textos: [
			{w: 'ignores', txt: 'ignores catnip?'},
			{w: 'broken', txt: 'your cat is NOT broken', marca: true},
		],
		extras: [{tipo: 'planta', x: 860, y: 850, s: 0.7}],
	},
	// 26
	{
		textos: [
			{w: 'two', txt: 'only ~2 out of 3 cats react', x: 300, y: 400, marca: true},
			{w: 'nothing', txt: 'the rest feel nothing', x: 300, y: 510},
		],
		extras: [{tipo: 'pizza', w: 'two', x: 1450, y: 560, fracao: 0.67, txt: 'react'}],
	},
	// 27
	{
		gatos: [{x: 450, escala: 0.85, olhos: 'lento'}, {x: 760, y: 840, escala: 0.55, olhos: 'lento', w: 'kittens'}],
		colX: 1080,
		textos: [
			{w: 'genes', txt: "it's in the genes"},
			{w: 'inherited', txt: 'inherited...'},
			{w: 'parents', txt: 'parents -> kittens', marca: true},
		],
		extras: [{tipo: 'seta', w: 'parents', de: {x: 560, y: 560}, para: {x: 740, y: 620}}],
	},
	// 28
	{
		gato: {x: 560, escala: 0.6, olhos: 'dilatado'},
		colX: 1050,
		textos: [
			{w: 'kittens', txt: 'young kittens: no reaction'},
			{w: 'three', txt: 'starts at 3-6 months', marca: true},
		],
		extras: [{tipo: 'planta', x: 860, y: 850, s: 0.7}, {tipo: 'xis', w: 'kittens', x: 560, y: 420}],
	},
	// 29
	{
		gato: {x: 520, olhos: 'dilatado', orelhas: 'lado', rabo: 'entre'},
		colX: 1050,
		textos: [
			{w: 'older', txt: 'older cats: less interest'},
			{w: 'stressed', txt: 'stressed or scared?'},
			{w: 'normally', txt: 'no reaction', marca: true},
		],
	},
	// 30
	{
		colX: 1080,
		textos: [
			{w: 'big', txt: 'big cats react too!'},
			{w: 'Lions', txt: 'lions, leopards'},
			{w: 'jaguars', txt: 'jaguars, snow leopards', marca: true},
		],
		extras: [{tipo: 'leao', x: 560, y: 840, s: 1.3}, {tipo: 'plantaAmassada', w: 'rolling', x: 860, y: 860, s: 0.6}],
	},
	// 31
	{
		colX: 1080,
		textos: [
			{w: 'Tigers', txt: 'tigers: not so impressed'},
			{w: 'taste', txt: 'everyone has their own taste', marca: true},
		],
		extras: [{tipo: 'leao', x: 560, y: 840, s: 1.2}, {tipo: 'texto', w: 'Tigers', x: 400, y: 450, txt: 'meh.', tam: 80, cor: 'grafite'}],
	},
	// 32 — CAP 5
	{
		abre: true,
		gato: {x: 520, olhos: 'meio', orelhas: 'gira'},
		colX: 1050,
		textos: [
			{w: 'evolve', txt: 'why would cats evolve'},
			{w: 'plant', txt: 'to love a plant?', marca: true},
		],
		extras: [{tipo: 'texto', w: 'plant', x: 780, y: 400, txt: '?', tam: 110, cor: 'vermelho'}],
	},
	// 33
	{
		gato: {pose: 'rebola', x: 560},
		colX: 1080,
		textos: [
			{w: '2021', txt: '2021, Japan', tam: 72},
			{w: 'surprising', txt: 'a surprising answer'},
			{w: 'faces', txt: 'cats rub their faces', marca: true},
		],
		extras: [{tipo: 'gravetos', w: 'related', x: 880, y: 860, s: 0.7}],
	},
	// 34
	{
		gato: {x: 520, olhos: 'lento'},
		colX: 1080,
		textos: [
			{w: 'fur', txt: 'chemicals on the fur'},
			{w: 'mosquito', txt: '= MOSQUITO', tam: 80, cor: 'vermelho'},
			{w: 'repellent', txt: 'repellent!', marca: true},
		],
		extras: [{tipo: 'mosquito', w: 'mosquito', x: 860, y: 420}, {tipo: 'xis', w: 'repellent', x: 860, y: 420, s: 1.2}],
	},
	// 35
	{
		extras: [
			{tipo: 'barras', w: 'bitten', x: 300, y: 420, largura: 1250, itens: [{rotulo: 'no catnip', valor: 0.9, txt: 'many bites'}, {rotulo: 'with it', valor: 0.4, txt: 'far fewer', cor: '#7ed6a0'}]},
			{tipo: 'mosquito', w: 'tests', x: 1600, y: 300, s: 0.8},
		],
		textos: [{w: 'fewer', txt: 'mosquito bites in the tests', x: 300, y: 760, marca: true}],
	},
	// 36
	{
		gato: {pose: 'agachado', x: 560, pelagem: 'selvagem'},
		colX: 1080,
		textos: [
			{w: 'wild', txt: 'wild cats wait'},
			{w: 'hours', txt: 'for hours in one spot'},
			{w: 'bite', txt: 'face = easy target', marca: true},
		],
		extras: [{tipo: 'mosquito', w: 'face', x: 380, y: 560}, {tipo: 'mosquito', w: 'bite', x: 760, y: 500, s: 0.8}, {tipo: 'folhas', x: 900, y: 850, s: 0.7}],
	},
	// 37
	{
		gato: {pose: 'rebola', x: 560, pelagem: 'selvagem'},
		colX: 1080,
		textos: [
			{w: 'bitten', txt: 'fewer bites'},
			{w: 'diseases', txt: 'fewer diseases'},
			{w: 'passed', txt: 'the love was passed on', marca: true},
		],
		extras: [{tipo: 'check', w: 'diseases', x: 1720, y: 450}],
	},
	// 38
	{
		textos: [
			{w: 'saying', txt: 'remember the saying?', x: 1050, y: 400},
			{w: '2022', txt: '2022: crushed leaves', x: 1050, y: 495},
			{w: 'times', txt: 'release MANY times more', x: 1050, y: 590, marca: true},
		],
		extras: [{tipo: 'plantaAmassada', w: 'crush', x: 560, y: 860, s: 1.3}, {tipo: 'onda', w: 'times', x: 380, y: 420, largura: 360, alta: true, cor: 'verde'}],
	},
	// 39
	{
		gato: {pose: 'rebola', x: 560},
		colX: 1080,
		textos: [
			{w: 'random', txt: 'not random!'},
			{w: 'spray', txt: 'natural bug spray'},
			{w: 'reward', txt: 'happiness = the reward', marca: true},
		],
		extras: [{tipo: 'mosquito', w: 'bug', x: 860, y: 420}, {tipo: 'xis', w: 'spray', x: 860, y: 420, s: 1.2}, {tipo: 'coracao', w: 'reward', x: 560, y: 520}],
	},
	// 40 — CAP 6
	{
		abre: true,
		colX: 1050,
		textos: [
			{w: 'famous', txt: 'catnip is famous...'},
			{w: 'wild', txt: '...but not the only one', marca: true},
		],
		extras: [{tipo: 'planta', x: 420, y: 860, s: 1}, {tipo: 'gravetos', x: 720, y: 860, s: 1}],
	},
	// 41
	{
		textos: [
			{w: 'silver', txt: 'SILVER VINE', x: 1000, y: 400, tam: 80, marca: true},
			{w: 'Japan', txt: 'mountains of Japan & China', x: 1000, y: 510},
			{w: 'matatabi', txt: '"matatabi"', x: 1000, y: 605},
		],
		extras: [{tipo: 'gravetos', x: 560, y: 860, s: 1.5}],
	},
	// 42
	{
		textos: [
			{w: '2017', txt: '2017 study:', x: 300, y: 400},
			{w: 'hundred', txt: '100+ cats tested', x: 300, y: 495},
			{w: 'eighty', txt: '~80% reacted to silver vine', x: 300, y: 590, marca: true},
		],
		extras: [{tipo: 'pizza', w: 'eighty', x: 1450, y: 580, fracao: 0.8, txt: 'silver vine'}],
	},
	// 43
	{
		textos: [
			{w: 'more', txt: 'more than catnip!', x: 1050, y: 400},
			{w: 'ignored', txt: 'catnip "ignorers"', x: 1050, y: 495},
			{w: 'crazy', txt: 'went crazy for it', x: 1050, y: 590, marca: true},
		],
		extras: [{tipo: 'gravetos', x: 420, y: 860, s: 1}],
		gato: {pose: 'rebola', x: 740, escala: 0.8, w: 'crazy'},
	},
	// 44
	{
		extras: [
			{tipo: 'barras', w: 'half', x: 300, y: 380, largura: 1250, itens: [
				{rotulo: 'silver vine', valor: 0.79, txt: '~80%', cor: '#7ed6a0'},
				{rotulo: 'catnip', valor: 0.68, txt: '~68%'},
				{rotulo: 'honeysuckle', valor: 0.53, txt: '~53%'},
				{rotulo: 'valerian', valor: 0.47, txt: '~47%'},
			]},
		],
		textos: [{w: 'socks', txt: 'valerian smells like old socks!', x: 300, y: 820, tam: 58, cor: 'grafite'}],
	},
	// 45
	{
		gato: {pose: 'rebola', x: 560},
		colX: 1080,
		textos: [
			{w: 'every', txt: 'almost every cat'},
			{w: 'least', txt: 'liked at least one', marca: true},
			{w: 'cousin', txt: 'so try a cousin!', cor: 'verde'},
		],
		extras: [{tipo: 'check', w: 'least', x: 1700, y: 440}],
	},
	// 46
	{
		textos: [
			{w: 'sticks', txt: 'sticks', x: 1050, y: 400},
			{w: 'powder', txt: 'powder, fruit galls', x: 1050, y: 495},
			{w: 'longer', txt: 'effect often lasts longer', x: 1050, y: 590, marca: true},
		],
		extras: [{tipo: 'gravetos', x: 560, y: 860, s: 1.3}, {tipo: 'pontos', w: 'powder', x: 760, y: 820, n: 10}],
	},
	// 47 — CAP 7
	{
		abre: true,
		gato: {pose: 'pao', x: 560, olhos: 'lento'},
		colX: 1050,
		textos: [
			{w: 'question', txt: 'every owner asks...'},
			{w: 'yes', txt: 'YES, very safe', cor: 'verde', marca: true},
		],
		extras: [{tipo: 'check', w: 'yes', x: 1600, y: 560}],
	},
	// 48
	{
		gato: {x: 520, olhos: 'lento'},
		colX: 1050,
		textos: [
			{w: 'addictive', txt: 'NOT addictive'},
			{w: 'hooked', txt: "cats don't get hooked"},
			{w: 'resets', txt: 'the brain just resets', marca: true},
		],
		extras: [{tipo: 'check', w: 'addictive', x: 1600, y: 340}],
	},
	// 49
	{
		gato: {x: 520, olhos: 'meio', orelhas: 'lado'},
		colX: 1050,
		textos: [
			{w: 'much', txt: 'too much?'},
			{w: 'pile', txt: 'a big pile eaten...'},
			{w: 'stomach', txt: '= upset stomach', cor: 'vermelho', marca: true},
		],
		extras: [{tipo: 'plantaAmassada', w: 'pile', x: 860, y: 850, s: 0.8}],
	},
	// 50
	{
		gato: {pose: 'arco', x: 560},
		colX: 1050,
		textos: [
			{w: 'overexcited', txt: 'some get overexcited'},
			{w: 'aggressive', txt: 'swatting or biting?'},
			{w: 'space', txt: 'give it space', marca: true},
		],
		extras: [{tipo: 'som', w: 'aggressive', x: 880, y: 560}],
	},
	// 51
	{
		gatos: [{pose: 'rebola', x: 420, escala: 0.75}, {pose: 'rebola', x: 820, escala: 0.75, pelagem: 'preto'}],
		colX: 1150,
		textos: [
			{w: 'several', txt: 'several cats?'},
			{w: 'own', txt: 'each gets its own'},
			{w: 'fights', txt: 'no fights!', marca: true},
		],
	},
	// 52
	{
		textos: [
			{w: 'concentrated', txt: 'avoid concentrated', x: 1050, y: 400},
			{w: 'oil', txt: 'catnip essential oil', x: 1050, y: 495, cor: 'vermelho'},
			{w: 'directly', txt: 'never directly on your cat', x: 1050, y: 590, marca: true},
		],
		extras: [{tipo: 'lata', x: 560, y: 840, s: 1.1}, {tipo: 'xis', w: 'oil', x: 560, y: 650, s: 1.4}],
	},
	// 53
	{
		gato: {x: 520, olhos: 'meio'},
		colX: 1050,
		textos: [
			{w: 'pregnant', txt: 'pregnant? sick?'},
			{w: 'condition', txt: 'health condition?'},
			{w: 'vet', txt: '-> ask your vet first', marca: true},
		],
		extras: [{tipo: 'pessoa', x: 860, escala: 0.9}],
	},
	// 54 — CAP 8
	{
		abre: true,
		gato: {x: 520, olhos: 'normal', rabo: 'alto'},
		colX: 1050,
		textos: [
			{w: 'party', txt: 'not just a party trick'},
			{w: 'better', txt: "a better life for your cat", marca: true},
		],
		extras: [{tipo: 'lampada', w: 'better', x: 1650, y: 780, s: 0.8}],
	},
	// 55
	{
		gato: {x: 520, rabo: 'alto', olhos: 'dilatado'},
		colX: 1080,
		textos: [
			{w: 'scratching', txt: 'new scratching post?'},
			{w: 'sofa', txt: 'instead of the sofa...'},
			{w: 'interesting', txt: 'add catnip to the post!', marca: true},
		],
		extras: [{tipo: 'arranhador', x: 860, y: 840, s: 0.8}, {tipo: 'sofa', w: 'sofa', x: 1600, y: 860, s: 0.6}, {tipo: 'xis', w: 'sofa', x: 1600, y: 760}],
	},
	// 56
	{
		gato: {x: 470, olhos: 'lento'},
		colX: 1080,
		textos: [
			{w: 'carrier', txt: 'hates the carrier?'},
			{w: 'blanket', txt: 'open + blanket + catnip'},
			{w: 'easier', txt: 'easier vet days', marca: true},
		],
		extras: [{tipo: 'transportadora', x: 820, y: 840, s: 0.9}, {tipo: 'planta', w: 'sprinkle', x: 1700, y: 860, s: 0.5}],
	},
	// 57
	{
		gato: {pose: 'correndo', x: 600, y: 830},
		colX: 1080,
		textos: [
			{w: 'toys', txt: 'catnip toys'},
			{w: 'overweight', txt: 'for lazy indoor cats'},
			{w: 'moving', txt: 'moving, jumping, chasing', marca: true},
		],
		extras: [{tipo: 'rato', w: 'toys', x: 260, y: 820}],
	},
	// 58
	{
		textos: [
			{w: 'every', txt: 'not every day!', x: 300, y: 400, cor: 'vermelho'},
			{w: 'weaker', txt: 'always around = weaker effect', x: 300, y: 495},
			{w: 'special', txt: '1-2x a week keeps it special', x: 300, y: 590, marca: true},
		],
		extras: [{tipo: 'relogio', w: 'week', x: 1550, y: 780, txt: '1-2x'}],
	},
	// 59
	{
		textos: [
			{w: 'Fresh', txt: 'fresh = strongest', x: 1050, y: 400, cor: 'verde'},
			{w: 'loses', txt: 'dried slowly loses power', x: 1050, y: 495},
			{w: 'freezer', txt: 'sealed bag or freezer', x: 1050, y: 590, marca: true},
		],
		extras: [{tipo: 'planta', x: 560, y: 860, s: 1.2}, {tipo: 'geladeira', w: 'freezer', x: 1650, topo: 650}],
	},
	// 60
	{
		gato: {x: 760, escala: 0.8, olhos: 'encarando'},
		colX: 1100,
		textos: [
			{w: 'grow', txt: 'grow your own!'},
			{w: 'pot', txt: 'a pot by a sunny window'},
			{w: 'treasure', txt: 'guarded like treasure', marca: true},
		],
		extras: [{tipo: 'planta', x: 420, y: 760, s: 1}, {tipo: 'pote', x: 420, y: 860, s: 0.8}, {tipo: 'sol', w: 'sunny', x: 300, y: 420, s: 0.8}],
	},
	// 61 — CAP 9
	{
		abre: true,
		textos: [
			{w: 'twist', txt: 'a twist:', x: 1050, y: 400},
			{w: 'crazy', txt: "people don't go crazy", x: 1050, y: 495},
			{w: 'long', txt: 'but we used it for ages', x: 1050, y: 590, marca: true},
		],
		extras: [{tipo: 'pessoa', x: 560, escala: 1.1}],
	},
	// 62
	{
		textos: [
			{w: 'tea', txt: 'catnip tea', x: 1050, y: 400, tam: 72},
			{w: 'calming', txt: 'mild & calming', x: 1050, y: 500},
			{w: 'herbal', txt: 'a gentle herbal tea', x: 1050, y: 595, marca: true},
		],
		extras: [{tipo: 'xicara', x: 560, y: 820, s: 1.4}],
	},
	// 63
	{
		textos: [
			{w: '2001', txt: '2001, Iowa State University', x: 300, y: 400},
			{w: 'ten', txt: '~10x better than DEET', x: 300, y: 510, marca: true},
			{w: 'lab', txt: '(in the lab)', x: 300, y: 610, cor: 'grafite'},
		],
		extras: [{tipo: 'mosquito', w: 'repelled', x: 1450, y: 520}, {tipo: 'xis', w: 'ten', x: 1450, y: 520, s: 1.3}, {tipo: 'planta', x: 1650, y: 880, s: 0.6}],
	},
	// 64
	{
		textos: [
			{w: 'studying', txt: 'still being studied', x: 1050, y: 400},
			{w: 'natural', txt: 'natural repellents', x: 1050, y: 495},
			{w: 'protect', txt: 'your cat\'s plant could protect you', x: 1000, y: 590, tam: 58, marca: true},
		],
		extras: [{tipo: 'pessoa', x: 460, escala: 1}, {tipo: 'planta', x: 700, y: 840, s: 0.8}],
	},
	// 65
	{
		gato: {pose: 'rebola', x: 560},
		colX: 1080,
		textos: [
			{w: 'smell', txt: 'a smell...'},
			{w: 'happiness', txt: 'a burst of happiness...'},
			{w: 'bugs', txt: 'an ancient bug trick', marca: true},
		],
		extras: [{tipo: 'plantaAmassada', x: 880, y: 860, s: 0.6}, {tipo: 'coracao', w: 'happiness', x: 560, y: 520}],
	},
	// 66
	{
		gato: {x: 560, olhos: 'lento', rabo: 'gancho'},
		colX: 1050,
		textos: [
			{w: 'catnip', txt: 'catnip? silver vine?'},
			{w: 'comments', txt: 'tell me in the comments'},
			{w: 'subscribe', txt: 'subscribe!', marca: true},
		],
		extras: [{tipo: 'coracao', w: 'subscribe', x: 860, y: 430}, {tipo: 'planta', x: 860, y: 850, s: 0.6}],
	},
];
