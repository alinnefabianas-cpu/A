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


const AZUL = '#5DADE2';
const bebe = (x: number, y = 900, pel = 'laranja', s = 0.38): G => ({pose: 'pao', x, y, s, pel, olhos: 'fechados', orelhasDobradas: true});
const filhote = (x: number, extra: Partial<G> = {}): G => ({pose: 'sentado', x, y: 900, s: 0.78, filhote: true, corOlho: AZUL, ...extra});
const mamae = (x = 470, extra: Partial<G> = {}): G => ({pose: 'sentado', x, y: 900, s: 1, ...extra});
export const CAPITULOS = ['', 'A tiny tiger', 'The danger list', 'The milk myth', 'The tuna trap', 'Meat & eggs', 'Fruits & veggies', 'Bread, rice & snacks', 'The treat rules', 'Oops, my cat ate something!'];

const gato = (extra: Partial<G> = {}): G => ({pose: 'sentado', x: 420, y: 900, s: 0.95, ...extra});
const ic = (tipo: IconeTipo, w?: string, x = 800, y = 560, s = 1, extra: Partial<Ic> = {}): Ic => ({tipo, w, x, y, s, ...extra});
const nao = (w?: string, x = 800, y = 560): Ic => ({tipo: 'xis', w, x: x + 90, y: y - 90, s: 0.8});
const sim = (w?: string, x = 800, y = 560): Ic => ({tipo: 'check', w, x: x + 100, y: y - 90, s: 0.8});

