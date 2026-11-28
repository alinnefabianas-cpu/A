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

export const CAPITULOS = ['', 'How much do cats sleep?', 'Built to hunt', 'The twilight hunter', 'The real catnap', 'Do cats dream?', 'Sleeping positions', 'Why your cat sleeps on you', 'Boxes, sunbeams & high places', 'Is it too much sleep?'];

export const VIS: Vis[] = [
	// 0
	{
		gato: {pose: 'dorme', x: 560, y: 820, escala: 1.3},
		colX: 1050,
		textos: [
			{w: 'couch', txt: 'the couch...'},
			{w: 'box', txt: 'a box...'},
			{w: 'keyboard', txt: 'your keyboard...'},
			{w: 'nothing', txt: 'always sleeping!', marca: true},
		],
		extras: [{tipo: 'texto', x: 260, y: 215, txt: 'Why do cats sleep so much?', tam: 84, marca: true}, {tipo: 'zzz', x: 520, y: 620}],
	},
	// 1
	{
		gato: {x: 520, olhos: 'fechados', rabo: 'enrolado'},
		colX: 1050,
		textos: [
			{w: 'imagination', txt: 'not your imagination'},
			{w: 'sleepiest', txt: 'among the sleepiest animals'},
			{w: 'reason', txt: "there's a reason", marca: true},
		],
		extras: [{tipo: 'zzz', x: 680, y: 330}],
	},
	// 2
	{
		gato: {pose: 'pao', x: 520, escala: 1.1},
		colX: 1000,
		textos: [
			{w: 'why', txt: '1. why so much?'},
			{w: 'brain', txt: '2. the sleeping brain'},
			{w: 'positions', txt: '3. sleeping positions', marca: true},
		],
		extras: [{tipo: 'cerebro', w: 'brain', x: 1650, y: 760, s: 0.8}],
	},
	// 3 — CAP 1
	{
		abre: true,
		gato: {pose: 'dorme', x: 560, escala: 1.2},
		colX: 1050,
		textos: [
			{w: 'average', txt: 'average adult cat:'},
			{w: 'sixteen', txt: '12 to 16 hours a day', marca: true},
		],
		extras: [{tipo: 'relogio', w: 'hours', x: 1300, y: 720, txt: '16h'}, {tipo: 'zzz', x: 520, y: 640}],
	},
	// 4
	{
		gato: {pose: 'dorme', x: 560, escala: 0.75},
		colX: 1050,
		textos: [
			{w: 'Kittens', txt: 'kittens:'},
			{w: 'twenty', txt: 'up to 20 hours!', cor: 'vermelho', marca: true},
			{w: 'growing', txt: 'body + brain growing'},
		],
		extras: [{tipo: 'zzz', x: 540, y: 700, s: 0.7}, {tipo: 'cerebro', w: 'brain', x: 1650, y: 780, s: 0.6}],
	},
	// 5
	{
		gato: {pose: 'pao', x: 560, escala: 1.1},
		colX: 1050,
		textos: [
			{w: 'Older', txt: 'older cats sleep more'},
			{w: 'senior', txt: 'senior = more naps'},
			{w: 'warm', txt: 'in a favorite warm spot', marca: true},
		],
		extras: [{tipo: 'faixaSol', w: 'warm', x: 360, y: 850, largura: 420}, {tipo: 'sol', w: 'warm', x: 1640, y: 760, s: 0.9}],
	},
	// 6
	{
		gato: {pose: 'dorme', x: 560, escala: 1.15},
		colX: 1050,
		textos: [
			{w: 'Weather', txt: 'weather matters'},
			{w: 'rainy', txt: 'cold, grey, rainy days'},
			{w: 'longer', txt: '= even more sleep', marca: true},
		],
		extras: [{tipo: 'zzz', x: 520, y: 650}, {tipo: 'termometro', w: 'cold', x: 1650, y: 860, s: 0.8, nivel: 0.25}],
	},
	// 7
	{
		textos: [
			{w: 'math', txt: 'do the math:', x: 300, y: 400},
			{w: 'fifteen', txt: '15 hours a day', x: 300, y: 495},
			{w: 'thirds', txt: '= 2/3 of its life asleep!', x: 300, y: 590, marca: true},
		],
		extras: [{tipo: 'pizza', w: 'two', x: 1400, y: 560, fracao: 0.65, txt: 'asleep'}],
	},
	// 8
	{
		extras: [
			{
				tipo: 'barras',
				w: 'eight',
				x: 300,
				y: 400,
				largura: 1250,
				itens: [
					{rotulo: 'cat', valor: 0.66, txt: '~8 of 12 years', cor: '#bfe0ff'},
					{rotulo: 'you', valor: 0.33, txt: '~4 of 12 years'},
				],
			},
		],
		textos: [{w: 'twice', txt: 'about twice as much as you', x: 300, y: 760, marca: true}],
	},
	// 9
	{
		gato: {pose: 'pao', x: 520, olhos: 'meio'},
		colX: 1050,
		textos: [
			{w: 'deep', txt: 'not all deep sleep'},
			{w: 'lighter', txt: 'a lot is lighter'},
			{w: 'half', txt: '"half sleep"', marca: true},
		],
	},
	// 10
	{
		gato: {x: 520, olhos: 'meio', orelhas: 'gira'},
		colX: 1050,
		textos: [
			{w: 'question', txt: 'the big question:'},
			{w: 'rest', txt: 'why so much rest?'},
			{w: 'ancestors', txt: 'ask the ancestors', marca: true},
		],
		extras: [{tipo: 'texto', w: 'question', x: 760, y: 400, txt: '?', tam: 110, cor: 'vermelho'}],
	},
	// 11 — CAP 2
	{
		abre: true,
		gato: {pose: 'agachado', x: 560, pelagem: 'selvagem'},
		colX: 1050,
		textos: [
			{w: 'sofa', txt: 'lives on a sofa...'},
			{w: 'predator', txt: '...body of a predator', marca: true},
		],
		extras: [{tipo: 'rato', w: 'predator', x: 1500, y: 800}],
	},
	// 12
	{
		gato: {pose: 'agachado', x: 520, pelagem: 'selvagem'},
		colX: 1050,
		textos: [
			{w: 'wild', txt: 'in the wild:'},
			{w: 'mice', txt: 'catch mice & birds'},
			{w: 'tiny', txt: 'one mouse = tiny meal', marca: true},
		],
		extras: [{tipo: 'rato', w: 'mice', x: 1500, y: 800}, {tipo: 'passaro', w: 'birds', x: 1700, y: 640}, {tipo: 'folhas', x: 860, y: 850, s: 0.7}],
	},
	// 13
	{
		textos: [
			{w: 'energy', txt: 'to get enough energy:', x: 300, y: 400},
			{w: 'ten', txt: '~10 small prey a day', x: 300, y: 495, marca: true},
			{w: 'fail', txt: 'many hunts fail!', x: 300, y: 590, cor: 'vermelho'},
		],
		extras: [
			{tipo: 'rato', w: 'ten', x: 1150, y: 780, s: 0.7},
			{tipo: 'rato', w: 'ten', x: 1300, y: 780, s: 0.7},
			{tipo: 'rato', w: 'ten', x: 1450, y: 780, s: 0.7},
			{tipo: 'rato', w: 'ten', x: 1600, y: 780, s: 0.7},
			{tipo: 'texto', w: 'ten', x: 1700, y: 790, txt: 'x10', tam: 70, cor: 'vermelho'},
			{tipo: 'xis', w: 'fail', x: 1000, y: 580, s: 0.9},
		],
	},
	// 14
	{
		gato: {pose: 'correndo', x: 600, y: 820, pelagem: 'selvagem'},
		colX: 1050,
		textos: [
			{w: 'waits', txt: 'wait...'},
			{w: 'stalks', txt: 'stalk...'},
			{w: 'sprints', txt: 'SPRINT!'},
			{w: 'pounces', txt: 'POUNCE!', cor: 'vermelho', marca: true},
		],
		extras: [{tipo: 'som', w: 'sprints', x: 330, y: 650, dir: -1}],
	},
	// 15
	{
		gato: {pose: 'dorme', x: 560, escala: 1.15},
		colX: 1050,
		textos: [
			{w: 'bursts', txt: 'bursts burn energy'},
			{w: 'rest', txt: 'so: rest & recharge'},
			{w: 'fuel', txt: 'save every bit of fuel', marca: true},
		],
		extras: [{tipo: 'zzz', w: 'rest', x: 520, y: 660}],
	},
	// 16
	{
		colX: 1080,
		textos: [
			{w: 'Lions', txt: 'lions:'},
			{w: 'twenty', txt: 'up to 20 hours of sleep', marca: true},
			{w: 'powerful', txt: 'then one big hunt'},
		],
		extras: [{tipo: 'leaoDorme', x: 560, y: 840, s: 1.3}, {tipo: 'zzz', x: 640, y: 520}],
	},
	// 17
	{
		gato: {pose: 'pao', x: 520},
		colX: 1050,
		textos: [
			{w: 'anymore', txt: 'no need to hunt anymore'},
			{w: 'message', txt: 'the body never got the memo'},
			{w: 'ancient', txt: 'ancient program', marca: true},
		],
		extras: [{tipo: 'tigela', x: 860, y: 840, s: 0.6}],
	},
	// 18
	{
		gato: {x: 520, olhos: 'dilatado', rabo: 'alto'},
		colX: 1050,
		textos: [
			{w: 'play', txt: 'play matters!'},
			{w: 'copies', txt: 'play = a fake hunt'},
			{w: 'better', txt: 'hunt -> better sleep', marca: true},
		],
		extras: [{tipo: 'varinha', w: 'play', x: 860, y: 520, s: 0.9}],
	},
	// 19 — CAP 3
	{
		abre: true,
		colX: 1050,
		textos: [
			{w: 'nocturnal', txt: 'not nocturnal...'},
			{w: 'daytime', txt: '...not daytime either'},
		],
		extras: [{tipo: 'lua', w: 'nocturnal', x: 450, y: 520, s: 1.3}, {tipo: 'sol', w: 'daytime', x: 720, y: 640}, {tipo: 'xis', w: 'nocturnal', x: 450, y: 520, s: 1.4}, {tipo: 'xis', w: 'daytime', x: 720, y: 640, s: 1.4}],
	},
	// 20
	{
		textos: [
			{w: 'crepuscular', txt: 'CREPUSCULAR', x: 300, y: 400, tam: 80, marca: true},
			{w: 'dawn', txt: 'active at dawn...', x: 300, y: 510},
			{w: 'dusk', txt: '...and at dusk', x: 300, y: 605},
		],
		extras: [
			{tipo: 'linhaTempo', w: 'dawn', x: 300, y: 790, largura: 1300, marcas: [{pos: 0, txt: '0h'}, {pos: 0.25, txt: 'dawn'}, {pos: 0.5, txt: 'noon'}, {pos: 0.78, txt: 'dusk'}, {pos: 1, txt: '24h'}]},
			{tipo: 'coracao', w: 'dawn', x: 625, y: 720, s: 0.6},
			{tipo: 'coracao', w: 'dusk', x: 1314, y: 720, s: 0.6},
		],
	},
	// 21
	{
		gato: {pose: 'agachado', x: 520, pelagem: 'selvagem'},
		colX: 1050,
		textos: [
			{w: 'mice', txt: 'prey is moving'},
			{w: 'predators', txt: 'big predators rest', marca: true},
		],
		extras: [{tipo: 'rato', w: 'mice', x: 1450, y: 800}, {tipo: 'lua', x: 1650, y: 620, s: 0.8}],
	},
	// 22
	{
		textos: [
			{w: 'dim', txt: 'eyes made for dim light', x: 1050, y: 400},
			{w: 'sixth', txt: '1/6 of the light we need', x: 1050, y: 495, marca: true},
		],
		extras: [{tipo: 'olho', x: 560, y: 560, s: 1.4, dilata: true}, {tipo: 'lua', x: 1600, y: 760, s: 0.8}],
	},
	// 23
	{
		gato: {pose: 'correndo', x: 640, y: 830},
		colX: 1050,
		textos: [
			{w: 'five', txt: '5 a.m.!', tam: 80, cor: 'vermelho'},
			{w: 'hallway', txt: 'racing down the hallway'},
			{w: 'face', txt: 'walking on your face', marca: true},
		],
		extras: [{tipo: 'relogio', w: 'five', x: 1500, y: 720, txt: '5:00'}],
	},
	// 24
	{
		gato: {pose: 'correndo', x: 620, y: 830, virado: true},
		colX: 1050,
		textos: [
			{w: 'zoomies', txt: 'evening zoomies!', cor: 'vermelho'},
			{w: 'dinner', txt: 'crazy energy after dinner'},
			{w: 'waking', txt: 'the hunter wakes up', marca: true},
		],
		extras: [{tipo: 'som', w: 'zoomies', x: 900, y: 660}, {tipo: 'lua', x: 1600, y: 760, s: 0.8}],
	},
	// 25
	{
		gatos: [{pose: 'dorme', x: 640, y: 830, escala: 0.8}],
		colX: 1050,
		textos: [
			{w: 'flexible', txt: 'cats are flexible'},
			{w: 'schedule', txt: 'they match our schedule'},
			{w: 'night', txt: 'more sleep at night', marca: true},
		],
		extras: [{tipo: 'cama', x: 560, y: 860, s: 1.1}, {tipo: 'lua', w: 'night', x: 1600, y: 760, s: 0.8}, {tipo: 'zzz', w: 'night', x: 600, y: 650}],
	},
	// 26 — CAP 4
	{
		abre: true,
		extras: [{tipo: 'pizza', w: 'light', x: 560, y: 560, fracao: 0.75, txt: 'light sleep'}],
		textos: [
			{w: 'light', txt: 'mostly light sleep', x: 1050, y: 420},
			{w: 'quarters', txt: '~3/4 of it!', x: 1050, y: 515, marca: true},
		],
	},
	// 27
	{
		gato: {pose: 'pao', x: 520, olhos: 'fechados'},
		colX: 1050,
		textos: [
			{w: 'asleep', txt: 'looks asleep...'},
			{w: 'ready', txt: '...but the body is ready'},
			{w: 'second', txt: 'up in one second!', marca: true},
		],
		extras: [{tipo: 'relogio', w: 'second', x: 1500, y: 760, txt: '1s'}],
	},
	// 28
	{
		gato: {x: 520, olhos: 'fechados', orelhas: 'gira'},
		colX: 1050,
		textos: [
			{w: 'ears', txt: 'watch the ears'},
			{w: 'sound', txt: 'they turn to sounds'},
			{w: 'radar', txt: 'like a little radar', marca: true},
		],
		extras: [{tipo: 'som', w: 'sound', x: 820, y: 400}, {tipo: 'circulo', w: 'ears', x: 520, y: 420, rx: 200, ry: 70}],
	},
	// 29
	{
		gato: {pose: 'pao', x: 520, olhos: 'fechados', orelhas: 'gira'},
		colX: 1050,
		textos: [
			{w: 'wild', txt: 'in the wild:'},
			{w: 'bigger', txt: 'bigger animals around'},
			{w: 'duty', txt: 'one ear "on duty"', marca: true},
		],
		extras: [{tipo: 'leao', w: 'bigger', x: 1550, y: 860, s: 0.6}],
	},
	// 30
	{
		gato: {pose: 'dorme', x: 560, escala: 1.15},
		colX: 1050,
		textos: [
			{w: 'fifteen', txt: '15 to 30 minutes'},
			{w: 'catnap', txt: '= a "catnap"', marca: true},
		],
		extras: [{tipo: 'relogio', w: 'fifteen', x: 1300, y: 720, txt: '15m'}, {tipo: 'zzz', x: 520, y: 650}],
	},
	// 31
	{
		textos: [{w: 'over', txt: 'light, deep, light... over and over', x: 300, y: 400, marca: true}],
		extras: [{tipo: 'hipno', w: 'deep', x: 450, y: 560, largura: 1200}],
	},
	// 32
	{
		textos: [
			{w: 'fifteen', txt: '15 hours =', x: 300, y: 400},
			{w: 'naps', txt: 'lots of short naps', x: 300, y: 495},
			{w: 'stacked', txt: 'stacked together', x: 300, y: 590, marca: true},
		],
		extras: [
			{tipo: 'zzz', w: 'naps', x: 1100, y: 760, s: 0.7},
			{tipo: 'zzz', w: 'naps', x: 1300, y: 760, s: 0.7},
			{tipo: 'zzz', w: 'naps', x: 1500, y: 760, s: 0.7},
			{tipo: 'zzz', w: 'stacked', x: 1700, y: 760, s: 0.7},
		],
	},
	// 33
	{
		gato: {x: 560, olhos: 'fechados', muda: [{w: 'snaps', olhos: 'normal'}]},
		colX: 1050,
		textos: [
			{w: 'sitting', txt: 'napping sitting up'},
			{w: 'drops', txt: 'head drops lower...'},
			{w: 'snaps', txt: '...SNAP! "I was awake"', marca: true},
		],
		extras: [{tipo: 'zzz', w: 'close', x: 700, y: 360}],
	},
	// 34 — CAP 5
	{
		abre: true,
		gato: {pose: 'dorme', x: 560, escala: 1.2},
		colX: 1050,
		textos: [
			{w: 'twitch', txt: 'twitching paws?'},
			{w: 'whiskers', txt: 'twitching whiskers?'},
			{w: 'wondered', txt: 'is it dreaming?', marca: true},
		],
		extras: [{tipo: 'balao', w: 'wondered', x: 820, y: 470, txt: '?', cauda: {x: 620, y: 680}, largura: 160}],
	},
	// 35
	{
		textos: [
			{w: 'rapid', txt: 'R = rapid', x: 300, y: 400},
			{w: 'eye', txt: 'E = eye', x: 300, y: 495},
			{w: 'movement', txt: 'M = movement', x: 300, y: 590},
			{w: 'dreams', txt: 'REM = dream time (in us)', x: 300, y: 720, marca: true},
		],
		extras: [{tipo: 'olho', w: 'eye', x: 1450, y: 560, s: 1.2}],
	},
	// 36
	{
		gato: {pose: 'dorme', x: 560, escala: 1.15},
		colX: 1050,
		textos: [
			{w: 'quickly', txt: 'eyes move fast'},
			{w: 'active', txt: 'brain very active', marca: true},
			{w: 'awake', txt: 'almost like awake!'},
		],
		extras: [{tipo: 'cerebro', w: 'active', x: 560, y: 500, s: 0.8, brilha: true}],
	},
	// 37
	{
		gato: {pose: 'dorme', x: 560, escala: 1.15},
		colX: 1050,
		textos: [
			{w: 'switched', txt: 'body switched OFF'},
			{w: 'stem', txt: 'brain stem blocks muscles'},
			{w: 'act', txt: "can't act out dreams", marca: true},
		],
		extras: [{tipo: 'cerebro', w: 'stem', x: 560, y: 500, s: 0.8}, {tipo: 'xis', w: 'act', x: 860, y: 760}],
	},
	// 38
	{
		textos: [
			{w: 'fifties', txt: "late 1950s - '60s", x: 1050, y: 400},
			{w: 'French', txt: 'France', x: 1050, y: 495},
			{w: 'Jouvet', txt: 'Michel Jouvet', x: 1050, y: 590, marca: true},
		],
		extras: [{tipo: 'pessoa', x: 560, escala: 1.1, bracos: 'baixo'}, {tipo: 'capelo', w: 'scientist', x: 560, y: 470, s: 0.7}],
	},
	// 39
	{
		gato: {pose: 'arco', x: 560, escala: 1.1},
		colX: 1050,
		textos: [
			{w: 'disabled', txt: 'block turned off:'},
			{w: 'stalked', txt: 'stalked...'},
			{w: 'arched', txt: 'arched backs...'},
			{w: 'pounced', txt: 'pounced on nothing!', marca: true},
		],
		extras: [{tipo: 'zzz', x: 760, y: 420}],
	},
	// 40
	{
		gato: {pose: 'agachado', x: 560, olhos: 'fechados'},
		colX: 1050,
		textos: [
			{w: 'asleep', txt: 'still fast asleep'},
			{w: 'acting', txt: 'acting out...'},
			{w: 'hunt', txt: 'a hunt in a dream!', marca: true},
		],
		extras: [{tipo: 'balao', w: 'hunt', x: 860, y: 430, txt: '', cauda: {x: 640, y: 620}, largura: 260}, {tipo: 'rato', w: 'hunt', x: 860, y: 450, s: 0.6}],
	},
	// 41
	{
		gato: {pose: 'dorme', x: 560, escala: 0.8},
		colX: 1050,
		textos: [
			{w: 'kittens', txt: 'kittens: even more REM'},
			{w: 'brains', txt: 'growing brains'},
			{w: 'learn', txt: 'wire up & learn', marca: true},
		],
		extras: [{tipo: 'cerebro', w: 'brains', x: 560, y: 520, s: 0.7, brilha: true}],
	},
	// 42
	{
		gato: {pose: 'dorme', x: 560, escala: 1.15},
		colX: 1050,
		textos: [
			{w: 'ask', txt: "we can't ask..."},
			{w: 'chasing', txt: 'probably chasing something'},
			{w: 'you', txt: 'maybe even you!', marca: true},
		],
		extras: [{tipo: 'balao', w: 'chasing', x: 820, y: 440, txt: '', cauda: {x: 620, y: 660}, largura: 260}, {tipo: 'coracao', w: 'you', x: 820, y: 450, s: 0.8}],
	},
	// 43 — CAP 6
	{
		abre: true,
		gatos: [
			{pose: 'pao', x: 420, escala: 0.75},
			{pose: 'dorme', x: 800, escala: 0.75},
			{pose: 'barriga', x: 1240, escala: 0.75},
		],
		textos: [{w: 'safe', txt: 'how safe does it feel?', x: 1100, y: 420, marca: true}],
	},
	// 44
	{
		gato: {pose: 'pao', x: 560, escala: 1.2},
		colX: 1050,
		textos: [
			{w: 'loaf', txt: 'THE LOAF', tam: 80, marca: true},
			{w: 'tucked', txt: 'paws tucked under'},
			{w: 'quickly', txt: 'relaxed, but ready'},
			{w: 'light', txt: 'usually a light nap'},
		],
	},
	// 45
	{
		gato: {pose: 'dorme', x: 560, escala: 1.3},
		colX: 1050,
		textos: [
			{w: 'donut', txt: 'THE DONUT', tam: 80, marca: true},
			{w: 'tail', txt: 'tail around the nose'},
			{w: 'heat', txt: 'keeps heat in'},
			{w: 'belly', txt: 'protects the belly'},
		],
	},
	// 46
	{
		gato: {pose: 'dorme', x: 560, escala: 1.2},
		colX: 1050,
		textos: [
			{w: 'cold', txt: 'a little cold?'},
			{w: 'protected', txt: 'or wants protection'},
			{w: 'winter', txt: 'more common in winter', marca: true},
		],
		extras: [{tipo: 'termometro', w: 'cold', x: 1600, y: 860, s: 0.8, nivel: 0.25}],
	},
	// 47
	{
		gato: {pose: 'lado', x: 560, escala: 1.1},
		colX: 1050,
		textos: [
			{w: 'side', txt: 'THE SIDE SLEEPER', tam: 80, marca: true},
			{w: 'stretched', txt: 'stretched out'},
			{w: 'comfortable', txt: 'feels comfortable'},
			{w: 'deeper', txt: 'deeper sleep'},
		],
		extras: [{tipo: 'zzz', w: 'deeper', x: 640, y: 560}],
	},
	// 48
	{
		gato: {pose: 'barriga', x: 560, escala: 1.15},
		colX: 1050,
		textos: [
			{w: 'belly', txt: 'BELLY UP', tam: 80, marca: true},
			{w: 'vulnerable', txt: 'most vulnerable spot'},
			{w: 'trust', txt: 'ultimate sign of trust', cor: 'verde'},
		],
		extras: [{tipo: 'coracao', w: 'trust', x: 560, y: 520, s: 1.1}],
	},
	// 49
	{
		gato: {pose: 'barriga', x: 560, escala: 1.15},
		colX: 1050,
		textos: [
			{w: 'careful', txt: 'careful!', cor: 'vermelho'},
			{w: 'rub', txt: 'not always "rub me"'},
			{w: 'grab', txt: 'GRAB! (ouch)', marca: true},
		],
		extras: [{tipo: 'mao', w: 'rub', x: 560, y: 520, acariciar: true}, {tipo: 'som', w: 'grab', x: 820, y: 560}],
	},
	// 50
	{
		gato: {x: 560, olhos: 'meio'},
		colX: 1050,
		textos: [
			{w: 'face', txt: 'face cover: blocks light'},
			{w: 'half', txt: 'eyes half open:'},
			{w: 'watch', txt: 'still keeping watch', marca: true},
		],
		extras: [{tipo: 'pata', w: 'paw', x: 1600, y: 780, s: 0.8}, {tipo: 'sol', w: 'light', x: 1650, y: 520, s: 0.6}],
	},
	// 51 — CAP 7
	{
		abre: true,
		gato: {pose: 'pao', x: 560, olhos: 'lento'},
		colX: 1050,
		textos: [
			{w: 'where', txt: 'where to sleep?'},
			{w: 'decision', txt: 'a serious decision', marca: true},
		],
		extras: [{tipo: 'texto', w: 'where', x: 800, y: 420, txt: '?', tam: 110, cor: 'vermelho'}],
	},
	// 52
	{
		gato: {pose: 'dorme', x: 640, y: 690, escala: 0.75},
		colX: 1080,
		textos: [
			{w: 'warmth', txt: '#1 WARMTH', tam: 74, marca: true},
			{w: 'heater', txt: 'you = a soft heater'},
			{w: 'heated', txt: 'a heated bed that breathes'},
		],
		extras: [{tipo: 'pessoa', x: 620, escala: 1}, {tipo: 'termometro', w: 'heater', x: 1600, y: 860, s: 0.8, nivel: 0.85}],
	},
	// 53
	{
		gato: {pose: 'dorme', x: 800, escala: 0.8},
		colX: 1080,
		textos: [
			{w: 'safety', txt: '#2 SAFETY', tam: 74, marca: true},
			{w: 'vulnerable', txt: 'sleep = vulnerable'},
			{w: 'next', txt: 'safest place: next to you'},
		],
		extras: [{tipo: 'pessoa', x: 520, escala: 1}, {tipo: 'check', w: 'next', x: 1000, y: 620}],
	},
	// 54
	{
		gato: {pose: 'dorme', x: 560, y: 790, escala: 0.8},
		colX: 1080,
		textos: [
			{w: 'scent', txt: '#3 SCENT', tam: 74, marca: true},
			{w: 'pillow', txt: 'clothes, pillow, laptop'},
			{w: 'away', txt: 'they smell like YOU'},
		],
		extras: [{tipo: 'laptop', x: 560, y: 850, s: 1.2}, {tipo: 'nariz', w: 'smell', x: 1650, y: 800, s: 0.8}],
	},
	// 55
	{
		gatos: [
			{pose: 'dorme', x: 450, y: 840, escala: 0.8},
			{pose: 'dorme', x: 560, y: 760, escala: 0.65},
		],
		colX: 1050,
		textos: [
			{w: 'group', txt: 'friendly cat groups'},
			{w: 'piled', txt: 'sleep piled together'},
			{w: 'bond', txt: 'shared sleep = close bond', marca: true},
		],
		extras: [{tipo: 'coracao', w: 'bond', x: 520, y: 560, s: 1}],
	},
	// 56
	{
		gato: {pose: 'dorme', x: 620, y: 650, escala: 0.65},
		colX: 1080,
		textos: [
			{w: 'chest', txt: 'on your chest:'},
			{w: 'heartbeat', txt: 'warmth + heartbeat'},
			{w: 'mother', txt: 'like sleeping with mom', marca: true},
		],
		extras: [{tipo: 'pessoa', x: 620, escala: 1}, {tipo: 'coracao', w: 'heartbeat', x: 840, y: 470, s: 0.8}],
	},
	// 57
	{
		gato: {pose: 'dorme', x: 640, y: 690, escala: 0.75},
		colX: 1080,
		textos: [
			{w: 'favorite', txt: 'one favorite person'},
			{w: 'feeds', txt: 'feeds? plays?'},
			{w: 'still', txt: 'or just stays still!', marca: true},
		],
		extras: [{tipo: 'pessoa', x: 620, escala: 1}, {tipo: 'coracao', w: 'favorite', x: 860, y: 470, s: 0.8}],
	},
	// 58
	{
		gato: {pose: 'dorme', x: 640, y: 730, escala: 0.7},
		colX: 1080,
		textos: [
			{w: 'lap', txt: 'a nap on your lap ='},
			{w: 'compliment', txt: 'a compliment!', marca: true},
			{w: 'hour', txt: "(you can't move for an hour)", tam: 54, cor: 'grafite'},
		],
		extras: [{tipo: 'pessoa', x: 620, escala: 1}, {tipo: 'relogio', w: 'hour', x: 1600, y: 800, txt: '1h'}],
	},
	// 59 — CAP 8
	{
		abre: true,
		colX: 1050,
		textos: [
			{w: 'warm', txt: 'cats love warm spots'},
			{w: 'science', txt: 'science explains why', marca: true},
		],
		extras: [{tipo: 'caixaGato', w: 'boxes', x: 450, y: 840, s: 0.9}, {tipo: 'sol', w: 'sunbeams', x: 780, y: 520, s: 0.9}],
	},
	// 60
	{
		textos: [
			{w: 'higher', txt: 'cats like it warmer than us', x: 300, y: 400},
			{w: 'eighty', txt: 'comfort zone: 86-97°F', x: 300, y: 510, marca: true},
			{w: 'thirty', txt: '(about 30-36°C)', x: 300, y: 610},
		],
		extras: [{tipo: 'termometro', w: 'higher', x: 1500, y: 860, s: 1.1, nivel: 0.8, txt: 'cozy!'}],
	},
	// 61
	{
		gato: {pose: 'dorme', x: 560, escala: 1.1},
		colX: 1050,
		textos: [
			{w: 'energy', txt: 'staying warm costs energy'},
			{w: 'sunbeam', txt: 'sunbeam, laptop, fridge'},
			{w: 'free', txt: '= FREE heat!', marca: true},
		],
		extras: [{tipo: 'faixaSol', w: 'sunbeam', x: 360, y: 850, largura: 440}, {tipo: 'sol', w: 'sunbeam', x: 1650, y: 760, s: 0.8}],
	},
	// 62
	{
		colX: 1050,
		textos: [
			{w: '2014', txt: '2014, Dutch shelter', tam: 70},
			{w: 'box', txt: 'cats given a hiding box'},
			{w: 'stressed', txt: 'were LESS stressed', marca: true},
		],
		extras: [{tipo: 'caixaGato', w: 'box', x: 560, y: 840, s: 1.1}, {tipo: 'check', w: 'stressed', x: 1700, y: 540}],
	},
	// 63
	{
		colX: 1050,
		textos: [
			{w: 'adapted', txt: 'adapted much faster'},
			{w: 'walls', txt: 'walls on every side'},
			{w: 'den', txt: 'a perfect safe den', marca: true},
		],
		extras: [{tipo: 'caixaGato', x: 560, y: 840, s: 1.1}, {tipo: 'zzz', w: 'den', x: 640, y: 560}],
	},
	// 64
	{
		gato: {pose: 'dorme', x: 560, y: 470, escala: 0.8},
		colX: 1050,
		textos: [
			{w: 'high', txt: 'high places'},
			{w: 'everything', txt: 'can see everything'},
			{w: 'sneak', txt: 'nothing sneaks up', marca: true},
		],
		extras: [{tipo: 'estante', x: 560, y: 480, largura: 420}, {tipo: 'seta', w: 'everything', de: {x: 700, y: 560}, para: {x: 860, y: 760}}],
	},
	// 65 — CAP 9
	{
		abre: true,
		gato: {pose: 'pao', x: 560, olhos: 'meio'},
		colX: 1050,
		textos: [
			{w: 'normal', txt: 'lots of sleep = normal', cor: 'verde'},
			{w: 'change', txt: 'watch for SUDDEN change', marca: true},
		],
		extras: [{tipo: 'check', w: 'normal', x: 1800, y: 340}],
	},
	// 66
	{
		gato: {pose: 'pao', x: 520, olhos: 'meio', orelhas: 'lado'},
		colX: 1050,
		textos: [
			{w: 'more', txt: 'sleeps much more'},
			{w: 'hides', txt: 'hides all the time'},
			{w: 'eating', txt: 'stops eating'},
			{w: 'restless', txt: 'or restless'},
			{w: 'vet', txt: '-> talk to a vet', cor: 'vermelho', marca: true},
		],
	},
	// 67
	{
		gato: {x: 520, olhos: 'dilatado', rabo: 'alto'},
		colX: 1050,
		textos: [
			{w: 'bedtime', txt: 'play before bedtime'},
			{w: 'wand', txt: 'a wand-toy "hunt"'},
			{w: 'meal', txt: 'then a small meal'},
			{w: 'routine', txt: 'perfect routine', marca: true},
		],
		extras: [{tipo: 'varinha', w: 'wand', x: 860, y: 520, s: 0.9}, {tipo: 'tigela', w: 'meal', x: 860, y: 840, s: 0.6}],
	},
	// 68
	{
		textos: [
			{w: 'Hunt', txt: 'hunt', x: 260, y: 520, tam: 80},
			{w: 'eat', txt: '-> eat', x: 520, y: 520, tam: 80},
			{w: 'groom', txt: '-> groom', x: 820, y: 520, tam: 80},
			{w: 'sleep', txt: '-> sleep', x: 1180, y: 520, tam: 80, marca: true},
			{w: 'fewer', txt: 'fewer 5 a.m. wake-up calls!', x: 300, y: 700, cor: 'verde'},
		],
		extras: [{tipo: 'zzz', w: 'sleep', x: 1500, y: 500}],
	},
	// 69
	{
		gato: {pose: 'dorme', x: 560, escala: 1.2},
		colX: 1050,
		textos: [
			{w: 'lazy', txt: 'not lazy...'},
			{w: 'predator', txt: 'a tiny predator'},
			{w: 'energy', txt: 'saving energy', marca: true},
		],
		extras: [{tipo: 'faixaSol', x: 360, y: 850, largura: 440}, {tipo: 'zzz', x: 520, y: 650}],
	},
	// 70
	{
		gato: {x: 560, olhos: 'lento', rabo: 'gancho'},
		colX: 1050,
		textos: [
			{w: 'subscribe', txt: 'subscribe for more!', marca: true},
			{w: 'comments', txt: "your cat's favorite"},
			{w: 'spot', txt: 'sleeping spot?'},
		],
		extras: [{tipo: 'coracao', w: 'subscribe', x: 860, y: 430}],
	},
];
