import duracoes from './duracoes.json';
import tempos from './palavras.json';

export const FPS = 30;
export const LARGURA = 1920;
export const ALTURA = 1080;

/**
 * Roteiro "Can cats eat that?" (~10 min) (estilo kawaii, em inglês).
 * Cada trecho = um arquivo de voz em public/voz/NN.mp3 + uma cena.
 * `destaque`: palavras que ficam azuis na legenda.
 */
export type Trecho = {texto: string; destaque: string[]; cena: string; cap: number};

export const ROTEIRO: Trecho[] = [
	{cena: 's00', cap: 0, texto: "You are eating dinner, and two big round eyes are staring at your plate. Your cat clearly wants a bite. But should you share?", destaque: ["dinner", "eyes", "bite", "share"]},
	{cena: 's01', cap: 0, texto: "Some human foods are perfectly fine for cats. Some are useless. And a few are truly dangerous, even in small amounts.", destaque: ["fine", "useless", "dangerous"]},
	{cena: 's02', cap: 0, texto: "Today we will go through the most common foods, one by one, and find out which ones are safe, and which ones you should never share.", destaque: ["common", "safe", "never"]},
	{cena: 's03', cap: 1, texto: "Chapter one: a tiny tiger. Before we look at any food, we need to understand one thing. Cats are obligate carnivores.", destaque: ["tiger", "obligate", "carnivores"]},
	{cena: 's04', cap: 1, texto: "That means they must eat meat to survive. Dogs and humans can live on many kinds of food. Cats cannot.", destaque: ["meat", "survive", "cannot"]},
	{cena: 's05', cap: 1, texto: "Their bodies need nutrients that are found mainly in animal tissue. One of the most important is called taurine.", destaque: ["nutrients", "animal", "taurine"]},
	{cena: 's06', cap: 1, texto: "Without enough taurine, cats can develop serious heart problems and even go blind. That is why good cat food always contains it.", destaque: ["heart", "blind", "contains"]},
	{cena: 's07', cap: 1, texto: "Cats also cannot taste sweetness. Their tongues are missing a working sweet receptor. So cake and candy mean nothing to them.", destaque: ["sweetness", "receptor", "nothing"]},
	{cena: 's08', cap: 1, texto: "Cats also need much more protein than most animals. Their bodies even burn protein for energy, which is why vegan diets don't work for them.", destaque: ["protein", "energy", "vegan"]},
	{cena: 's09', cap: 1, texto: "So the big rule is simple. A balanced cat food should be the main meal. Human food is only ever a small extra.", destaque: ["rule", "balanced", "extra"]},
	{cena: 's10', cap: 2, texto: "Chapter two: the danger list. Let's start with the foods you should never give your cat. Not even a little.", destaque: ["danger", "never", "little"]},
	{cena: 's11', cap: 2, texto: "Number one: onions and garlic. They contain compounds that damage a cat's red blood cells, and can cause a serious kind of anemia.", destaque: ["onions", "garlic", "blood", "anemia"]},
	{cena: 's12', cap: 2, texto: "This includes chives and leeks, and also onion or garlic powder. Watch out for soups, sauces and baby food that may contain them.", destaque: ["chives", "leeks", "powder", "sauces"]},
	{cena: 's13', cap: 2, texto: "Number two: chocolate. It contains theobromine and caffeine, which cats cannot process well. Dark chocolate and baking chocolate are the most dangerous.", destaque: ["chocolate", "theobromine", "Dark"]},
	{cena: 's14', cap: 2, texto: "It can cause vomiting, a racing heart, tremors and even seizures. The good news is that most cats are not very interested in it.", destaque: ["vomiting", "racing", "seizures"]},
	{cena: 's15', cap: 2, texto: "As a rule of thumb, the darker and more bitter the chocolate, the more dangerous it is. White chocolate has very little theobromine, but lots of fat and sugar.", destaque: ["darker", "bitter", "White"]},
	{cena: 's16', cap: 2, texto: "Number three: grapes and raisins. They are known to cause kidney failure in dogs, and vets recommend keeping them away from cats too.", destaque: ["grapes", "raisins", "kidney"]},
	{cena: 's17', cap: 2, texto: "Number four: alcohol and caffeine. A cat's body is tiny, so even a small sip of beer, wine or coffee can be dangerous.", destaque: ["alcohol", "caffeine", "sip"]},
	{cena: 's18', cap: 2, texto: "Number five: raw bread dough. The yeast keeps rising inside the warm stomach, and it also produces alcohol. A double problem.", destaque: ["dough", "yeast", "rising", "double"]},
	{cena: 's19', cap: 2, texto: "And keep sugar free gum and candy away too. They often contain xylitol, which is very toxic to dogs, and is best avoided for cats.", destaque: ["gum", "xylitol", "avoided"]},
	{cena: 's20', cap: 3, texto: "Chapter three: the milk myth. In cartoons, cats love a bowl of milk. In real life, milk is a bad idea for most adult cats.", destaque: ["milk", "cartoons", "bad"]},
	{cena: 's21', cap: 3, texto: "Kittens drink their mother's milk, and their bodies make an enzyme called lactase to digest the milk sugar.", destaque: ["Kittens", "enzyme", "lactase"]},
	{cena: 's22', cap: 3, texto: "But after weaning, most cats make much less of it. They become lactose intolerant, just like many adult humans.", destaque: ["weaning", "lactose", "intolerant"]},
	{cena: 's23', cap: 3, texto: "So a bowl of cow's milk can lead to gas, an upset stomach and diarrhea. Not exactly the cozy moment from the cartoons.", destaque: ["gas", "stomach", "diarrhea"]},
	{cena: 's24', cap: 3, texto: "If your cat loves milk, there are special lactose free cat milks. And orphan kittens need a kitten milk replacer, never cow's milk.", destaque: ["lactose", "free", "replacer"]},
	{cena: 's25', cap: 3, texto: "A tiny lick of plain cheese or yogurt is usually fine for most cats, because they contain less lactose. But it is a treat, not a meal.", destaque: ["cheese", "yogurt", "treat"]},
	{cena: 's26', cap: 4, texto: "Chapter four: the tuna trap. Cats go crazy for tuna. But canned tuna for humans should only be an occasional treat.", destaque: ["tuna", "crazy", "occasional"]},
	{cena: 's27', cap: 4, texto: "Human tuna is not a complete diet for cats. It is missing nutrients they need, and big fish like tuna can contain mercury.", destaque: ["complete", "nutrients", "mercury"]},
	{cena: 's28', cap: 4, texto: "Tuna is also very tasty. Some cats get so hooked on it that they start refusing their normal food. Little tuna addicts!", destaque: ["tasty", "refusing", "addicts"]},
	{cena: 's29', cap: 4, texto: "Raw fish is another problem. Some raw fish contain an enzyme that destroys thiamine, a vitamin cats really need.", destaque: ["Raw", "enzyme", "thiamine"]},
	{cena: 's30', cap: 4, texto: "So if you share fish, make it a small piece of cooked fish, with no bones, no salt and no sauce. Salmon and white fish are good choices.", destaque: ["cooked", "bones", "Salmon"]},
	{cena: 's31', cap: 4, texto: "And if you buy tuna for your cat, choose the kind packed in water, not oil or brine. Or better, a tuna flavored cat food.", destaque: ["water", "oil", "brine", "flavored"]},
	{cena: 's32', cap: 5, texto: "Chapter five: meat and eggs. Now for the good news. Plain, cooked meat is one of the best treats you can give a cat.", destaque: ["meat", "eggs", "cooked", "best"]},
	{cena: 's33', cap: 5, texto: "Cooked chicken and turkey, with no skin, no bones and no seasoning, are perfect. Many cats will do anything for a tiny piece.", destaque: ["chicken", "turkey", "seasoning", "anything"]},
	{cena: 's34', cap: 5, texto: "Cooked beef and lamb are fine too, as long as they are lean. Fatty trimmings can upset the stomach, and may even inflame the pancreas.", destaque: ["beef", "lean", "Fatty", "pancreas"]},
	{cena: 's35', cap: 5, texto: "Never give cooked bones. They can splinter into sharp pieces that hurt the mouth, throat or gut.", destaque: ["bones", "splinter", "sharp"]},
	{cena: 's36', cap: 5, texto: "What about ham, bacon and sausages? They are very salty and fatty, so they are best kept off the menu, or saved for a microscopic taste.", destaque: ["ham", "bacon", "salty", "microscopic"]},
	{cena: 's37', cap: 5, texto: "Eggs are a great protein too. Scrambled or boiled, with no butter, salt or milk. Just never raw, because of the risk of salmonella.", destaque: ["Eggs", "Scrambled", "boiled", "salmonella"]},
	{cena: 's38', cap: 5, texto: "Raw meat in general carries bacteria that can make both cats and people sick. If you are curious about raw diets, talk to your vet first.", destaque: ["Raw", "bacteria", "vet"]},
	{cena: 's39', cap: 6, texto: "Chapter six: fruits and veggies. Cats don't need fruits or vegetables. But some are safe, and a few cats really love them.", destaque: ["fruits", "veggies", "safe", "love"]},
	{cena: 's40', cap: 6, texto: "Plain cooked pumpkin is a vet favorite. It has fiber, and a spoonful can help with both constipation and mild tummy troubles.", destaque: ["pumpkin", "fiber", "spoonful"]},
	{cena: 's41', cap: 6, texto: "Just make sure it is plain pumpkin, not pumpkin pie filling, which has sugar and spices.", destaque: ["plain", "pie", "spices"]},
	{cena: 's42', cap: 6, texto: "Some cats go wild for melon, especially cantaloupe. Some scientists think it is because melon smells a little like the amino acids in meat.", destaque: ["melon", "cantaloupe", "amino", "meat"]},
	{cena: 's43', cap: 6, texto: "Blueberries, watermelon without seeds, and banana are safe in tiny pieces. Banana has lots of sugar, so keep it very small.", destaque: ["Blueberries", "watermelon", "banana", "small"]},
	{cena: 's44', cap: 6, texto: "Cooked carrots, peas, green beans and cucumber are fine as crunchy little snacks. Some cats love them, others will look at you like you are crazy.", destaque: ["carrots", "peas", "cucumber", "crazy"]},
	{cena: 's45', cap: 6, texto: "Many cats also enjoy a bit of cooked sweet potato or squash. Again, always plain, soft, and in tiny pieces.", destaque: ["sweet", "squash", "tiny"]},
	{cena: 's46', cap: 6, texto: "Skip citrus like lemons and oranges. Most cats hate the smell anyway, and the oils can upset their stomach.", destaque: ["citrus", "lemons", "smell", "oils"]},
	{cena: 's47', cap: 6, texto: "And be careful with plants in the kitchen. Tomato leaves and stems, and the green parts of potatoes, can be harmful.", destaque: ["Tomato", "leaves", "potatoes", "harmful"]},
	{cena: 's48', cap: 7, texto: "Chapter seven: bread, rice and snacks. What about all the beige foods on our plates?", destaque: ["bread", "rice", "beige"]},
	{cena: 's49', cap: 7, texto: "A little plain cooked rice is safe, and vets sometimes suggest it with chicken for a sensitive stomach. But it has almost no nutrition for a cat.", destaque: ["rice", "chicken", "nutrition"]},
	{cena: 's50', cap: 7, texto: "Plain baked bread is not toxic, but it is just empty calories. Never share bread with garlic, raisins or onions in it.", destaque: ["bread", "empty", "garlic", "raisins"]},
	{cena: 's51', cap: 7, texto: "Chips, crackers and salty snacks are a no. Cats are small, and too much salt can make them very sick.", destaque: ["Chips", "salty", "salt", "sick"]},
	{cena: 's52', cap: 7, texto: "Popcorn without butter or salt is not toxic, but the hard kernels can get stuck in teeth or in the throat. Better to skip it.", destaque: ["Popcorn", "kernels", "skip"]},
	{cena: 's53', cap: 7, texto: "What about dog food? A bite stolen from the dog bowl is fine. But dog food does not have enough taurine and other nutrients for cats.", destaque: ["dog", "stolen", "taurine"]},
	{cena: 's54', cap: 7, texto: "A cat that eats only dog food can become seriously ill. So keep the bowls separate, if you can.", destaque: ["only", "ill", "separate"]},
	{cena: 's55', cap: 7, texto: "And here is a strange one: some cats love to nibble grass. Cat grass, usually wheat or oat grass, is safe and can help them bring up hairballs.", destaque: ["grass", "wheat", "oat", "hairballs"]},
	{cena: 's56', cap: 8, texto: "Chapter eight: the treat rules. So you want to share safely. Here is how.", destaque: ["treat", "rules", "safely"]},
	{cena: 's57', cap: 8, texto: "Rule one: the ten percent rule. Treats, including human food, should make up no more than ten percent of your cat's daily calories.", destaque: ["ten", "percent", "calories"]},
	{cena: 's58', cap: 8, texto: "For an average cat, that is just a few small pieces a day. A piece of chicken the size of your fingertip is already a big treat for a cat.", destaque: ["few", "fingertip", "big"]},
	{cena: 's59', cap: 8, texto: "Rule two: plain is best. No salt, no butter, no oil, no spices, no sauces. What tastes boring to us is perfect for them.", destaque: ["plain", "spices", "boring", "perfect"]},
	{cena: 's60', cap: 8, texto: "Rule three: one new food at a time. Try a tiny amount, and watch for vomiting, diarrhea or itching over the next day.", destaque: ["one", "tiny", "vomiting", "itching"]},
	{cena: 's61', cap: 8, texto: "Rule four: don't feed from the table. Give treats in their own bowl. Otherwise, you will have a professional beggar at every meal.", destaque: ["table", "bowl", "beggar"]},
	{cena: 's62', cap: 8, texto: "You can also turn treats into a game. Hide small pieces in a puzzle feeder, so your cat has to hunt for them, just like in the wild.", destaque: ["game", "puzzle", "hunt"]},
	{cena: 's63', cap: 8, texto: "Rule five: water matters more than treats. Cats don't drink much, so wet food and fresh water, maybe even a fountain, help keep their kidneys healthy.", destaque: ["water", "wet", "fountain", "kidneys"]},
	{cena: 's64', cap: 8, texto: "And remember: chubby cats are cute, but extra weight can lead to diabetes and joint pain. Treats are love, but so is a healthy weight.", destaque: ["chubby", "diabetes", "joint", "healthy"]},
	{cena: 's65', cap: 9, texto: "Chapter nine: oops, my cat ate something. What should you do if your cat eats something dangerous?", destaque: ["oops", "ate", "dangerous"]},
	{cena: 's66', cap: 9, texto: "Don't wait for symptoms. Call your vet, an emergency vet, or an animal poison helpline right away.", destaque: ["wait", "vet", "emergency", "poison"]},
	{cena: 's67', cap: 9, texto: "Tell them what your cat ate, roughly how much, and when. If you can, keep the package or a photo of it.", destaque: ["what", "much", "when", "package"]},
	{cena: 's68', cap: 9, texto: "Never try to make your cat vomit at home unless a vet tells you to. Some home remedies can make things much worse.", destaque: ["vomit", "home", "worse"]},
	{cena: 's69', cap: 9, texto: "The best plan is prevention. Keep food covered, close the trash can, and don't leave plates on the counter. Cats are expert thieves.", destaque: ["prevention", "covered", "trash", "thieves"]},
	{cena: 's70', cap: 9, texto: "So, the quick recap. Yes to plain cooked meat, cooked eggs, a little fish and pumpkin. No to onions, garlic, chocolate, grapes, alcohol and raw dough.", destaque: ["Yes", "meat", "eggs", "No", "chocolate"]},
	{cena: 's71', cap: 9, texto: "And milk? Only the special cat kind. Your cat might not like hearing it, but now you know how to share safely.", destaque: ["milk", "cat", "safely"]},
	{cena: 's72', cap: 9, texto: "What human food does your cat beg for the most? Tell me in the comments, and subscribe for more cute cat science.", destaque: ["beg", "comments", "subscribe"]},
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