export const VIS: Vis[] = [
	// 0
	{
		titulo: 'Can Cats Eat That?',
		gatos: [gato({olhos: 'arregalados', corOlho: '#F2C94C'})],
		cards: [{w: 'dinner', txt: 'dinner time...'}, {w: 'eyes', txt: 'big round eyes'}, {w: 'share', txt: 'should you share?', d: true}],
		icones: [ic('frango', 'dinner', 800, 620, 0.9), ic('interrogacao', 'share', 640, 380, 0.8)],
	},
	// 1
	{
		gatos: [gato({olhos: 'feliz'})],
		cards: [{w: 'fine', txt: 'some: fine', cor: '#3BB273'}, {w: 'useless', txt: 'some: useless', cor: '#9AA6B2'}, {w: 'dangerous', txt: 'a few: DANGEROUS', d: true, cor: '#FF5A5A'}],
		icones: [ic('perigo', 'dangerous', 800, 580, 0.8)],
	},
	// 2
	{
		gatos: [gato({rabo: 'alto'})],
		cards: [{w: 'common', txt: 'the most common foods'}, {w: 'safe', txt: 'which are safe'}, {w: 'never', txt: 'which to NEVER share', d: true}],
		icones: [ic('peixe', 'safe', 800, 520, 0.7), ic('chocolate', 'never', 800, 780, 0.55)],
	},
	// 3 — CAP 1
	{
		abre: true,
		gatos: [gato({pel: 'laranja', rabo: 'alto'})],
		cards: [{w: 'tiger', txt: 'a tiny tiger'}, {w: 'obligate', txt: 'obligate carnivore', d: true}],
		icones: [ic('frango', 'carnivores', 800, 600, 0.9)],
	},
	// 4
	{
		gatos: [gato({olhos: 'feliz'})],
		cards: [{w: 'meat', txt: 'MUST eat meat', d: true}, {w: 'humans', txt: 'dogs & humans: flexible'}, {w: 'cannot', txt: 'cats: not!'}],
		icones: [ic('peixe', 'meat', 800, 520, 0.8), ic('frango', 'meat', 800, 760, 0.7)],
	},
	// 5
	{
		gatos: [gato()],
		cards: [{w: 'nutrients', txt: 'nutrients from animals'}, {w: 'taurine', txt: 'TAURINE', d: true}],
		icones: [ic('brilho', 'taurine', 800, 540, 1)],
	},
	// 6
	{
		gatos: [gato({olhos: 'arregalados'})],
		cards: [{w: 'heart', txt: 'no taurine = heart issues'}, {w: 'blind', txt: '+ blindness'}, {w: 'contains', txt: 'cat food has it', d: true}],
		icones: [ic('coracaoPartido', 'heart', 800, 540, 1), ic('tigela', 'contains', 800, 860, 0.8)],
	},
	// 7
	{
		gatos: [gato({olhos: 'abertos', boca: 'w'})],
		cards: [{w: 'sweetness', txt: "can't taste sweet!", d: true}, {w: 'receptor', txt: 'no working sweet receptor'}, {w: 'nothing', txt: 'cake = boring'}],
		icones: [ic('bolo', 'cake', 800, 760, 0.8, {txt: ''}), ic('interrogacao', 'nothing', 640, 400, 0.7)],
	},
	// 8
	{
		gatos: [gato({rabo: 'alto'})],
		cards: [{w: 'protein', txt: 'needs LOTS of protein', d: true}, {w: 'energy', txt: 'burns protein for energy'}, {w: 'vegan', txt: 'vegan diets: no'}],
		icones: [ic('ovo', 'protein', 800, 560, 0.8)],
	},
	// 9
	{
		gatos: [gato({olhos: 'feliz'})],
		cards: [{w: 'balanced', txt: 'main meal: cat food', d: true}, {w: 'extra', txt: 'human food: tiny extra'}],
		icones: [ic('tigela', 'balanced', 800, 820, 1), ic('coracao', 'extra', 800, 480, 0.7)],
	},
	// 10 — CAP 2
	{
		abre: true,
		gatos: [gato({olhos: 'arregalados', orelhasDobradas: true})],
		cards: [{w: 'never', txt: 'NEVER give these', d: true, cor: '#FF5A5A'}, {w: 'little', txt: 'not even a little'}],
		icones: [ic('perigo', 'danger', 800, 580, 1)],
	},
	// 11
	{
		gatos: [gato({olhos: 'arregalados'})],
		cards: [{w: 'onions', txt: '#1 onions & garlic', d: true, cor: '#FF5A5A'}, {w: 'blood', txt: 'damage red blood cells'}, {w: 'anemia', txt: '-> serious anemia'}],
		icones: [ic('cebola', 'onions', 740, 580, 0.9), ic('alho', 'garlic', 880, 700, 0.7), nao('onions', 760, 580)],
	},
	// 12
	{
		gatos: [gato()],
		cards: [{w: 'chives', txt: 'chives & leeks too'}, {w: 'powder', txt: 'onion/garlic powder'}, {w: 'sauces', txt: 'check soups & sauces!', d: true}],
		icones: [ic('alho', 'powder', 800, 580, 0.9), nao('powder')],
	},
	// 13
	{
		gatos: [gato({olhos: 'arregalados'})],
		cards: [{w: 'chocolate', txt: '#2 chocolate', d: true, cor: '#FF5A5A'}, {w: 'theobromine', txt: 'theobromine + caffeine'}, {w: 'Dark', txt: 'dark = most dangerous'}],
		icones: [ic('chocolate', 'chocolate', 800, 580, 0.9), nao('chocolate')],
	},
	// 14
	{
		gatos: [gato({olhos: 'arregalados', orelhasDobradas: true})],
		cards: [{w: 'vomiting', txt: 'vomiting'}, {w: 'racing', txt: 'racing heart, tremors'}, {w: 'seizures', txt: 'even seizures', d: true}],
		icones: [ic('chocolate', undefined, 800, 580, 0.8), ic('perigo', 'seizures', 600, 380, 0.5)],
	},
	// 15
	{
		barras: {w: 'darker', x: 280, y: 380, largura: 1200, itens: [{rotulo: 'dark / baking', valor: 0.95, txt: 'worst!', cor: '#8E5A3A'}, {rotulo: 'milk chocolate', valor: 0.55, txt: 'bad', cor: '#C98B5A'}, {rotulo: 'white chocolate', valor: 0.15, txt: 'fat & sugar', cor: '#FFF1DC'}]},
	},
	// 16
	{
		gatos: [gato({olhos: 'arregalados'})],
		cards: [{w: 'grapes', txt: '#3 grapes & raisins', d: true, cor: '#FF5A5A'}, {w: 'kidney', txt: 'kidney failure in dogs'}, {w: 'cats', txt: 'keep away from cats too'}],
		icones: [ic('uva', 'grapes', 800, 600, 0.9), nao('grapes')],
	},
	// 17
	{
		gatos: [gato({olhos: 'arregalados'})],
		cards: [{w: 'alcohol', txt: '#4 alcohol & caffeine', d: true, cor: '#FF5A5A'}, {w: 'tiny', txt: 'tiny body...'}, {w: 'sip', txt: 'even a sip is risky'}],
		icones: [ic('taca', 'alcohol', 720, 620, 0.9), ic('cafe', 'caffeine', 900, 680, 0.7), nao('alcohol', 720, 600)],
	},
	// 18
	{
		gatos: [gato({olhos: 'arregalados'})],
		cards: [{w: 'dough', txt: '#5 raw bread dough', d: true, cor: '#FF5A5A'}, {w: 'rising', txt: 'keeps rising inside'}, {w: 'double', txt: '+ makes alcohol'}],
		icones: [ic('massa', 'dough', 800, 600, 0.9), nao('dough')],
	},
	// 19
	{
		gatos: [gato()],
		cards: [{w: 'gum', txt: 'sugar-free gum & candy'}, {w: 'xylitol', txt: 'xylitol: toxic to dogs', d: true}, {w: 'avoided', txt: 'avoid for cats too'}],
		icones: [ic('chiclete', 'gum', 800, 600, 1), nao('xylitol')],
	},
	// 20 — CAP 3
	{
		abre: true,
		gatos: [gato({olhos: 'feliz'})],
		cards: [{w: 'cartoons', txt: 'cartoons: milk = love'}, {w: 'bad', txt: 'real life: bad idea!', d: true}],
		icones: [ic('leite', 'milk', 800, 780, 0.9)],
	},
	// 21
	{
		gatos: [{pose: 'sentado', x: 420, y: 900, s: 0.75, filhote: true, corOlho: '#5DADE2', olhos: 'feliz'}],
		cards: [{w: 'Kittens', txt: "kittens drink mom's milk"}, {w: 'lactase', txt: 'enzyme: LACTASE', d: true}],
		icones: [ic('brilho', 'enzyme', 800, 540, 0.9)],
	},
	// 22
	{
		gatos: [gato({olhos: 'arregalados'})],
		cards: [{w: 'weaning', txt: 'after weaning...'}, {w: 'lactose', txt: 'lactose intolerant', d: true}, {w: 'humans', txt: 'like many humans!'}],
		icones: [ic('leite', 'lactose', 800, 780, 0.9), nao('lactose', 800, 680)],
	},
	// 23
	{
		gatos: [gato({olhos: 'fechados', orelhasDobradas: true})],
		cards: [{w: 'gas', txt: 'gas'}, {w: 'stomach', txt: 'upset stomach'}, {w: 'diarrhea', txt: 'diarrhea', d: true}],
		icones: [ic('leite', undefined, 800, 780, 0.9), ic('gotas', 'gas', 620, 420, 0.8)],
	},
	// 24
	{
		gatos: [gato({olhos: 'feliz'})],
		cards: [{w: 'lactose', txt: 'lactose-free CAT milk', d: true}, {w: 'replacer', txt: 'kittens: milk replacer'}],
		icones: [ic('leite', 'free', 800, 780, 0.9), sim('free', 800, 680)],
	},
	// 25
	{
		gatos: [gato({olhos: 'feliz'})],
		cards: [{w: 'cheese', txt: 'a tiny lick of cheese'}, {w: 'yogurt', txt: 'or plain yogurt'}, {w: 'treat', txt: 'a treat, not a meal', d: true}],
		icones: [ic('queijo', 'cheese', 760, 560, 0.8), ic('iogurte', 'yogurt', 860, 790, 0.7)],
	},
	// 26 — CAP 4
	{
		abre: true,
		gatos: [gato({olhos: 'arregalados', corOlho: '#7BC67E'})],
		cards: [{w: 'crazy', txt: 'cats LOVE tuna'}, {w: 'occasional', txt: 'only an occasional treat', d: true}],
		icones: [ic('atum', 'tuna', 800, 640, 1.1)],
	},
	// 27
	{
		gatos: [gato()],
		cards: [{w: 'complete', txt: 'not a complete diet'}, {w: 'nutrients', txt: 'missing nutrients'}, {w: 'mercury', txt: 'big fish = mercury', d: true}],
		icones: [ic('atum', undefined, 800, 640, 1), nao('complete', 800, 600)],
	},
	// 28
	{
		gatos: [gato({olhos: 'feliz', corOlho: '#7BC67E'})],
		cards: [{w: 'tasty', txt: 'sooo tasty'}, {w: 'refusing', txt: 'refuses normal food'}, {w: 'addicts', txt: 'little tuna addicts!', d: true}],
		icones: [ic('atum', 'tasty', 800, 640, 1), ic('coracao', 'addicts', 640, 400, 0.8)],
	},
	// 29
	{
		gatos: [gato({olhos: 'arregalados'})],
		cards: [{w: 'Raw', txt: 'raw fish?'}, {w: 'enzyme', txt: 'an enzyme destroys...'}, {w: 'thiamine', txt: 'vitamin B1 (thiamine)', d: true}],
		icones: [ic('peixe', 'Raw', 800, 580, 1), nao('Raw')],
	},
	// 30
	{
		gatos: [gato({olhos: 'feliz'})],
		cards: [{w: 'cooked', txt: 'small, cooked fish'}, {w: 'bones', txt: 'no bones, salt or sauce'}, {w: 'Salmon', txt: 'salmon & white fish', d: true}],
		icones: [ic('peixe', 'cooked', 800, 580, 1), sim('cooked')],
	},
	// 31
	{
		gatos: [gato()],
		cards: [{w: 'water', txt: 'tuna in water', d: true}, {w: 'oil', txt: 'not oil or brine'}, {w: 'flavored', txt: 'or tuna cat food'}],
		icones: [ic('atum', 'water', 800, 640, 1), sim('water', 800, 600)],
	},
	// 32 — CAP 5
	{
		abre: true,
		gatos: [gato({olhos: 'feliz', rabo: 'alto'})],
		cards: [{w: 'good', txt: 'good news!'}, {w: 'cooked', txt: 'plain cooked meat', d: true}, {w: 'best', txt: 'one of the best treats'}],
		icones: [ic('frango', 'cooked', 800, 600, 1), sim('best')],
	},
	// 33
	{
		gatos: [gato({olhos: 'feliz', corOlho: '#F2C94C'})],
		cards: [{w: 'chicken', txt: 'chicken & turkey', d: true}, {w: 'seasoning', txt: 'no skin, bones, seasoning'}, {w: 'anything', txt: 'they will do anything!'}],
		icones: [ic('frango', 'chicken', 800, 600, 1), ic('coracao', 'anything', 640, 380, 0.8)],
	},
	// 34
	{
		gatos: [gato()],
		cards: [{w: 'beef', txt: 'beef & lamb: lean only'}, {w: 'Fatty', txt: 'no fatty trimmings', d: true}, {w: 'pancreas', txt: '(stomach & pancreas)'}],
		icones: [ic('bacon', 'Fatty', 800, 600, 1), nao('Fatty')],
	},
	// 35
	{
		gatos: [gato({olhos: 'arregalados'})],
		cards: [{w: 'bones', txt: 'NO cooked bones', d: true, cor: '#FF5A5A'}, {w: 'splinter', txt: 'they splinter'}, {w: 'sharp', txt: 'sharp pieces hurt'}],
		icones: [ic('osso', 'bones', 800, 600, 1), nao('bones')],
	},
	// 36
	{
		gatos: [gato()],
		cards: [{w: 'ham', txt: 'ham, bacon, sausage'}, {w: 'salty', txt: 'salty + fatty'}, {w: 'microscopic', txt: 'skip (or a microscopic taste)', d: true}],
		icones: [ic('bacon', 'bacon', 800, 580, 0.9), ic('sal', 'salty', 920, 760, 0.6)],
	},
	// 37
	{
		gatos: [gato({olhos: 'feliz'})],
		cards: [{w: 'Eggs', txt: 'eggs: great protein'}, {w: 'Scrambled', txt: 'scrambled or boiled', d: true}, {w: 'salmonella', txt: 'never raw (salmonella)'}],
		icones: [ic('ovo', 'Eggs', 800, 600, 1), sim('boiled')],
	},
	// 38
	{
		gatos: [gato()],
		cards: [{w: 'Raw', txt: 'raw meat = bacteria'}, {w: 'sick', txt: 'cats AND people'}, {w: 'vet', txt: 'raw diet? ask your vet', d: true}],
		icones: [ic('telefone', 'vet', 800, 600, 0.8)],
	},
	// 39 — CAP 6
	{
		abre: true,
		gatos: [gato({olhos: 'feliz'})],
		cards: [{w: 'need', txt: "cats don't need them"}, {w: 'safe', txt: 'but some are safe', d: true}],
		icones: [ic('mirtilo', 'safe', 760, 560, 0.7), ic('cenoura', 'safe', 900, 760, 0.6)],
	},
	// 40
	{
		gatos: [gato({olhos: 'feliz'})],
		cards: [{w: 'pumpkin', txt: 'plain cooked pumpkin', d: true}, {w: 'fiber', txt: 'fiber!'}, {w: 'spoonful', txt: 'a spoonful helps tummies'}],
		icones: [ic('abobora', 'pumpkin', 800, 600, 1), sim('pumpkin')],
	},
	// 41
	{
		gatos: [gato()],
		cards: [{w: 'plain', txt: 'PLAIN pumpkin', d: true}, {w: 'pie', txt: 'not pie filling'}, {w: 'spices', txt: '(sugar & spices)'}],
		icones: [ic('abobora', undefined, 800, 600, 0.9)],
	},
	// 42
	{
		gatos: [gato({olhos: 'arregalados', corOlho: '#7BC67E'})],
		cards: [{w: 'melon', txt: 'some cats love melon!'}, {w: 'cantaloupe', txt: 'especially cantaloupe', d: true}, {w: 'amino', txt: 'smells a bit like meat?'}],
		icones: [ic('melao', 'melon', 800, 580, 1), ic('coracao', 'cantaloupe', 640, 400, 0.7)],
	},
	// 43
	{
		gatos: [gato({olhos: 'feliz'})],
		cards: [{w: 'Blueberries', txt: 'blueberries'}, {w: 'watermelon', txt: 'seedless watermelon'}, {w: 'banana', txt: 'banana (tiny!)', d: true}],
		icones: [ic('mirtilo', 'Blueberries', 720, 480, 0.6), ic('melancia', 'watermelon', 900, 560, 0.6), ic('banana', 'banana', 780, 780, 0.6)],
	},
	// 44
	{
		gatos: [gato({olhos: 'abertos'})],
		cards: [{w: 'carrots', txt: 'cooked carrots, peas'}, {w: 'cucumber', txt: 'green beans, cucumber'}, {w: 'crazy', txt: '"are you crazy?"', d: true}],
		icones: [ic('cenoura', 'carrots', 740, 560, 0.7), ic('pepino', 'cucumber', 900, 760, 0.6)],
	},
	// 45
	{
		gatos: [gato({olhos: 'feliz'})],
		cards: [{w: 'sweet', txt: 'cooked sweet potato'}, {w: 'squash', txt: 'or squash'}, {w: 'tiny', txt: 'plain, soft, tiny', d: true}],
		icones: [ic('abobora', 'squash', 800, 600, 0.8)],
	},
	// 46
	{
		gatos: [gato({olhos: 'fechados', orelhasDobradas: true})],
		cards: [{w: 'citrus', txt: 'skip citrus', d: true}, {w: 'smell', txt: 'cats hate the smell'}, {w: 'oils', txt: 'oils upset the stomach'}],
		icones: [ic('limao', 'citrus', 800, 600, 0.9), nao('citrus')],
	},
	// 47
	{
		gatos: [gato()],
		cards: [{w: 'Tomato', txt: 'tomato leaves & stems'}, {w: 'potatoes', txt: 'green potato parts'}, {w: 'harmful', txt: 'can be harmful', d: true}],
		icones: [ic('tomate', 'Tomato', 800, 600, 0.9), nao('harmful')],
	},
	// 48 — CAP 7
	{
		abre: true,
		gatos: [gato({olhos: 'abertos'})],
		cards: [{w: 'beige', txt: 'all the beige foods?', d: true}],
		icones: [ic('pao', 'bread', 740, 560, 0.7), ic('arroz', 'rice', 900, 760, 0.6)],
	},
	// 49
	{
		gatos: [gato({olhos: 'feliz'})],
		cards: [{w: 'rice', txt: 'plain cooked rice: OK'}, {w: 'chicken', txt: '+ chicken for upset tummies'}, {w: 'nutrition', txt: 'but almost no nutrition', d: true}],
		icones: [ic('arroz', 'rice', 800, 620, 1), sim('rice')],
	},
	// 50
	{
		gatos: [gato()],
		cards: [{w: 'bread', txt: 'plain bread: not toxic'}, {w: 'empty', txt: 'just empty calories'}, {w: 'garlic', txt: 'no garlic/raisin bread!', d: true}],
		icones: [ic('pao', 'bread', 800, 600, 1)],
	},
	// 51
	{
		gatos: [gato({olhos: 'arregalados'})],
		cards: [{w: 'Chips', txt: 'chips & crackers'}, {w: 'salt', txt: 'too much salt'}, {w: 'sick', txt: '= very sick cat', d: true}],
		icones: [ic('batatinha', 'Chips', 800, 620, 1), nao('Chips')],
	},
	// 52
	{
		gatos: [gato()],
		cards: [{w: 'Popcorn', txt: 'plain popcorn'}, {w: 'kernels', txt: 'kernels get stuck'}, {w: 'skip', txt: 'better skip it', d: true}],
		icones: [ic('pipoca', 'Popcorn', 800, 620, 0.9)],
	},
	// 53
	{
		gatos: [gato({olhos: 'feliz'})],
		cards: [{w: 'stolen', txt: 'a stolen bite: fine'}, {w: 'taurine', txt: 'not enough taurine', d: true}],
		icones: [ic('racaoCao', 'dog', 800, 760, 1)],
	},
	// 54
	{
		gatos: [gato({olhos: 'arregalados'})],
		cards: [{w: 'only', txt: 'only dog food?'}, {w: 'ill', txt: 'can get seriously ill'}, {w: 'separate', txt: 'keep bowls separate', d: true}],
		icones: [ic('racaoCao', undefined, 760, 760, 0.8), ic('tigela', 'separate', 960, 860, 0.6)],
	},
	// 55
	{
		gatos: [gato({olhos: 'feliz'})],
		cards: [{w: 'grass', txt: 'cats nibbling grass?'}, {w: 'oat', txt: 'wheat or oat "cat grass"'}, {w: 'hairballs', txt: 'safe + helps hairballs', d: true}],
		icones: [ic('grama', 'grass', 800, 820, 1), sim('safe', 800, 700)],
	},
	// 56 — CAP 8
	{
		abre: true,
		gatos: [gato({olhos: 'feliz', rabo: 'alto'})],
		cards: [{w: 'rules', txt: 'how to share', d: true}, {w: 'safely', txt: 'safely'}],
		icones: [ic('coracao', 'safely', 800, 540, 1)],
	},
	// 57
	{
		barras: {w: 'ten', x: 280, y: 400, largura: 1300, itens: [{rotulo: 'cat food', valor: 0.9, txt: '90%', cor: '#A7D8FF'}, {rotulo: 'treats', valor: 0.1, txt: '10% max', cor: '#FFB3CF'}]},
		cards: [],
	},
	// 58
	{
		gatos: [gato()],
		cards: [{w: 'few', txt: 'a few small pieces a day'}, {w: 'fingertip', txt: 'fingertip-sized chicken', d: true}, {w: 'big', txt: '= already a big treat'}],
		icones: [ic('frango', 'fingertip', 800, 600, 0.5)],
	},
	// 59
	{
		gatos: [gato({olhos: 'feliz'})],
		cards: [{w: 'plain', txt: 'rule 2: PLAIN', d: true}, {w: 'spices', txt: 'no salt, butter, spices'}, {w: 'boring', txt: 'boring for us = perfect'}],
		icones: [ic('sal', 'spices', 800, 600, 0.8), nao('spices')],
	},
	// 60
	{
		gatos: [gato()],
		cards: [{w: 'one', txt: 'rule 3: one new food'}, {w: 'tiny', txt: 'a tiny amount'}, {w: 'vomiting', txt: 'watch for 24 hours', d: true}],
		icones: [ic('relogio', 'watch', 800, 600, 0.8, {txt: '24h'})],
	},
	// 61
	{
		gatos: [gato({olhos: 'arregalados', corOlho: '#F2C94C'})],
		cards: [{w: 'table', txt: 'rule 4: not from the table'}, {w: 'bowl', txt: 'use its own bowl', d: true}, {w: 'beggar', txt: 'or meet the pro beggar'}],
		icones: [ic('tigela', 'bowl', 800, 820, 1), ic('balao', 'beggar', 640, 420, 0.6, {txt: 'pls?'})],
	},
	// 62
	{
		gatos: [gato({olhos: 'arregalados'})],
		cards: [{w: 'game', txt: 'make it a game'}, {w: 'puzzle', txt: 'puzzle feeder', d: true}, {w: 'hunt', txt: 'hunt for treats!'}],
		icones: [ic('quebraCabeca', 'puzzle', 800, 820, 1)],
	},
	// 63
	{
		gatos: [gato({olhos: 'feliz'})],
		cards: [{w: 'water', txt: 'rule 5: WATER', d: true}, {w: 'wet', txt: 'wet food + fresh water'}, {w: 'kidneys', txt: 'happy kidneys'}],
		icones: [ic('fonte', 'fountain', 800, 820, 1)],
	},
	// 64
	{
		gatos: [{pose: 'pao', x: 440, y: 900, s: 0.85, olhos: 'feliz'}],
		cards: [{w: 'chubby', txt: 'chubby = cute...'}, {w: 'diabetes', txt: 'but diabetes & joint pain'}, {w: 'healthy', txt: 'healthy weight = love', d: true}],
		icones: [ic('balanca', 'chubby', 800, 860, 0.9, {txt: '!!'})],
	},
	// 65 — CAP 9
	{
		abre: true,
		gatos: [gato({olhos: 'arregalados', orelhasDobradas: true})],
		cards: [{w: 'ate', txt: 'ate something bad?', d: true}],
		icones: [ic('perigo', 'dangerous', 800, 580, 0.9)],
	},
	// 66
	{
		gatos: [gato({olhos: 'arregalados'})],
		cards: [{w: 'wait', txt: "don't wait!", cor: '#FF5A5A'}, {w: 'vet', txt: 'call your vet', d: true}, {w: 'poison', txt: 'or a pet poison helpline'}],
		icones: [ic('telefone', 'vet', 800, 600, 1)],
	},
	// 67
	{
		gatos: [gato()],
		cards: [{w: 'what', txt: 'what?'}, {w: 'much', txt: 'how much?'}, {w: 'when', txt: 'when?'}, {w: 'package', txt: 'keep the package', d: true}],
		icones: [ic('telefone', undefined, 800, 600, 0.9)],
	},
	// 68
	{
		gatos: [gato({olhos: 'arregalados'})],
		cards: [{w: 'vomit', txt: "don't force vomiting", d: true, cor: '#FF5A5A'}, {w: 'worse', txt: 'home remedies = worse'}],
		icones: [nao('vomit', 710, 650)],
	},
	// 69
	{
		gatos: [gato({olhos: 'feliz', rabo: 'alto'})],
		cards: [{w: 'prevention', txt: 'best plan: prevention', d: true}, {w: 'trash', txt: 'cover food, close the trash'}, {w: 'thieves', txt: 'cats = expert thieves'}],
		icones: [ic('lixeira', 'trash', 800, 820, 0.9)],
	},
	// 70
	{
		cards: [
			{w: 'Yes', txt: 'YES: cooked meat & eggs', cor: '#3BB273'},
			{w: 'fish', txt: 'YES: a little fish, pumpkin', cor: '#3BB273'},
			{w: 'No', txt: 'NO: onion, garlic', d: true, cor: '#FF5A5A'},
			{w: 'chocolate', txt: 'NO: chocolate, grapes', d: true, cor: '#FF5A5A'},
			{w: 'alcohol', txt: 'NO: alcohol, raw dough', d: true, cor: '#FF5A5A'},
		],
		gatos: [gato({olhos: 'feliz'})],
		colX: 1000,
	},
	// 71
	{
		gatos: [gato({olhos: 'abertos', muda: [{w: 'safely', olhos: 'feliz'}]})],
		cards: [{w: 'milk', txt: 'milk? only CAT milk', d: true}, {w: 'safely', txt: 'now you can share safely'}],
		icones: [ic('leite', 'milk', 800, 780, 0.8), ic('coracao', 'safely', 640, 400, 0.8)],
	},
	// 72
	{
		gatos: [gato({olhos: 'arregalados', corOlho: '#F2C94C', muda: [{w: 'comments', olhos: 'feliz'}]})],
		cards: [{w: 'beg', txt: 'what does YOUR cat beg for?'}, {w: 'comments', txt: 'tell me in the comments!'}, {w: 'subscribe', txt: 'subscribe!', d: true}],
		icones: [ic('coracao', 'subscribe', 800, 480, 1), ic('frango', 'beg', 800, 760, 0.6)],
	},
];
