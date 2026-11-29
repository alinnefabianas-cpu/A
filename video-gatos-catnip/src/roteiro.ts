import duracoes from './duracoes.json';
import tempos from './palavras.json';

export const FPS = 30;
export const LARGURA = 1920;
export const ALTURA = 1080;

/**
 * Roteiro "Why do cats go crazy for catnip?" (~10 min) (estilo caderno rabiscado, em inglês).
 * Cada trecho = um arquivo de voz em public/voz/NN.mp3 + uma cena.
 * `destaque`: palavras que ficam azuis na legenda.
 */
export type Trecho = {texto: string; destaque: string[]; cena: string; cap: number};

export const ROTEIRO: Trecho[] = [
	{cena: 's00', cap: 0, texto: "Give a cat a pinch of dried leaves, and in a few seconds it is rolling on the floor, drooling, purring and attacking invisible enemies.", destaque: ["leaves", "rolling", "drooling", "invisible"]},
	{cena: 's01', cap: 0, texto: "Then, ten minutes later, it acts like nothing happened. That plant is catnip, and what it does to cats is one of the strangest things in the animal world.", destaque: ["nothing", "catnip", "strangest"]},
	{cena: 's02', cap: 0, texto: "Today we will find out what catnip really does to a cat's brain, why some cats ignore it completely, and the surprising reason cats evolved to love it.", destaque: ["brain", "ignore", "surprising"]},
	{cena: 's03', cap: 1, texto: "Chapter one: what is catnip? Catnip is a plant called Nepeta cataria. It is a member of the mint family, and it grows wild in Europe and Asia.", destaque: ["Nepeta", "mint", "Europe", "Asia"]},
	{cena: 's04', cap: 1, texto: "It looks pretty ordinary. A green stem, soft heart shaped leaves with jagged edges, and small white or purple flowers.", destaque: ["ordinary", "leaves", "flowers"]},
	{cena: 's05', cap: 1, texto: "The magic is hidden in tiny glands on the leaves and stems. They are full of an oil, and the most important chemical in it is called nepetalactone.", destaque: ["glands", "oil", "nepetalactone"]},
	{cena: 's06', cap: 1, texto: "Nepetalactone floats into the air very easily. When a cat sniffs the plant, the molecules go straight up its nose and land on special scent receptors.", destaque: ["air", "sniffs", "receptors"]},
	{cena: 's07', cap: 1, texto: "People have known about this for a very long time. The name catnip, or catmint, has been used for centuries, because cats would roll in gardens wherever it grew.", destaque: ["centuries", "roll", "gardens"]},
	{cena: 's08', cap: 1, texto: "Gardeners even complained that cats crushed their catnip plants flat. There is an old saying: if you set it, the cats will eat it. If you sow it, the cats won't know it.", destaque: ["crushed", "set", "sow"]},
	{cena: 's09', cap: 1, texto: "That saying hides a clue we will come back to later. A damaged plant smells much stronger to a cat than a healthy one.", destaque: ["clue", "damaged", "stronger"]},
	{cena: 's10', cap: 2, texto: "Chapter two: inside the brain. So what happens when the smell reaches the cat? Nepetalactone binds to receptors in the nose, and the signal travels to the brain.", destaque: ["brain", "binds", "signal"]},
	{cena: 's11', cap: 2, texto: "It reaches areas that control emotion and behavior, including the amygdala and the hypothalamus. These parts deal with mood, pleasure and instinct.", destaque: ["emotion", "amygdala", "hypothalamus", "instinct"]},
	{cena: 's12', cap: 2, texto: "In 2021, scientists in Japan measured the blood of cats after they smelled a catnip like chemical. Their levels of beta endorphin went up.", destaque: ["2021", "Japan", "endorphin"]},
	{cena: 's13', cap: 2, texto: "Beta endorphin is one of the body's natural feel good chemicals. It is part of the reward system, the same system that makes us feel good after laughing or exercise.", destaque: ["natural", "reward", "laughing"]},
	{cena: 's14', cap: 2, texto: "So in a way, catnip gives cats a short burst of happiness. It is not a drug in the usual sense. It just switches on something that is already inside the cat.", destaque: ["burst", "happiness", "already"]},
	{cena: 's15', cap: 2, texto: "Scientists sometimes compare the reaction to the behavior of a female cat in heat. The rolling and rubbing look very similar, even in male cats.", destaque: ["compare", "heat", "male"]},
	{cena: 's16', cap: 2, texto: "But the effect does not last long. After about ten minutes, the cat loses interest, and for the next half hour or more, catnip does almost nothing.", destaque: ["ten", "interest", "half"]},
	{cena: 's17', cap: 2, texto: "The brain needs time to reset. So if your cat walks away from the catnip, it is not bored of you. It is just recharging.", destaque: ["reset", "bored", "recharging"]},
	{cena: 's18', cap: 3, texto: "Chapter three: the four stages of a catnip trip. Most cats follow the same pattern, and once you know it, it is fun to watch.", destaque: ["four", "stages", "pattern"]},
	{cena: 's19', cap: 3, texto: "Stage one: the sniff. The cat approaches carefully and sniffs, sometimes with its mouth a little open, as if it is tasting the air.", destaque: ["sniff", "carefully", "tasting"]},
	{cena: 's20', cap: 3, texto: "Stage two: the lick and chew. Many cats lick the leaves or chew them. This breaks the leaves and releases even more nepetalactone.", destaque: ["lick", "chew", "releases"]},
	{cena: 's21', cap: 3, texto: "Stage three: the rub and roll. The cat rubs its cheeks and chin on the catnip, flips onto its back, and rolls around like it is in heaven.", destaque: ["rub", "roll", "cheeks", "heaven"]},
	{cena: 's22', cap: 3, texto: "Some cats also drool, purr loudly, meow, kick with their back legs, or suddenly sprint around the house chasing nothing at all.", destaque: ["drool", "kick", "sprint"]},
	{cena: 's23', cap: 3, texto: "Stage four: the chill. After the excitement, many cats just sit or lie down with a relaxed, sleepy face. It is the calm after the storm.", destaque: ["chill", "relaxed", "storm"]},
	{cena: 's24', cap: 3, texto: "One interesting detail: sniffing catnip usually makes cats active, but eating a lot of it can make them sleepy and mellow instead.", destaque: ["sniffing", "active", "eating", "mellow"]},
	{cena: 's25', cap: 4, texto: "Chapter four: why some cats don't care. If your cat ignores catnip completely, don't worry. Your cat is not broken.", destaque: ["ignores", "broken"]},
	{cena: 's26', cap: 4, texto: "Only about two out of three cats react to catnip. The rest can sniff it all day and feel absolutely nothing.", destaque: ["two", "three", "nothing"]},
	{cena: 's27', cap: 4, texto: "The difference is in their genes. Studies of cat families suggest the catnip response is inherited, passed down from parents to kittens.", destaque: ["genes", "inherited", "parents"]},
	{cena: 's28', cap: 4, texto: "Age matters too. Young kittens usually don't react to catnip at all. The response tends to appear somewhere between three and six months old.", destaque: ["kittens", "three", "six"]},
	{cena: 's29', cap: 4, texto: "Some older cats also become less interested over time. And a cat that is stressed or scared may not react, even if it normally loves catnip.", destaque: ["older", "stressed", "scared"]},
	{cena: 's30', cap: 4, texto: "And here is a fun fact: big cats can react too. Lions, leopards, jaguars and snow leopards have all been seen rolling in catnip, just like house cats.", destaque: ["big", "Lions", "jaguars", "rolling"]},
	{cena: 's31', cap: 4, texto: "Tigers, on the other hand, often seem much less impressed. Even in the wild cat family, everyone has their own taste.", destaque: ["Tigers", "impressed", "taste"]},
	{cena: 's32', cap: 5, texto: "Chapter five: the real reason cats love catnip. For a long time, nobody knew why cats would evolve to react to a plant at all.", destaque: ["reason", "evolve", "plant"]},
	{cena: 's33', cap: 5, texto: "In 2021, the same team in Japan found a very surprising answer. They watched cats rub their faces and heads on leaves from a related plant.", destaque: ["2021", "surprising", "faces"]},
	{cena: 's34', cap: 5, texto: "That rubbing covered the cat's fur in the plant's chemicals. And those chemicals turned out to be a powerful mosquito repellent.", destaque: ["fur", "chemicals", "mosquito", "repellent"]},
	{cena: 's35', cap: 5, texto: "In their tests, cats with the chemicals on their heads were bitten by far fewer mosquitoes than cats without it.", destaque: ["tests", "bitten", "fewer"]},
	{cena: 's36', cap: 5, texto: "Think about it. A wild cat often waits for hours in one spot, hiding and hunting. Its face is the easiest place for mosquitoes to bite.", destaque: ["wild", "hours", "face", "bite"]},
	{cena: 's37', cap: 5, texto: "So a cat that loved rolling in these plants would be bitten less, and catch fewer diseases. Over time, that love was passed on.", destaque: ["bitten", "diseases", "passed"]},
	{cena: 's38', cap: 5, texto: "And remember the old gardener's saying? In 2022, the scientists showed that when cats chew and crush the leaves, the plant releases many times more of these chemicals.", destaque: ["saying", "2022", "crush", "times"]},
	{cena: 's39', cap: 5, texto: "So the crushing, chewing and rolling are not random. Your cat is applying natural bug spray, and the happy feeling is the reward for doing it.", destaque: ["random", "bug", "spray", "reward"]},
	{cena: 's40', cap: 6, texto: "Chapter six: catnip's cousins. Catnip is famous, but it is not the only plant that drives cats wild.", destaque: ["cousins", "famous", "wild"]},
	{cena: 's41', cap: 6, texto: "The star is silver vine, a climbing plant from the mountains of Japan and China. In Japan, it is called matatabi, and it has been used with cats for centuries.", destaque: ["silver", "vine", "matatabi", "centuries"]},
	{cena: 's42', cap: 6, texto: "In a 2017 study, researchers tested over a hundred cats with different plants. About eighty percent of them reacted to silver vine.", destaque: ["2017", "hundred", "eighty", "silver"]},
	{cena: 's43', cap: 6, texto: "That is more than catnip. And many of the cats that ignored catnip still went crazy for silver vine.", destaque: ["more", "ignored", "crazy"]},
	{cena: 's44', cap: 6, texto: "About half of the cats also reacted to Tatarian honeysuckle wood, and a little under half to valerian root, a plant that smells a bit like old socks.", destaque: ["half", "honeysuckle", "valerian", "socks"]},
	{cena: 's45', cap: 6, texto: "Almost every cat in the study reacted to at least one of these plants. So if catnip does nothing for your cat, try a cousin.", destaque: ["every", "least", "cousin"]},
	{cena: 's46', cap: 6, texto: "Silver vine usually comes as dried sticks, powder, or little fruit galls. Cats lick, chew and rub them, and the reaction often lasts a bit longer.", destaque: ["sticks", "powder", "longer"]},
	{cena: 's47', cap: 7, texto: "Chapter seven: is catnip safe? This is the question every owner asks, and the good news is yes, for most cats it is very safe.", destaque: ["safe", "question", "yes"]},
	{cena: 's48', cap: 7, texto: "Catnip is not addictive. Cats don't get hooked, and they don't suffer when it is taken away. The brain simply resets after each session.", destaque: ["addictive", "hooked", "resets"]},
	{cena: 's49', cap: 7, texto: "But too much can cause problems. A cat that eats a big pile of catnip may get an upset stomach, with some vomiting or diarrhea.", destaque: ["much", "upset", "stomach"]},
	{cena: 's50', cap: 7, texto: "A few cats also get overexcited and a bit aggressive during the rolling stage. If your cat starts to swat or bite, give it space and let the effect fade.", destaque: ["overexcited", "aggressive", "space"]},
	{cena: 's51', cap: 7, texto: "In homes with several cats, give each cat its own catnip, a little apart, so nobody fights over the fun.", destaque: ["several", "own", "fights"]},
	{cena: 's52', cap: 7, texto: "Avoid concentrated catnip essential oil. It is much stronger than the dried plant, and it should not be put directly on your cat.", destaque: ["concentrated", "oil", "stronger"]},
	{cena: 's53', cap: 7, texto: "And if your cat is pregnant, sick, or has a health condition, it is always a good idea to ask your vet first.", destaque: ["pregnant", "sick", "vet"]},
	{cena: 's54', cap: 8, texto: "Chapter eight: smart ways to use catnip. Catnip is not just a party trick. Used well, it can actually make your cat's life better.", destaque: ["smart", "party", "better"]},
	{cena: 's55', cap: 8, texto: "Want your cat to use a new scratching post instead of the sofa? Rub a little catnip on the post. It turns the post into the most interesting spot in the house.", destaque: ["scratching", "sofa", "interesting"]},
	{cena: 's56', cap: 8, texto: "Does your cat hate its carrier? Leave the carrier open at home, with a soft blanket and a sprinkle of catnip inside. Vet day will be much easier.", destaque: ["carrier", "blanket", "easier"]},
	{cena: 's57', cap: 8, texto: "Catnip toys are great for lazy or overweight indoor cats. A short catnip play session gets them moving, jumping and chasing.", destaque: ["toys", "overweight", "moving"]},
	{cena: 's58', cap: 8, texto: "But don't offer it every day. If catnip is always around, cats get used to it and the effect gets weaker. Once or twice a week keeps it special.", destaque: ["every", "weaker", "special"]},
	{cena: 's59', cap: 8, texto: "Fresh catnip is the strongest. Dried catnip slowly loses its power, so keep it in a sealed bag, or even in the freezer.", destaque: ["Fresh", "sealed", "freezer"]},
	{cena: 's60', cap: 8, texto: "And you can grow your own. Catnip is easy to plant in a pot by a sunny window. Just be ready for your cat to guard it like treasure.", destaque: ["grow", "pot", "treasure"]},
	{cena: 's61', cap: 9, texto: "Chapter nine: catnip and humans. Here is a twist. Catnip does not make people feel crazy at all. But humans have used it for a long time.", destaque: ["humans", "twist", "crazy"]},
	{cena: 's62', cap: 9, texto: "For centuries, people in Europe made catnip tea. It was used as a mild calming drink, and for colds and upset stomachs. For us, it is basically a gentle herbal tea.", destaque: ["tea", "calming", "herbal"]},
	{cena: 's63', cap: 9, texto: "And the mosquito story works for us too. In 2001, a study at Iowa State University found that nepetalactone repelled mosquitoes about ten times better than the common bug spray DEET, at least in the lab.", destaque: ["2001", "Iowa", "ten", "DEET"]},
	{cena: 's64', cap: 9, texto: "Researchers are still studying catnip compounds as natural insect repellents for people. So the plant your cat rolls in might one day protect you too.", destaque: ["studying", "natural", "protect"]},
	{cena: 's65', cap: 9, texto: "So the next time your cat goes wild over a pinch of leaves, you will know what is happening. A smell, a burst of happiness, and an ancient trick to keep the bugs away.", destaque: ["smell", "happiness", "ancient", "bugs"]},
	{cena: 's66', cap: 9, texto: "Does your cat love catnip, ignore it, or prefer silver vine? Tell me in the comments, and subscribe for more cat science.", destaque: ["catnip", "silver", "comments", "subscribe"]},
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
