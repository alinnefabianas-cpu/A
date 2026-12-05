import duracoes from './duracoes.json';
import tempos from './palavras.json';

export const FPS = 30;
export const LARGURA = 1920;
export const ALTURA = 1080;

/**
 * Roteiro "How to make your cat happy" (~10 min) (estilo kawaii, em inglês).
 * Cada trecho = um arquivo de voz em public/voz/NN.mp3 + uma cena.
 * `destaque`: palavras que ficam azuis na legenda.
 */
export type Trecho = {texto: string; destaque: string[]; cena: string; cap: number};

export const ROTEIRO: Trecho[] = [
	{cena: 's00', cap: 0, texto: "Is your cat actually happy? Cats are masters at hiding their feelings, so it can be hard to tell.", destaque: ["happy", "masters", "hiding"]},
	{cena: 's01', cap: 0, texto: "But scientists and vets have learned a lot about what cats really need to feel safe, relaxed and content.", destaque: ["scientists", "vets", "content"]},
	{cena: 's02', cap: 0, texto: "Today, we will go through nine science backed secrets to make your cat happier. Most of them are cheap, easy, and fun.", destaque: ["nine", "happier", "cheap", "fun"]},
	{cena: 's03', cap: 1, texto: "Chapter one: what does a happy cat look like? Before we change anything, we need to know the signs.", destaque: ["happy", "signs"]},
	{cena: 's04', cap: 1, texto: "A happy cat walks around with its tail held high. It greets you, rubs against your legs, and slow blinks at you.", destaque: ["tail", "greets", "rubs", "slow"]},
	{cena: 's05', cap: 1, texto: "It sleeps in relaxed positions, sometimes even belly up. It plays, eats well, and keeps its fur clean and shiny.", destaque: ["relaxed", "belly", "plays", "shiny"]},
	{cena: 's06', cap: 1, texto: "Purring, kneading and bringing you toys are also good signs. A content cat is curious, and likes to be wherever you are.", destaque: ["Purring", "kneading", "curious"]},
	{cena: 's07', cap: 1, texto: "An unhappy or stressed cat often hides a lot, over grooms or stops grooming, eats less, or pees outside the litter box.", destaque: ["hides", "grooms", "eats", "litter"]},
	{cena: 's08', cap: 1, texto: "Some stressed cats also get grumpy, swatting or hissing more than usual. And sudden changes can also be a sign of pain, so always check with your vet.", destaque: ["grumpy", "hissing", "pain", "vet"]},
	{cena: 's09', cap: 1, texto: "Vets around the world use five pillars to describe a happy home for cats. Let's go through them, plus a few extra secrets.", destaque: ["five", "pillars", "secrets"]},
	{cena: 's10', cap: 2, texto: "Chapter two: play like a predator. Your cat is a tiny hunter, and play is how it uses all that hunting energy.", destaque: ["predator", "hunter", "energy"]},
	{cena: 's11', cap: 2, texto: "In the wild, a cat makes many short hunts every day. A bored indoor cat has all that energy, and nothing to do with it.", destaque: ["short", "hunts", "bored", "energy"]},
	{cena: 's12', cap: 2, texto: "The best toys move like prey. A wand toy with feathers or a fluffy tail is perfect. Make it hide, dart and flutter, like a mouse or a bird.", destaque: ["prey", "wand", "feathers", "dart"]},
	{cena: 's13', cap: 2, texto: "Try two or three short play sessions a day, around ten to fifteen minutes each. Many cats are most playful at dawn and dusk.", destaque: ["two", "ten", "fifteen", "dusk"]},
	{cena: 's14', cap: 2, texto: "Always let your cat catch the toy at the end. A hunt that never succeeds is frustrating.", destaque: ["catch", "succeeds", "frustrating"]},
	{cena: 's15', cap: 2, texto: "Watch for the wiggle. When your cat crouches and wiggles its bottom, it is about to pounce. That means the game is working.", destaque: ["wiggle", "crouches", "pounce"]},
	{cena: 's16', cap: 2, texto: "That is also why laser pointers can be tricky. If you use one, finish by letting your cat pounce on a real toy or a treat.", destaque: ["laser", "pounce", "real", "treat"]},
	{cena: 's17', cap: 2, texto: "And rotate the toys. Put some away for a week, then bring them back. To your cat, an old toy suddenly feels brand new.", destaque: ["rotate", "week", "brand"]},
	{cena: 's18', cap: 2, texto: "After play, offer a small meal. Hunt, eat, groom, sleep. It is the natural rhythm that makes cats feel calm and satisfied.", destaque: ["meal", "Hunt", "eat", "sleep", "satisfied"]},
	{cena: 's19', cap: 3, texto: "Chapter three: think vertical. Cats don't just live on the floor. They live in three dimensions.", destaque: ["vertical", "floor", "three"]},
	{cena: 's20', cap: 3, texto: "In nature, a high spot is safe. From up there, a cat can watch everything, and nothing can sneak up on it.", destaque: ["high", "safe", "watch", "sneak"]},
	{cena: 's21', cap: 3, texto: "Cat trees, wall shelves and window perches give your cat more territory, without needing a bigger home.", destaque: ["trees", "shelves", "perches", "territory"]},
	{cena: 's22', cap: 3, texto: "No space for a cat tree? Even clearing the top of a bookshelf or a dresser gives your cat a brand new lookout.", destaque: ["space", "bookshelf", "lookout"]},
	{cena: 's23', cap: 3, texto: "Vertical space is especially important with more than one cat. The cat on top and the cat below can share a room without a fight.", destaque: ["more", "top", "below", "fight"]},
	{cena: 's24', cap: 3, texto: "And cats also need hiding places. A simple cardboard box can lower stress, especially in a new home or during a noisy party.", destaque: ["hiding", "cardboard", "stress", "party"]},
	{cena: 's25', cap: 3, texto: "Never pull a cat out of its hiding spot. Knowing it has a safe place to escape to makes a cat much more confident.", destaque: ["Never", "escape", "confident"]},
	{cena: 's26', cap: 4, texto: "Chapter four: the resources. Food, water, litter boxes, scratching posts and beds are what vets call key resources.", destaque: ["resources", "Food", "water", "litter"]},
	{cena: 's27', cap: 4, texto: "Cats like these things to be separate. In the wild, they would never drink right next to their food, or eat next to their toilet.", destaque: ["separate", "drink", "toilet"]},
	{cena: 's28', cap: 4, texto: "So keep the water bowl away from the food bowl. Many cats drink more from a wide bowl or a water fountain.", destaque: ["water", "away", "wide", "fountain"]},
	{cena: 's29', cap: 4, texto: "Some cats dislike deep, narrow bowls, because their whiskers keep touching the sides. A wide, shallow dish can make mealtime more comfortable.", destaque: ["deep", "whiskers", "shallow"]},
	{cena: 's30', cap: 4, texto: "For litter boxes, the golden rule is one box per cat, plus one extra. So two cats need three boxes.", destaque: ["golden", "one", "extra", "three"]},
	{cena: 's31', cap: 4, texto: "Put them in quiet places, not next to a noisy washing machine. And scoop them every day. Cats are very picky about clean toilets.", destaque: ["quiet", "noisy", "scoop", "picky"]},
	{cena: 's32', cap: 4, texto: "Change all the litter regularly too, and wash the box with mild soap. Avoid strong cleaning products that leave a smell behind.", destaque: ["Change", "soap", "smell"]},
	{cena: 's33', cap: 4, texto: "Most cats prefer large, uncovered boxes with soft, unscented, clumping litter. Strong perfumes may smell nice to us, but not to a cat's sensitive nose.", destaque: ["large", "uncovered", "unscented", "nose"]},
	{cena: 's34', cap: 4, texto: "In multi cat homes, spread the resources around the house, so no cat can guard them all and block the others.", destaque: ["spread", "guard", "block"]},
	{cena: 's35', cap: 5, texto: "Chapter five: let them scratch. Scratching is not bad behavior. It is a normal, healthy cat need.", destaque: ["scratch", "normal", "healthy"]},
	{cena: 's36', cap: 5, texto: "Scratching keeps claws in good shape, stretches the whole body, and leaves scent marks from glands in the paws.", destaque: ["claws", "stretches", "scent", "paws"]},
	{cena: 's37', cap: 5, texto: "A good scratching post is tall enough for a full stretch, and heavy enough not to wobble. If it wobbles, your cat will choose the sofa instead.", destaque: ["tall", "heavy", "wobble", "sofa"]},
	{cena: 's38', cap: 5, texto: "Some cats love vertical posts, others prefer flat cardboard scratchers. Offer both, and see what your cat likes best.", destaque: ["vertical", "flat", "cardboard", "both"]},
	{cena: 's39', cap: 5, texto: "Put scratchers near sleeping spots and near the front door. Cats love to scratch right after waking up, and to mark important places.", destaque: ["sleeping", "door", "waking", "mark"]},
	{cena: 's40', cap: 5, texto: "When your cat uses the post, reward it with praise or a treat. A little catnip or silver vine on the post can help too.", destaque: ["reward", "treat", "catnip", "silver"]},
	{cena: 's41', cap: 6, texto: "Chapter six: make food a hunt. Cats in the wild work for every meal. Eating from a full bowl is easy, but a little boring.", destaque: ["hunt", "work", "boring"]},
	{cena: 's42', cap: 6, texto: "Food puzzles and treat balls make your cat paw, push and think to get the food out. It is like a mini hunt in your living room.", destaque: ["puzzles", "balls", "think", "mini"]},
	{cena: 's43', cap: 6, texto: "Studies on puzzle feeders found they can help cats stay active, lose extra weight, and even feel less stressed.", destaque: ["active", "weight", "stressed"]},
	{cena: 's44', cap: 6, texto: "You can make one for free. Put some dry food in an egg carton or a toilet paper roll with holes, and let your cat figure it out.", destaque: ["free", "egg", "carton", "figure"]},
	{cena: 's45', cap: 6, texto: "Start with an easy puzzle, so your cat succeeds quickly. If it gets frustrated, it may simply give up on the game.", destaque: ["easy", "succeeds", "frustrated"]},
	{cena: 's46', cap: 6, texto: "You can also hide small portions around the house, so your cat can go on a little treasure hunt.", destaque: ["hide", "portions", "treasure"]},
	{cena: 's47', cap: 6, texto: "Cats naturally eat many small meals a day. Splitting food into smaller portions is closer to how they would eat in the wild.", destaque: ["many", "small", "Splitting", "wild"]},
	{cena: 's48', cap: 7, texto: "Chapter seven: feed the senses. A cat's world is full of smells, sounds and movement. Indoor life can feel a little gray.", destaque: ["senses", "smells", "sounds", "gray"]},
	{cena: 's49', cap: 7, texto: "A window perch is like a television for cats. Add a bird feeder outside, and you have the best show in town.", destaque: ["window", "television", "bird", "show"]},
	{cena: 's50', cap: 7, texto: "Many cats also enjoy videos of birds, fish and mice on a screen. Some even try to catch them behind the TV.", destaque: ["videos", "birds", "catch"]},
	{cena: 's51', cap: 7, texto: "Some studies even found that cats respond to music made especially for them, with purring rhythms and sounds in their own vocal range.", destaque: ["music", "purring", "vocal"]},
	{cena: 's52', cap: 7, texto: "Smell is a cat's superpower. Cat grass, catnip, silver vine, or even a new cardboard box can be exciting to sniff and explore.", destaque: ["superpower", "grass", "catnip", "sniff"]},
	{cena: 's53', cap: 7, texto: "Respect their sense of smell, too. Don't wash every blanket at once, because your cat's familiar scent makes the home feel safe.", destaque: ["Respect", "blanket", "scent", "safe"]},
	{cena: 's54', cap: 7, texto: "Some cats enjoy safe outdoor time, in a cat proof enclosure, often called a catio, or on a walk with a harness.", destaque: ["outdoor", "catio", "harness"]},
	{cena: 's55', cap: 7, texto: "Harness training takes patience. Let your cat wear it indoors for short times with treats, before going outside.", destaque: ["patience", "indoors", "treats"]},
	{cena: 's56', cap: 8, texto: "Chapter eight: the right kind of love. Cats are social, but they like attention on their own terms.", destaque: ["love", "social", "terms"]},
	{cena: 's57', cap: 8, texto: "In a 2017 study at Oregon State University, most cats chose time with a person over food, toys or interesting smells.", destaque: ["2017", "Oregon", "person", "food"]},
	{cena: 's58', cap: 8, texto: "So your attention really matters. But how you touch your cat matters too.", destaque: ["attention", "matters", "touch"]},
	{cena: 's59', cap: 8, texto: "Most cats love being stroked on the cheeks, chin and around the ears, where their scent glands are.", destaque: ["cheeks", "chin", "ears", "glands"]},
	{cena: 's60', cap: 8, texto: "Many cats dislike being touched on the belly, the tail and the base of the tail. Petting there can quickly end with a bite.", destaque: ["belly", "tail", "bite"]},
	{cena: 's61', cap: 8, texto: "Researchers in England suggest a simple rule called CAT. C is for choice: let the cat decide if it wants to be touched.", destaque: ["England", "CAT", "choice", "decide"]},
	{cena: 's62', cap: 8, texto: "A is for attention: watch its body language. T is for touch: stick to the cheeks, chin and ears, and keep sessions short.", destaque: ["attention", "body", "touch", "short"]},
	{cena: 's63', cap: 8, texto: "Try the pause test. Stop petting for a moment. If your cat pushes its head into your hand, it wants more. If it walks away, that's okay too.", destaque: ["pause", "pushes", "more", "okay"]},
	{cena: 's64', cap: 8, texto: "Cats also love routine. Feeding, playing and cuddling at about the same times every day helps them feel safe and in control.", destaque: ["routine", "same", "safe", "control"]},
	{cena: 's65', cap: 9, texto: "Chapter nine: health is happiness. A cat in pain cannot be happy, and cats are experts at hiding pain.", destaque: ["health", "pain", "hiding"]},
	{cena: 's66', cap: 9, texto: "Visit the vet at least once a year, and more often for senior cats. Many problems are easier to treat when they are caught early.", destaque: ["vet", "once", "senior", "early"]},
	{cena: 's67', cap: 9, texto: "Watch for quiet signs: sleeping more, hiding, not jumping as high, changes in appetite, or a messy, greasy coat.", destaque: ["quiet", "jumping", "appetite", "coat"]},
	{cena: 's68', cap: 9, texto: "Keep your cat at a healthy weight. Extra weight can lead to diabetes and sore joints, and makes it harder to play and groom.", destaque: ["healthy", "weight", "diabetes", "joints"]},
	{cena: 's69', cap: 9, texto: "Brush your cat gently, especially long haired cats and older cats. Many cats enjoy it, and it reduces hairballs.", destaque: ["Brush", "long", "enjoy", "hairballs"]},
	{cena: 's70', cap: 9, texto: "Trim the nails if needed, check ears and teeth, and keep vaccines and parasite protection up to date.", destaque: ["nails", "teeth", "vaccines", "parasite"]},
	{cena: 's71', cap: 9, texto: "So, the recap. Play like a predator, add vertical space and hiding spots, keep resources separate and clean, and give them things to scratch.", destaque: ["Play", "vertical", "separate", "scratch"]},
	{cena: 's72', cap: 9, texto: "Turn food into a hunt, feed the senses, give love on their terms, and keep them healthy. That's the recipe for a happy cat.", destaque: ["hunt", "senses", "love", "healthy", "happy"]},
	{cena: 's73', cap: 9, texto: "What does your cat love the most? Tell me in the comments, and subscribe for more cute cat science.", destaque: ["love", "comments", "subscribe"]},
];

