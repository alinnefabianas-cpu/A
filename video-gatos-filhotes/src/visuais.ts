// Roteiro visual (estilo kawaii): um item por trecho do roteiro, na mesma ordem.
// `w` = palavra da narração que faz o elemento aparecer.
import type {IconeTipo} from './Kawaii';
import type {OlhosK} from './Gatinho';

export type Pose = 'sentado' | 'pao' | 'lado' | 'barriga' | 'pulo';
export type GatoProps = {
	olhos?: OlhosK; corOlho?: string; orelhasDobradas?: boolean; boca?: 'w' | 'aberta'; rabo?: 'normal' | 'alto';
	amassar?: boolean; cambaleia?: boolean; lambe?: boolean; cabX?: number; cabRot?: number; filhote?: boolean; virado?: boolean; pel?: string;
};
export type G = GatoProps & {pose?: Pose; x?: number; y?: number; s?: number; w?: string; muda?: ({w: string} & GatoProps)[]};
export type Card = {w?: string; txt: string; d?: boolean; cor?: string};
export type Ic = {tipo: IconeTipo; x: number; y: number; s?: number; w?: string; txt?: string; cor?: string; rot?: number};
export type Barras = {w?: string; x: number; y: number; largura: number; itens: {rotulo: string; valor: number; txt?: string; cor?: string}[]};
export type Vis = {abre?: boolean; titulo?: string; gatos?: G[]; cards?: Card[]; colX?: number; icones?: Ic[]; barras?: Barras};

export const CAPITULOS = ['', 'Hello, world!', 'The milk bar', 'Eyes wide open', 'First steps', 'Play school', 'The magic window', 'Growing up & moving out', 'The teenage months', 'Happy first birthday!'];

const AZUL = '#5DADE2';
const bebe = (x: number, y = 900, pel = 'laranja', s = 0.38): G => ({pose: 'pao', x, y, s, pel, olhos: 'fechados', orelhasDobradas: true});
const filhote = (x: number, extra: Partial<G> = {}): G => ({pose: 'sentado', x, y: 900, s: 0.78, filhote: true, corOlho: AZUL, ...extra});
const mamae = (x = 470, extra: Partial<G> = {}): G => ({pose: 'sentado', x, y: 900, s: 1, ...extra});
const ninhada = (w?: string): G[] => [
	{pose: 'lado', x: 520, y: 880, s: 1, olhos: 'fechados'},
	{...bebe(370, 905, 'cinza', 0.3), w},
	{...bebe(520, 912, 'laranja', 0.3), w},
	{...bebe(670, 905, 'creme', 0.3), w},
];

