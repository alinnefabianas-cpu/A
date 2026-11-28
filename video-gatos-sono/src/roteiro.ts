import duracoes from './duracoes.json';
import tempos from './palavras.json';

export const FPS = 30;
export const LARGURA = 1920;
export const ALTURA = 1080;

/**
 * Roteiro "Why do cats sleep so much?" (~10 min) (estilo caderno rabiscado, em inglês).
 * Cada trecho = um arquivo de voz em public/voz/NN.mp3 + uma cena.
 * `destaque`: palavras que ficam azuis na legenda.
 */
export type Trecho = {texto: string; destaque: string[]; cena: string; cap: number};

export const ROTEIRO: Trecho[] = [
	{cena: 's00', cap: 0, texto: "Your cat sleeps on the couch, on the bed, in a box, on your keyboard. Some days it feels like your cat does nothing but sleep.", destaque: ["sleeps", "box", "keyboard", "nothing"]},
	{cena: 's01', cap: 0, texto: "And it is not your imagination. Cats are some of the sleepiest animals on the planet, and there is a very good reason for it.", destaque: ["imagination", "sleepiest", "reason"]},
	{cena: 's02', cap: 0, texto: "Today we are going to find out why cats sleep so much, what happens in their brain while they sleep, and what their sleeping positions say about them.", destaque: ["why", "brain", "positions"]},
	{cena: 's03', cap: 1, texto: "Chapter one: how much do cats really sleep? The average adult cat sleeps somewhere between twelve and sixteen hours a day.", destaque: ["twelve", "sixteen", "hours"]},
	{cena: 's04', cap: 1, texto: "Kittens sleep even more. A young kitten can sleep up to twenty hours a day, because its body and brain are growing so fast.", destaque: ["Kittens", "twenty", "growing"]},
	{cena: 's05', cap: 1, texto: "Older cats also sleep more, just like older people. A senior cat may spend most of the day napping in its favorite warm spot.", destaque: ["Older", "senior", "napping"]},
	{cena: 's06', cap: 1, texto: "Weather matters too. Many cats sleep even longer on cold, grey or rainy days. Honestly, so would most of us.", destaque: ["Weather", "cold", "rainy"]},
	{cena: 's07', cap: 1, texto: "Do the math and it is surprising. A cat that sleeps fifteen hours a day spends almost two thirds of its life asleep.", destaque: ["math", "fifteen", "two", "thirds"]},
	{cena: 's08', cap: 1, texto: "A twelve year old cat has spent about eight of those years sleeping. That is more than most mammals, and about twice as much as you.", destaque: ["eight", "years", "twice"]},
	{cena: 's09', cap: 1, texto: "But here is the thing: not all of that time is deep sleep. A lot of it is something lighter, a kind of half sleep we will see in a moment.", destaque: ["deep", "lighter", "half"]},
	{cena: 's10', cap: 1, texto: "First, though, the big question. Why would an animal need so much rest? The answer comes from its ancestors.", destaque: ["question", "rest", "ancestors"]},
	{cena: 's11', cap: 2, texto: "Chapter two: built to hunt. Your cat may live on a sofa, but its body is still the body of a small predator.", destaque: ["hunt", "sofa", "predator"]},
	{cena: 's12', cap: 2, texto: "In the wild, a cat survives by catching small animals like mice and birds. And a single mouse is a tiny meal.", destaque: ["wild", "mice", "birds", "tiny"]},
	{cena: 's13', cap: 2, texto: "To get enough energy, a wild cat needs to catch around ten small prey every day. And many of its attempts fail.", destaque: ["energy", "ten", "fail"]},
	{cena: 's14', cap: 2, texto: "Hunting is made of short, explosive moments. The cat waits, stalks, and then sprints and pounces with everything it has.", destaque: ["explosive", "stalks", "sprints", "pounces"]},
	{cena: 's15', cap: 2, texto: "Those bursts burn a lot of energy. So between hunts, the best strategy is to rest, recharge, and save every bit of fuel.", destaque: ["bursts", "rest", "recharge", "fuel"]},
	{cena: 's16', cap: 2, texto: "Big cats do the same thing. Lions can sleep up to twenty hours a day, then wake up for a short and powerful hunt.", destaque: ["Lions", "twenty", "powerful"]},
	{cena: 's17', cap: 2, texto: "Your house cat does not need to hunt for food anymore. But its body never got the message. It still follows the ancient program.", destaque: ["anymore", "message", "ancient"]},
	{cena: 's18', cap: 2, texto: "That is also why play matters. A good play session copies a hunt, and a cat that has hunted, even a toy, sleeps much better.", destaque: ["play", "copies", "toy", "better"]},
	{cena: 's19', cap: 3, texto: "Chapter three: the twilight hunter. Cats are not really nocturnal, and they are not daytime animals either.", destaque: ["twilight", "nocturnal", "daytime"]},
	{cena: 's20', cap: 3, texto: "They are crepuscular. That means they are most active at dawn and at dusk, when the light is low.", destaque: ["crepuscular", "dawn", "dusk"]},
	{cena: 's21', cap: 3, texto: "Why those hours? Because that is when mice and other small prey are moving around, and when bigger predators are less active.", destaque: ["mice", "moving", "predators"]},
	{cena: 's22', cap: 3, texto: "Cat eyes are made for that dim light. They need only about one sixth of the light we need to see.", destaque: ["dim", "sixth"]},
	{cena: 's23', cap: 3, texto: "This is why so many cats go wild at five in the morning, running down the hallway or walking on your face to wake you up.", destaque: ["five", "morning", "hallway", "face"]},
	{cena: 's24', cap: 3, texto: "And it explains the evening zoomies too. That burst of crazy energy after dinner is the twilight hunter waking up.", destaque: ["zoomies", "dinner", "waking"]},
	{cena: 's25', cap: 3, texto: "The good news is that cats are flexible. Many house cats shift their schedule to match their humans, and sleep more at night when we do.", destaque: ["flexible", "schedule", "night"]},
	{cena: 's26', cap: 4, texto: "Chapter four: the real catnap. Most of a cat's sleep is light sleep. About three quarters of it, according to many vets.", destaque: ["catnap", "light", "three", "quarters"]},
	{cena: 's27', cap: 4, texto: "In light sleep, a cat can look completely asleep, but its body is ready. The muscles stay a little tense, and it can jump up in a second.", destaque: ["ready", "tense", "second"]},
	{cena: 's28', cap: 4, texto: "Watch the ears. Even with closed eyes, a dozing cat will often turn an ear toward a sound, like a little radar.", destaque: ["ears", "sound", "radar"]},
	{cena: 's29', cap: 4, texto: "This made sense in the wild. A sleeping cat could be found by a bigger animal, so it sleeps with one ear on duty.", destaque: ["wild", "bigger", "duty"]},
	{cena: 's30', cap: 4, texto: "These light naps usually last from fifteen minutes to half an hour. That is where the word catnap comes from.", destaque: ["fifteen", "half", "catnap"]},
	{cena: 's31', cap: 4, texto: "After that, a cat may drop into deep sleep for a few minutes, then come back to light sleep again, over and over.", destaque: ["deep", "minutes", "over"]},
	{cena: 's32', cap: 4, texto: "So when your cat sleeps fifteen hours, it is really taking lots of short naps, stacked one after another through the day.", destaque: ["short", "naps", "stacked"]},
	{cena: 's33', cap: 4, texto: "Cats can even nap sitting up. The eyes close, the head slowly drops lower and lower, and then it suddenly snaps back up, as if nothing happened.", destaque: ["sitting", "drops", "snaps"]},
	{cena: 's34', cap: 5, texto: "Chapter five: do cats dream? If you have seen your cat twitch its paws or whiskers while sleeping, you have probably wondered.", destaque: ["dream", "twitch", "paws", "whiskers"]},
	{cena: 's35', cap: 5, texto: "During deep sleep, cats go through a stage called rapid eye movement sleep. In humans, this is when most vivid dreams happen.", destaque: ["rapid", "eye", "movement", "dreams"]},
	{cena: 's36', cap: 5, texto: "Under the eyelids, the eyes move quickly. The brain becomes very active, almost as active as when the cat is awake.", destaque: ["eyelids", "quickly", "active", "awake"]},
	{cena: 's37', cap: 5, texto: "But the body is switched off. A part of the brain stem blocks the big muscles, so the sleeper does not act out its dreams.", destaque: ["switched", "stem", "blocks"]},
	{cena: 's38', cap: 5, texto: "In the late nineteen fifties and sixties, a French scientist named Michel Jouvet studied this system in sleeping cats.", destaque: ["fifties", "French", "Jouvet"]},
	{cena: 's39', cap: 5, texto: "When that blocking system was disabled, the sleeping cats lifted their heads, stalked, arched their backs, and even pounced on nothing.", destaque: ["disabled", "stalked", "arched", "pounced"]},
	{cena: 's40', cap: 5, texto: "They were still fast asleep. To many scientists, it looked like the cats were acting out a hunt in their dreams.", destaque: ["asleep", "acting", "hunt"]},
	{cena: 's41', cap: 5, texto: "Young kittens spend even more of their sleep in this active stage. Many scientists think it helps their growing brains wire up and learn.", destaque: ["kittens", "active", "brains", "learn"]},
	{cena: 's42', cap: 5, texto: "We can never ask a cat what it dreamed about. But it seems very likely that your sleeping cat is chasing something. Maybe even you.", destaque: ["ask", "chasing", "you"]},
	{cena: 's43', cap: 6, texto: "Chapter six: what sleeping positions mean. The way a cat sleeps tells you how safe it feels.", destaque: ["positions", "safe"]},
	{cena: 's44', cap: 6, texto: "The loaf: paws tucked under the body, like a little loaf of bread. The cat is relaxed, but it can get up quickly. This is usually a light nap.", destaque: ["loaf", "tucked", "bread", "quickly"]},
	{cena: 's45', cap: 6, texto: "The donut: curled into a tight ball, with the tail wrapped around the nose. This keeps body heat in, and protects the belly.", destaque: ["donut", "curled", "tail", "heat", "belly"]},
	{cena: 's46', cap: 6, texto: "Curled up cats are often a little cold, or they want to feel protected. You will see this position a lot more in winter.", destaque: ["cold", "protected", "winter"]},
	{cena: 's47', cap: 6, texto: "The side sleeper: stretched out, with the legs to one side. This cat feels comfortable, and is probably in deeper sleep.", destaque: ["side", "stretched", "comfortable", "deeper"]},
	{cena: 's48', cap: 6, texto: "And the big one: belly up. The belly is the most vulnerable part of a cat's body. Showing it while asleep is the ultimate sign of trust.", destaque: ["belly", "vulnerable", "trust"]},
	{cena: 's49', cap: 6, texto: "But be careful. A belly up cat is not always asking for a belly rub. Many cats will grab your hand if you try.", destaque: ["careful", "rub", "grab"]},
	{cena: 's50', cap: 6, texto: "There is also the face cover, with a paw over the eyes to block out the light. And sleeping with the eyes half open means the cat is still keeping watch.", destaque: ["face", "paw", "light", "half", "watch"]},
	{cena: 's51', cap: 7, texto: "Chapter seven: why your cat sleeps on you. For a cat, choosing where to sleep is a serious decision.", destaque: ["sleeps", "serious", "decision"]},
	{cena: 's52', cap: 7, texto: "The first reason is warmth. Your body is a soft, warm heater, and cats love heat. You are basically a heated bed that breathes.", destaque: ["warmth", "heater", "heated"]},
	{cena: 's53', cap: 7, texto: "The second reason is safety. A sleeping cat is vulnerable, so it picks a place where it feels protected. That place is next to you.", destaque: ["safety", "vulnerable", "protected"]},
	{cena: 's54', cap: 7, texto: "The third reason is scent. Your clothes, your pillow and your laptop all smell like you. Many cats sleep on them when you are away.", destaque: ["scent", "pillow", "laptop", "away"]},
	{cena: 's55', cap: 7, texto: "Cats that live together in a friendly group often sleep piled on each other. Sharing sleep with a cat, or a person, is a sign of a close bond.", destaque: ["group", "piled", "bond"]},
	{cena: 's56', cap: 7, texto: "Some cats love to sleep on your chest. Your warmth, heartbeat and breathing may remind them of sleeping against their mother as kittens.", destaque: ["chest", "heartbeat", "mother", "kittens"]},
	{cena: 's57', cap: 7, texto: "Many cats even pick one favorite person to sleep with. Often it is the one who feeds them, plays with them, or simply stays still the longest.", destaque: ["favorite", "feeds", "plays", "still"]},
	{cena: 's58', cap: 7, texto: "So if your cat chooses your lap for a nap, take it as a compliment. Even if it means you can't get up for an hour.", destaque: ["lap", "compliment", "hour"]},
	{cena: 's59', cap: 8, texto: "Chapter eight: boxes, sunbeams and strange places. Cats love warm spots, and science explains why.", destaque: ["boxes", "sunbeams", "warm"]},
	{cena: 's60', cap: 8, texto: "Cats feel most comfortable at a higher temperature than we do. Their comfort zone is around eighty six to ninety seven degrees Fahrenheit, about thirty to thirty six Celsius.", destaque: ["higher", "eighty", "thirty"]},
	{cena: 's61', cap: 8, texto: "Below that, a cat has to spend energy to stay warm. So a sunbeam, a warm laptop or the top of the fridge is free heat.", destaque: ["energy", "sunbeam", "fridge", "free"]},
	{cena: 's62', cap: 8, texto: "And boxes? In a 2014 study at a Dutch animal shelter, new cats that were given a hiding box were less stressed than cats without one.", destaque: ["2014", "Dutch", "box", "stressed"]},
	{cena: 's63', cap: 8, texto: "They also adapted to the shelter much faster. A small box gives a cat walls on every side, a perfect safe den for a nap.", destaque: ["adapted", "walls", "den"]},
	{cena: 's64', cap: 8, texto: "Cats also love high places. From the top of a shelf, a sleeping cat can see everything, and nothing can sneak up on it.", destaque: ["high", "shelf", "sneak"]},
	{cena: 's65', cap: 9, texto: "Chapter nine: is your cat sleeping too much? Sleeping a lot is normal. A sudden change is what you should notice.", destaque: ["normal", "sudden", "change"]},
	{cena: 's66', cap: 9, texto: "If your cat suddenly sleeps much more, hides all the time, stops eating, or sleeps much less and seems restless, talk to a vet.", destaque: ["hides", "eating", "restless", "vet"]},
	{cena: 's67', cap: 9, texto: "To help your cat sleep well, play with it before your own bedtime. A short hunt with a wand toy, then a small meal, is the perfect routine.", destaque: ["play", "bedtime", "wand", "meal", "routine"]},
	{cena: 's68', cap: 9, texto: "Hunt, eat, groom, sleep. That is the natural order for a cat, and it can mean fewer five a.m. wake up calls for you.", destaque: ["Hunt", "eat", "groom", "sleep", "fewer"]},
	{cena: 's69', cap: 9, texto: "So the next time you see your cat asleep in a sunbeam, remember: it is not lazy. It is a tiny predator, saving energy for the next hunt.", destaque: ["lazy", "predator", "energy"]},
	{cena: 's70', cap: 9, texto: "If you learned something new about your sleepy friend, subscribe for more cat science. And tell us in the comments: what is your cat's favorite sleeping spot?", destaque: ["subscribe", "science", "comments", "spot"]},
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