// ---------- tempo ----------
const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]/g, '');
const PAUSA = 0.6; // respiro entre trechos (s)
const MEDIDAS = duracoes as Record<string, number>;
/** Tempo real de cada palavra (s), vindo do sintetizador de voz. */
const TEMPOS = tempos as Record<string, {t: string; ini: number; fim: number}[]>;

/** Duração estimada da fala quando o MP3 ainda não foi medido (~2,6 palavras/s). */
const estimar = (t: string) => t.split(/\s+/).length / 2.6 + 0.3;

export type Palavra = {txt: string; ini: number; fim: number};
export type Bloco = Trecho & {
	n: number;
	arquivo: string;
	temVoz: boolean;
	inicio: number; // frame global
	fala: number; // frames de fala
	total: number; // frames da cena (fala + pausa)
	palavras: Palavra[];
};

/** Divide a fala entre as palavras pelo tamanho (pontuação ganha pausa). */
/** Casa as palavras do texto com os tempos reais da voz, letra por letra
 *  (funciona mesmo quando a voz junta várias palavras num só trecho, como "In 2007"). */
const alinhar = (texto: string, ts: {t: string; ini: number; fim: number}[]): Palavra[] | null => {
	// cada letra normalizada da voz ganha um tempo (interpolado dentro do trecho)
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

let cursor = Math.round(0.4 * FPS);
export const BLOCOS: Bloco[] = ROTEIRO.map((t, n) => {
	const id = String(n).padStart(2, '0');
	const seg = MEDIDAS[id] ?? estimar(t.texto);
	const fala = Math.round(seg * FPS);
	const total = fala + Math.round(PAUSA * FPS);
	const b: Bloco = {...t, n, arquivo: `voz/${id}.mp3`, temVoz: id in MEDIDAS, inicio: cursor, fala, total, palavras: (TEMPOS[id] && alinhar(t.texto, TEMPOS[id])) || distribuir(t.texto, fala)};
	cursor += total;
	return b;
});

export const DURACAO_TOTAL = cursor + Math.round(1.5 * FPS);


/** Frame (relativo à cena) em que a palavra é dita. `n` = ocorrência (0 = primeira). */
export const em = (b: Bloco, palavra: string, n = 0): number => {
	const alvo = norm(palavra);
	const exatas = b.palavras.filter((p) => norm(p.txt) === alvo);
	const achadas = exatas.length ? exatas : b.palavras.filter((p) => norm(p.txt).startsWith(alvo));
	const p = achadas[Math.min(n, achadas.length - 1)];
	if (!p) throw new Error(`Palavra "${palavra}" não está no trecho ${b.n}`);
	return p.ini;
};
