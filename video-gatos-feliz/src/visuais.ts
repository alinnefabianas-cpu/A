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


export const CAPITULOS = ['', 'Signs of a happy cat', 'Play like a predator', 'Think vertical', 'The resources', 'Let them scratch', 'Make food a hunt', 'Feed the senses', 'The right kind of love', 'Health is happiness'];

const gato = (extra: Partial<G> = {}): G => ({pose: 'sentado', x: 420, y: 900, s: 0.95, ...extra});
const ic = (tipo: IconeTipo, w?: string, x = 800, y = 560, s = 1, extra: Partial<Ic> = {}): Ic => ({tipo, w, x, y, s, ...extra});
const nao = (w?: string, x = 800, y = 560): Ic => ({tipo: 'xis', w, x: x + 90, y: y - 90, s: 0.8});
const sim = (w?: string, x = 800, y = 560): Ic => ({tipo: 'check', w, x: x + 100, y: y - 90, s: 0.8});

export const VIS: Vis[] = [
	// 0
	{
		titulo: 'How to Make Your Cat Happy',
		gatos: [gato({olhos: 'abertos', corOlho: '#7BC67E'})],
		cards: [{w: 'happy', txt: 'is your cat happy?'}, {w: 'hiding', txt: 'masters of hiding feelings', d: true}],
		icones: [ic('interrogacao', 'happy', 700, 420, 0.9)],
	},
	// 1
	{
		gatos: [gato({olhos: 'feliz'})],
		cards: [{w: 'scientists', txt: 'scientists & vets know'}, {w: 'content', txt: 'safe, relaxed, content', d: true}],
		icones: [ic('brilho', 'content', 780, 500, 0.8), ic('coracao', 'relaxed', 650, 380, 0.7)],
	},
	// 2
	{
		gatos: [gato({rabo: 'alto', olhos: 'feliz'})],
		cards: [{w: 'nine', txt: '9 science-backed secrets', d: true}, {w: 'cheap', txt: 'cheap & easy'}, {w: 'fun', txt: 'and fun!'}],
		icones: [ic('calendario', 'nine', 800, 560, 0.75, {txt: '9'})],
	},
	// 3 — CAP 1
	{
		abre: true,
		gatos: [gato({olhos: 'abertos', pel: 'cinza', corOlho: '#F2C94C'})],
		cards: [{w: 'happy', txt: 'what does happy look like?'}, {w: 'signs', txt: 'learn the signs', d: true}],
		icones: [ic('interrogacao', 'happy', 760, 460, 0.8)],
	},
	// 4
	{
		gatos: [gato({rabo: 'alto', olhos: 'abertos', muda: [{w: 'slow', olhos: 'feliz'}]})],
		cards: [{w: 'tail', txt: 'tail held high'}, {w: 'greets', txt: 'greets you, rubs your legs'}, {w: 'slow', txt: 'slow blinks', d: true}],
		icones: [ic('coracao', 'slow', 700, 430, 0.8)],
	},
	// 5
	{
		gatos: [{pose: 'barriga', x: 450, y: 890, s: 0.85}],
		cards: [{w: 'relaxed', txt: 'relaxed sleep, belly up'}, {w: 'plays', txt: 'plays & eats well'}, {w: 'shiny', txt: 'clean, shiny fur', d: true}],
		icones: [ic('brilho', 'shiny', 800, 480, 0.6)],
	},
	// 6
	{
		gatos: [gato({olhos: 'feliz', amassar: true})],
		cards: [{w: 'Purring', txt: 'purring & kneading'}, {w: 'toys', txt: 'bringing you toys'}, {w: 'curious', txt: 'curious, close to you', d: true}],
		icones: [ic('cobertor', undefined, 420, 920, 1.1), ic('rato', 'toys', 800, 880, 0.7), ic('balao', 'Purring', 750, 480, 0.6, {txt: 'purr'})],
	},
	// 7
	{
		gatos: [gato({olhos: 'arregalados', orelhasDobradas: true, pel: 'preto', corOlho: '#F2C94C'})],
		cards: [{w: 'hides', txt: 'stressed: hides a lot', cor: '#FF5A5A'}, {w: 'grooms', txt: 'over-grooms or stops'}, {w: 'litter', txt: 'eats less, litter accidents', d: true}],
		icones: [ic('gotas', 'stressed', 680, 420, 0.8)],
	},
	// 8
	{
		gatos: [gato({olhos: 'arregalados', pel: 'preto', corOlho: '#F2C94C', boca: 'aberta'})],
		cards: [{w: 'grumpy', txt: 'grumpy, swatting, hissing'}, {w: 'pain', txt: 'sudden change = maybe pain'}, {w: 'vet', txt: 'check with your vet', d: true}],
		icones: [ic('telefone', 'vet', 820, 580, 0.8)],
	},
	// 9
	{
		gatos: [gato({olhos: 'feliz'})],
		cards: [{w: 'five', txt: 'the 5 pillars', d: true}, {w: 'secrets', txt: '+ a few extra secrets'}],
		icones: [ic('casa', 'pillars', 800, 900, 0.9)],
	},
	// 10 — CAP 2
	{
		abre: true,
		gatos: [{pose: 'pulo', x: 450, y: 900, s: 0.8}],
		cards: [{w: 'hunter', txt: 'a tiny hunter'}, {w: 'energy', txt: 'play uses that energy', d: true}],
		icones: [ic('rato', 'hunter', 820, 900, 0.8)],
	},
	// 11
	{
		gatos: [{pose: 'pao', x: 440, y: 900, s: 0.85, olhos: 'abertos'}],
		cards: [{w: 'short', txt: 'wild: many short hunts'}, {w: 'bored', txt: 'indoor: bored...', d: true}, {w: 'energy', txt: 'energy with nowhere to go'}],
		icones: [ic('zzz', 'bored', 380, 600)],
	},
	// 12
	{
		gatos: [gato({olhos: 'arregalados', corOlho: '#7BC67E'})],
		cards: [{w: 'prey', txt: 'toys that move like prey'}, {w: 'wand', txt: 'wand + feathers', d: true}, {w: 'dart', txt: 'hide, dart, flutter!'}],
		icones: [ic('varinha', 'wand', 760, 560, 1.1)],
	},
	// 13
	{
		gatos: [{pose: 'pulo', x: 450, y: 900, s: 0.8, corOlho: '#7BC67E'}],
		cards: [{w: 'two', txt: '2-3 sessions a day'}, {w: 'fifteen', txt: '10-15 minutes each', d: true}, {w: 'dusk', txt: 'best at dawn & dusk'}],
		icones: [ic('relogio', 'fifteen', 820, 520, 0.7, {txt: '15m'})],
	},
	// 14
	{
		gatos: [gato({olhos: 'feliz'})],
		cards: [{w: 'catch', txt: 'let them CATCH it', d: true}, {w: 'frustrating', txt: 'never winning = frustrating'}],
		icones: [ic('rato', 'catch', 800, 880, 0.9), sim('catch', 800, 860)],
	},
	// 15
	{
		gatos: [{pose: 'pulo', x: 450, y: 900, s: 0.8, olhos: 'arregalados'}],
		cards: [{w: 'wiggle', txt: 'the butt wiggle!'}, {w: 'pounce', txt: 'about to pounce', d: true}, {w: 'working', txt: 'the game is working'}],
		icones: [ic('brilho', 'pounce', 800, 520, 0.8)],
	},
	// 16
	{
		gatos: [gato({olhos: 'arregalados'})],
		cards: [{w: 'laser', txt: 'laser pointers: tricky'}, {w: 'real', txt: 'end with a real toy', d: true}, {w: 'treat', txt: 'or a treat'}],
		icones: [ic('laser', 'laser', 820, 700, 1.1)],
	},
	// 17
	{
		gatos: [gato({olhos: 'arregalados', corOlho: '#7BC67E', muda: [{w: 'brand', olhos: 'feliz'}]})],
		cards: [{w: 'rotate', txt: 'rotate the toys'}, {w: 'week', txt: 'hide some for a week'}, {w: 'brand', txt: 'old toy = brand new!', d: true}],
		icones: [ic('novelo', 'rotate', 760, 860, 0.7), ic('rato', 'brand', 900, 880, 0.6), ic('papelao', 'away', 830, 520, 0.6)],
	},
	// 18
	{
		gatos: [gato({olhos: 'feliz'})],
		cards: [{w: 'Hunt', txt: 'hunt -> eat'}, {w: 'groom', txt: '-> groom -> sleep', d: true}, {w: 'satisfied', txt: 'calm & satisfied'}],
		icones: [ic('tigela', 'meal', 800, 880, 0.9), ic('zzz', 'sleep', 640, 420)],
	},
	// 19 — CAP 3
	{
		abre: true,
		gatos: [gato({x: 360, rabo: 'alto'})],
		cards: [{w: 'floor', txt: 'not just the floor'}, {w: 'three', txt: 'cats live in 3D!', d: true}],
		icones: [ic('arvore', 'vertical', 760, 930, 0.9)],
	},
	// 20
	{
		gatos: [{pose: 'pao', x: 760, y: 360, s: 0.5, olhos: 'abertos'}],
		cards: [{w: 'high', txt: 'high = safe'}, {w: 'watch', txt: 'watch everything'}, {w: 'sneak', txt: 'nothing sneaks up', d: true}],
		icones: [ic('arvore', undefined, 700, 930, 1)],
	},
	// 21
	{
		gatos: [gato({x: 330, olhos: 'feliz'})],
		cards: [{w: 'trees', txt: 'cat trees'}, {w: 'shelves', txt: 'wall shelves'}, {w: 'perches', txt: 'window perches'}, {w: 'territory', txt: '= more territory!', d: true}],
		icones: [ic('prateleira', 'shelves', 760, 760, 0.9)],
	},
	// 22
	{
		gatos: [gato({olhos: 'feliz'})],
		cards: [{w: 'space', txt: 'no room for a cat tree?'}, {w: 'bookshelf', txt: 'clear a bookshelf top'}, {w: 'lookout', txt: 'instant lookout!', d: true}],
		icones: [ic('prateleira', 'bookshelf', 800, 760, 0.8)],
	},
	// 23
	{
		gatos: [{pose: 'pao', x: 720, y: 370, s: 0.45, pel: 'cinza', olhos: 'feliz'}, gato({x: 330, olhos: 'abertos'})],
		cards: [{w: 'more', txt: 'more than one cat?'}, {w: 'top', txt: 'one on top, one below'}, {w: 'fight', txt: 'no fight!', d: true}],
		icones: [ic('arvore', undefined, 700, 930, 1)],
	},
	// 24
	{
		gatos: [gato({x: 330, olhos: 'arregalados'})],
		cards: [{w: 'hiding', txt: 'hiding places too'}, {w: 'cardboard', txt: 'a cardboard box', d: true}, {w: 'stress', txt: 'lowers stress'}],
		icones: [ic('caixa', 'cardboard', 780, 900, 1)],
	},
	// 25
	{
		gatos: [gato({x: 330, olhos: 'feliz'})],
		cards: [{w: 'Never', txt: 'never pull them out', cor: '#FF5A5A'}, {w: 'escape', txt: 'a safe escape...'}, {w: 'confident', txt: '= a confident cat', d: true}],
		icones: [ic('caixa', undefined, 780, 900, 1)],
	},
	// 26 — CAP 4
	{
		abre: true,
		gatos: [gato({olhos: 'abertos'})],
		cards: [{w: 'Food', txt: 'food, water, litter'}, {w: 'scratching', txt: 'scratchers, beds'}, {w: 'resources', txt: '= key resources', d: true}],
		icones: [ic('tigela', 'Food', 760, 860, 0.7), ic('fonte', 'water', 900, 700, 0.5)],
	},
	// 27
	{
		gatos: [gato({olhos: 'abertos', pel: 'creme'})],
		cards: [{w: 'separate', txt: 'keep them SEPARATE', d: true}, {w: 'drink', txt: 'no water next to food'}, {w: 'toilet', txt: 'no food next to toilet'}],
		icones: [ic('tigela', 'drink', 740, 880, 0.6), ic('caixaAreia', 'toilet', 900, 900, 0.5)],
	},
	// 28
	{
		gatos: [gato({olhos: 'feliz', pel: 'creme'})],
		cards: [{w: 'away', txt: 'water away from food'}, {w: 'wide', txt: 'wide bowls...'}, {w: 'fountain', txt: '...or a fountain!', d: true}],
		icones: [ic('fonte', 'fountain', 800, 880, 1)],
	},
	// 29
	{
		gatos: [gato({olhos: 'abertos', pel: 'creme'})],
		cards: [{w: 'deep', txt: 'deep, narrow bowls?'}, {w: 'whiskers', txt: 'whiskers touch the sides'}, {w: 'shallow', txt: 'wide & shallow is better', d: true}],
		icones: [ic('tigela', 'shallow', 800, 880, 1), sim('shallow', 800, 860)],
	},
	// 30
	{
		barras: {w: 'golden', x: 280, y: 400, largura: 1300, itens: [{rotulo: '1 cat', valor: 0.4, txt: '2 boxes', cor: '#A7D8FF'}, {rotulo: '2 cats', valor: 0.6, txt: '3 boxes', cor: '#FFB3CF'}, {rotulo: '3 cats', valor: 0.8, txt: '4 boxes', cor: '#FFE45C'}]},
		cards: [],
	},
	// 31
	{
		gatos: [gato({olhos: 'fechados'})],
		cards: [{w: 'quiet', txt: 'quiet places'}, {w: 'noisy', txt: 'not by the washing machine'}, {w: 'scoop', txt: 'scoop every day!', d: true}],
		icones: [ic('caixaAreia', 'quiet', 800, 900, 1)],
	},
	// 32
	{
		gatos: [gato({olhos: 'feliz'})],
		cards: [{w: 'Change', txt: 'change all the litter'}, {w: 'soap', txt: 'wash with mild soap', d: true}, {w: 'smell', txt: 'no strong cleaners'}],
		icones: [ic('caixaAreia', undefined, 800, 900, 1), ic('gotas', 'soap', 800, 700, 0.7)],
	},
	// 33
	{
		gatos: [gato({olhos: 'abertos'})],
		cards: [{w: 'large', txt: 'large & uncovered'}, {w: 'unscented', txt: 'unscented, clumping', d: true}, {w: 'nose', txt: 'sensitive noses!'}],
		icones: [ic('nariz', 'nose', 800, 560, 0.8)],
	},
	// 34
	{
		gatos: [gato({x: 330, olhos: 'abertos'}), gato({x: 640, s: 0.7, pel: 'cinza', olhos: 'feliz'})],
		cards: [{w: 'spread', txt: 'spread resources around'}, {w: 'guard', txt: 'no resource guarding', d: true}],
		colX: 1060,
	},
	// 35 — CAP 5
	{
		abre: true,
		gatos: [gato({x: 360, olhos: 'feliz'})],
		cards: [{w: 'normal', txt: 'scratching = normal'}, {w: 'healthy', txt: 'a healthy need', d: true}],
		icones: [ic('arranhador', 'scratch', 760, 920, 0.9)],
	},
	// 36
	{
		gatos: [gato({x: 360})],
		cards: [{w: 'claws', txt: 'healthy claws'}, {w: 'stretches', txt: 'full-body stretch'}, {w: 'scent', txt: 'scent marks from paws', d: true}],
		icones: [ic('arranhador', undefined, 760, 920, 0.9)],
	},
	// 37
	{
		gatos: [gato({x: 360, olhos: 'abertos'})],
		cards: [{w: 'tall', txt: 'tall enough to stretch'}, {w: 'heavy', txt: 'heavy, no wobble', d: true}, {w: 'sofa', txt: 'or... the sofa wins'}],
		icones: [ic('arranhador', 'tall', 760, 920, 1), sim('heavy', 760, 520)],
	},
	// 38
	{
		gatos: [gato({x: 360, olhos: 'feliz'})],
		cards: [{w: 'vertical', txt: 'vertical posts'}, {w: 'flat', txt: 'flat cardboard'}, {w: 'both', txt: 'offer both!', d: true}],
		icones: [ic('arranhador', 'vertical', 680, 920, 0.7), ic('papelao', 'flat', 900, 920, 0.5)],
	},
	// 39
	{
		gatos: [gato({x: 360, olhos: 'abertos'})],
		cards: [{w: 'sleeping', txt: 'near sleeping spots'}, {w: 'door', txt: 'near the front door'}, {w: 'mark', txt: 'scratch after naps!', d: true}],
		icones: [ic('cama', 'sleeping', 780, 920, 0.6), ic('arranhador', 'door', 900, 920, 0.6)],
	},
	// 40
	{
		gatos: [gato({x: 360, olhos: 'feliz'})],
		cards: [{w: 'reward', txt: 'reward: praise or treat', d: true}, {w: 'catnip', txt: '+ catnip / silver vine'}],
		icones: [ic('arranhador', undefined, 760, 920, 0.9), ic('coracao', 'reward', 640, 420, 0.8)],
	},
	// 41 — CAP 6
	{
		abre: true,
		gatos: [gato({olhos: 'abertos'})],
		cards: [{w: 'work', txt: 'wild cats work for food'}, {w: 'boring', txt: 'a full bowl = boring', d: true}],
		icones: [ic('tigela', 'boring', 800, 880, 1), ic('zzz', 'boring', 820, 680)],
	},
	// 42
	{
		gatos: [gato({olhos: 'arregalados', corOlho: '#7BC67E'})],
		cards: [{w: 'puzzles', txt: 'food puzzles'}, {w: 'balls', txt: 'treat balls'}, {w: 'mini', txt: 'a mini hunt at home!', d: true}],
		icones: [ic('quebraCabeca', 'puzzles', 800, 880, 1)],
	},
	// 43
	{
		gatos: [{pose: 'pulo', x: 450, y: 900, s: 0.8}],
		cards: [{w: 'active', txt: 'more active'}, {w: 'weight', txt: 'can lose extra weight'}, {w: 'stressed', txt: 'less stressed', d: true}],
		icones: [ic('check', 'stressed', 820, 520, 0.9)],
	},
	// 44
	{
		gatos: [gato({olhos: 'feliz'})],
		cards: [{w: 'free', txt: 'DIY for free:', d: true}, {w: 'carton', txt: 'egg carton'}, {w: 'roll', txt: 'toilet roll with holes'}],
		icones: [ic('quebraCabeca', 'carton', 760, 900, 0.8), ic('rolo', 'roll', 900, 640, 0.7)],
	},
	// 45
	{
		gatos: [gato({olhos: 'feliz'})],
		cards: [{w: 'easy', txt: 'start easy'}, {w: 'succeeds', txt: 'quick success'}, {w: 'frustrated', txt: 'no frustration', d: true}],
		icones: [ic('quebraCabeca', undefined, 800, 900, 0.9), sim('succeeds', 800, 860)],
	},
	// 46
	{
		gatos: [gato({olhos: 'arregalados'})],
		cards: [{w: 'hide', txt: 'hide little portions'}, {w: 'treasure', txt: 'a treasure hunt!', d: true}],
		icones: [ic('tigela', 'hide', 760, 900, 0.5), ic('tigela', 'portions', 900, 760, 0.45), ic('brilho', 'treasure', 820, 480, 0.7)],
	},
	// 47
	{
		gatos: [gato({olhos: 'feliz'})],
		cards: [{w: 'many', txt: 'many small meals'}, {w: 'wild', txt: 'like in the wild', d: true}],
		icones: [ic('tigela', 'small', 800, 880, 0.6), ic('relogio', 'day', 800, 560, 0.6, {txt: '4-6x'})],
	},
	// 48 — CAP 7
	{
		abre: true,
		gatos: [gato({olhos: 'abertos', pel: 'tricolor'})],
		cards: [{w: 'smells', txt: 'smells, sounds, movement'}, {w: 'gray', txt: 'indoors can feel gray', d: true}],
		icones: [ic('nariz', 'smells', 760, 520, 0.7), ic('som', 'sounds', 880, 720, 0.8)],
	},
	// 49
	{
		gatos: [{pose: 'pao', x: 420, y: 900, s: 0.8, olhos: 'abertos', pel: 'tricolor'}],
		cards: [{w: 'window', txt: 'window perch = cat TV'}, {w: 'bird', txt: '+ a bird feeder outside', d: true}],
		icones: [ic('janela', 'window', 800, 620, 0.9)],
	},
	// 50
	{
		gatos: [gato({olhos: 'arregalados', pel: 'tricolor'})],
		cards: [{w: 'videos', txt: 'bird & fish videos'}, {w: 'catch', txt: 'some check behind the TV!', d: true}],
		icones: [ic('tv', 'videos', 800, 600, 0.9)],
	},
	// 51
	{
		gatos: [gato({olhos: 'feliz', pel: 'tricolor'})],
		cards: [{w: 'music', txt: 'music made for cats', d: true}, {w: 'purring', txt: 'purring rhythms'}, {w: 'vocal', txt: 'in their vocal range'}],
		icones: [ic('musica', 'music', 800, 560, 1)],
	},
	// 52
	{
		gatos: [gato({olhos: 'feliz', pel: 'tricolor'})],
		cards: [{w: 'superpower', txt: 'smell = superpower'}, {w: 'grass', txt: 'cat grass, catnip'}, {w: 'sniff', txt: 'new box to sniff!', d: true}],
		icones: [ic('grama', 'grass', 760, 900, 0.8), ic('nariz', 'superpower', 860, 520, 0.6)],
	},
	// 53
	{
		gatos: [{pose: 'pao', x: 440, y: 900, s: 0.8, olhos: 'feliz', pel: 'tricolor'}],
		cards: [{w: 'Respect', txt: 'respect their nose'}, {w: 'blanket', txt: "don't wash it all at once"}, {w: 'safe', txt: 'familiar scent = safe', d: true}],
		icones: [ic('cobertor', undefined, 440, 925, 1.2)],
	},
	// 54
	{
		gatos: [gato({olhos: 'feliz', pel: 'tricolor', rabo: 'alto'})],
		cards: [{w: 'outdoor', txt: 'safe outdoor time'}, {w: 'catio', txt: 'a "catio"'}, {w: 'harness', txt: 'or a harness walk', d: true}],
		icones: [ic('peitoral', 'harness', 790, 600, 0.9)],
	},
	// 55
	{
		gatos: [gato({olhos: 'abertos', pel: 'tricolor'})],
		cards: [{w: 'patience', txt: 'harness = patience'}, {w: 'indoors', txt: 'start indoors'}, {w: 'treats', txt: 'short tries + treats', d: true}],
		icones: [ic('peitoral', undefined, 790, 600, 0.8)],
	},
	// 56 — CAP 8
	{
		abre: true,
		gatos: [gato({olhos: 'feliz', cabRot: 12})],
		cards: [{w: 'social', txt: 'cats ARE social'}, {w: 'terms', txt: 'on their own terms', d: true}],
		icones: [ic('coracao', 'social', 720, 440, 0.9)],
	},
	// 57
	{
		barras: {w: 'person', x: 280, y: 380, largura: 1300, itens: [{rotulo: 'people', valor: 0.9, txt: 'winner!', cor: '#FFB3CF'}, {rotulo: 'food', valor: 0.6, txt: '', cor: '#FFE45C'}, {rotulo: 'toys & smells', valor: 0.4, txt: '', cor: '#A7D8FF'}]},
		cards: [],
	},
	// 58
	{
		gatos: [gato({olhos: 'feliz'})],
		cards: [{w: 'attention', txt: 'your attention matters'}, {w: 'touch', txt: 'HOW you touch, too', d: true}],
		icones: [ic('mao', 'touch', 760, 600, 0.8)],
	},
	// 59
	{
		gatos: [gato({olhos: 'feliz', cabRot: 16, cabX: 30})],
		cards: [{w: 'cheeks', txt: 'cheeks', cor: '#3BB273'}, {w: 'chin', txt: 'chin', cor: '#3BB273'}, {w: 'ears', txt: 'around the ears', cor: '#3BB273', d: true}],
		icones: [ic('mao', 'cheeks', 720, 520, 0.7), ic('coracao', 'glands', 300, 420, 0.7)],
	},
	// 60
	{
		gatos: [{pose: 'barriga', x: 450, y: 890, s: 0.85}],
		cards: [{w: 'belly', txt: 'belly', cor: '#FF5A5A'}, {w: 'tail', txt: 'tail & tail base', cor: '#FF5A5A'}, {w: 'bite', txt: 'can end with a bite!', d: true}],
		icones: [nao('belly', 720, 560)],
	},
	// 61
	{
		gatos: [gato({olhos: 'abertos'})],
		cards: [{w: 'CAT', txt: 'the "CAT" rule', d: true}, {w: 'choice', txt: 'C = Choice'}, {w: 'decide', txt: 'the cat decides'}],
		icones: [ic('check', 'decide', 820, 520, 0.8)],
	},
	// 62
	{
		gatos: [gato({olhos: 'feliz', cabRot: 14, cabX: 30})],
		cards: [{w: 'attention', txt: 'A = Attention (body language)'}, {w: 'touch', txt: 'T = Touch (cheeks, chin, ears)'}, {w: 'short', txt: 'keep it short', d: true}],
	},
	// 63
	{
		gatos: [gato({olhos: 'abertos', muda: [{w: 'pushes', olhos: 'feliz', cabRot: 16, cabX: 30}]})],
		cards: [{w: 'pause', txt: 'the pause test'}, {w: 'more', txt: 'head push = more please!', d: true}, {w: 'okay', txt: 'walks away = okay too'}],
		icones: [ic('mao', 'pause', 760, 600, 0.8)],
	},
	// 64
	{
		gatos: [gato({olhos: 'feliz'})],
		cards: [{w: 'routine', txt: 'cats love routine'}, {w: 'same', txt: 'same times each day'}, {w: 'control', txt: 'safe & in control', d: true}],
		icones: [ic('relogio', 'same', 800, 560, 0.7, {txt: '8:00'})],
	},
	// 65 — CAP 9
	{
		abre: true,
		gatos: [gato({olhos: 'fechados', orelhasDobradas: true})],
		cards: [{w: 'pain', txt: 'pain = no happiness'}, {w: 'hiding', txt: 'experts at hiding it', d: true}],
		icones: [ic('termometro', 'pain', 800, 700, 0.6)],
	},
	// 66
	{
		gatos: [gato({olhos: 'feliz'})],
		cards: [{w: 'once', txt: 'vet: at least once a year'}, {w: 'senior', txt: 'seniors: more often'}, {w: 'early', txt: 'catch problems early', d: true}],
		icones: [ic('vacina', 'vet', 800, 560, 0.8)],
	},
	// 67
	{
		gatos: [{pose: 'pao', x: 440, y: 900, s: 0.85, olhos: 'abertos'}],
		cards: [{w: 'quiet', txt: 'watch for quiet signs:'}, {w: 'jumping', txt: 'sleeping more, jumping less'}, {w: 'coat', txt: 'appetite, messy coat', d: true}],
		icones: [ic('interrogacao', 'quiet', 760, 460, 0.7)],
	},
	// 68
	{
		gatos: [{pose: 'pao', x: 440, y: 900, s: 0.9, olhos: 'feliz'}],
		cards: [{w: 'healthy', txt: 'healthy weight', d: true}, {w: 'diabetes', txt: 'extra kg = diabetes, joints'}],
		icones: [ic('balanca', 'weight', 800, 900, 0.9, {txt: 'OK!'})],
	},
	// 69
	{
		gatos: [gato({olhos: 'feliz', pel: 'creme'})],
		cards: [{w: 'Brush', txt: 'gentle brushing'}, {w: 'enjoy', txt: 'many cats love it'}, {w: 'hairballs', txt: 'fewer hairballs', d: true}],
		icones: [ic('escova', 'Brush', 800, 600, 0.9)],
	},
	// 70
	{
		gatos: [gato({olhos: 'abertos', pel: 'creme'})],
		cards: [{w: 'nails', txt: 'nails, ears, teeth'}, {w: 'vaccines', txt: 'vaccines up to date'}, {w: 'parasite', txt: 'parasite protection', d: true}],
		icones: [ic('vacina', 'vaccines', 800, 560, 0.8)],
	},
	// 71
	{
		gatos: [gato({olhos: 'feliz'})],
		cards: [{w: 'Play', txt: '1. play like a predator'}, {w: 'vertical', txt: '2. vertical + hiding'}, {w: 'separate', txt: '3. separate, clean resources'}, {w: 'scratch', txt: '4. things to scratch', d: true}],
		colX: 1000,
	},
	// 72
	{
		gatos: [gato({olhos: 'feliz', rabo: 'alto'})],
		cards: [{w: 'hunt', txt: '5. food = a hunt'}, {w: 'senses', txt: '6. feed the senses'}, {w: 'love', txt: '7. love on their terms'}, {w: 'healthy', txt: '8. keep them healthy', d: true}],
		colX: 1000,
	},
	// 73
	{
		gatos: [gato({olhos: 'abertos', muda: [{w: 'comments', olhos: 'feliz'}]})],
		cards: [{w: 'love', txt: 'what does your cat love most?'}, {w: 'comments', txt: 'tell me in the comments!'}, {w: 'subscribe', txt: 'subscribe!', d: true}],
		icones: [ic('coracao', 'subscribe', 800, 480, 1), ic('varinha', 'love', 780, 780, 0.6)],
	},
];
