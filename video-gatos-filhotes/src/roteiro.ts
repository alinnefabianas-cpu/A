import duracoes from './duracoes.json';
import tempos from './palavras.json';

export const FPS = 30;
export const LARGURA = 1920;
export const ALTURA = 1080;

/**
 * Roteiro "A kitten's first year" (~10 min) (estilo kawaii, em inglês).
 * Cada trecho = um arquivo de voz em public/voz/NN.mp3 + uma cena.
 * `destaque`: palavras que ficam azuis na legenda.
 */
export type Trecho = {texto: string; destaque: string[]; cena: string; cap: number};

export const ROTEIRO: Trecho[] = [
	{cena: 's00', cap: 0, texto: "Every cat you have ever met started out as a tiny, blind, wobbly kitten that could fit in the palm of your hand.", destaque: ["tiny", "blind", "palm"]},
	{cena: 's01', cap: 0, texto: "In just one year, that little potato turns into a fast, clever, fully grown hunter. It is one of the most amazing transformations in the animal world.", destaque: ["one", "year", "hunter", "amazing"]},
	{cena: 's02', cap: 0, texto: "Today, we are going to follow a kitten through its first year, week by week, and see everything that happens along the way.", destaque: ["first", "year", "week"]},
	{cena: 's03', cap: 1, texto: "Chapter one: hello, world! A mother cat is pregnant for about nine weeks, a little over two months.", destaque: ["hello", "nine", "weeks"]},
	{cena: 's04', cap: 1, texto: "Most litters have between three and five kittens, and the average is about four. But some moms have just one, and some have eight or more.", destaque: ["three", "five", "four", "eight"]},
	{cena: 's05', cap: 1, texto: "Before the big day, the mother looks for a quiet, warm and hidden spot, like the back of a closet or a box full of blankets.", destaque: ["quiet", "warm", "hidden"]},
	{cena: 's06', cap: 1, texto: "A newborn kitten weighs only about one hundred grams. That is around three and a half ounces, about the same as a bar of soap.", destaque: ["hundred", "grams", "soap"]},
	{cena: 's07', cap: 1, texto: "Its eyes are sealed shut, and its ear canals are closed. The kitten cannot see, and it can barely hear.", destaque: ["eyes", "sealed", "ear", "barely"]},
	{cena: 's08', cap: 1, texto: "It cannot even keep itself warm. So the mother curls around her babies, and the kittens pile on top of each other to share heat.", destaque: ["warm", "curls", "pile", "heat"]},
	{cena: 's09', cap: 1, texto: "The mother licks each kitten right away. This cleans it, helps it breathe, and starts the bond between them.", destaque: ["licks", "breathe", "bond"]},
	{cena: 's10', cap: 1, texto: "Newborn kittens spend almost all their time sleeping. Even asleep, they twitch and jerk a lot, and scientists think this helps their growing brains learn to control their muscles.", destaque: ["sleeping", "twitch", "muscles"]},
	{cena: 's11', cap: 2, texto: "Chapter two: the milk bar. For the first weeks, a kitten has two jobs. Drink milk, and sleep.", destaque: ["milk", "Drink", "sleep"]},
	{cena: 's12', cap: 2, texto: "Even blind, a kitten can find its mother. It follows her warmth and her smell, wiggling forward on its belly.", destaque: ["blind", "warmth", "smell", "belly"]},
	{cena: 's13', cap: 2, texto: "And here is something cute. Many kittens choose their own favorite nipple, and go back to the same one every single time.", destaque: ["favorite", "same", "every"]},
	{cena: 's14', cap: 2, texto: "Scientists think this stops fights at feeding time. Everyone has a reserved seat at the milk bar.", destaque: ["fights", "reserved", "seat"]},
	{cena: 's15', cap: 2, texto: "While they drink, kittens push their little paws against their mother's belly. This helps the milk flow. It is the origin of kneading, or making biscuits.", destaque: ["paws", "milk", "kneading", "biscuits"]},
	{cena: 's16', cap: 2, texto: "Kittens can also purr when they are only a few days old. The purr tells the mother: I'm here, and I'm okay.", destaque: ["purr", "days", "okay"]},
	{cena: 's17', cap: 2, texto: "The mother purrs back. Her purr is a vibration the kittens can feel, even before they can hear well. It guides them to her.", destaque: ["purrs", "vibration", "guides"]},
	{cena: 's18', cap: 2, texto: "All that milk works fast. Most kittens double their weight in the first week or two.", destaque: ["fast", "double", "weight"]},
	{cena: 's19', cap: 3, texto: "Chapter three: eyes wide open. At around one to two weeks old, the kitten's eyes slowly start to open.", destaque: ["eyes", "open", "two"]},
	{cena: 's20', cap: 3, texto: "And here is a surprise: almost every kitten is born with blue eyes. Even if it will grow up with green, yellow or copper eyes.", destaque: ["blue", "green", "yellow", "copper"]},
	{cena: 's21', cap: 3, texto: "The real eye color only starts to show at around six to eight weeks, as pigment slowly builds up in the eyes.", destaque: ["color", "six", "eight", "pigment"]},
	{cena: 's22', cap: 3, texto: "At first, the world looks blurry. A young kitten's vision is fuzzy, and it takes a few more weeks to see clearly.", destaque: ["blurry", "fuzzy", "clearly"]},
	{cena: 's23', cap: 3, texto: "Around the same time, the ear canals open. Suddenly the kitten can hear its mother, its siblings, and every little noise in the house.", destaque: ["ear", "hear", "noise"]},
	{cena: 's24', cap: 3, texto: "The ears are still small and folded down, like a little seal. They will stand up straight at around three weeks.", destaque: ["folded", "seal", "three"]},
	{cena: 's25', cap: 3, texto: "Kittens also become more talkative now. Tiny squeaks and mews tell their mother when they are cold, hungry, or lost outside the nest.", destaque: ["talkative", "squeaks", "hungry"]},
	{cena: 's26', cap: 4, texto: "Chapter four: first steps. At around three weeks, the kitten finally gets up on its four legs.", destaque: ["steps", "three", "four"]},
	{cena: 's27', cap: 4, texto: "The first steps are very wobbly. The kitten sways, tips over, and plops down on its bottom. Then it tries again.", destaque: ["wobbly", "tips", "plops", "again"]},
	{cena: 's28', cap: 4, texto: "This is also when the first baby teeth appear. Tiny, sharp teeth that will soon be used on everything, including your fingers.", destaque: ["baby", "teeth", "sharp", "fingers"]},
	{cena: 's29', cap: 4, texto: "Until now, the mother has been cleaning up after her kittens. But at three to four weeks, they start to use a litter box.", destaque: ["cleaning", "litter", "box"]},
	{cena: 's30', cap: 4, texto: "Nobody really has to teach them. Kittens watch their mother, and the instinct to dig and cover kicks in by itself.", destaque: ["teach", "watch", "instinct"]},
	{cena: 's31', cap: 4, texto: "The kitten also starts to groom itself, licking its paws and face, a little clumsy at first. Cats spend a big part of their lives grooming, and it all starts here.", destaque: ["groom", "clumsy", "starts"]},
	{cena: 's32', cap: 4, texto: "Step by step, the kitten leaves the nest to explore. A few steps away from mom, then a few more, then back for a quick snuggle.", destaque: ["explore", "steps", "snuggle"]},
	{cena: 's33', cap: 4, texto: "Their sense of smell has been strong since birth. By now they can recognize their own nest, their siblings and their mother by scent alone.", destaque: ["smell", "nest", "scent"]},
	{cena: 's34', cap: 5, texto: "Chapter five: play school. From about four weeks, kittens discover the best thing in the world. Play.", destaque: ["play", "four", "best"]},
	{cena: 's35', cap: 5, texto: "They pounce on each other, wrestle, chase tails, and jump sideways with their backs arched. It looks silly, but it is serious training.", destaque: ["pounce", "wrestle", "sideways", "training"]},
	{cena: 's36', cap: 5, texto: "Every pounce and chase practices a hunting move. Stalking, ambushing, grabbing and biting. Playtime is hunting school.", destaque: ["hunting", "Stalking", "school"]},
	{cena: 's37', cap: 5, texto: "Play also teaches manners. If a kitten bites its sibling too hard, the sibling squeals and stops playing. The biter learns to be gentle.", destaque: ["manners", "squeals", "gentle"]},
	{cena: 's38', cap: 5, texto: "This is called bite inhibition. Kittens taken from their siblings too early often never learn it, and they may bite people too hard later.", destaque: ["bite", "inhibition", "early"]},
	{cena: 's39', cap: 5, texto: "Play school also teaches the famous cat trick: landing on the feet. The righting reflex starts at around three to four weeks.", destaque: ["landing", "feet", "righting"]},
	{cena: 's40', cap: 5, texto: "By about seven weeks, most kittens can twist in the air and land on their paws. Practice makes purrfect.", destaque: ["seven", "twist", "purrfect"]},
	{cena: 's41', cap: 6, texto: "Chapter six: the magic window. Between about two and seven weeks old, a kitten's brain is like a sponge.", destaque: ["magic", "window", "seven", "sponge"]},
	{cena: 's42', cap: 6, texto: "Scientists call this the socialization period. Whatever the kitten meets during these weeks feels normal and safe for the rest of its life.", destaque: ["socialization", "normal", "safe"]},
	{cena: 's43', cap: 6, texto: "In the nineteen eighties, a researcher named Eileen Karsh studied this at Temple University in the United States.", destaque: ["eighties", "Karsh", "Temple"]},
	{cena: 's44', cap: 6, texto: "Kittens that were gently held by people every day during this window grew up much friendlier, and happier to be picked up.", destaque: ["gently", "held", "friendlier"]},
	{cena: 's45', cap: 6, texto: "Kittens that met no humans until later were often shy or scared of people, even as adults.", destaque: ["no", "humans", "shy", "scared"]},
	{cena: 's46', cap: 6, texto: "Just a few minutes of gentle handling a day made a big difference. And kittens handled by several different people were friendly with more people.", destaque: ["minutes", "difference", "several"]},
	{cena: 's47', cap: 6, texto: "The same goes for sounds, other pets, car rides and the vet. A kitten that meets them early, in a calm way, is much less likely to fear them later.", destaque: ["sounds", "pets", "early", "fear"]},
	{cena: 's48', cap: 6, texto: "So if you ever foster or raise kittens, play with them gently, talk to them, and let them meet new things. You are shaping a future best friend.", destaque: ["foster", "gently", "friend"]},
	{cena: 's49', cap: 7, texto: "Chapter seven: growing up and moving out. At around four weeks, kittens get curious about their mother's food.", destaque: ["growing", "four", "curious"]},
	{cena: 's50', cap: 7, texto: "Slowly, they eat more food and drink less milk. This is called weaning, and it is usually finished by about eight weeks.", destaque: ["weaning", "eight"]},
	{cena: 's51', cap: 7, texto: "And no, kittens should not drink cow's milk. Most cats can't digest it well once they grow up, and it can give them an upset tummy.", destaque: ["cow's", "digest", "tummy"]},
	{cena: 's52', cap: 7, texto: "Mother cats also give hunting lessons. In the wild, the mother first brings home prey for the kittens to sniff, and later lets them practice on it.", destaque: ["hunting", "lessons", "practice"]},
	{cena: 's53', cap: 7, texto: "At around eight weeks, a healthy kitten weighs roughly one kilogram, about two pounds. Ten times its birth weight!", destaque: ["eight", "kilogram", "Ten"]},
	{cena: 's54', cap: 7, texto: "This is also the time for the first vet visit and vaccines, usually at around six to eight weeks, with boosters in the following weeks.", destaque: ["vet", "vaccines", "boosters"]},
	{cena: 's55', cap: 7, texto: "Many experts recommend that kittens stay with their mother and siblings until about twelve weeks old, before going to a new home.", destaque: ["twelve", "weeks", "home"]},
	{cena: 's56', cap: 7, texto: "Those extra weeks give them more time to learn manners, play and cat language. And they usually make calmer, more confident pets.", destaque: ["manners", "language", "confident"]},
	{cena: 's57', cap: 8, texto: "Chapter eight: the teenage months. From three to twelve months, your kitten is basically a furry teenager.", destaque: ["teenage", "twelve", "teenager"]},
	{cena: 's58', cap: 8, texto: "Between three and six months, the baby teeth fall out and adult teeth grow in. Kittens have twenty six baby teeth, and adults have thirty.", destaque: ["baby", "adult", "twenty", "thirty"]},
	{cena: 's59', cap: 8, texto: "You might even find a tiny tooth on the floor. Teething kittens love to chew, so give them safe toys instead of your cables and shoes.", destaque: ["tooth", "chew", "toys"]},
	{cena: 's60', cap: 8, texto: "Energy levels go through the roof. Midnight zoomies, climbing the curtains, attacking feet under the blanket. It is all normal.", destaque: ["Energy", "zoomies", "curtains", "normal"]},
	{cena: 's61', cap: 8, texto: "Kittens also need lots of sleep to grow. Young kittens can sleep up to twenty hours a day, and much of their growth happens while they sleep.", destaque: ["sleep", "twenty", "growth"]},
	{cena: 's62', cap: 8, texto: "Surprisingly, some cats can have kittens of their own as early as four months old. That is why vets talk about spaying and neutering early.", destaque: ["four", "months", "spaying", "neutering"]},
	{cena: 's63', cap: 8, texto: "Ask your vet about the right time for your kitten. It prevents surprise litters and can protect your cat from some health problems.", destaque: ["vet", "surprise", "protect"]},
	{cena: 's64', cap: 8, texto: "By about six months, a kitten's eye color is usually settled for good, and many kittens have already reached a big part of their adult size.", destaque: ["six", "color", "size"]},
	{cena: 's65', cap: 9, texto: "Chapter nine: happy first birthday! At one year old, your kitten is officially a young adult cat.", destaque: ["birthday", "one", "adult"]},
	{cena: 's66', cap: 9, texto: "Vets say a one year old cat is roughly like a fifteen year old human. By two years, it is more like a twenty four year old.", destaque: ["fifteen", "two", "twenty"]},
	{cena: 's67', cap: 9, texto: "After that, each cat year counts as about four human years. So a ten year old cat is like a person in their mid fifties.", destaque: ["four", "ten", "fifties"]},
	{cena: 's68', cap: 9, texto: "Some big breeds take their time. A Maine Coon can keep growing until it is three or even four years old.", destaque: ["Maine", "Coon", "four"]},
	{cena: 's69', cap: 9, texto: "If you have a kitten, here is the recipe. Lots of play, gentle handling, good food, safe toys to chew, plenty of sleep, and regular vet visits.", destaque: ["play", "gentle", "food", "sleep", "vet"]},
	{cena: 's70', cap: 9, texto: "From a blind little potato to a confident hunter, all in one year. No wonder kittens are so tired all the time.", destaque: ["potato", "hunter", "tired"]},
	{cena: 's71', cap: 9, texto: "If you enjoyed this journey, subscribe for more cute cat science. And tell me in the comments: how old was your cat when you met?", destaque: ["subscribe", "cute", "comments"]},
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