export const VIS: Vis[] = [
	// 0
	{
		titulo: "A Kitten's First Year",
		gatos: [{...bebe(560, 880, 'laranja', 0.55)}],
		cards: [{w: 'tiny', txt: 'tiny'}, {w: 'blind', txt: 'blind'}, {w: 'wobbly', txt: 'wobbly'}, {w: 'palm', txt: 'fits in your hand!', d: true}],
		icones: [{tipo: 'mao', x: 820, y: 900, s: 0.9, w: 'palm'}, {tipo: 'coracao', x: 300, y: 420, s: 0.8, w: 'tiny'}],
	},
	// 1
	{
		gatos: [{...bebe(330, 900, 'laranja', 0.32)}, {pose: 'sentado', x: 690, y: 900, s: 0.95, w: 'hunter', rabo: 'alto'}],
		cards: [{w: 'potato', txt: 'little potato...'}, {w: 'year', txt: '...in just 1 year'}, {w: 'hunter', txt: 'a grown-up hunter!', d: true}],
		icones: [{tipo: 'brilho', x: 500, y: 560, w: 'amazing', s: 0.9}],
	},
	// 2
	{
		gatos: [filhote(520, {rabo: 'alto'})],
		cards: [{w: 'follow', txt: 'follow a kitten'}, {w: 'year', txt: 'through its first year'}, {w: 'week', txt: 'week by week', d: true}],
		icones: [{tipo: 'calendario', x: 830, y: 520, s: 0.8, w: 'week', txt: '52'}],
	},
	// 3 — CAP 1
	{
		abre: true,
		gatos: [mamae(500, {olhos: 'feliz'})],
		cards: [{w: 'pregnant', txt: 'pregnant for about'}, {w: 'nine', txt: '9 weeks', d: true}, {w: 'two', txt: '(a bit over 2 months)'}],
		icones: [{tipo: 'calendario', x: 820, y: 560, s: 0.75, w: 'nine', txt: '9w'}, {tipo: 'coracao', x: 300, y: 450, s: 0.8, w: 'pregnant'}],
	},
	// 4
	{
		gatos: [{...bebe(300, 900, 'cinza', 0.3), w: 'three'}, {...bebe(480, 900, 'laranja', 0.3), w: 'three'}, {...bebe(660, 900, 'creme', 0.3), w: 'five'}, {...bebe(840, 900, 'preto', 0.3), w: 'average'}],
		cards: [{w: 'litters', txt: 'a litter ='}, {w: 'five', txt: '3 to 5 kittens'}, {w: 'average', txt: 'average: about 4', d: true}, {w: 'eight', txt: 'sometimes 1... or 8+!'}],
	},
	// 5
	{
		gatos: [{...mamae(520), pose: 'pao', s: 0.8, y: 880, olhos: 'abertos'}],
		cards: [{w: 'quiet', txt: 'quiet'}, {w: 'warm', txt: 'warm'}, {w: 'hidden', txt: 'hidden', d: true}],
		icones: [{tipo: 'ninho', x: 520, y: 925, s: 1.1}, {tipo: 'interrogacao', x: 820, y: 460, w: 'looks'}],
	},
	// 6
	{
		gatos: [{...bebe(460, 830, 'laranja', 0.38)}],
		cards: [{w: 'hundred', txt: 'about 100 grams', d: true}, {w: 'ounces', txt: '(3.5 ounces)'}, {w: 'soap', txt: '= a bar of soap!'}],
		icones: [{tipo: 'balanca', x: 460, y: 900, s: 1.3, w: 'weighs', txt: '100 g'}, {tipo: 'sabonete', x: 820, y: 860, s: 0.8, w: 'soap'}],
	},
	// 7
	{
		gatos: [{...bebe(500, 900, 'laranja', 0.5)}],
		cards: [{w: 'eyes', txt: 'eyes: sealed shut'}, {w: 'ear', txt: 'ears: closed'}, {w: 'barely', txt: "can't see, barely hears", d: true}],
		icones: [{tipo: 'xis', x: 820, y: 480, s: 0.8, w: 'see'}],
	},
	// 8
	{
		gatos: [{pose: 'pao', x: 520, y: 900, s: 0.85, olhos: 'feliz'}, {...bebe(420, 920, 'cinza', 0.24), w: 'pile'}, {...bebe(560, 915, 'creme', 0.24), w: 'pile'}, {...bebe(490, 870, 'preto', 0.22), w: 'pile'}],
		cards: [{w: 'warm', txt: "can't keep warm"}, {w: 'curls', txt: 'mom curls around them'}, {w: 'pile', txt: 'kitten pile = shared heat', d: true}],
		icones: [{tipo: 'termometro', x: 870, y: 700, s: 0.7, w: 'warm'}, {tipo: 'coracao', x: 300, y: 500, s: 0.8, w: 'heat'}],
	},
	// 9
	{
		gatos: [mamae(430, {olhos: 'feliz', cabRot: 18, cabX: 30}), {...bebe(700, 900, 'laranja', 0.3)}],
		cards: [{w: 'licks', txt: 'mom licks each kitten'}, {w: 'breathe', txt: 'clean + helps breathing'}, {w: 'bond', txt: 'the bond begins', d: true}],
		icones: [{tipo: 'coracao', x: 600, y: 520, s: 0.9, w: 'bond'}],
	},
	// 10
	{
		gatos: [{...bebe(380, 900, 'cinza', 0.34)}, {...bebe(620, 900, 'laranja', 0.34)}],
		cards: [{w: 'sleeping', txt: 'sleeping almost all day'}, {w: 'twitch', txt: 'twitching in their sleep'}, {w: 'muscles', txt: 'training the brain!', d: true}],
		icones: [{tipo: 'zzz', x: 330, y: 700}, {tipo: 'zzz', x: 580, y: 700}, {tipo: 'cerebro', x: 830, y: 540, s: 0.7, w: 'brains'}],
	},
	// 11 — CAP 2
	{
		abre: true,
		gatos: ninhada(),
		cards: [{w: 'two', txt: 'two jobs:'}, {w: 'Drink', txt: '1. drink milk'}, {w: 'sleep', txt: '2. sleep', d: true}],
		icones: [{tipo: 'zzz', x: 300, y: 620, w: 'sleep'}],
	},
	// 12
	{
		gatos: [{pose: 'lado', x: 470, y: 880, s: 0.9, olhos: 'feliz'}, {...bebe(820, 905, 'laranja', 0.3)}],
		cards: [{w: 'blind', txt: 'even blind...'}, {w: 'warmth', txt: 'follows warmth'}, {w: 'smell', txt: '+ smell', d: true}],
		icones: [{tipo: 'nariz', x: 830, y: 700, s: 0.6, w: 'smell'}, {tipo: 'pegadas', x: 660, y: 960, s: 0.4, w: 'wiggling'}],
	},
	// 13
	{
		gatos: ninhada(),
		cards: [{w: 'favorite', txt: 'its own favorite spot'}, {w: 'same', txt: 'the same one'}, {w: 'every', txt: 'every single time!', d: true}],
		icones: [{tipo: 'coracao', x: 520, y: 760, s: 0.7, w: 'favorite'}],
	},
	// 14
	{
		gatos: ninhada(),
		cards: [{w: 'fights', txt: 'no fights'}, {w: 'reserved', txt: 'a reserved seat', d: true}, {w: 'bar', txt: 'at the milk bar'}],
		icones: [{tipo: 'check', x: 860, y: 520, w: 'fights'}],
	},
	// 15
	{
		gatos: [filhote(520, {olhos: 'feliz', amassar: true, orelhasDobradas: true})],
		cards: [{w: 'paws', txt: 'paws push on mom'}, {w: 'flow', txt: 'helps the milk flow'}, {w: 'biscuits', txt: '= "making biscuits"', d: true}],
		icones: [{tipo: 'cobertor', x: 520, y: 920, s: 1.2}, {tipo: 'coracao', x: 820, y: 520, s: 0.8, w: 'biscuits'}],
	},
	// 16
	{
		gatos: [{...bebe(520, 900, 'laranja', 0.45)}],
		cards: [{w: 'purr', txt: 'purring at a few days old'}, {w: 'here', txt: '"I\'m here..."'}, {w: 'okay', txt: '"...and I\'m okay"', d: true}],
		icones: [{tipo: 'balao', x: 770, y: 540, s: 0.8, w: 'purr', txt: 'purr'}],
	},
	// 17
	{
		gatos: ninhada(),
		cards: [{w: 'purrs', txt: 'mom purrs back'}, {w: 'vibration', txt: 'a vibration they feel'}, {w: 'guides', txt: 'it guides them home', d: true}],
		icones: [{tipo: 'som', x: 250, y: 680, w: 'purrs'}, {tipo: 'som', x: 790, y: 680, w: 'vibration'}],
	},
	// 18
	{
		gatos: [{...bebe(360, 900, 'laranja', 0.25)}, {...bebe(680, 900, 'laranja', 0.45), w: 'double'}],
		cards: [{w: 'fast', txt: 'milk works fast!'}, {w: 'double', txt: 'weight x2', d: true}, {w: 'week', txt: 'in 1-2 weeks'}],
		icones: [{tipo: 'brilho', x: 520, y: 700, s: 0.6, w: 'double'}],
	},
	// 19 — CAP 3
	{
		abre: true,
		gatos: [{...bebe(520, 880, 'laranja', 0.55), muda: [{w: 'open', olhos: 'abertos', corOlho: AZUL}]}],
		cards: [{w: 'two', txt: '1-2 weeks old'}, {w: 'open', txt: 'the eyes open!', d: true}],
		icones: [{tipo: 'brilho', x: 300, y: 500, s: 0.6, w: 'open'}, {tipo: 'brilho', x: 780, y: 470, s: 0.8, w: 'open'}],
	},
	// 20
	{
		gatos: [filhote(340, {pel: 'cinza'}), filhote(720, {pel: 'preto'})],
		cards: [{w: 'blue', txt: 'born with BLUE eyes', d: true}, {w: 'green', txt: 'even future green,'}, {w: 'copper', txt: 'yellow or copper eyes'}],
	},
	// 21
	{
		gatos: [filhote(340, {pel: 'cinza', muda: [{w: 'six', corOlho: '#7BC67E'}]}), filhote(720, {pel: 'preto', muda: [{w: 'eight', corOlho: '#F2C94C'}]})],
		cards: [{w: 'color', txt: 'real eye color appears'}, {w: 'six', txt: 'at 6-8 weeks', d: true}, {w: 'pigment', txt: 'as pigment builds up'}],
	},
	// 22
	{
		gatos: [filhote(480, {olhos: 'arregalados'})],
		cards: [{w: 'blurry', txt: 'the world is blurry'}, {w: 'fuzzy', txt: 'fuzzy vision'}, {w: 'clearly', txt: 'clear in a few weeks', d: true}],
		icones: [{tipo: 'olho', x: 830, y: 560, s: 0.7, w: 'vision', cor: AZUL}],
	},
	// 23
	{
		gatos: [filhote(480, {orelhasDobradas: true, olhos: 'arregalados'})],
		cards: [{w: 'ear', txt: 'ears open too'}, {w: 'hear', txt: 'mom, siblings...'}, {w: 'noise', txt: '...every little noise!', d: true}],
		icones: [{tipo: 'som', x: 700, y: 560, w: 'hear'}, {tipo: 'interrogacao', x: 260, y: 480, w: 'noise', s: 0.7}],
	},
	// 24
	{
		gatos: [filhote(480, {orelhasDobradas: true, muda: [{w: 'three', orelhasDobradas: false}]})],
		cards: [{w: 'folded', txt: 'small, folded ears'}, {w: 'seal', txt: 'like a little seal'}, {w: 'three', txt: 'stand up at ~3 weeks', d: true}],
		icones: [{tipo: 'brilho', x: 760, y: 470, s: 0.7, w: 'stand'}],
	},
	// 25
	{
		gatos: [filhote(480, {boca: 'aberta'})],
		cards: [{w: 'talkative', txt: 'more talkative now'}, {w: 'squeaks', txt: 'squeaks & mews'}, {w: 'hungry', txt: "cold? hungry? lost?", d: true}],
		icones: [{tipo: 'balao', x: 800, y: 520, s: 0.8, w: 'squeaks', txt: 'mew!'}],
	},
	// 26 — CAP 4
	{
		abre: true,
		gatos: [filhote(520, {cambaleia: true})],
		cards: [{w: 'three', txt: '~3 weeks old'}, {w: 'four', txt: 'up on 4 little legs!', d: true}],
		icones: [{tipo: 'pegadas', x: 720, y: 960, s: 0.5}],
	},
	// 27
	{
		gatos: [filhote(520, {cambaleia: true, olhos: 'arregalados', muda: [{w: 'again', olhos: 'feliz'}]})],
		cards: [{w: 'wobbly', txt: 'wobble...'}, {w: 'tips', txt: 'tip over...'}, {w: 'plops', txt: 'plop!'}, {w: 'again', txt: 'try again!', d: true}],
	},
	// 28
	{
		gatos: [filhote(480, {boca: 'aberta'})],
		cards: [{w: 'baby', txt: 'first baby teeth'}, {w: 'sharp', txt: 'tiny & sharp'}, {w: 'fingers', txt: 'yes, even for fingers', d: true}],
		icones: [{tipo: 'dente', x: 820, y: 540, s: 0.8, w: 'teeth'}],
	},
	// 29
	{
		gatos: [mamae(380, {olhos: 'feliz'}), filhote(700)],
		cards: [{w: 'cleaning', txt: 'mom did the cleaning'}, {w: 'litter', txt: 'now: the litter box!', d: true}],
		icones: [{tipo: 'caixaAreia', x: 700, y: 960, s: 0.8, w: 'litter'}],
	},
	// 30
	{
		gatos: [filhote(480, {olhos: 'feliz'})],
		cards: [{w: 'teach', txt: 'no teaching needed'}, {w: 'watch', txt: 'they watch mom'}, {w: 'instinct', txt: 'dig & cover = instinct', d: true}],
		icones: [{tipo: 'caixaAreia', x: 480, y: 960, s: 1}],
	},
	// 31
	{
		gatos: [filhote(500, {lambe: true, olhos: 'fechados'})],
		cards: [{w: 'groom', txt: 'first grooming'}, {w: 'clumsy', txt: 'a little clumsy'}, {w: 'starts', txt: 'a lifelong habit starts', d: true}],
		icones: [{tipo: 'gotas', x: 820, y: 500, s: 0.8, w: 'licking'}],
	},
	// 32
	{
		gatos: [{pose: 'pao', x: 320, y: 900, s: 0.65, olhos: 'feliz'}, filhote(720, {rabo: 'alto', muda: [{w: 'snuggle', olhos: 'feliz'}]})],
		cards: [{w: 'explore', txt: 'leaving the nest to explore'}, {w: 'steps', txt: 'a few steps more...'}, {w: 'snuggle', txt: '...then a snuggle!', d: true}],
		icones: [{tipo: 'pegadas', x: 470, y: 980, s: 0.4, w: 'explore'}, {tipo: 'coracao', x: 520, y: 600, s: 0.8, w: 'snuggle'}],
	},
	// 33
	{
		gatos: [filhote(480)],
		cards: [{w: 'smell', txt: 'strong smell from birth'}, {w: 'nest', txt: 'knows the nest,'}, {w: 'scent', txt: 'family by scent alone', d: true}],
		icones: [{tipo: 'nariz', x: 820, y: 560, s: 0.8, w: 'smell'}],
	},
	// 34 — CAP 5
	{
		abre: true,
		gatos: [filhote(340, {pel: 'cinza', olhos: 'feliz'}), filhote(720, {rabo: 'alto'})],
		cards: [{w: 'four', txt: 'from ~4 weeks'}, {w: 'best', txt: 'the best thing ever:'}, {w: 'Play', txt: 'PLAY!', d: true}],
		icones: [{tipo: 'novelo', x: 530, y: 940, s: 0.6, w: 'Play'}],
	},
	// 35
	{
		gatos: [{pose: 'pulo', x: 320, y: 900, s: 0.72, corOlho: AZUL, pel: 'cinza'}, {pose: 'pulo', x: 740, y: 900, s: 0.72, corOlho: AZUL, virado: true}],
		cards: [{w: 'pounce', txt: 'pounce! wrestle!'}, {w: 'sideways', txt: 'the sideways hop'}, {w: 'training', txt: 'silly... but serious training', d: true}],
	},
	// 36
	{
		gatos: [filhote(480, {olhos: 'arregalados'})],
		cards: [{w: 'hunting', txt: 'every move = a hunt move'}, {w: 'Stalking', txt: 'stalk, ambush, grab'}, {w: 'school', txt: 'play = hunting school', d: true}],
		icones: [{tipo: 'rato', x: 820, y: 920, s: 0.8, w: 'grabbing'}],
	},
	// 37
	{
		gatos: [filhote(330, {pel: 'cinza', boca: 'aberta', muda: [{w: 'gentle', boca: 'w', olhos: 'feliz'}]}), filhote(720, {olhos: 'arregalados'})],
		cards: [{w: 'manners', txt: 'play teaches manners'}, {w: 'squeals', txt: 'too hard? "OW!"'}, {w: 'gentle', txt: 'lesson: be gentle', d: true}],
		icones: [{tipo: 'balao', x: 780, y: 470, s: 0.6, w: 'squeals', txt: 'OW!'}],
	},
	// 38
	{
		gatos: [filhote(480, {olhos: 'feliz'})],
		cards: [{w: 'inhibition', txt: '"bite inhibition"', d: true}, {w: 'early', txt: 'separated too early?'}, {w: 'hard', txt: 'may bite too hard later'}],
		icones: [{tipo: 'dente', x: 820, y: 560, s: 0.7, w: 'bite'}],
	},
	// 39
	{
		gatos: [{pose: 'barriga', x: 520, y: 880, s: 0.6}],
		cards: [{w: 'landing', txt: 'the famous trick:'}, {w: 'feet', txt: 'landing on the feet'}, {w: 'righting', txt: 'starts at 3-4 weeks', d: true}],
		icones: [{tipo: 'interrogacao', x: 820, y: 480, w: 'feet', s: 0.7}],
	},
	// 40
	{
		gatos: [filhote(520, {olhos: 'feliz'})],
		cards: [{w: 'seven', txt: 'by ~7 weeks'}, {w: 'twist', txt: 'twist & land!'}, {w: 'purrfect', txt: 'practice makes purrfect', d: true}],
		icones: [{tipo: 'check', x: 820, y: 520, w: 'land'}, {tipo: 'brilho', x: 300, y: 480, s: 0.7, w: 'purrfect'}],
	},
	// 41 — CAP 6
	{
		abre: true,
		gatos: [filhote(480, {olhos: 'arregalados'})],
		cards: [{w: 'two', txt: '2 to 7 weeks old'}, {w: 'sponge', txt: 'brain = a sponge!', d: true}],
		icones: [{tipo: 'esponja', x: 820, y: 560, s: 0.8, w: 'sponge'}],
	},
	// 42
	{
		gatos: [filhote(480)],
		cards: [{w: 'socialization', txt: 'the socialization period'}, {w: 'normal', txt: 'what it meets = normal'}, {w: 'safe', txt: 'and safe, for life', d: true}],
		icones: [{tipo: 'brilho', x: 820, y: 520, s: 0.8, w: 'normal'}],
	},
	// 43
	{
		gatos: [filhote(480, {olhos: 'feliz'})],
		cards: [{w: 'eighties', txt: '1980s research'}, {w: 'Karsh', txt: 'Eileen Karsh', d: true}, {w: 'Temple', txt: 'Temple University (USA)'}],
		icones: [{tipo: 'calendario', x: 820, y: 560, s: 0.75, w: 'eighties', txt: '1980s'}],
	},
	// 44
	{
		gatos: [filhote(460, {olhos: 'feliz', cabRot: 15, cabX: 40})],
		cards: [{w: 'gently', txt: 'gently held every day'}, {w: 'friendlier', txt: '= much friendlier cats', d: true}],
		icones: [{tipo: 'mao', x: 760, y: 680, s: 0.8, w: 'held'}, {tipo: 'coracao', x: 280, y: 480, s: 0.8, w: 'friendlier'}],
	},
	// 45
	{
		gatos: [filhote(480, {olhos: 'arregalados', orelhasDobradas: true})],
		cards: [{w: 'humans', txt: 'no humans until later?'}, {w: 'shy', txt: 'often shy or scared', d: true}, {w: 'adults', txt: 'even as adults'}],
		icones: [{tipo: 'gotas', x: 300, y: 520, s: 0.7, w: 'shy'}],
	},
	// 46
	{
		gatos: [filhote(480, {olhos: 'feliz'})],
		cards: [{w: 'minutes', txt: 'just a few minutes a day'}, {w: 'difference', txt: '= a big difference'}, {w: 'several', txt: 'more people = more friends', d: true}],
		icones: [{tipo: 'relogio', x: 820, y: 560, s: 0.7, w: 'minutes', txt: '5m'}],
	},
	// 47
	{
		gatos: [filhote(480)],
		cards: [{w: 'sounds', txt: 'sounds, pets, car rides, vet'}, {w: 'early', txt: 'met early & calmly'}, {w: 'fear', txt: '= less fear later', d: true}],
		icones: [{tipo: 'som', x: 700, y: 520, w: 'sounds'}, {tipo: 'check', x: 820, y: 760, w: 'fear'}],
	},
	// 48
	{
		gatos: [filhote(460, {olhos: 'feliz', rabo: 'alto'})],
		cards: [{w: 'foster', txt: 'fostering kittens?'}, {w: 'gently', txt: 'play, talk, new things'}, {w: 'friend', txt: 'shaping a best friend', d: true}],
		icones: [{tipo: 'coracao', x: 780, y: 500, s: 1, w: 'friend'}, {tipo: 'novelo', x: 760, y: 900, s: 0.5, w: 'play'}],
	},
	// 49 — CAP 7
	{
		abre: true,
		gatos: [filhote(480, {olhos: 'arregalados'})],
		cards: [{w: 'four', txt: '~4 weeks:'}, {w: 'curious', txt: "curious about mom's food", d: true}],
		icones: [{tipo: 'tigela', x: 800, y: 920, s: 0.8, w: 'food'}],
	},
	// 50
	{
		gatos: [filhote(480, {olhos: 'feliz'})],
		cards: [{w: 'food', txt: 'more food, less milk'}, {w: 'weaning', txt: '= "weaning"', d: true}, {w: 'eight', txt: 'done by ~8 weeks'}],
		icones: [{tipo: 'tigela', x: 800, y: 920, s: 0.8}],
	},
	// 51
	{
		gatos: [filhote(460, {olhos: 'arregalados'})],
		cards: [{w: "cow's", txt: "no cow's milk!", d: true}, {w: 'digest', txt: 'hard to digest'}, {w: 'tummy', txt: '= upset tummy'}],
		icones: [{tipo: 'leite', x: 800, y: 920, s: 0.9}, {tipo: 'xis', x: 800, y: 760, s: 0.9, w: "cow's"}],
	},
	// 52
	{
		gatos: [mamae(380, {rabo: 'alto'}), filhote(700, {olhos: 'arregalados'})],
		cards: [{w: 'hunting', txt: "mom's hunting lessons"}, {w: 'sniff', txt: '1. sniff the prey'}, {w: 'practice', txt: '2. practice on it', d: true}],
		icones: [{tipo: 'rato', x: 560, y: 930, s: 0.6, w: 'prey'}],
	},
	// 53
	{
		gatos: [filhote(460, {y: 830})],
		cards: [{w: 'eight', txt: '8 weeks old:'}, {w: 'kilogram', txt: '~1 kg (2 lb)'}, {w: 'Ten', txt: '10x birth weight!', d: true}],
		icones: [{tipo: 'balanca', x: 460, y: 900, s: 1.3, txt: '1 kg'}],
	},
	// 54
	{
		gatos: [filhote(460, {olhos: 'feliz'})],
		cards: [{w: 'vet', txt: 'first vet visit'}, {w: 'vaccines', txt: 'vaccines at 6-8 weeks', d: true}, {w: 'boosters', txt: '+ boosters later'}],
		icones: [{tipo: 'vacina', x: 800, y: 560, s: 0.8, w: 'vaccines'}],
	},
	// 55
	{
		gatos: [mamae(330, {olhos: 'feliz'}), filhote(600, {pel: 'cinza', s: 0.62}), filhote(830, {s: 0.62})],
		cards: [{w: 'twelve', txt: 'stay with mom until ~12 weeks', d: true}, {w: 'home', txt: 'then: a new home'}],
		icones: [{tipo: 'casa', x: 1700, y: 960, s: 0.6, w: 'home'}],
		colX: 1060,
	},
	// 56
	{
		gatos: [filhote(340, {pel: 'cinza', olhos: 'feliz'}), filhote(720, {olhos: 'feliz'})],
		cards: [{w: 'manners', txt: 'more manners & play'}, {w: 'language', txt: 'more cat language'}, {w: 'confident', txt: 'calmer, confident pets', d: true}],
		icones: [{tipo: 'coracao', x: 530, y: 480, s: 0.9, w: 'confident'}],
	},
	// 57 — CAP 8
	{
		abre: true,
		gatos: [{pose: 'sentado', x: 500, y: 900, s: 1, rabo: 'alto', corOlho: '#7BC67E'}],
		cards: [{w: 'twelve', txt: '3 to 12 months'}, {w: 'teenager', txt: 'a furry teenager!', d: true}],
		icones: [{tipo: 'brilho', x: 820, y: 500, s: 0.8, w: 'teenager'}],
	},
	// 58
	{
		gatos: [{pose: 'sentado', x: 460, y: 900, s: 1, boca: 'aberta', corOlho: '#7BC67E'}],
		cards: [{w: 'baby', txt: 'baby teeth fall out'}, {w: 'twenty', txt: '26 baby teeth'}, {w: 'thirty', txt: '30 adult teeth', d: true}],
		icones: [{tipo: 'dente', x: 800, y: 560, s: 0.8, w: 'adult'}],
	},
	// 59
	{
		gatos: [{pose: 'sentado', x: 460, y: 900, s: 1, olhos: 'feliz', corOlho: '#7BC67E'}],
		cards: [{w: 'tooth', txt: 'a tiny tooth on the floor?'}, {w: 'chew', txt: 'teething = chewing'}, {w: 'toys', txt: 'give safe toys!', d: true}],
		icones: [{tipo: 'cabo', x: 800, y: 900, s: 0.8, w: 'cables'}, {tipo: 'xis', x: 800, y: 860, s: 0.8, w: 'instead'}, {tipo: 'rato', x: 300, y: 950, s: 0.6, w: 'toys'}],
	},
	// 60
	{
		gatos: [{pose: 'pulo', x: 520, y: 900, s: 0.75, corOlho: '#7BC67E'}],
		cards: [{w: 'Energy', txt: 'energy: MAX'}, {w: 'zoomies', txt: 'midnight zoomies'}, {w: 'normal', txt: "it's all normal!", d: true}],
	},
	// 61
	{
		gatos: [{pose: 'pao', x: 520, y: 900, s: 0.75, olhos: 'fechados'}],
		cards: [{w: 'sleep', txt: 'lots of sleep'}, {w: 'twenty', txt: 'up to 20 hours a day', d: true}, {w: 'growth', txt: 'growing while asleep'}],
		icones: [{tipo: 'zzz', x: 450, y: 600}, {tipo: 'relogio', x: 840, y: 560, s: 0.7, w: 'twenty', txt: '20h'}],
	},
	// 62
	{
		gatos: [{pose: 'sentado', x: 460, y: 900, s: 1, corOlho: '#7BC67E', olhos: 'arregalados'}],
		cards: [{w: 'four', txt: 'can have kittens at 4 months!'}, {w: 'spaying', txt: 'spaying & neutering', d: true}],
		icones: [{tipo: 'calendario', x: 800, y: 560, s: 0.75, w: 'four', txt: '4m'}],
	},
	// 63
	{
		gatos: [{pose: 'sentado', x: 460, y: 900, s: 1, corOlho: '#7BC67E', olhos: 'feliz'}],
		cards: [{w: 'vet', txt: 'ask your vet when'}, {w: 'surprise', txt: 'no surprise litters'}, {w: 'protect', txt: 'protects their health', d: true}],
		icones: [{tipo: 'check', x: 820, y: 540, w: 'protect'}],
	},
	// 64
	{
		gatos: [{pose: 'sentado', x: 480, y: 900, s: 1, corOlho: AZUL, muda: [{w: 'color', corOlho: '#7BC67E'}]}],
		cards: [{w: 'six', txt: '~6 months:'}, {w: 'color', txt: 'eye color is final'}, {w: 'size', txt: 'close to adult size', d: true}],
	},
	// 65 — CAP 9
	{
		abre: true,
		gatos: [{pose: 'sentado', x: 460, y: 900, s: 0.95, olhos: 'feliz', corOlho: '#7BC67E'}],
		cards: [{w: 'one', txt: '1 year old'}, {w: 'adult', txt: 'officially an adult!', d: true}],
		icones: [{tipo: 'bolo', x: 820, y: 940, s: 0.8, txt: '1'}, {tipo: 'brilho', x: 260, y: 460, s: 0.7}, {tipo: 'coracao', x: 760, y: 520, s: 0.8, w: 'birthday'}],
	},
	// 66
	{
		barras: {w: 'fifteen', x: 280, y: 400, largura: 1300, itens: [{rotulo: 'cat: 1 year', valor: 0.6, txt: '= human 15', cor: '#FFB3CF'}, {rotulo: 'cat: 2 years', valor: 0.96, txt: '= human 24', cor: '#A7D8FF'}]},
		cards: [],
	},
	// 67
	{
		gatos: [{pose: 'sentado', x: 460, y: 900, s: 0.95, olhos: 'abertos', corOlho: '#7BC67E'}],
		cards: [{w: 'four', txt: 'then +4 human years per year'}, {w: 'ten', txt: 'cat 10 = human mid-50s', d: true}],
		icones: [{tipo: 'calendario', x: 820, y: 560, s: 0.75, w: 'ten', txt: '10'}],
	},
	// 68
	{
		gatos: [{pose: 'sentado', x: 300, y: 900, s: 0.7, corOlho: '#7BC67E'}, {pose: 'sentado', x: 680, y: 900, s: 1.05, pel: 'cinza', corOlho: '#F2C94C', w: 'Maine', rabo: 'alto'}],
		cards: [{w: 'big', txt: 'big breeds take time'}, {w: 'Coon', txt: 'Maine Coon:', d: true}, {w: 'four', txt: 'growing until 3-4 years'}],
	},
	// 69
	{
		gatos: [{pose: 'sentado', x: 460, y: 900, s: 0.9, olhos: 'feliz', corOlho: '#7BC67E'}],
		cards: [{w: 'play', txt: 'play + gentle handling'}, {w: 'food', txt: 'good food + chew toys'}, {w: 'sleep', txt: 'plenty of sleep'}, {w: 'vet', txt: 'regular vet visits', d: true}],
		icones: [{tipo: 'coracao', x: 780, y: 500, s: 0.8, w: 'recipe'}],
	},
	// 70
	{
		gatos: [{...bebe(300, 900, 'laranja', 0.3)}, {pose: 'sentado', x: 680, y: 900, s: 0.95, w: 'hunter', rabo: 'alto', corOlho: '#7BC67E'}],
		cards: [{w: 'potato', txt: 'blind little potato'}, {w: 'hunter', txt: '-> confident hunter'}, {w: 'tired', txt: 'no wonder they nap!', d: true}],
		icones: [{tipo: 'zzz', x: 260, y: 700, w: 'tired'}],
	},
	// 71
	{
		gatos: [{pose: 'sentado', x: 480, y: 900, s: 0.95, olhos: 'abertos', corOlho: '#7BC67E', muda: [{w: 'comments', olhos: 'feliz'}]}],
		cards: [{w: 'subscribe', txt: 'subscribe for more!', d: true}, {w: 'comments', txt: 'how old was your cat'}, {w: 'met', txt: 'when you met?'}],
		icones: [{tipo: 'coracao', x: 800, y: 480, s: 1, w: 'subscribe'}, {tipo: 'coracao', x: 260, y: 560, s: 0.7, w: 'cute'}],
	},
];
